# PIX gerado / PIX copiado admin stats must be "sticky" (once ever reached, stays counted; once per order)
import os
import time
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/") + "/api"

BODY = {
    "event_slug": "camarote-allegria", "event_title": "TEST_Rio Carnaval 2027", "event_subtitle": "Magia Sem Fim",
    "venue": "Cidade do Rock", "poster": "https://example.com/p.jpg", "session_label": "06/02/2027",
    "sector_name": "Camarote Allegria", "qty": 1, "half": 0, "with_insurance": False,
    "subtotal": 2140, "service_fee": 321, "insurance_amount": 0,
    "customer_name": "TEST_QA Sticky", "customer_email": "delivered@resend.dev",
    "billing": {"fullName": "TEST_QA Sticky", "cpf": "11111111111", "email": "delivered@resend.dev"},
}


@pytest.fixture(scope="module")
def admin():
    r = requests.post(f"{BASE_URL}/admin/login", json={"username": "donas", "password": "Seinao10@@"})
    if r.status_code != 200:
        pytest.skip("admin login failed")
    t = r.json()
    s = requests.Session()
    s.headers["Authorization"] = "Bearer " + (t.get("token") or t.get("access_token"))
    return s


@pytest.fixture(scope="module")
def created(admin):
    ids = []
    yield ids
    for oid in ids:
        admin.delete(f"{BASE_URL}/admin/orders/{oid}")


def make_order(created, total):
    gid = str(uuid.uuid4())
    body = dict(BODY, total=total)
    r = requests.post(f"{BASE_URL}/orders", json=body, headers={"X-Guest-Id": gid})
    assert r.status_code in (200, 201), r.text
    o = r.json()
    created.append(o["id"])
    return o["id"], gid, float(o["total"])


def stage(oid, gid, st):
    r = requests.post(f"{BASE_URL}/orders/{oid}/stage", json={"stage": st}, headers={"X-Guest-Id": gid})
    assert r.status_code == 200, r.text
    time.sleep(1.5)  # stage update runs in background task


def stats(admin):
    r = admin.get(f"{BASE_URL}/admin/stats")
    assert r.status_code == 200
    return r.json()


def delta(s, base):
    return {k: round(s[k] - base[k], 2) for k in
            ["pix_generated_count", "pix_generated_total", "pix_copied_count", "pix_copied_total"]}


def admin_order(admin, oid, **params):
    r = admin.get(f"{BASE_URL}/admin/orders", params=params)
    assert r.status_code == 200
    data = r.json()
    if isinstance(data, dict):
        data = data.get("orders") or data.get("items") or []
    return [x for x in data if x["id"] == oid]


def test_single_order_sticky_flow(admin, created):
    base = stats(admin)
    oid, gid, total = make_order(created, 1234.56)
    d = delta(stats(admin), base)
    assert d == {"pix_generated_count": 0, "pix_generated_total": 0, "pix_copied_count": 0, "pix_copied_total": 0}

    stage(oid, gid, "pix_generated")
    d = delta(stats(admin), base)
    assert d["pix_generated_count"] == 1 and d["pix_generated_total"] == total
    assert d["pix_copied_count"] == 0 and d["pix_copied_total"] == 0

    stage(oid, gid, "pix_copied")
    d = delta(stats(admin), base)
    assert d["pix_generated_count"] == 1 and d["pix_generated_total"] == total
    assert d["pix_copied_count"] == 1 and d["pix_copied_total"] == total

    stage(oid, gid, "pix_generated")
    d = delta(stats(admin), base)
    assert d["pix_generated_count"] == 1 and d["pix_generated_total"] == total
    assert d["pix_copied_count"] == 1 and d["pix_copied_total"] == total, f"copied dropped after regenerate: {d}"

    # Admin orders: latest stage + ui_status filters
    rows = admin_order(admin, oid)
    assert rows and rows[0]["payment_stage"] == "pix_generated"
    assert admin_order(admin, oid, ui_status="gerado")
    assert not admin_order(admin, oid, ui_status="copiado")

    # Repeated copy/generate → still once
    for _ in range(3):
        stage(oid, gid, "pix_copied")
    for _ in range(3):
        stage(oid, gid, "pix_generated")
    for _ in range(2):
        stage(oid, gid, "pix_copied")
        stage(oid, gid, "pix_generated")
    d = delta(stats(admin), base)
    assert d == {"pix_generated_count": 1, "pix_generated_total": total,
                 "pix_copied_count": 1, "pix_copied_total": total}, d
    assert admin_order(admin, oid)[0]["payment_stage"] == "pix_generated"


def test_two_orders_no_double_count(admin, created):
    base = stats(admin)
    a, ga, ta = make_order(created, 1000.10)
    b, gb, tb = make_order(created, 500.25)
    stage(a, ga, "pix_generated")
    stage(a, ga, "pix_copied")
    stage(a, ga, "pix_generated")
    stage(b, gb, "pix_generated")
    d = delta(stats(admin), base)
    assert d["pix_copied_count"] == 1 and d["pix_copied_total"] == ta
    assert d["pix_generated_count"] == 2 and d["pix_generated_total"] == round(ta + tb, 2)


def test_copied_then_other_stage_still_counted(admin, created):
    # Copied then switched to card → still counted in copied (history-based)
    base = stats(admin)
    oid, gid, total = make_order(created, 300.0)
    stage(oid, gid, "pix_generated")
    stage(oid, gid, "pix_copied")
    stage(oid, gid, "card_processing")
    d = delta(stats(admin), base)
    assert d["pix_copied_count"] == 1 and d["pix_generated_count"] == 1
    assert admin_order(admin, oid)[0]["payment_stage"] == "card_processing"
