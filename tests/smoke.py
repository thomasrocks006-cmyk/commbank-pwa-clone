"""Smoke test the CommBank PWA clone with a real Chromium at iPhone size."""
import asyncio, subprocess, sys, time, pathlib, http.server, socketserver, threading, functools, os

ROOT = pathlib.Path('/workspace/ironbark/dev/commbank-pwa/pwa')
SHOTS = pathlib.Path('/workspace/ironbark/dev/commbank-pwa/notes/shots')
SHOTS.mkdir(parents=True, exist_ok=True)
PORT = 8123

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
class Server(socketserver.TCPServer):
    allow_reuse_address = True

def serve():
    with Server(('127.0.0.1', PORT), handler) as httpd:
        httpd.serve_forever()

threading.Thread(target=serve, daemon=True).start()
time.sleep(0.6)

from playwright.async_api import async_playwright

async def main():
    errors, failed = [], []
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width':390,'height':844}, device_scale_factor=2,
                                  is_mobile=True, has_touch=True,
                                  user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1')
        pg = await ctx.new_page()
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append('PAGEERR ' + str(e)))
        pg.on('requestfailed', lambda r: failed.append(r.url))
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='networkidle')
        await pg.wait_for_timeout(600)

        # 1. login screen
        assert await pg.locator('.login').count() == 1, 'login screen missing'
        await pg.screenshot(path=str(SHOTS/'01-login.png'))
        for k in ['1','2','3','4']:
            await pg.locator(f'[data-k="{k}"]').click()
            await pg.wait_for_timeout(80)
        await pg.wait_for_timeout(700)
        body = await pg.inner_text('body')
        assert 'Hi Lydia' in body, 'home screen did not appear: ' + body[:120]
        await pg.screenshot(path=str(SHOTS/'02-home.png'))

        # 2. accounts tab
        await pg.locator('.tab:has-text("Accounts")').click()
        await pg.wait_for_timeout(400)
        assert 'Total balance' in await pg.inner_text('body')
        await pg.screenshot(path=str(SHOTS/'03-accounts.png'))

        # 3. account detail
        await pg.locator('.card:has-text("Smart Access")').first.click()
        await pg.wait_for_timeout(400)
        assert 'BSB 062-000' in await pg.inner_text('body')
        await pg.screenshot(path=str(SHOTS/'04-account.png'))
        await pg.locator('[data-act="back"]').first.click(); await pg.wait_for_timeout(300)

        # 4. transfer flow
        await pg.locator('.tab:has-text("Pay")').click(); await pg.wait_for_timeout(400)
        assert 'Transfer between accounts' in await pg.inner_text('body')
        await pg.screenshot(path=str(SHOTS/'05-pay.png'))
        await pg.locator('.tile:has-text("Transfer between accounts")').click(); await pg.wait_for_timeout(400)
        await pg.screenshot(path=str(SHOTS/'06-transfer-sheet.png'))
        await pg.locator('#tAmt').fill('100')
        await pg.locator('#tDesc').fill('Test transfer')
        await pg.locator('[data-act="do-transfer"]').click(); await pg.wait_for_timeout(700)
        t = await pg.inner_text('body')
        assert 'Transferred $100.00' in (await pg.inner_text('#toast')) or 'Transferred' in t, 'transfer toast missing'

        # 5. go home, balance should be 2300
        await pg.locator('.tab:has-text("Home")').click(); await pg.wait_for_timeout(400)
        home = await pg.inner_text('body')
        assert '2,300.00' in home, 'balance not updated: ' + home[:200]

        # 6. cards
        await pg.locator('.tab:has-text("Cards")').click(); await pg.wait_for_timeout(400)
        assert 'Cards' in await pg.inner_text('body')
        await pg.screenshot(path=str(SHOTS/'07-cards.png'))
        await pg.locator('[data-act="card-toggle-lock"]').first.click(); await pg.wait_for_timeout(500)
        assert 'CARD LOCKED' in await pg.inner_text('body')
        await pg.locator('[data-act="card-toggle-lock"]').first.click(); await pg.wait_for_timeout(400)

        # 7. for you
        await pg.locator('.tab:has-text("For you")').click(); await pg.wait_for_timeout(400)
        assert '91,928 pts' in await pg.inner_text('body')
        await pg.screenshot(path=str(SHOTS/'08-foryou.png'))

        # 8. ceba
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/ceba'); await pg.wait_for_timeout(500)
        await pg.locator('#chatInput').fill("What's my balance?")
        await pg.locator('#chatForm button').click(); await pg.wait_for_timeout(600)
        assert 'Smart Access balance' in await pg.inner_text('body')
        await pg.screenshot(path=str(SHOTS/'09-ceba.png'))

        # 9. profile & investing
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/profile'); await pg.wait_for_timeout(400)
        assert 'Log off' in await pg.inner_text('body')
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/investing'); await pg.wait_for_timeout(400)
        assert 'Pocket ETFs' in await pg.inner_text('body')

        await b.close()
    print('ERRORS:', errors[:10])
    print('FAILED:', failed[:10])
    print('SMOKE PASS' if not errors and not failed else 'SMOKE PASS WITH WARNINGS')

asyncio.run(main())
