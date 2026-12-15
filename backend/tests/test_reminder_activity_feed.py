# Reminder e-mail -> "Atividade em tempo real" feed (email_reminder_sent events)
import os
import time
from datetime import datetime, timezone

import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
TEST_EMAIL = "delivered@resend.dev"  # Resend sandbox address (no real person)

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
    print("ORDER_ID", oid)
    if oid and not os.environ.get("KEEP_TEST_ORDER"):
        d = s.delete(f"{BASE_URL}/api/admin/orders/{oid}")
        print("cleanup delete", oid, d.status_code)


@pytest.fixture(scope="module")
def order(admin):
    payload = {
        "event_slug": "rio-carnaval-2027", "event_title": "TEST_Evento", "venue": "TEST",
        "poster": "", "session_label": "TEST", "sector_name": "TEST_Setor", "qty": 1,
        "subtotal": 10.0, "service_fee": 1.0, "total": 11.0,
        "customer_name": "TEST_Lembrete Cliente", "customer_email": TEST_EMAIL,
        "billing": {"fullName": "TEST_Lembrete Cliente", "email": TEST_EMAIL},
    }
    r = requests.post(f"{BASE_URL}/api/orders", json=payload, headers={"X-Guest-Id": "TEST_guest_reminder"})
    assert r.status_code == 200, r.text
    o = r.json()
    STATE["order_id"] = o["id"]
    return o


def _reminders(admin, on):
    r = admin.get(f"{BASE_URL}/api/admin/activity", params={"limit": 30})
    assert r.status_code == 200
    ev = r.json()
    return ev, [e for e in ev if e.get("kind") == "email_reminder_sent" and e.get("order_number") == on]


def test_first_remind_shows_in_activity(admin, order):
    r = admin.post(f"{BASE_URL}/api/admin/orders/{order['id']}/remind")
    assert r.status_code == 200, r.text
    assert r.json().get("ok") is True
    ev, rem = _reminders(admin, order["order_number"])
    assert ev[0]["kind"] == "email_reminder_sent", ev[0]
    assert ev[0]["order_number"] == order["order_number"]
    assert ev[0]["customer_name"] == "TEST_Lembrete Cliente"
    at = datetime.fromisoformat(ev[0]["at"])
    assert (datetime.now(timezone.utc) - at).total_seconds() < 60
    assert len(rem) == 1


def test_second_remind_creates_distinct_event(admin, order):
    time.sleep(1.2)
    r = admin.post(f"{BASE_URL}/api/admin/orders/{order['id']}/remind")
    assert r.status_code == 200, r.text
    ev, rem = _reminders(admin, order["order_number"])
    assert len(rem) == 2
    assert rem[0]["at"] != rem[1]["at"]
    assert ev[0]["kind"] == "email_reminder_sent"


def test_order_doc_has_history(admin, order):
    r = admin.get(f"{BASE_URL}/api/admin/orders")
    assert r.status_code == 200
    data = r.json()
    items = data if isinstance(data, list) else (data.get("orders") or data.get("items") or [])
    o = next((x for x in items if x.get("id") == order["id"]), None)
    assert o is not None
    assert o.get("reminders_sent") == 2
    hist = o.get("reminder_history")
    if hist is not None:
        assert len(hist) == 2


def test_activity_requires_admin():
    r = requests.get(f"{BASE_URL}/api/admin/activity")
    assert r.status_code in (401, 403)
