import asyncio, json
from playwright.async_api import async_playwright

APP = "https://decrypt.day/app/id310251202"
URL = "https://decrypt.day/app/id310251202/dl/4d328fb939e9f92c85f619f9e57c2772"

async def main():
    async with async_playwright() as p:
        b = await p.webkit.launch(headless=True)
        ctx = await b.new_context(viewport={"width": 390, "height": 844})
        pg = await ctx.new_page()
        pg.on("console", lambda m: print("CON", m.text[:160], flush=True) if 'turnstile' in m.text.lower() else None)
        async def on_resp(r):
            try:
                if r.request.resource_type in ("xhr", "fetch") and 'decrypt.day' in r.url and 'challenge' not in r.url and 'rum' not in r.url and '1rke' not in r.url:
                    print("RESP", r.status, r.url[:110], "|", (r.request.post_data or '')[:200], flush=True)
                    print("   BODY", (await r.text())[:400].replace('\n', ' '), flush=True)
            except Exception:
                pass
        pg.on("response", lambda r: asyncio.ensure_future(on_resp(r)))
        await pg.goto(APP, wait_until="domcontentloaded", timeout=60000)
        await pg.wait_for_timeout(2500)
        await pg.goto(URL, referer=APP, wait_until="domcontentloaded", timeout=60000)
        await pg.wait_for_timeout(5000)
        js = """() => {
          const d=document.createElement('div'); d.id='myts'; d.style.cssText='width:300px;height:65px;display:block;position:fixed;top:10px;left:10px;z-index:99999;background:#fff';
          document.body.appendChild(d); window.__tok=null; window.__err=null;
          try { const id = window.turnstile.render('#myts', {sitekey:'0x4AAAAAAAMESrNIX1v6kpoj', callback: t => window.__tok=t, 'error-callback': e => window.__err=String(e)}); return {id}; } catch(e) { return 'ERR '+e.message; }
        }"""
        print("render", json.dumps(await pg.evaluate(js)), flush=True)
        tok = None
        for i in range(15):
            await pg.wait_for_timeout(2000)
            st = await pg.evaluate("() => [window.__tok || null, window.__err || null, document.querySelectorAll('iframe').length]")
            print(i, "tok", str(st[0])[:60], "err", st[1], "ifr", st[2], flush=True)
            if st[0]: tok = st[0]; break
            if st[1]: break
        if tok:
            print("GOT TOKEN", len(tok), flush=True)
            await pg.evaluate("""(tok) => { window.turnstile.execute = (id, opts) => { try { (opts && opts.callback ? opts.callback : function(){})(tok); } catch(e) {} }; }""", tok)
            btn = pg.locator("button.btn-download").first
            await btn.scroll_into_view_if_needed()
            await btn.click()
            await pg.wait_for_timeout(7000)
            print("AFTER URL", pg.url[:150], flush=True)
            print("BODY", (await pg.inner_text("body"))[:300].replace('\n',' | '), flush=True)
        await b.close()

asyncio.run(main())
