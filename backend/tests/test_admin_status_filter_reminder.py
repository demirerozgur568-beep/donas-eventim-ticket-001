# Admin orders: ui_status filter + reminder restricted to truly PENDENTE orders
import os
import sys
import time
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
API = f"{BASE_URL}/api"


def _admin_token():
    r = requests.post(f"{API}/admin/login", json={"username": "donas", "password": "Seinao10@@"})
    assert r.status_code == 200, r.text
    return r.json()["token"]


@pytest.fixture(scope="module")
def admin():
    s = requests.Session()
    s.headers.update({"Authorization": f"Bearer {_admin_token()}"})
    return s


@pytest.fixture(scope="module")
def guest_id():
    return f"TEST_guest_{uuid.uuid4().hex[:8]}"


@pytest.fixture(scope="module")
def orders(admin, guest_id):
    """Create 4 TEST_ orders: pending, pix_generated, pix_copied, paid."""
    created = {}
    for key in ("pending", "pix_generated", "pix_copied", "paid"):
        r = requests.post(f"{API}/orders", headers={"X-Guest-Id": guest_id}, json={
            "event_slug": "TEST_evt", "event_title": f"TEST_{key}", "venue": "TEST", "poster": "",
            "session_label": "TEST", "sector_name": "TEST", "qty": 1, "subtotal": 10,
            "service_fee": 1, "total": 11, "customer_name": f"TEST_{key}",
            "customer_email": f"test_{key}_{uuid.uuid4().hex[:6]}@example.com",
        })
        assert r.status_code == 200, r.text
        created[key] = r.json()
    for key in ("pix_generated", "pix_copied"):
        r = requests.post(f"{API}/orders/{created[key]['id']}/stage",
                          headers={"X-Guest-Id": guest_id}, json={"stage": key})
        assert r.status_code == 200
    r = admin.post(f"{API}/admin/orders/{created['paid']['id']}/mark-paid")
    assert r.status_code == 200
    time.sleep(1.5)  # stage update is fire-and-forget
    yield created
    for o in created.values():
        admin.delete(f"{API}/admin/orders/{o['id']}")


def _ids(admin, ui_status=None):
    params = {"ui_status": ui_status} if ui_status else {}
    r = admin.get(f"{API}/admin/orders", params=params)
    assert r.status_code == 200
    return r.json()


class TestLogin:
    def test_login_ok(self):
        assert isinstance(_admin_token(), str)

    def test_login_bad(self):
        r = requests.post(f"{API}/admin/login", json={"username": "donas", "password": "x"})
        assert r.status_code == 401


class TestUiStatusFilter:
    def test_all(self, admin, orders):
        ids = {o["id"] for o in _ids(admin)}
        assert all(o["id"] in ids for o in orders.values())

    def test_pendente(self, admin, orders):
        data = _ids(admin, "pendente")
        ids = {o["id"] for o in data}
        assert orders["pending"]["id"] in ids
        for k in ("pix_generated", "pix_copied", "paid"):
            assert orders[k]["id"] not in ids
        for o in data:
            assert o["payment_stage"] not in ("pix_generated", "pix_copied")
            assert o["status"] in ("pending", "expired")

    def test_gerado(self, admin, orders):
        data = _ids(admin, "gerado")
        ids = {o["id"] for o in data}
        assert ids >= {orders["pix_generated"]["id"]}
        assert all(o["payment_stage"] == "pix_generated" for o in data)

    def test_copiado(self, admin, orders):
        data = _ids(admin, "copiado")
        ids = {o["id"] for o in data}
        assert orders["pix_copied"]["id"] in ids
        assert all(o["payment_stage"] == "pix_copied" for o in data)

    def test_pago(self, admin, orders):
        data = _ids(admin, "pago")
        ids = {o["id"] for o in data}
        assert orders["paid"]["id"] in ids
        assert all(o["status"] == "paid" for o in data)


class TestReminderSingle:
    def test_pix_generated_400(self, admin, orders):
        r = admin.post(f"{API}/admin/orders/{orders['pix_generated']['id']}/remind")
        assert r.status_code == 400
        assert "gerou o pagamento" in r.json()["detail"]

    def test_pix_copied_400(self, admin, orders):
        r = admin.post(f"{API}/admin/orders/{orders['pix_copied']['id']}/remind")
        assert r.status_code == 400
        assert "gerou o pagamento" in r.json()["detail"]

    def test_paid_400(self, admin, orders):
        r = admin.post(f"{API}/admin/orders/{orders['paid']['id']}/remind")
        assert r.status_code == 400
        assert "pago" in r.json()["detail"]

    def test_pending_passes_eligibility(self, admin, orders):
        # Resend key absent -> 502 expected (eligibility passed)
        r = admin.post(f"{API}/admin/orders/{orders['pending']['id']}/remind")
        assert r.status_code in (200, 502), r.text

    def test_not_found(self, admin):
        r = admin.post(f"{API}/admin/orders/nope-{uuid.uuid4().hex}/remind")
        assert r.status_code == 404


class TestEligibilityUnit:
    """Pure-function check of _is_pending_reminder_target (no DB writes)."""

    def test_function(self):
        sys.path.insert(0, "/app/backend")
        from datetime import datetime, timedelta, timezone
        import server
        fut = (datetime.now(timezone.utc) + timedelta(minutes=10)).isoformat()
        past = (datetime.now(timezone.utc) - timedelta(minutes=10)).isoformat()
        f = server._is_pending_reminder_target
        base = {"status": "pending", "customer_email": "a@example.com", "expires_at": fut}
        assert f({**base, "payment_stage": "pending"}) is True
        assert f({**base, "payment_stage": "card_declined"}) is True
        assert f({**base, "payment_stage": "pix_generated"}) is False
        assert f({**base, "payment_stage": "pix_copied"}) is False
        assert f({**base, "status": "paid"}) is False
        assert f({**base, "customer_email": ""}) is False
        assert f({**base, "expires_at": past}) is False
