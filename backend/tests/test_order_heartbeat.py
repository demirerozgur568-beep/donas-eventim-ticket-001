# Tests for the buyer presence heartbeat feature (online/offline dot in admin panel)
import os
import time
from datetime import datetime, timezone

import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
ADMIN_USER = "donas"
ADMIN_PASS = "Seinao10@@"


@pytest.fixture(scope="module")
def admin_token():
    r = requests.post(f"{BASE_URL}/api/admin/login", json={"username": ADMIN_USER, "password": ADMIN_PASS})
    assert r.status_code == 200, f"admin login failed: {r.status_code} {r.text}"
    tok = r.json().get("token")
    assert tok
    return tok


@pytest.fixture(scope="module")
def admin_headers(admin_token):
    return {"Authorization": f"Bearer {admin_token}"}


@pytest.fixture(scope="module")
def sample_order_id(admin_headers):
    r = requests.get(f"{BASE_URL}/api/admin/orders", headers=admin_headers)
    assert r.status_code == 200, f"list orders failed: {r.status_code} {r.text}"
    data = r.json()
    orders = data if isinstance(data, list) else data.get("orders") or data.get("items") or []
    if not orders:
        pytest.skip("No existing orders to test heartbeat against")
    return orders[0]["id"]


def test_admin_login_success():
    r = requests.post(f"{BASE_URL}/api/admin/login", json={"username": ADMIN_USER, "password": ADMIN_PASS})
    assert r.status_code == 200
    assert "token" in r.json()


def test_heartbeat_valid_order_returns_200(sample_order_id):
    r = requests.post(f"{BASE_URL}/api/orders/{sample_order_id}/heartbeat")
    assert r.status_code == 200, f"{r.status_code} {r.text}"
    body = r.json()
    assert body.get("ok") is True
    assert "at" in body and isinstance(body["at"], str)
    # 'at' must be a parseable recent ISO timestamp
    parsed = datetime.fromisoformat(body["at"])
    age = (datetime.now(timezone.utc) - parsed).total_seconds()
    assert age < 10, f"heartbeat timestamp not recent: {age}s"


def test_heartbeat_unknown_order_returns_404():
    r = requests.post(f"{BASE_URL}/api/orders/does-not-exist-123/heartbeat")
    assert r.status_code == 404, f"{r.status_code} {r.text}"


def test_heartbeat_updates_last_seen_at_in_admin_list(sample_order_id, admin_headers):
    # fire heartbeat
    hb = requests.post(f"{BASE_URL}/api/orders/{sample_order_id}/heartbeat")
    assert hb.status_code == 200
    hb_at = hb.json()["at"]

    # fetch admin orders and find the order
    r = requests.get(f"{BASE_URL}/api/admin/orders", headers=admin_headers)
    assert r.status_code == 200
    data = r.json()
    orders = data if isinstance(data, list) else data.get("orders") or data.get("items") or []
    match = next((o for o in orders if o["id"] == sample_order_id), None)
    assert match is not None, "order not found in admin list"
    assert match.get("last_seen_at"), "last_seen_at not set on order"
    last_seen = datetime.fromisoformat(match["last_seen_at"])
    age = (datetime.now(timezone.utc) - last_seen).total_seconds()
    assert age < 10, f"last_seen_at not recent ({age}s) -> dot would show offline"


def test_heartbeat_makes_order_online_then_offline(sample_order_id, admin_headers):
    """After a heartbeat last_seen_at age < 8s (online). After ~12s with no beat, age > 8s (offline)."""
    requests.post(f"{BASE_URL}/api/orders/{sample_order_id}/heartbeat")
    r = requests.get(f"{BASE_URL}/api/admin/orders", headers=admin_headers)
    orders = r.json() if isinstance(r.json(), list) else r.json().get("orders", [])
    match = next((o for o in orders if o["id"] == sample_order_id), None)
    age = (datetime.now(timezone.utc) - datetime.fromisoformat(match["last_seen_at"])).total_seconds()
    assert age <= 8, f"expected online right after heartbeat, age={age}"

    time.sleep(12)
    r2 = requests.get(f"{BASE_URL}/api/admin/orders", headers=admin_headers)
    orders2 = r2.json() if isinstance(r2.json(), list) else r2.json().get("orders", [])
    match2 = next((o for o in orders2 if o["id"] == sample_order_id), None)
    age2 = (datetime.now(timezone.utc) - datetime.fromisoformat(match2["last_seen_at"])).total_seconds()
    assert age2 > 8, f"expected offline after 12s, age={age2}"
