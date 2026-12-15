import time
import uuid
import requests

BASE = open('/app/frontend/.env').read().split('REACT_APP_BACKEND_URL=')[1].split()[0] + '/api'
res = []


def check(name, ok, info=''):
    res.append(ok)
    print(('PASS' if ok else 'FAIL'), name, info)


r = requests.get(f'{BASE}/')
check('root', r.status_code == 200, r.text[:100])

r = requests.get(f'{BASE}/events')
check('events', r.status_code == 200 and len(r.json()) == 32, f'count={len(r.json()) if r.ok else r.status_code}')
ev = r.json()[0]

r = requests.post(f'{BASE}/admin/login', json={'username': 'donas', 'password': 'Seinao10@@'})
tok = r.json().get('token') if r.ok else None
check('admin login', bool(tok), str(r.status_code))
r = requests.post(f'{BASE}/admin/login', json={'username': 'donas', 'password': 'wrong'})
check('admin login bad -> 401', r.status_code == 401)
H = {'Authorization': f'Bearer {tok}'}
r = requests.get(f'{BASE}/admin/stats', headers=H)
check('admin stats', r.status_code == 200, r.text[:150])
r = requests.get(f'{BASE}/admin/stats')
check('admin stats unauth', r.status_code in (401, 403), str(r.status_code))

gid = 'TEST_' + uuid.uuid4().hex[:10]
GH = {'X-Guest-Id': gid}
body = {
    'event_slug': ev['slug'], 'event_title': 'TEST_' + ev.get('title', 'Evento'), 'venue': 'Sambódromo',
    'poster': ev.get('poster', 'x'), 'session_label': 'Sáb, 20 Fev', 'sector_name': 'Pista', 'qty': 2,
    'subtotal': 400.0, 'service_fee': 40.0, 'total': 440.0,
    'customer_name': 'Marcelo Cadima', 'customer_email': 'delivered@resend.dev',
}
r = requests.post(f'{BASE}/orders', json=body, headers=GH)
check('create order', r.status_code == 200, r.text[:200])
oid = r.json()['id']
sent = None
for _ in range(10):
    time.sleep(2)
    a = requests.get(f'{BASE}/admin/orders/{oid}', headers=H)
    d = a.json() if a.ok else {}
    if d.get('email_sent_id') or d.get('email_error'):
        sent = d
        break
check('reservation email sent', bool(sent and sent.get('email_sent_id')),
      f"id={sent and sent.get('email_sent_id')} err={sent and sent.get('email_error')}")

r = requests.get(f'{BASE}/qr/ABC123XYZ.png')
check('qr png', r.status_code == 200 and r.content[:8] == b'\x89PNG\r\n\x1a\n', r.headers.get('content-type', ''))

r = requests.get(f'{BASE}/orders', headers=GH)
check('GET orders', r.status_code == 200 and any(o['id'] == oid for o in r.json()), str(r.status_code))
r = requests.get(f'{BASE}/profile', headers=GH)
check('GET profile', r.status_code == 200, r.text[:100])
r = requests.get(f'{BASE}/orders/{oid}', headers=GH)
check('GET order by id', r.status_code == 200)

r = requests.delete(f'{BASE}/admin/orders/{oid}', headers=H)
check('cleanup order', r.status_code == 200, str(r.status_code))
print(sum(res), '/', len(res))
