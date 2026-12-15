# "Imprimir ingressos" -> POST /api/reservations/{token}/tickets-downloaded -> activity feed "tickets_downloaded"
import os
import time
from datetime import datetime, timezone

import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
TEST_EMAIL = "delivered@resend.dev"  # Resend sandbox (no real person)
GUEST = "TEST_guest_ticketsdl"
STATE = {}


@pytest.fixture(scope="module")
def admin():
    s = requests.Session()
    r = s.post(f"{BASE_URL}/api/admin/login", json={"username": "donas", "password": "Seinao10@@"})
    if r.status_code != 200:
        pytest.skip(f"admin login failed {r.status_code}")
    tok = r.json().get("token") or r.json().get("access_token")
    s.headers.update({"Authorization": f"Bearer {tok}"})
    yield s
    oid = STATE.get("order_id")
    print("ORDER_ID", oid, "TOKEN", STATE.get("token"))
    if oid and not os.environ.get("KEEP_TEST_ORDER"):
        d = s.delete(f"{BASE_URL}/api/admin/orders/{oid}")
        print("cleanup delete", oid, d.status_code)


@pytest.fixture(scope="module")
def order(admin):
    payload = {
        "event_slug": "rio-carnaval-2027", "event_title": "TEST_Evento", "venue": "TEST",
        "poster": "", "session_label": "TEST", "sector_name": "TEST_Setor", "qty": 1,
        "subtotal": 10.0, "service_fee": 1.0, "total": 11.0,
        "customer_name": "TEST_Download Cliente", "customer_email": TEST_EMAIL,
        "billing": {"fullName": "TEST_Download Cliente", "email": TEST_EMAIL},
    }
    r = requests.post(f"{BASE_URL}/api/orders", json=payload, headers={"X-Guest-Id": GUEST})
    assert r.status_code == 200, r.text
    o = r.json()
    STATE["order_id"] = o["id"]
    STATE["token"] = o.get("reservation_token")
    assert o.get("reservation_token"), o
    mp = admin.post(f"{BASE_URL}/api/admin/orders/{o['id']}/mark-paid")
    assert mp.status_code == 200
    return o


def _dl(admin, on):
    r = admin.get(f"{BASE_URL}/api/admin/activity", params={"limit": 30})
    assert r.status_code == 200
    ev = r.json()
    return ev, [e for e in ev if e.get("kind") == "tickets_downloaded" and e.get("order_number") == on]


def test_invalid_token_404():
    r = requests.post(f"{BASE_URL}/api/reservations/TEST_nonexistent_token_xyz/tickets-downloaded")
    assert r.status_code == 404


def test_first_download_event(admin, order):
    r = requests.post(f"{BASE_URL}/api/reservations/{order['reservation_token']}/tickets-downloaded")
    assert r.status_code == 200, r.text
    assert r.json() == {"ok": True}
    ev, dl = _dl(admin, order["order_number"])
    assert ev[0]["kind"] == "tickets_downloaded", ev[0]
    assert ev[0]["order_number"] == order["order_number"]
    assert ev[0]["customer_name"] == "TEST_Download Cliente"
    assert (datetime.now(timezone.utc) - datetime.fromisoformat(ev[0]["at"])).total_seconds() < 60
    assert len(dl) == 1


def test_second_download_event(admin, order):
    time.sleep(1.1)
    r = requests.post(f"{BASE_URL}/api/reservations/{order['reservation_token']}/tickets-downloaded")
    assert r.status_code == 200
    ev, dl = _dl(admin, order["order_number"])
    assert len(dl) == 2
    assert dl[0]["at"] != dl[1]["at"]


def test_tickets_view_still_works(order):
    r = requests.get(f"{BASE_URL}/api/reservations/{order['reservation_token']}/tickets-view")
    assert r.status_code == 200
