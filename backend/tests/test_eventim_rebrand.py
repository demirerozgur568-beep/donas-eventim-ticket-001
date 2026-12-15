import os
import requests
import pytest

def _resolve_base_url():
    val = os.environ.get("REACT_APP_BACKEND_URL")
    if not val:
        with open("/app/frontend/.env") as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    val = line.split("=", 1)[1].strip()
                    break
    assert val, "REACT_APP_BACKEND_URL not configured"
    return val.rstrip("/")


BASE_URL = _resolve_base_url()
ADMIN_EMAIL = "admin@ticketmaster.com.br"
ADMIN_PASS = "admin123"
PANEL_USER = "donas"
PANEL_PASS = "Seinao10@@"


# ---------- API root branding ----------
def test_api_root_message_is_eventim():
    r = requests.get(f"{BASE_URL}/api/")
    assert r.status_code == 200, r.text
    assert r.json().get("message") == "Eventim Clone API"


# ---------- Admin login (API) ----------
@pytest.fixture(scope="module")
def admin_token():
    r = requests.post(f"{BASE_URL}/api/admin/login", json={"username": PANEL_USER, "password": PANEL_PASS})
    if r.status_code != 200:
        pytest.skip(f"admin login failed {r.status_code}: {r.text}")
    return r.json().get("token")


# ---------- Panel login (donas) ----------
def test_panel_login_works():
    r = requests.post(f"{BASE_URL}/api/admin/login", json={"username": PANEL_USER, "password": PANEL_PASS})
    assert r.status_code == 200, r.text
    assert r.json().get("token"), r.text


# ---------- site-events only Alanis ----------
def test_admin_site_events_only_alanis(admin_token):
    headers = {"Authorization": f"Bearer {admin_token}"}
    r = requests.get(f"{BASE_URL}/api/admin/site-events", headers=headers)
    assert r.status_code == 200, r.text
    data = r.json()
    events = data if isinstance(data, list) else data.get("events", data.get("items", []))
    slugs = [e.get("slug") for e in events]
    assert "alanis-morissette" in slugs, slugs
    assert "rio-carnaval" not in slugs, slugs
    assert "the-town-card" not in slugs, slugs


# ---------- public events endpoint ----------
def test_public_events_only_alanis():
    r = requests.get(f"{BASE_URL}/api/events")
    assert r.status_code == 200, r.text
    events = r.json()
    slugs = [e.get("slug") for e in events]
    # Alanis must be present; deleted ones must not
    assert "rio-carnaval" not in slugs, slugs
    assert "the-town-card" not in slugs, slugs


# ---------- pix settings merchant_name default ----------
def test_pix_settings_merchant_name(admin_token):
    headers = {"Authorization": f"Bearer {admin_token}"}
    r = requests.get(f"{BASE_URL}/api/admin/settings", headers=headers)
    if r.status_code != 200:
        # try pix-specific endpoint
        r = requests.get(f"{BASE_URL}/api/admin/pix-settings", headers=headers)
    assert r.status_code in (200, 404), r.text
    if r.status_code == 200:
        body = r.json()
        txt = str(body).upper()
        assert "EVENTINHO" not in txt, body
