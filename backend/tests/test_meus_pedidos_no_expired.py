# Meus Pedidos: expired orders still shown as pending in UI; backend keeps 'expired'
import os, json, requests
from datetime import datetime, timedelta, timezone
from pymongo import MongoClient

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL').rstrip('/')
GUEST = 'g_qa20'
H = {'X-Guest-Id': GUEST}

PAYLOAD = dict(customer_email='delivered@resend.dev', event_slug='alanis-morissette', event_title='ALANIS MORISSETTE',
               venue='Nubank Parque', poster='/x.jpg', session_label='s', sector_name='Pista - Inteira', qty=2, half=0,
               subtotal=1548, service_fee=0, insurance_amount=0, total=1548, with_insurance=False,
               items=[{'sector': 'Pista', 'ticket': 'Inteira', 'unit': 774, 'fee': 0, 'qty': 2, 'day': 'd'}])


def test_setup_orders():
    r1 = requests.post(f"{BASE_URL}/api/orders", json=PAYLOAD, headers=H)
    assert r1.status_code in (200, 201), r1.text
    o1 = r1.json()
    r2 = requests.post(f"{BASE_URL}/api/orders", json=PAYLOAD, headers=H)
    assert r2.status_code in (200, 201), r2.text
    o2 = r2.json()
    rp = requests.post(f"{BASE_URL}/api/orders/{o2['id']}/pay?method=pix", headers=H)
    assert rp.status_code == 200, rp.text
    db = MongoClient('mongodb://localhost:27017')['donas_rock']
    past = (datetime.now(timezone.utc) - timedelta(hours=1)).isoformat()
    res = db.orders.update_one({'id': o1['id']}, {'$set': {'expires_at': past, 'status': 'pending'}})
    assert res.modified_count == 1
    lst = requests.get(f"{BASE_URL}/api/orders", headers=H).json()
    m = {o['id']: o for o in lst}
    assert m[o1['id']]['status'] == 'expired'
    assert m[o2['id']]['status'] == 'paid'
    with open('/tmp/qa20_ids.json', 'w') as f:
        json.dump({'expired': o1['id'], 'paid': o2['id']}, f)
