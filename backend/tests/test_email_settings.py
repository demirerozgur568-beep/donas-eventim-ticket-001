# Admin e-mail settings (Resend key swap) + order confirmation email regression
import os
import time
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
API = f"{BASE_URL}/api"
FAKE_KEY = "re_test_1234567890abcd"


@pytest.fixture(scope="module")
def token():
    r = requests.post(f"{API}/admin/login", json={"username": "donas", "password": "Seinao10@@"})
    if r.status_code != 200:
        pytest.skip(f"admin login failed {r.status_code}")
    d = r.json()
    return d.get("token") or d.get("access_token")


@pytest.fixture(scope="module")
def h(token):
    return {"Authorization": f"Bearer {token}"}


@pytest.fixture(scope="module", autouse=True)
def restore_email(h):
    yield
    requests.post(f"{API}/admin/email", headers=h, json={"provider": "emergent", "resend_api_key": "", "from_email": "", "from_name": "", "reply_to": ""})


# Auth guard
class TestAuthGuard:
    def test_get_noauth(self):
        assert requests.get(f"{API}/admin/email").status_code in (401, 403)

    def test_post_noauth(self):
        assert requests.post(f"{API}/admin/email", json={"provider": "emergent"}).status_code in (401, 403)

    def test_test_noauth(self):
        assert requests.post(f"{API}/admin/email/test", json={"to": "delivered@resend.dev"}).status_code in (401, 403)

    def test_test_invalid_email_422(self, h):
        assert requests.post(f"{API}/admin/email/test", headers=h, json={"to": "nao-e-email"}).status_code == 422


# Resend config validation, masking, key swap
class TestResendFlow:
    def test_invalid_provider(self, h):
        assert requests.post(f"{API}/admin/email", headers=h, json={"provider": "x"}).status_code == 400

    def test_resend_without_key(self, h):
        # clear first
        requests.post(f"{API}/admin/email", headers=h, json={"provider": "emergent", "resend_api_key": ""})
        r = requests.post(f"{API}/admin/email", headers=h, json={"provider": "resend", "resend_api_key": "", "from_email": "ingressos@exemplo.com.br"})
        assert r.status_code == 400
        assert "chave API do Resend" in r.json()["detail"]

    def test_resend_invalid_from(self, h):
        r = requests.post(f"{API}/admin/email", headers=h, json={"provider": "resend", "resend_api_key": FAKE_KEY, "from_email": "invalido"})
        assert r.status_code == 400
        assert "remetente" in r.json()["detail"]

    def test_resend_save_and_mask(self, h):
        r = requests.post(f"{API}/admin/email", headers=h, json={"provider": "resend", "resend_api_key": FAKE_KEY, "from_email": "ingressos@exemplo.com.br", "from_name": "TEST_Nome"})
        assert r.status_code == 200 and r.json()["ok"] is True
        g = requests.get(f"{API}/admin/email", headers=h)
        assert g.status_code == 200
        d = g.json()
        assert d["provider"] == "resend" and d["has_key"] is True
        assert "•" in d["resend_api_key_masked"]
        assert FAKE_KEY not in g.text
        assert d["from_email"] == "ingressos@exemplo.com.br"
        assert d["from_name"] == "TEST_Nome"

    def test_fake_key_send_fails(self, h):
        r = requests.post(f"{API}/admin/email/test", headers=h, json={"to": "delivered@resend.dev"}, timeout=30)
        assert r.status_code == 400, r.text
        det = r.json()["detail"]
        assert "Resend send failed" in det and ("401" in det or "403" in det or "400" in det), det
        assert FAKE_KEY not in det

    def test_masked_key_resave_keeps_key(self, h):
        masked = requests.get(f"{API}/admin/email", headers=h).json()["resend_api_key_masked"]
        r = requests.post(f"{API}/admin/email", headers=h, json={"provider": "resend", "resend_api_key": masked, "from_email": "ingressos@exemplo.com.br"})
        assert r.status_code == 200
        d = requests.get(f"{API}/admin/email", headers=h).json()
        assert d["resend_api_key_masked"] == masked and d["has_key"]
        t = requests.post(f"{API}/admin/email/test", headers=h, json={"to": "delivered@resend.dev"}, timeout=30)
        assert t.status_code == 400 and "Resend send failed" in t.json()["detail"]

    def test_back_to_emergent_send_ok(self, h):
        r = requests.post(f"{API}/admin/email", headers=h, json={"provider": "emergent", "resend_api_key": "", "from_email": "", "from_name": "", "reply_to": ""})
        assert r.status_code == 200
        d = requests.get(f"{API}/admin/email", headers=h).json()
        assert d["provider"] == "emergent"
        t = requests.post(f"{API}/admin/email/test", headers=h, json={"to": "delivered@resend.dev"}, timeout=40)
        assert t.status_code == 200, t.text
        j = t.json()
        assert j["ok"] is True and j["via"] == "chave provisória" and j["id"]


# Regression: other settings + order confirmation email
class TestRegression:
    @pytest.mark.parametrize("path", ["/admin/payment", "/admin/telegram", "/admin/home"])
    def test_settings_get(self, h, path):
        r = requests.get(f"{API}{path}", headers=h)
        assert r.status_code == 200, f"{path} {r.status_code}"

    def test_order_email_sent(self, h):
        payload = {
            "event_slug": "rio-carnaval-2027", "event_title": "TEST_Rio Carnaval 2027", "venue": "Sambódromo",
            "poster": "https://example.com/p.jpg", "session_label": "Sábado, 13 de Fevereiro de 2027",
            "sector_name": "TEST_Setor", "qty": 1, "subtotal": 100.0, "service_fee": 10.0, "total": 110.0,
            "customer_name": "TEST_Cliente", "customer_email": "delivered@resend.dev",
        }
        r = requests.post(f"{API}/orders", json=payload, headers={"X-Guest-Id": "TEST_guest_email_cfg"})
        assert r.status_code in (200, 201), r.text
        oid = r.json()["id"]
        try:
            sent = None
            for _ in range(10):
                time.sleep(2)
                o = requests.get(f"{API}/admin/orders/{oid}", headers=h).json()
                o = o.get("order", o)
                sent = o.get("email_sent_id")
                if sent:
                    break
            assert sent, f"email_sent_id empty: {o.get('email_error')}"
        finally:
            d = requests.delete(f"{API}/admin/orders/{oid}", headers=h)
            assert d.status_code == 200
            assert requests.get(f"{API}/admin/orders/{oid}", headers=h).status_code == 404
