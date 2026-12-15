# Tests for the ALANIS MORISSETTE event integration (site-events, visits, order funnel)
import os
import re
import uuid
import pytest
import requests


def _resolve_base_url():
    val = os.environ.get("REACT_APP_BACKEND_URL")
    if not val:
        env_path = "/app/frontend/.env"
        with open(env_path) as fh:
            for line in fh:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    val = line.split("=", 1)[1].strip()
                    break
    assert val, "REACT_APP_BACKEND_URL not configured"
    return val.rstrip("/")


BASE_URL = _resolve_base_url()
PAINEL_USER = "donas"
PAINEL_PASS = "Seinao10@@"


@pytest.fixture(scope="module")
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def admin_token(api_client):
    r = api_client.post(f"{BASE_URL}/api/admin/login",
                        json={"username": PAINEL_USER, "password": PAINEL_PASS})
    if r.status_code != 200:
        pytest.skip(f"Admin login failed: {r.status_code} {r.text}")
    tok = r.json().get("token")
    assert tok, "No token returned"
    return tok


@pytest.fixture(scope="module")
def admin_client(admin_token):
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json",
                      "Authorization": f"Bearer {admin_token}"})
    return s


@pytest.fixture(scope="module")
def created_order_ids():
    return []


@pytest.fixture(scope="module", autouse=True)
def cleanup(created_order_ids):
    yield
    if not created_order_ids:
        return
    s = requests.Session()
    login = s.post(f"{BASE_URL}/api/admin/login",
                   json={"username": PAINEL_USER, "password": PAINEL_PASS})
    if login.status_code == 200:
        s.headers.update({"Authorization": f"Bearer {login.json()['token']}"})
        for oid in created_order_ids:
            resp = s.delete(f"{BASE_URL}/api/admin/orders/{oid}")
            assert resp.status_code in (200, 204, 404)


class TestAdminLogin:
    def test_login_success(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/admin/login",
                            json={"username": PAINEL_USER, "password": PAINEL_PASS})
        assert r.status_code == 200
        assert isinstance(r.json().get("token"), str)

    def test_login_bad_password(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/admin/login",
                            json={"username": PAINEL_USER, "password": "wrong"})
        assert r.status_code == 401


class TestSiteEvents:
    def test_alanis_listed_with_stats(self, admin_client):
        r = admin_client.get(f"{BASE_URL}/api/admin/site-events")
        assert r.status_code == 200
        docs = r.json()
        alanis = next((d for d in docs if d["slug"] == "alanis-morissette"), None)
        assert alanis is not None, "alanis-morissette missing from site-events"
        assert alanis["title"] == "ALANIS MORISSETTE"
        assert alanis["route"] == "/event/alanis-morissette"
        assert alanis["status"] == "published"
        assert "stats" in alanis
        for k in ("tickets", "received", "orders", "visits", "orders_total"):
            assert k in alanis["stats"], f"missing stat {k}"

    def test_requires_auth(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/admin/site-events")
        assert r.status_code in (401, 403)


class TestVisits:
    def test_alanis_visit_counted(self, api_client, admin_client):
        r0 = admin_client.get(f"{BASE_URL}/api/admin/site-events")
        before = next(d for d in r0.json() if d["slug"] == "alanis-morissette")["stats"]["visits"]

        visitor = f"TEST_{uuid.uuid4().hex}"
        r = api_client.post(f"{BASE_URL}/api/visits",
                            json={"path": "/event/alanis-morissette",
                                  "visitor_id": visitor, "session_id": visitor,
                                  "page_title": "Alanis Morissette"})
        assert r.status_code == 200
        body = r.json()
        assert body.get("ok") is True
        assert not body.get("skipped"), "alanis visit should NOT be skipped"

        r1 = admin_client.get(f"{BASE_URL}/api/admin/site-events")
        after = next(d for d in r1.json() if d["slug"] == "alanis-morissette")["stats"]["visits"]
        assert after >= before + 1, f"visit not counted: before={before} after={after}"

    def test_alanis_html_alias_accepted(self, api_client):
        visitor = f"TEST_{uuid.uuid4().hex}"
        r = api_client.post(f"{BASE_URL}/api/visits",
                            json={"path": "/alanis.html",
                                  "visitor_id": visitor, "session_id": visitor})
        assert r.status_code == 200
        assert not r.json().get("skipped")


class TestOrderFunnel:
    def test_create_alanis_order_totals(self, api_client, admin_client, created_order_ids):
        # Cart: 2x Pista Premium inteira (1294) + 1x Pista meia (387)
        items = [
            {"sector": "Pista Premium Itaú Personnalité", "ticket": "Inteira", "unit": 1294, "qty": 2},
            {"sector": "Pista", "ticket": "Meia-entrada", "unit": 387, "qty": 1},
        ]
        subtotal = sum(i["unit"] * i["qty"] for i in items)  # 2975
        payload = {
            "event_slug": "alanis-morissette",
            "event_title": "ALANIS MORISSETTE",
            "event_subtitle": "Thank U, Brasil",
            "venue": "Nubank Parque — São Paulo",
            "poster": "/alanis/banner.jpg",
            "session_label": "Quinta-feira, 18/11/2027 · 20:30",
            "sector_name": "Pista Premium Itaú Personnalité",
            "qty": 3,
            "half": 1,
            "subtotal": subtotal,
            "service_fee": 0,
            "total": subtotal,
            "customer_name": "TEST_Alanis Buyer",
            "customer_email": "delivered@resend.dev",
            "items": items,
        }
        guest = f"TEST_{uuid.uuid4().hex}"
        r = api_client.post(f"{BASE_URL}/api/orders", json=payload,
                            headers={"X-Guest-Id": guest})
        assert r.status_code == 200, r.text
        order = r.json()
        oid = order["id"]
        created_order_ids.append(oid)

        assert order["event_title"] == "ALANIS MORISSETTE"
        assert order["venue"] == "Nubank Parque — São Paulo"
        assert order["service_fee"] == 0
        assert order["total"] == subtotal == 2975
        assert order["qty"] == 3
        assert order["status"] == "pending"

    def test_order_counted_under_alanis(self, api_client, admin_client, created_order_ids):
        # Ensure at least one alanis order exists (reuse from previous test or create)
        r0 = admin_client.get(f"{BASE_URL}/api/admin/site-events")
        before = next(d for d in r0.json() if d["slug"] == "alanis-morissette")["stats"]["orders"]

        payload = {
            "event_slug": "alanis-morissette",
            "event_title": "ALANIS MORISSETTE",
            "venue": "Nubank Parque — São Paulo",
            "poster": "/alanis/banner.jpg",
            "session_label": "18/11/2027 20:30",
            "sector_name": "Cadeira Inferior",
            "qty": 1,
            "subtotal": 904,
            "service_fee": 0,
            "total": 904,
            "customer_name": "TEST_Alanis Count",
        }
        guest = f"TEST_{uuid.uuid4().hex}"
        r = api_client.post(f"{BASE_URL}/api/orders", json=payload,
                            headers={"X-Guest-Id": guest})
        assert r.status_code == 200, r.text
        created_order_ids.append(r.json()["id"])

        r1 = admin_client.get(f"{BASE_URL}/api/admin/site-events")
        after = next(d for d in r1.json() if d["slug"] == "alanis-morissette")["stats"]["orders"]
        assert after >= before + 1, f"alanis order not counted: before={before} after={after}"

    def test_order_requires_identifier(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/orders", json={
            "event_slug": "alanis-morissette", "event_title": "ALANIS MORISSETTE",
            "venue": "Nubank Parque — São Paulo", "poster": "/x.jpg",
            "session_label": "x", "sector_name": "Pista", "qty": 1,
            "subtotal": 774, "service_fee": 0, "total": 774,
        })
        assert r.status_code == 400


class TestRegression:
    def test_only_alanis_site_event(self, admin_client):
        # After the Eventim rebrand, alanis-morissette is the only site event.
        # rio-carnaval and the-town-card were intentionally removed.
        r = admin_client.get(f"{BASE_URL}/api/admin/site-events")
        slugs = {d["slug"] for d in r.json()}
        assert "alanis-morissette" in slugs
        assert "rio-carnaval" not in slugs
        assert "the-town-card" not in slugs
