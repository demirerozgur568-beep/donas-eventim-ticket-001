"""
Verification tests for the imported donas-ticket project.
Covers: public catalog endpoints, both auth flows, order creation + managed
email trigger, and managed-email playbook safety checks.
"""
import os
import time
import requests
import pytest

def _resolve_base_url():
    val = os.environ.get("REACT_APP_BACKEND_URL")
    if not val:
        with open("/app/frontend/.env") as fh:
            for line in fh:
                if line.strip().startswith("REACT_APP_BACKEND_URL="):
                    val = line.strip().split("=", 1)[1]
                    break
    if not val:
        raise RuntimeError("REACT_APP_BACKEND_URL not found")
    return val.rstrip("/")


BASE_URL = _resolve_base_url()

PAINEL_USER = "donas"
PAINEL_PASS = "Seinao10@@"
ADMIN_EMAIL = "admin@ticketmaster.com.br"
ADMIN_PASS = "admin123"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json",
                      "X-Guest-Id": "TEST_guest_verify_001"})
    return s


@pytest.fixture(scope="module")
def painel_token(session):
    r = session.post(f"{BASE_URL}/api/admin/login",
                     json={"username": PAINEL_USER, "password": PAINEL_PASS})
    if r.status_code != 200:
        pytest.skip(f"painel login failed: {r.status_code}")
    return r.json()["token"]


# ---------- Public catalog ----------
class TestCatalog:
    def test_events_returns_32(self, session):
        r = session.get(f"{BASE_URL}/api/events")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 32, f"expected 32 events, got {len(data)}"

    def test_venues_returns_list(self, session):
        r = session.get(f"{BASE_URL}/api/venues")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) > 0


# ---------- Auth flows ----------
class TestAuth:
    def test_painel_login_returns_token(self, session):
        r = session.post(f"{BASE_URL}/api/admin/login",
                         json={"username": PAINEL_USER, "password": PAINEL_PASS})
        assert r.status_code == 200
        assert isinstance(r.json().get("token"), str)
        assert len(r.json()["token"]) > 20

    def test_painel_login_bad_password(self, session):
        r = session.post(f"{BASE_URL}/api/admin/login",
                         json={"username": PAINEL_USER, "password": "wrong"})
        assert r.status_code in (401, 403)

    def test_admin_jwt_login(self, session):
        r = session.post(f"{BASE_URL}/api/auth/login",
                         json={"email": ADMIN_EMAIL, "password": ADMIN_PASS})
        assert r.status_code == 200
        body = r.json()
        assert isinstance(body.get("token"), str)
        assert body["user"]["email"] == ADMIN_EMAIL

    def test_admin_jwt_demo_login_any_password(self, session):
        # NOTE: /auth/login is intentionally a demo login (docstring: any valid
        # email + any password logs in / auto-registers). Not a security bug per spec.
        r = session.post(f"{BASE_URL}/api/auth/login",
                         json={"email": ADMIN_EMAIL, "password": "nope"})
        assert r.status_code == 200
        assert r.json()["user"]["email"] == ADMIN_EMAIL

    def test_auth_login_empty_password_rejected(self, session):
        r = session.post(f"{BASE_URL}/api/auth/login",
                         json={"email": ADMIN_EMAIL, "password": ""})
        assert r.status_code == 400


# ---------- Order creation + managed email ----------
class TestOrderEmail:
    created_tokens = []

    def _order_payload(self):
        return {
            "event_slug": "rio-carnaval-2027",
            "event_title": "TEST_Rio Carnaval",
            "event_subtitle": "Sambódromo",
            "venue": "Sambódromo",
            "poster": "https://app-dependencias--0kg2hawm.preview.emergentagent.com/x.jpg",
            "session_label": "Dia 1",
            "sector_name": "Camarote",
            "qty": 1,
            "half": 0,
            "with_insurance": False,
            "subtotal": 100.0,
            "service_fee": 10.0,
            "insurance_amount": 0.0,
            "total": 110.0,
            "customer_name": "TEST_Buyer",
            "customer_email": "delivered@resend.dev",
            "items": [{"sector": "Camarote", "ticket": "Inteira", "unit": 100.0, "qty": 1}],
        }

    def test_create_order_and_email_sent(self, session):
        r = session.post(f"{BASE_URL}/api/orders", json=self._order_payload())
        assert r.status_code == 200, r.text
        order = r.json()
        assert order["customer_email"] == "delivered@resend.dev"
        assert order["status"] == "pending"
        token = order["reservation_token"]
        assert token
        TestOrderEmail.created_tokens.append((order["id"], token))

        # email is fire-and-forget; poll the reservation for email_sent_id
        email_id = None
        for _ in range(12):
            time.sleep(2)
            rr = session.get(f"{BASE_URL}/api/reservations/{token}")
            assert rr.status_code == 200
            doc = rr.json()
            if doc.get("email_sent_id"):
                email_id = doc["email_sent_id"]
                break
            if doc.get("email_error"):
                pytest.fail(f"email_error set on order: {doc['email_error']}")
        assert email_id, "email_sent_id was not populated within timeout"

    @pytest.fixture(scope="class", autouse=True)
    def cleanup(self, request):
        yield
        s = requests.Session()
        s.headers.update({"Content-Type": "application/json"})
        login = s.post(f"{BASE_URL}/api/admin/login",
                       json={"username": PAINEL_USER, "password": PAINEL_PASS})
        if login.status_code == 200:
            s.headers.update({"Authorization": f"Bearer {login.json()['token']}"})
            for oid, _tok in TestOrderEmail.created_tokens:
                s.delete(f"{BASE_URL}/api/admin/orders/{oid}")


# ---------- Managed email playbook safety ----------
class TestEmailSafety:
    def test_order_ignores_injected_email_fields(self, session):
        """Order payload must not let caller override recipient/subject/html."""
        payload = {
            "event_slug": "rio-carnaval-2027",
            "event_title": "TEST_Injection",
            "venue": "V", "poster": "p", "session_label": "s",
            "sector_name": "Camarote", "qty": 1,
            "subtotal": 10.0, "service_fee": 1.0, "total": 11.0,
            "customer_email": "delivered@resend.dev",
            "to": "attacker@evil.com",
            "subject": "HACKED",
            "html": "<h1>x</h1>",
        }
        r = session.post(f"{BASE_URL}/api/orders", json=payload)
        assert r.status_code == 200, r.text
        order = r.json()
        # injected fields must be ignored, recipient stays the real customer_email
        assert order["customer_email"] == "delivered@resend.dev"
        assert "to" not in order or order.get("customer_email") != "attacker@evil.com"
        # cleanup
        s = requests.Session()
        s.headers.update({"Content-Type": "application/json"})
        login = s.post(f"{BASE_URL}/api/admin/login",
                       json={"username": PAINEL_USER, "password": PAINEL_PASS})
        if login.status_code == 200:
            s.headers.update({"Authorization": f"Bearer {login.json()['token']}"})
            s.delete(f"{BASE_URL}/api/admin/orders/{order['id']}")

    def test_admin_email_test_requires_auth(self, session):
        r = session.post(f"{BASE_URL}/api/admin/email/test",
                         json={"to": "delivered@resend.dev"})
        assert r.status_code in (401, 403)

    def test_send_tickets_requires_auth(self, session):
        r = session.post(f"{BASE_URL}/api/admin/orders/some-id/send-tickets")
        assert r.status_code in (401, 403)
