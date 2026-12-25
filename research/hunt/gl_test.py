import asyncio, json
from playwright.async_api import async_playwright
APP="https://decrypt.day/app/id310251202"
URL="https://decrypt.day/app/id310251202/dl/4d328fb939e9f92c85f619f9e57c2772"
UAS={"safari":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15"}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True, args=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        for name,ua in UAS.items():
            ctx=await b.new_context(user_agent=ua, viewport={"width":390,"height":844})
            await ctx.add_init_script("Object.defineProperty(navigator,'webdriver',{get:()=>undefined});")
            pg=await ctx.new_page()
            pg.on("console", lambda m: print("CON", m.text[:120]) if 'turnstile' in m.text.lower() else None)
            r=await pg.goto(APP, wait_until="domcontentloaded", timeout=45000)
            print(name,"app", r.status, await pg.title(), flush=True)
            await pg.wait_for_timeout(2000)
            r=await pg.goto(URL, referer=APP, wait_until="domcontentloaded", timeout=45000)
            print(name,"dl", r.status, flush=True)
            await pg.wait_for_timeout(4000)
            gl=await pg.evaluate("() => { try { const c=document.createElement('canvas'); const g=c.getContext('webgl')||c.getContext('experimental-webgl'); return g? g.getParameter(g.VERSION):'no-webgl'; } catch(e){ return 'err '+e.message } }")
            print("webgl:", gl, flush=True)
            js="""() => { const d=document.createElement('div'); d.id='myts'; d.style.cssText='width:300px;height:65px;display:block;position:fixed;top:10px;left:10px;z-index:99999;background:#fff'; document.body.appendChild(d); window.__tok=null; window.__err=null; try { const id=window.turnstile.render('#myts',{sitekey:'0x4AAAAAAAMESrNIX1v6kpoj',callback:t=>window.__tok=t,'error-callback':e=>window.__err=String(e)}); return {id}; } catch(e){ return 'ERR '+e.message } }"""
            print("render", json.dumps(await pg.evaluate(js)), flush=True)
            for i in range(10):
                await pg.wait_for_timeout(2000)
                st=await pg.evaluate("() => [window.__tok||null, window.__err||null]")
                print(i, "tok", str(st[0])[:60], "err", st[1], flush=True)
                if st[0] or st[1]: break
            await ctx.close()
        await b.close()
asyncio.run(main())
