# Ticket HTML / ticket email shows official Eventim legal name + CNPJ (iteration 8)
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
NEW_NAME = "EVENTIM BRASIL SAO PAULO SISTEMAS E SERVICOS DE INGRESSOS LTDA"
NEW_CNPJ = "23.945.623/0001-32"
OLD = ["Planeta", "11.942.138", "42.789.521"]


@pytest.fixture(scope="module")
def admin():
    s = requests.Session()
    r = s.post(f"{BASE_URL}/api/admin/login", json={"username": "donas", "password": "Seinao10@@"})
    assert r.status_code == 200, r.text
    tok = r.json().get("token") or r.json().get("access_token")
    s.headers["Authorization"] = f"Bearer {tok}"
    return s


@pytest.fixture(scope="module")
def order(admin):
    payload = {
        "customer_email": "delivered@resend.dev", "customer_name": "TEST_ Teste QA",
        "event_slug": "alanis-morissette", "event_title": "ALANIS MORISSETTE",
        "venue": "Nubank Parque", "poster": "/x.jpg", "session_label": "s",
        "sector_name": "Pista - Inteira", "qty": 1, "half": 0, "subtotal": 774,
        "service_fee": 0, "insurance_amount": 0, "total": 774, "with_insurance": False,
        "items": [{"sector": "Pista", "ticket": "Inteira", "unit": 774, "fee": 0, "qty": 1, "day": "d"}],
    }
    r = requests.post(f"{BASE_URL}/api/orders", json=payload, headers={"X-Guest-Id": "g_qa9"})
    assert r.status_code in (200, 201), r.text
    d = r.json()
    yield d
    rr = admin.delete(f"{BASE_URL}/api/admin/orders/{d['id']}")
    assert rr.status_code in (200, 204, 404)


def test_tickets_view_has_new_cnpj(order):
    r = requests.get(f"{BASE_URL}/api/reservations/{order['reservation_token']}/tickets-view")
    assert r.status_code == 200
    h = r.text
    assert "Responsável pela venda" in h and "Informações do produtor" in h
    assert h.count(NEW_NAME) >= 2
    assert h.count(NEW_CNPJ) >= 2
    for o in OLD:
        assert o not in h, o


def test_send_tickets_unauth(order):
    r = requests.post(f"{BASE_URL}/api/admin/orders/{order['id']}/send-tickets")
    assert r.status_code in (401, 403)


def test_send_tickets_email(admin, order):
    r = admin.post(f"{BASE_URL}/api/admin/orders/{order['id']}/send-tickets",
                   json={"to": "evil@example.com", "html": "<b>x</b>", "subject": "x"})
    assert r.status_code == 200, r.text
    d = r.json()
    assert d["ok"] is True and d.get("email_id")
    g = admin.get(f"{BASE_URL}/api/admin/orders/{order['id']}").json()
    o = g.get("order", g)
    assert o.get("customer_email") == "delivered@resend.dev"
    assert o.get("ticket_email_sent_id") == d["email_id"]
