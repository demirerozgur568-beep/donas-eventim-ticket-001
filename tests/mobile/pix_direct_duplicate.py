# Regression: opening /pix directly (no dr_order_backend_id) must create at most ONE order, even after reload / reopen
import asyncio, json, re, sys, os
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(__file__))
from mobile_full_audit import DEVICES, BASE, OUT
CART = {"items": [{"venueSlug": "camarote-alanis", "venue": "Nubank Parque", "eventTitle": "ALANIS MORISSETTE", "poster": "/alanis/mapa.jpg", "day": "Quinta-feira, 18/11/2027 | 20:30", "sector": "Pista", "ticket": "Inteira", "unit": 500, "fee": 0, "qty": 1, "ticketId": "alanis-pista-inteira"}], "savedAt": 1}
PERSONAL = {"firstName": "TEST_PixDirect", "lastName": "Galaxy", "fullName": "TEST_PixDirect Galaxy", "email": "delivered@resend.dev", "cpf": "529.982.247-25"}

async def main():
    async with async_playwright() as pw:
        br = await pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
        ctx = await br.new_context(is_mobile=True, has_touch=True, **DEVICES["GalaxyS21"])
        await ctx.add_init_script("(()=>{if(!sessionStorage.getItem('s')){localStorage.setItem('dr_cart',%s);localStorage.setItem('dr_personal',%s);sessionStorage.setItem('s','1')}})()" % (json.dumps(json.dumps(CART)), json.dumps(json.dumps(PERSONAL))))
        p = await ctx.new_page(); posts = []
        p.on("request", lambda q: posts.append(q.url) if q.method == "POST" and q.url.rstrip("/").endswith("/api/orders") else None)
        await p.goto(BASE + "/pix", wait_until="load"); await p.wait_for_timeout(8000)
        print("after 1st open:", len(posts))
        await p.reload(wait_until="load"); await p.wait_for_timeout(7000)
        print("after reload:", len(posts))
        await p.goto(BASE + "/pagamento-cartao", wait_until="load"); await p.wait_for_timeout(3000)
        await p.goto(BASE + "/pix", wait_until="load"); await p.wait_for_timeout(7000)
        print("after reopen via /pagamento-cartao:", len(posts))
        ids = await p.evaluate("localStorage.getItem('dr_order_backend_id')")
        print("ORDER_ID", ids, "RESULT", "PASS" if len(posts) <= 1 else "FAIL duplicate orders")
        await p.screenshot(path=f"{OUT}/pixdirect_galaxy.jpg", quality=40, type="jpeg")
        await br.close()

if __name__ == "__main__":
    asyncio.run(main())
