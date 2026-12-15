"""
Tests for the per-item convenience-fee bug fix in the ticket email.

Bug: every ticket card in the ticket email showed the SAME convenience fee
(service_fee / qty, the order average) regardless of the individual ticket
price. Fix: each ticket card now uses its own item['fee'].

Covers:
  * _build_tickets_html renders the correct per-item fee + unit price (in-process)
  * legacy fallback (no `items`) still uses the average (preserved behaviour)
  * no 'ticketmaster' leaks into the template
  * POST /api/orders persists `items` with per-item fee (HTTP)
  * light regression: /api/, /api/events(32), /api/venues(8), admin login, qr png
  * end-to-end real send of the ticket email to delivered@resend.dev
"""
import os
import re
import sys
import asyncio
import requests
import pytest

from dotenv import load_dotenv
# Load backend env (APP_PUBLIC_URL, MONGO_URL, EMERGENT_EMAIL_KEY, etc.) and
# frontend env (REACT_APP_BACKEND_URL) without printing any secrets.
load_dotenv("/app/backend/.env")
load_dotenv("/app/frontend/.env")

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
BACKEND_DIR = "/app/backend"
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

ADMIN_USER = "donas"
ADMIN_PASS = "Seinao10@@"
TEST_EMAIL = "delivered@resend.dev"

# 4 differing lots: (unit, fee) -> all fees differ from the order-average
ITEMS = [
    {"sector": "Pista Premium", "ticket": "Inteira", "unit": 690.0, "fee": 138.0, "qty": 1,
     "venue": "Parque", "poster": "https://x/p.jpg", "day": ""},
    {"sector": "Setor Economico", "ticket": "Inteira", "unit": 345.0, "fee": 69.0, "qty": 1,
     "venue": "Parque", "poster": "https://x/p.jpg", "day": ""},
    {"sector": "Cadeira Inferior", "ticket": "Inteira", "unit": 590.0, "fee": 118.0, "qty": 1,
     "venue": "Parque", "poster": "https://x/p.jpg", "day": ""},
    {"sector": "Open Bar", "ticket": "Inteira", "unit": 1450.0, "fee": 138.0, "qty": 1,
     "venue": "Parque", "poster": "https://x/p.jpg", "day": ""},
]


# ---------------- in-process: _build_tickets_html ----------------
def _make_order():
    subtotal = sum(i["unit"] * i["qty"] for i in ITEMS)
    service_fee = sum(i["fee"] * i["qty"] for i in ITEMS)
    qty = sum(i["qty"] for i in ITEMS)
    return {
        "order_number": "TEST-0001",
        "event_title": "Sandy & Junior",
        "customer_name": "TEST Cliente",
        "customer_email": TEST_EMAIL,
        "venue": "Nubank Parque",
        "poster": "https://x/p.jpg",
        "session_label": "",
        "sector_name": "Pista Premium",
        "qty": qty,
        "subtotal": subtotal,
        "service_fee": service_fee,
        "total": subtotal + service_fee,
        "items": ITEMS,
        "billing": {"first_name": "TEST", "last_name": "Cliente", "cpf": "12345678900"},
        "created_at": "2026-12-01T10:00:00+00:00",
    }


def _fees_in_html(html):
    # Each card prints the fee as "R$ 138,00" etc. Collect all money tokens
    # that appear right after the 'Taxa' label. Simpler: find all R$ values
    # matching our known fees.
    return html


class TestBuildTicketsHtml:
    def test_per_item_fee_rendered(self):
        import email_service
        order = _make_order()
        html = email_service._build_tickets_html(order)
        assert isinstance(html, str)
        # Each expected fee string must be present
        for fee, label in [("69,00", "R$345"), ("118,00", "R$590")]:
            assert f"R$ {fee}" in html, f"Expected fee R$ {fee} ({label}) missing from ticket email"
        assert "R$ 138,00" in html, "Expected fee R$ 138,00 missing"
        # The buggy average would be service_fee/qty = 463/4 = 115.75 -> 'R$ 115,75'
        avg = order["service_fee"] / order["qty"]
        avg_str = f"{avg:.2f}".replace(".", ",")
        assert f"R$ {avg_str}" not in html, f"Average fee R$ {avg_str} leaked into cards (bug not fixed)"

    def test_per_item_unit_price_rendered(self):
        import email_service
        html = email_service._build_tickets_html(_make_order())
        for unit in ["690,00", "345,00", "590,00", "1.450,00"]:
            assert f"R$ {unit}" in html, f"Unit price R$ {unit} missing from ticket email"

    def test_fee_count_matches_each_card(self):
        import email_service
        html = email_service._build_tickets_html(_make_order())
        # 69 appears once (one 345 ticket), 118 once, 138 twice (690 & 1450)
        assert html.count("R$ 69,00") == 1
        assert html.count("R$ 118,00") == 1
        assert html.count("R$ 138,00") == 2

    def test_legacy_fallback_uses_average(self):
        import email_service
        order = _make_order()
        order.pop("items")  # legacy order: no items array
        html = email_service._build_tickets_html(order)
        avg = order["service_fee"] / order["qty"]
        avg_str = f"{avg:.2f}".replace(".", ",")
        assert f"R$ {avg_str}" in html, "Legacy fallback should use average fee"

    def test_no_ticketmaster_in_template(self):
        import email_service
        html = email_service._build_tickets_html(_make_order())
        assert "ticketmaster" not in html.lower(), "'ticketmaster' must not appear in ticket email"


# ---------------- HTTP regression + order persistence ----------------
@pytest.fixture(scope="module")
def http():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def admin_token(http):
    r = http.post(f"{BASE_URL}/api/admin/login",
                  json={"username": ADMIN_USER, "password": ADMIN_PASS})
    assert r.status_code == 200, f"admin login failed: {r.status_code} {r.text[:200]}"
    tok = r.json().get("token") or r.json().get("access_token")
    assert tok
    return tok


class TestRegression:
    def test_root(self, http):
        r = http.get(f"{BASE_URL}/api/")
        assert r.status_code == 200, r.text[:200]

    def test_events_count(self, http):
        r = http.get(f"{BASE_URL}/api/events")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 32, f"expected 32 events, got {len(data)}"

    def test_venues_count(self, http):
        r = http.get(f"{BASE_URL}/api/venues")
        assert r.status_code == 200
        data = r.json()
        assert len(data) == 8, f"expected 8 venues, got {len(data)}"

    def test_qr_png(self, http):
        r = http.get(f"{BASE_URL}/api/qr/ABC123.png")
        assert r.status_code == 200
        assert r.headers.get("content-type", "").startswith("image/")


class TestOrderPersistence:
    created_ids = []

    def test_create_order_persists_per_item_fee(self, http, admin_token):
        subtotal = sum(i["unit"] * i["qty"] for i in ITEMS)
        service_fee = sum(i["fee"] * i["qty"] for i in ITEMS)
        qty = sum(i["qty"] for i in ITEMS)
        payload = {
            "event_slug": "sandy-junior-nubank-parque",
            "event_title": "TEST Sandy & Junior",
            "venue": "Nubank Parque",
            "poster": "https://x/p.jpg",
            "session_label": "",
            "sector_name": "Pista Premium",
            "qty": qty,
            "subtotal": subtotal,
            "service_fee": service_fee,
            "insurance_amount": 0.0,
            "total": subtotal + service_fee,
            "customer_name": "TEST Cliente",
            "customer_email": TEST_EMAIL,
            "billing": {"first_name": "TEST", "last_name": "Cliente",
                        "cpf": "12345678900", "email": TEST_EMAIL},
            "items": ITEMS,
        }
        r = http.post(f"{BASE_URL}/api/orders", json=payload,
                      headers={"X-Guest-Id": "TEST_guest_feefix_001"})
        assert r.status_code == 200, f"create order failed: {r.status_code} {r.text[:300]}"
        order = r.json()
        oid = order["id"]
        TestOrderPersistence.created_ids.append((oid, admin_token))

        # GET via admin to verify persistence of items + per-item fees
        r2 = http.get(f"{BASE_URL}/api/admin/orders/{oid}",
                      headers={"Authorization": f"Bearer {admin_token}"})
        assert r2.status_code == 200, r2.text[:200]
        got = r2.json()
        items = got.get("items") or []
        assert len(items) == 4, f"expected 4 items persisted, got {len(items)}"
        fees = sorted(float(i["fee"]) for i in items)
        assert fees == [69.0, 118.0, 138.0, 138.0], f"per-item fees not persisted: {fees}"
        units = sorted(float(i["unit"]) for i in items)
        assert units == [345.0, 590.0, 690.0, 1450.0], f"per-item units not persisted: {units}"

    @classmethod
    def teardown_class(cls):
        for oid, tok in cls.created_ids:
            try:
                requests.delete(f"{BASE_URL}/api/admin/orders/{oid}",
                                headers={"Authorization": f"Bearer {tok}"}, timeout=15)
            except Exception:
                pass


# ---------------- end-to-end real send ----------------
class TestRealTicketEmailSend:
    def test_send_ticket_email_returns_id(self):
        import email_service
        order = _make_order()
        # pre-generate codes like the scheduler does
        order["_ticket_codes"] = email_service.generate_ticket_codes(order["qty"])
        msg_id = asyncio.get_event_loop().run_until_complete(
            email_service.send_ticket_email(order)
        )
        assert msg_id, f"ticket email send returned no id: {msg_id}"
        print(f"Ticket email sent, provider id={msg_id}")
