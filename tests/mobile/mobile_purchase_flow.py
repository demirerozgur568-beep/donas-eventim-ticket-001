# Mobile end-to-end purchase flow (iOS / Android emulation): home -> alanis -> ingressos -> funnel -> pix -> meus-pedidos
import asyncio, json, os, sys, re
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(__file__))
from mobile_full_audit import DEVICES, BASE, OUT

SECTORS = ["Pista Premium", "Hot Seat Leste", "Hot Seat Oeste", "Cadeira Inferior", "Pista", "Cadeira Superior"]
R = {}

def log(k, ok, det=""):
    R[k] = ("PASS" if ok else "FAIL") + (" " + str(det) if det else "")
    print(("PASS " if ok else "FAIL ") + k, det)

async def shot(p, dn, name):
    await p.screenshot(path=f"{OUT}/flow_{dn}_{name}.jpg", quality=40, type="jpeg")

async def wait_path(p, path, t=20000):
    try:
        await p.wait_for_url(re.compile(re.escape(BASE + path) + r"($|\?|#)"), timeout=t); await p.wait_for_timeout(2500); return True
    except Exception:
        return False

async def run(br, dn):
    ctx = await br.new_context(is_mobile=True, has_touch=True, locale="pt-BR", **DEVICES[dn])
    p = await ctx.new_page()
    posts, errs = [], []
    p.on("request", lambda q: posts.append(q.url) if q.method == "POST" and re.search(r"/api/orders/?$", q.url) else None)
    p.on("pageerror", lambda e: errs.append(str(e)[:120]))
    vh = DEVICES[dn]["viewport"]["height"]
    try:
        await p.goto(BASE + "/", wait_until="load"); await p.wait_for_timeout(3500)
        fr = p.frame_locator("iframe").first
        await fr.get_by_text("ALANIS MORISSETTE", exact=True).first.tap(timeout=8000)
        log(f"{dn} home->alanis tap", await wait_path(p, "/event/alanis-morissette"), p.url[-40:])
        fr = p.frame_locator("iframe").first
        info = await fr.locator("body").evaluate("""(b) => { const d = b.ownerDocument; const names = %s; const out = {cards: []};
          const btn = d.getElementById('alanis-buy'); const hint = d.getElementById('alanis-hint');
          out.sub = (d.querySelector('.alx-sub') || {}).innerText; out.hint = hint && hint.innerText;
          const sec = btn ? (btn.closest('section') || btn.parentElement.parentElement) : null; const txt = sec ? sec.innerText : '';
          out.hasPrice = /R\\$|Inteira|Meia/i.test(txt);
          names.forEach(n => { const card = [...d.querySelectorAll('[data-testid^=alanis-sector-]')].find(e => e.getAttribute('data-name') === n); if (card) { const r = card.getBoundingClientRect(); out.cards.push(n + ' x' + Math.round(r.left) + ' w' + Math.round(r.width) + ' h' + Math.round(r.height) + (/R\\$|Inteira|Meia/i.test(card.innerText) ? ' PRICE!' : '')); } else out.cards.push(n + ' MISSING'); });
          if (btn) { const r = btn.getBoundingClientRect(); const cs = getComputedStyle(btn.parentElement); out.btn = Math.round(r.width) + 'x' + Math.round(r.height) + ' pos:' + cs.position; }
          return out; }""" % json.dumps(SECTORS))
        log(f"{dn} alanis subtitle", info.get("sub") == "Quinta-feira, 18/11/2027 | 20:30 • Nubank Parque", info.get("sub"))
        log(f"{dn} alanis hint", info.get("hint") == "Escolha um ambiente para ver valores e disponibilidade", info.get("hint"))
        log(f"{dn} alanis 6 cards no price", (not info.get("hasPrice")) and not any("MISSING" in c or "PRICE" in c for c in info["cards"]), info["cards"])
        await fr.locator("#alanis-buy").scroll_into_view_if_needed(); await p.wait_for_timeout(500); await shot(p, dn, "1_alanis_cards")
        log(f"{dn} alanis buy btn size", True, info.get("btn"))
        await fr.locator("#alanis-buy").tap()
        log(f"{dn} alanis buy -> ingressos", await wait_path(p, "/event/alanis-morissette/ingressos"), p.url[-40:])
        await p.locator('[data-testid^="toggle-"]').first.tap(); await p.wait_for_timeout(600)
        inc = p.locator('[data-testid^="inc-"]:visible').first
        await inc.tap(); await inc.tap(); await p.wait_for_timeout(700)
        bar = p.locator('[data-testid="global-cart-bar"]')
        bv = await bar.is_visible()
        qty = await p.locator('[data-testid="global-cart-qty"]').inner_text() if bv else None
        cb = await p.locator('[data-testid="global-cart-continue"]').bounding_box() if bv else None
        bb = await bar.bounding_box() if bv else None
        tot = await p.locator('[data-testid="global-cart-total"]').inner_text() if bv else None
        log(f"{dn} cartbar after +2", bv and "2" in (qty or ""), f"qty={qty} total={tot} item={await inc.get_attribute('data-testid')} bar={bb and (round(bb['y']), round(bb['height']))} continue={cb and (round(cb['width']), round(cb['height']))}")
        await shot(p, dn, "2_cartbar")
        await p.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)"); await p.wait_for_timeout(500)
        cover = await p.evaluate("""() => { const bar = document.querySelector('[data-testid=global-cart-bar]').getBoundingClientRect(); const pg = document.querySelector('[data-testid=alanis-tickets-page]'); const kids = [...pg.querySelectorAll('section, footer, p, a, button')].filter(e => !e.closest('[data-testid=global-cart-bar]')); const last = kids.map(e => e.getBoundingClientRect()).filter(r => r.height > 0).sort((a, b) => b.bottom - a.bottom)[0]; return {barTop: Math.round(bar.top), lastBottom: last ? Math.round(last.bottom) : null}; }""")
        log(f"{dn} cartbar not covering last content", cover["lastBottom"] is None or cover["lastBottom"] <= cover["barTop"] + 2, cover)
        await shot(p, dn, "3_ingressos_bottom")
        await p.locator('[data-testid="global-cart-continue"]').tap()
        log(f"{dn} cartbar continue -> checkout", await wait_path(p, "/checkout"), p.url[-30:])
        await shot(p, dn, "4_checkout")
        fr = p.frame_locator("iframe").first
        await fr.get_by_text(re.compile("^N[aã]o, com certeza irei")).first.tap(); await p.wait_for_timeout(500)
        await fr.locator('[data-testid="cta-continuar-checkout"]').tap()
        log(f"{dn} checkout -> pagamento", await wait_path(p, "/pagamento"))
        await fr.locator('[data-testid="cta-eu-aceito"]').tap()
        log(f"{dn} pagamento -> identificacao", await wait_path(p, "/identificacao"))
        await shot(p, dn, "5_identificacao")
        await fr.locator(".delivery-select").first.tap()
        log(f"{dn} identificacao -> dados", await wait_path(p, "/dados"))
        fr = p.frame_locator("iframe").first
        for sel, val in [("#firstName", "TEST_Mobile"), ("#lastName", dn), ("#email", "delivered@resend.dev"), ("#cpf", "52998224725"), ("#dob", "10101990"), ("#zipcode", "01310100")]:
            await fr.locator(sel).tap(); await fr.locator(sel).press_sequentially(val, delay=25)
        await p.wait_for_timeout(4000)
        addr = await fr.locator("body").evaluate("b => ['province','city','neighborhood','street'].map(i => b.ownerDocument.getElementById(i).value)")
        log(f"{dn} ViaCEP autofill", all(addr), addr)
        await fr.locator("#number").tap(); await fr.locator("#number").press_sequentially("1000", delay=25)
        await p.wait_for_timeout(600)
        dis = await fr.locator("#createAddress").evaluate("e => e.hasAttribute('disabled') || e.classList.contains('dr-disabled')")
        await shot(p, dn, "6_dados")
        log(f"{dn} dados continuar enabled", not dis)
        await fr.locator("#createAddress").tap()
        log(f"{dn} dados -> pagamento-final", await wait_path(p, "/pagamento-final"))
        await shot(p, dn, "7_pagamento_final")
        n0 = len(posts)
        await fr.locator("#confirmCheckout").tap()
        ok = await wait_path(p, "/pagamento-cartao", 30000)
        log(f"{dn} confirme a reserva -> pagamento-cartao", ok, f"POST /api/orders so far={len(posts)} (+{len(posts)-n0})")
        await shot(p, dn, "8_pagamento_cartao")
        fr = p.frame_locator("iframe").first
        await fr.locator("li", has=fr.locator("h2", has_text=re.compile("pix", re.I))).first.tap()
        ok = await wait_path(p, "/pix", 20000); await p.wait_for_timeout(6000)
        num = await fr.locator("#dr-order-id").inner_text() if ok else None
        total = await fr.locator("#dr-total-pix").inner_text() if ok else None
        log(f"{dn} pix opened", ok and total and total != "R$ 0,00", f"order={num} total={total}")
        await shot(p, dn, "9_pix")
        st = await p.evaluate("() => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('dr_')).map(k => [k, localStorage.getItem(k)]))")
        await p.reload(wait_until="load"); await p.wait_for_timeout(6000)
        log(f"{dn} total POST /api/orders after pix+reload (expect 1)", len(posts) == 1, len(posts))
        await p.goto(BASE + "/meus-pedidos", wait_until="load"); await p.wait_for_timeout(5000)
        fr = p.frame_locator("iframe").first
        body = await fr.locator("body").inner_text()
        onum = (num or "").strip("#")
        log(f"{dn} meus-pedidos lists order", bool(onum) and onum in body, onum)
        await shot(p, dn, "10_meus_pedidos")
        log(f"{dn} pageerrors", not errs, errs[:3])
        return st
    except Exception as ex:
        log(f"{dn} EXCEPTION", False, str(ex)[:300]); await shot(p, dn, "zz_exception"); return None
    finally:
        await ctx.close()

async def main():
    devs = sys.argv[1].split(",")
    async with async_playwright() as pw:
        br = await pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
        for dn in devs:
            st = await run(br, dn)
            if st:
                json.dump(st, open(f"{OUT}/state_{dn}.json", "w"))
                print("ORDER_ID", dn, st.get("dr_order_backend_id"))
        await br.close()
    json.dump(R, open(f"{OUT}/flow_{'_'.join(devs)}.json", "w"), ensure_ascii=False, indent=1)

if __name__ == "__main__":
    asyncio.run(main())
