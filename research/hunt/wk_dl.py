import asyncio, json
from playwright.async_api import async_playwright

APP = "https://decrypt.day/app/id310251202"
URL = "https://decrypt.day/app/id310251202/dl/4d328fb939e9f92c85f619f9e57c2772"

async def main():
    async with async_playwright() as p:
        b = await p.webkit.launch(headless=True)
        ctx = await b.new_context(viewport={"width": 390, "height": 844},
            user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1")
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
        r = await pg.goto(APP, wait_until="domcontentloaded", timeout=60000)
        print("app page", r.status, flush=True)
        await pg.wait_for_timeout(3000)
        r = await pg.goto(URL, referer=APP, wait_until="domcontentloaded", timeout=60000)
        print("dl page", r.status, (await pg.title())[:60], flush=True)
        await pg.wait_for_timeout(5000)
        print("turnstile:", await pg.evaluate("() => typeof window.turnstile"), "| btn:", await pg.locator("button.btn-download").count(), flush=True)
        btn = pg.locator("button.btn-download").first
        if await pg.locator("button.btn-download").count():
            print("btn disabled?", await btn.is_disabled(), (await btn.inner_text())[:30], flush=True)
            await btn.scroll_into_view_if_needed()
            await btn.click()
            for i in range(15):
                await pg.wait_for_timeout(2000)
                txt = await pg.inner_text("body")
                errs = [l for l in txt.split('\n') if '[' in l]
                print(i, "btn:", (await btn.inner_text())[:30].replace('\n',' '), "| err", errs[:1], "| url", pg.url[:90], flush=True)
                if errs or 'jotta' in txt.lower() or ('/app/' in pg.url and 'dl/' not in pg.url):
                    break
        print("FINAL URL", pg.url, flush=True)
        print("BODY TAIL", (await pg.inner_text("body"))[-300:].replace('\n',' | '), flush=True)
        await b.close()

asyncio.run(main())
