# Multi-camarote cart: backend order creation + per-ticket venue in ticket email
import os
import re
import sys
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
UI_ORDER_ID = os.environ.get("UI_MULTI_ORDER_ID")  # order created by the browser E2E (optional)

LC = "Camarote Lounge Carioca — Sapucaí"
AL = "Camarote Allegria — Sapucaí"


def multi_payload():
    items = [
        {"sector": "Setor 07 · Lugar livre", "ticket": "Lote 1", "unit": 350, "qty": 1, "venue": LC,
         "day": "Ensaios Técnicos | Lounge Carioca | 30/01 (Sábado)"},
        {"sector": "Setor 11 · Lugar livre", "ticket": "Feminino | Lote 2", "unit": 1240, "qty": 1, "venue": AL,
         "day": "Camarote Allegria | 30/01/2027 | Sábado"},
    ]
    return {
        "event_slug": "multi-camarote", "event_title": "Rio Carnaval 2027", "event_subtitle": "Magia Sem Fim",
        "venue": f"{LC} + {AL}", "poster": "/rir-images/slide-1.jpg",
        "session_label": ", ".join(i["day"] for i in items),
        "sector_name": " | ".join(f"{i['venue']} · {i['sector']} - {i['ticket']}" for i in items),
        "qty": 2, "half": 0, "with_insurance": False, "subtotal": 1590, "service_fee": 0,
        "insurance_amount": 0, "total": 1590, "items": items, "customer_name": "TEST_Multi Buyer",
    }


@pytest.fixture(scope="module")
def admin_headers():
    r = requests.post(f"{BASE_URL}/api/admin/login", json={"username": "donas", "password": "Seinao10@@"})
    if r.status_code != 200:
        pytest.skip("admin login failed")
    return {"Authorization": f"Bearer {r.json()['token']}"}


@pytest.fixture(scope="module")
def created_ids(admin_headers):
    ids = []
    yield ids
    for oid in ids:
        requests.delete(f"{BASE_URL}/api/admin/orders/{oid}", headers=admin_headers)


class TestMultiCamaroteOrder:
    def test_create_multi_order_and_persist(self, admin_headers, created_ids):
        r = requests.post(f"{BASE_URL}/api/orders", json=multi_payload(), headers={"X-Guest-Id": "g_TEST_multi"})
        assert r.status_code == 200, r.text
        o = r.json()
        created_ids.append(o["id"])
        assert "_id" not in o
        assert o["event_slug"] == "multi-camarote"
        assert o["venue"] == f"{LC} + {AL}"
        assert o["total"] == 1590 and o["qty"] == 2
        g = requests.get(f"{BASE_URL}/api/admin/orders/{o['id']}", headers=admin_headers)
        assert g.status_code == 200
        d = g.json()
        d = d.get("order", d)
        assert [i["venue"] for i in d["items"]] == [LC, AL]
        assert d["items"][1]["day"].startswith("Camarote Allegria")

    def test_ui_created_order_fields(self, admin_headers):
        if not UI_ORDER_ID:
            pytest.skip("no UI order id")
        g = requests.get(f"{BASE_URL}/api/admin/orders/{UI_ORDER_ID}", headers=admin_headers)
        assert g.status_code == 200
        d = g.json()
        d = d.get("order", d)
        assert d["event_slug"] == "multi-camarote"
        assert d["venue"] == f"{LC} + {AL}"
        assert d["subtotal"] == 1590 and d["total"] == 1590 and d["qty"] == 2
        assert LC in d["sector_name"] and AL in d["sector_name"]
        assert {i["venue"] for i in d["items"]} == {LC, AL}
        assert all(i.get("day") for i in d["items"])


class TestTicketEmailPerVenue:
    def test_each_card_has_own_venue(self):
        sys.path.insert(0, "/app/backend")
        from dotenv import load_dotenv
        load_dotenv("/app/backend/.env")
        import email_service
        order = multi_payload()
        order.update({"id": "TEST_x", "order_number": "TEST1", "created_at": "2026-12-05T10:00:00+00:00",
                      "billing": {"firstName": "TEST", "lastName": "Buyer", "cpf": "529.982.247-25"}})
        res = email_service._build_tickets_html(order)
        html = res[0] if isinstance(res, tuple) else res
        # The combined "A + B" order-level venue must not be printed on cards
        assert f"{LC} + {AL}" not in html
        assert html.count(LC) >= 1 and html.count(AL) >= 1
        # Card 1 (Lounge) appears before card 2 (Allegria)
        assert html.index(LC) < html.index(AL)

    def test_legacy_order_fallback_venue(self):
        sys.path.insert(0, "/app/backend")
        import email_service
        order = multi_payload()
        order["venue"] = "Legacy Venue X"
        order["items"] = [{k: v for k, v in i.items() if k != "venue"} for i in order["items"]]
        order.update({"created_at": "2026-12-05T10:00:00+00:00", "billing": {}})
        res = email_service._build_tickets_html(order)
        html = res[0] if isinstance(res, tuple) else res
        assert html.count("Legacy Venue X") >= 2
