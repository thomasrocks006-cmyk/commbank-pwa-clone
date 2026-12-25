import asyncio
from playwright.async_api import async_playwright
UAS = {
 'default': None,
 'safari-mac': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
 'chrome117': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.0.0 Safari/537.36',
 'firefox': 'Mozilla/5.0 (X11; Linux x86_64; rv:129.0) Gecko/20100101 Firefox/129.0',
}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True,args=["--no-sandbox"])
        for k,ua in UAS.items():
            ctx=await b.new_context(**( {'user_agent':ua} if ua else {} ))
            pg=await ctx.new_page()
            try:
                r=await pg.goto("https://decrypt.day/app/id310251202", wait_until="domcontentloaded", timeout=30000)
                print(k, r.status, (await pg.title())[:40], flush=True)
            except Exception as e:
                print(k,'ERR',str(e)[:80])
            await ctx.close()
        await b.close()
asyncio.run(main())
