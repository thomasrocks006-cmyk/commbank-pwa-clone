"""Check the published clone on GitHub Pages."""
import asyncio
from playwright.async_api import async_playwright
URL = "https://thomasrocks006-cmyk.github.io/commbank-pwa-clone/pwa/"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width':390,'height':844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = await ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL, wait_until='networkidle')
        await pg.wait_for_timeout(800)
        assert await pg.locator('.login').count() == 1
        for k in '1234':
            await pg.locator(f'[data-k="{k}"]').click(); await pg.wait_for_timeout(70)
        await pg.wait_for_timeout(700)
        body = await pg.inner_text('body')
        assert 'Weekly cash flow' in body, body[:200]
        assert 'Hi Thomas' in body and 'Lydia' not in body
        assert 'CommBank Yello' in body and 'Search “Contact us”' in body
        assert 'NetBank Saver' in await pg.evaluate("() => fetch('app.js').then(r => r.text())")
        sw = await pg.evaluate("() => navigator.serviceWorker.getRegistration().then(r => !!r)")
        man = await pg.evaluate("() => fetch('manifest.webmanifest').then(r => r.json()).then(m => m.short_name)")
        print('LIVE OK | sw registered:', sw, '| manifest:', man, '| errors:', errs[:3])
        await b.close()
asyncio.run(main())
