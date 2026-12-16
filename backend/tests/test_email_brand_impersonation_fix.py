# Regression: e-mail brand-impersonation fix (no 'ticketmaster' in any e-mail body) + real sends via managed provider
import os
import re
import sys
import time
import uuid

import pytest
import requests
from dotenv import load_dotenv

load_dotenv("/app/frontend/.env")
load_dotenv("/app/backend/.env")  # loaded in-process only (APP_PUBLIC_URL for template build); never printed

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
SAFE_EMAIL = "delivered@resend.dev"
TICKET_WAIT = int(os.environ.get("TEST_TICKET_WAIT", "270"))

sys.path.insert(0, "/app/backend")


def _order_payload(**extra):
    p = {
        "event_slug": "rio-carnaval-2027",
        "event_title": "Rio Carnaval 2027",
        "event_subtitle": "Magia Sem Fim",
        "venue": "Sambódromo da Marquês de Sapucaí",
        "poster": "/rir-images/slide-1.jpg",
        "session_label": "07/02/2027 às 21:00",
        "sector_name": "Camarote Donas · Setor A - Inteira",
        "qty": 2,
        "half": 0,
        "with_insurance": False,
        "subtotal": 1000.0,
        "service_fee": 100.0,
        "insurance_amount": 0.0,
        "total": 1100.0,
        "customer_name": "TEST_Email Fix",
        "customer_email": SAFE_EMAIL,
        "billing": {"firstName": "TEST_Email", "lastName": "Fix", "cpf": "111.444.777-35",
                    "street": "Rua Teste", "number": "10", "city": "Rio de Janeiro",
                    "province": "RJ", "zipcode": "20000-000", "email": SAFE_EMAIL},
        "items": [{"sector": "Setor A", "ticket": "Inteira", "unit": 500, "fee": 50, "qty": 2,
                   "venue": "Camarote Donas", "poster": "", "day": "07/02/2027"}],
    }
    p.update(extra)
    return p


@pytest.fixture(scope="module")
def admin_token():
    r = requests.post(f"{BASE_URL}/api/admin/login", json={"username": "donas", "password": "Seinao10@@"})
    if r.status_code != 200:
        pytest.skip("admin login failed")
    return r.json()["token"]


@pytest.fixture(scope="module")
def admin(admin_token):
    s = requests.Session()
    s.headers.update({"Authorization": f"Bearer {admin_token}"})
    return s


@pytest.fixture(scope="module")
def created_ids(admin):
    ids = []
    yield ids
    for oid in ids:
        admin.delete(f"{BASE_URL}/api/admin/orders/{oid}")


@pytest.fixture(scope="module")
def guest():
    s = requests.Session()
    s.headers.update({"X-Guest-Id": f"TEST_guest_{uuid.uuid4().hex[:10]}"})
    return s


@pytest.fixture(scope="module")
def order(guest, created_ids):
    # extra 'to'/'html'/'subject' fields must be ignored by the API
    r = guest.post(f"{BASE_URL}/api/orders", json=_order_payload(
        to="attacker@example.com", html="<b>x</b>", subject="INJECTED"))
    assert r.status_code == 200, r.text
    d = r.json()
    created_ids.append(d["id"])
    return d


def _poll(admin, oid, field, timeout):
    end = time.time() + timeout
    d = {}
    while time.time() < end:
        d = admin.get(f"{BASE_URL}/api/admin/orders/{oid}").json()
        if d.get(field) or d.get(field.replace("sent_id", "error")):
            return d
        time.sleep(3)
    return d


# --- Regression: health / catalog / admin / QR
class TestRegression:
    def test_health(self):
        assert requests.get(f"{BASE_URL}/api/").status_code == 200

    def test_events_32(self):
        r = requests.get(f"{BASE_URL}/api/events")
        assert r.status_code == 200 and len(r.json()) == 32

    def test_venues_8(self):
        r = requests.get(f"{BASE_URL}/api/venues")
        assert r.status_code == 200 and len(r.json()) == 8

    def test_admin_login_bad(self):
        r = requests.post(f"{BASE_URL}/api/admin/login", json={"username": "donas", "password": "x"})
        assert r.status_code == 401

    def test_admin_login_ok(self, admin_token):
        assert isinstance(admin_token, str) and len(admin_token) > 20

    def test_qr_png(self):
        r = requests.get(f"{BASE_URL}/api/qr/TESTcode123.png")
        assert r.status_code == 200
        assert r.headers.get("content-type", "").startswith("image/png")
        assert r.content[:8] == b"\x89PNG\r\n\x1a\n"


# --- Template content: no third-party brand, own seller, guardrail-safe
class TestTemplates:
    @pytest.fixture(scope="class")
    def es(self):
        import email_service
        return email_service

    def _render_all(self, es, o):
        o = dict(o)
        o["_ticket_codes"] = es.generate_ticket_codes(int(o["qty"]))
        o.setdefault("reservation_token", uuid.uuid4().hex)
        o.setdefault("order_number", "12345678")
        return {
            "reservation": (f"Sua reserva #{o['order_number']}", es._build_html(o), es._build_text(o)),
            "reminder": ("Lembrete", es._build_reminder_html(o, es._build_payment_url(o["reservation_token"])),
                         es._build_reminder_text(o, "x")),
            "tickets": ("Seus ingressos", es._build_tickets_html(o), es._build_tickets_text(o)),
        }

    def test_no_ticketmaster_anywhere(self, es):
        for name, (subj, html, text) in self._render_all(es, _order_payload()).items():
            for part in (subj, html, text):
                assert "ticketmaster" not in part.lower(), f"{name} contains ticketmaster"

    def test_seller_and_brand(self, es):
        html = self._render_all(es, _order_payload())["tickets"][1]
        assert "EVENTIM BRASIL SAO PAULO SISTEMAS E SERVICOS DE INGRESSOS LTDA" in html
        assert "Donas Rock Ingressos" in html
        assert es._from_name() == "Donas Rock Ingressos"

    def test_guardrail_passes_and_links_own_domain(self, es):
        from email_guard import _assert_safe_email
        host = re.sub(r"^https://", "", os.environ["APP_PUBLIC_URL"]).rstrip("/")
        for name, (subj, html, _) in self._render_all(es, _order_payload()).items():
            _assert_safe_email(subj, html)
            assert not re.search(r"<(form|input|textarea|select)\b", html, re.I)
            for url in re.findall(r'(?:href|src)="([^"]+)"', html):
                assert url.startswith(f"https://{host}/"), f"{name}: {url}"


# --- Real end-to-end sends through the managed provider
class TestRealSends:
    def test_extra_fields_ignored(self, order):
        assert order["customer_email"] == SAFE_EMAIL
        assert "INJECTED" not in str(order)

    def test_reservation_email_sent(self, admin, order):
        d = _poll(admin, order["id"], "email_sent_id", 45)
        assert not d.get("email_error"), d.get("email_error")
        assert isinstance(d.get("email_sent_id"), str) and d["email_sent_id"]

    def test_remind_unauth(self, order):
        r = requests.post(f"{BASE_URL}/api/admin/orders/{order['id']}/remind")
        assert r.status_code == 401

    def test_remind_sent(self, admin, order):
        r = admin.post(f"{BASE_URL}/api/admin/orders/{order['id']}/remind",
                       json={"to": "attacker@example.com", "html": "<b>x</b>"})
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["ok"] is True and d["email"] == SAFE_EMAIL and d["message_id"]

    def test_schedule_ticket_wrong_owner(self, order):
        r = requests.post(f"{BASE_URL}/api/orders/{order['id']}/schedule-ticket-email",
                          headers={"X-Guest-Id": "TEST_other_guest"})
        assert r.status_code == 403

    def test_ticket_email_sent(self, admin, guest, order):
        r = guest.post(f"{BASE_URL}/api/orders/{order['id']}/schedule-ticket-email")
        assert r.status_code == 200, r.text
        j = r.json()
        assert j.get("ok") is True and j.get("scheduled") is True
        d = _poll(admin, order["id"], "ticket_email_sent_id", j["delay_seconds"] + 60)
        assert not d.get("ticket_email_error"), d.get("ticket_email_error")
        assert d.get("ticket_email_sent_id")
        # idempotent re-call
        r2 = guest.post(f"{BASE_URL}/api/orders/{order['id']}/schedule-ticket-email")
        assert r2.json().get("already_sent") is True
