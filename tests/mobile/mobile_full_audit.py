# Mobile audit (iOS + Android emulation) of all public routes - iteration 6
import asyncio, json, os, sys
from playwright.async_api import async_playwright

BASE = os.environ.get("BASE_URL") or open("/app/frontend/.env").read().split("REACT_APP_BACKEND_URL=")[1].split()[0]
OUT = "/tmp/mob6"
IOS_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1"
AND_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36"
AND_UA2 = "Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36"
DEVICES = {
    "iPhone13": dict(viewport={"width": 390, "height": 844}, device_scale_factor=3, user_agent=IOS_UA),
    "iPhoneSE": dict(viewport={"width": 375, "height": 667}, device_scale_factor=2, user_agent=IOS_UA),
    "iPhone14PM": dict(viewport={"width": 430, "height": 932}, device_scale_factor=3, user_agent=IOS_UA),
    "Pixel7": dict(viewport={"width": 412, "height": 915}, device_scale_factor=2.625, user_agent=AND_UA),
    "GalaxyS21": dict(viewport={"width": 360, "height": 800}, device_scale_factor=3, user_agent=AND_UA2),
}
ROUTES = ["/", "/event/alanis-morissette", "/event/alanis-morissette/ingressos", "/riocarnaval", "/sandy-junior",
          "/sandy-junior/morumbis", "/sandy-junior/nubank-parque", "/camarote/allegria",
          "/checkout", "/pagamento", "/identificacao", "/dados", "/pagamento-final", "/pagamento-cartao", "/pix", "/meus-pedidos"]
STATE = json.load(open("/tmp/mob6/state.json")) if os.path.exists("/tmp/mob6/state.json") else None

JS = """() => {
 const f = document.querySelector('iframe');
 const top = {vw: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth, path: location.pathname,
   cartbar: !!document.querySelector('[data-testid=global-cart-bar]'), loader: !!document.querySelector('[data-testid=page-loader]')};
 let d = document, fw = top.vw, fh = innerHeight;
 if (f) { d = f.contentDocument; fw = f.clientWidth; fh = f.clientHeight; top.iframe = f.getAttribute('src'); }
 if (!d) return {top, noDoc: true};
 const w = d.defaultView; const vw = d.documentElement.clientWidth;
 const vis = el => { const r = el.getBoundingClientRect(); const cs = w.getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0'; };
 const over = [];
 d.querySelectorAll('body *').forEach(el => { const r = el.getBoundingClientRect(); if (r.width > 0 && r.height > 0 && r.right > vw + 2) { const cs = w.getComputedStyle(el); if (cs.position !== 'fixed' && !el.closest('[style*="overflow"],.swiper,.carousel,[class*=scroll],[class*=slider],[class*=track]')) over.push((el.tagName + '.' + String(el.className).slice(0, 30) + ' R' + Math.round(r.right))); } });
 const small = []; d.querySelectorAll('input,select,textarea').forEach(el => { if (el.type === 'hidden' || el.type === 'checkbox' || el.type === 'radio' || !vis(el)) return; const fs = parseFloat(w.getComputedStyle(el).fontSize); if (fs < 16) small.push((el.name || el.id || el.type) + ':' + fs); });
 const taps = []; d.querySelectorAll('button,a[href],[role=button],input[type=submit],input[type=button]').forEach(el => { if (!vis(el)) return; const r = el.getBoundingClientRect(); const t = (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ').slice(0, 30); if (!t) return; if (w.getComputedStyle(el).display === 'inline' && el.tagName === 'A') return; if (r.height < 40) taps.push(t + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); });
 const broken = []; d.querySelectorAll('img').forEach(im => { if (im.getAttribute('src') && im.complete && im.naturalWidth === 0 && vis(im)) broken.push(im.getAttribute('src').slice(0, 60)); });
 const de = d.scrollingElement || d.documentElement; const sh = de.scrollHeight;
 w.scrollTo(0, 400); const scrolled = (w.scrollY || de.scrollTop) > 0; w.scrollTo(0, 0);
 const h1 = (d.querySelector('h1,h2') || {}).innerText;
 return {top, fw, fh, isw: de.scrollWidth, ivw: vw, sh, scrolled, nover: over.length, over: over.slice(0, 4), small: small.slice(0, 6), ntaps: taps.length, taps: taps.slice(0, 8), broken: broken.slice(0, 5), title: d.title.slice(0, 50), h1: (h1 || '').slice(0, 60)};
}"""


async def main():
    os.makedirs(OUT, exist_ok=True)
    devs = sys.argv[1].split(",") if len(sys.argv) > 1 else list(DEVICES)
    routes = sys.argv[2].split(",") if len(sys.argv) > 2 else ROUTES
    results = {}
    async with async_playwright() as pw:
        br = await pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
        for dn in devs:
            ctx = await br.new_context(is_mobile=True, has_touch=True, locale="pt-BR", **DEVICES[dn])
            if STATE:
                await ctx.add_init_script("(()=>{const s=%s;if(!sessionStorage.getItem('__seeded')){Object.keys(s).forEach(k=>localStorage.setItem(k,s[k]));sessionStorage.setItem('__seeded','1')}})()" % json.dumps(STATE))
            p = await ctx.new_page()
            for r in routes:
                errs, fails = [], []
                p.on("console", lambda m, e=errs: e.append(m.text[:120]) if m.type == "error" else None)
                p.on("pageerror", lambda x, e=errs: e.append("PAGEERR " + str(x)[:120]))
                p.on("requestfailed", lambda q, f=fails: f.append("FAILED " + q.url[-70:] + " " + str(q.failure)[:40]) if "v=" not in q.url or True else None)
                p.on("request", lambda q, f=fails: f.append("POST_ORDER " + q.url[-40:]) if q.method == "POST" and q.url.rstrip("/").endswith("/api/orders") else None)
                p.on("response", lambda s, f=fails: f.append(f"{s.status} {s.url[-80:]}") if s.status >= 400 else None)
                try:
                    await p.goto(BASE + r, wait_until="load", timeout=45000)
                    await p.wait_for_timeout(3500)
                    info = await p.evaluate(JS)
                except Exception as ex:
                    info = {"exc": str(ex)[:150]}
                info["errs"] = errs[:5]; info["fails"] = [x for x in fails if "google" not in x and "analytics" not in x][:5]
                results[f"{dn} {r}"] = info
                print(dn, r, json.dumps(info, ensure_ascii=False))
                await p.screenshot(path=f"{OUT}/{dn}_{r.strip('/').replace('/', '_') or 'home'}.jpg", quality=40, type="jpeg")
                await p.close(); p = await ctx.new_page()
            await ctx.close()
        await br.close()
    json.dump(results, open(f"{OUT}/audit_{'_'.join(devs)}.json", "w"), ensure_ascii=False, indent=1)

if __name__ == "__main__":
    asyncio.run(main())
