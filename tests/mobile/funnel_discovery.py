# Discovery of CTAs / form fields on funnel pages (no clicks, no orders created)
import asyncio, json, os
from playwright.async_api import async_playwright
BASE = open("/app/frontend/.env").read().split("REACT_APP_BACKEND_URL=")[1].split()[0]
UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1"
CART = {"items": [{"venueSlug": "camarote-alanis", "venue": "Nubank Parque", "eventTitle": "ALANIS MORISSETTE", "poster": "/alanis/mapa.jpg", "day": "Quinta-feira, 18/11/2027", "sector": "Pista Premium", "ticket": "Inteira", "unit": 1294, "fee": 0, "qty": 1, "ticketId": "x"}], "savedAt": 1}
JS = """() => { const d = document.querySelector('iframe').contentDocument; const w = d.defaultView;
 const out = []; d.querySelectorAll('button,a,[role=button],input,select,label[for]').forEach(el => { const r = el.getBoundingClientRect(); if (!r.width || !r.height) return; const cs = w.getComputedStyle(el); if (cs.display==='none'||cs.visibility==='hidden') return;
  const t = (el.innerText || el.value || el.placeholder || el.getAttribute('aria-label') || '').trim().replace(/\\s+/g,' ').slice(0,35);
  out.push(`${el.tagName}#${el.id||''}.${String(el.className).slice(0,25)}[${el.name||el.type||''}] "${t}" ${Math.round(r.width)}x${Math.round(r.height)} y${Math.round(r.top+w.scrollY)}`); });
 return out.filter(x => !/mobile-menu|footer|Política|Termos|Suporte|Acessib|Minhas|Perfil/.test(x)).slice(0,40); }"""
async def main():
    async with async_playwright() as pw:
        br = await pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
        ctx = await br.new_context(viewport={"width": 390, "height": 844}, user_agent=UA, is_mobile=True, has_touch=True)
        await ctx.add_init_script(f"localStorage.setItem('dr_cart', {json.dumps(json.dumps(CART))});")
        p = await ctx.new_page()
        for r in ["/checkout", "/pagamento", "/identificacao", "/dados", "/pagamento-final", "/pagamento-cartao"]:
            await p.goto(BASE + r, wait_until="load"); await p.wait_for_timeout(3000)
            print("==", r, p.url[-30:]); print("\n".join(await p.evaluate(JS)))
        await br.close()
asyncio.run(main())
