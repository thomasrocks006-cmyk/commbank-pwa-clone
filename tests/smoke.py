"""Smoke test the CommBank PWA clone (v2 design) with a real Chromium at iPhone size."""
import asyncio, time, pathlib, http.server, socketserver, threading, functools

ROOT = pathlib.Path('/workspace/ironbark/dev/commbank-pwa/pwa')
SHOTS = pathlib.Path('/workspace/ironbark/dev/commbank-pwa/notes/shots')
SHOTS.mkdir(parents=True, exist_ok=True)
PORT = 8125

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
class Server(socketserver.TCPServer):
    allow_reuse_address = True
threading.Thread(target=lambda: Server(('127.0.0.1', PORT), handler).serve_forever(), daemon=True).start()
time.sleep(0.5)

from playwright.async_api import async_playwright

async def main():
    errors, failed, checks = [], [], []
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width': 440, 'height': 956}, device_scale_factor=2, is_mobile=True, has_touch=True,
                                  user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1')
        pg = await ctx.new_page()
        pg.on('pageerror', lambda e: errors.append('PAGEERR ' + str(e)))
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        pg.on('requestfailed', lambda r: failed.append(r.url))
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html', wait_until='networkidle')
        await pg.wait_for_timeout(500)

        # 1. login screen + PIN 1234
        assert await pg.locator('.login').count() == 1, 'login screen missing'
        await pg.screenshot(path=str(SHOTS / '01-login.png'))
        for k in ['1', '2', '3', '4']:
            await pg.locator(f'[data-act="pin"][data-k="{k}"]').click(); await pg.wait_for_timeout(80)
        await pg.wait_for_timeout(600)
        body = await pg.inner_text('body')
        assert 'Weekly cash flow' in body, 'home did not appear: ' + body[:120]
        checks.append('login')
        await pg.screenshot(path=str(SHOTS / '02-home.png'))

        # 2. home structure: shortcuts, widgets, tab bar
        for need in ['Bills & payments', 'Truyu', 'Investing Hub', 'Products', 'Weekly budgets', 'Edit widgets', 'Log off',
                     'CBA Yello', 'Accounts']:
            assert need in body, 'home missing: ' + need
        tabs = await pg.locator('.tab span').all_inner_texts()
        assert [t.strip() for t in tabs] == ['Home', 'Accounts', 'Pay', 'Cards', 'CBA Yello'], tabs
        checks.append('home-shell')

        # 3. accounts screen
        await pg.locator('.tab:has-text("Accounts")').click(); await pg.wait_for_timeout(400)
        acc = await pg.inner_text('body')
        for need in ['Accounts', 'Overview', 'Insights', 'NetBank Saver', '062-692 4118 0913', 'Complete Access', 'CDIA',
                     'Smart Access', 'CommSec Shares', 'Total', '$32.06', 'Credits', '$140.53', 'Debits', '-$108.47',
                     'We’ve moved upcoming bills']:
            assert need in acc, 'accounts missing: ' + need
        await pg.screenshot(path=str(SHOTS / '03-accounts.png'))
        checks.append('accounts')

        # 4. insights tab
        await pg.locator('[data-act="seg"][data-tab="insights"]').click(); await pg.wait_for_timeout(350)
        assert 'Upcoming bills' in await pg.inner_text('body')
        await pg.locator('[data-act="seg"][data-tab="overview"]').click(); await pg.wait_for_timeout(350)
        checks.append('insights')

        # 5. dismiss banner
        await pg.locator('[data-act="dismiss-accounts-banner"]').click(); await pg.wait_for_timeout(300)
        assert 'We’ve moved upcoming bills' not in await pg.inner_text('body')
        checks.append('banner')

        # 6. account detail
        await pg.locator('.acc:has-text("NetBank Saver")').first.click(); await pg.wait_for_timeout(450)
        d = await pg.inner_text('body')
        assert 'Available' in d and 'Transfer money' in d, d[:200]
        await pg.screenshot(path=str(SHOTS / '04-account.png'))
        await pg.locator('.icon-circle[data-go="#/accounts"]').click(); await pg.wait_for_timeout(350)
        checks.append('account-detail')

        # 7. inbox
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/inbox'); await pg.wait_for_timeout(450)
        ib = await pg.inner_text('body')
        for need in ['Inbox', 'Notifications (0)', 'Bank messages (36)', 'Go to NetBank', 'Mark all as read',
                     'December', 'First-time payment to new account', 'November', 'Important', 'Security Alert',
                     'October', 'Successful payment']:
            assert need in ib, 'inbox missing: ' + need
        await pg.screenshot(path=str(SHOTS / '05-inbox.png'))
        dots = await pg.locator('.unread-dot').count()
        assert dots > 0
        await pg.locator('[data-act="mark-all-read"]').click(); await pg.wait_for_timeout(400)
        assert await pg.locator('.unread-dot').count() == 0, 'mark all read failed'
        await pg.locator('.msg').first.click(); await pg.wait_for_timeout(400)
        assert await pg.locator('#sheet').is_visible(), 'message sheet did not open'
        await pg.locator('#scrim').click(position={'x': 20, 'y': 20}); await pg.wait_for_timeout(200)
        checks.append('inbox')

        # 8. transfer flow from Pay
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/home'); await pg.wait_for_timeout(350)
        await pg.locator('.tab:has-text("Pay")').click(); await pg.wait_for_timeout(400)
        assert 'Transfer between accounts' in await pg.inner_text('body')
        await pg.locator('.tile:has-text("Transfer between accounts")').click(); await pg.wait_for_timeout(400)
        await pg.locator('#tf-from').select_option('complete')
        await pg.locator('#tf-to').select_option('netsaver')
        await pg.locator('#tf-amt').fill('100')
        await pg.locator('[data-act="tf-go"]').click(); await pg.wait_for_timeout(700)
        t = await pg.inner_text('body')
        assert 'Transferred $100.00' in t or 'Transferred' in await pg.inner_text('#toast'), 'transfer toast missing'
        await pg.locator('.tab:has-text("Home")').click(); await pg.wait_for_timeout(400)
        assert '230.25' in await pg.inner_text('body'), 'balance did not update'
        checks.append('transfer')

        # 9. cards + yello
        await pg.locator('.tab:has-text("Cards")').click(); await pg.wait_for_timeout(400)
        assert 'Cards' in await pg.inner_text('body')
        await pg.locator('[data-act="toggle-lock"]').first.click(); await pg.wait_for_timeout(450)
        assert 'Card locked' in await pg.inner_text('body')
        await pg.locator('[data-act="toggle-lock"]').first.click(); await pg.wait_for_timeout(300)
        await pg.locator('.tab:has-text("CBA Yello")').click(); await pg.wait_for_timeout(400)
        assert '91,928 pts' in await pg.inner_text('body')
        await pg.screenshot(path=str(SHOTS / '06-yello.png'))
        checks.append('cards-yello')

        # 10. ceba chat + settings sheet
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/ceba'); await pg.wait_for_timeout(450)
        await pg.locator('#ceba-in').fill("What's my balance?")
        await pg.locator('[data-act="ceba-send"]').click(); await pg.wait_for_timeout(400)
        assert 'NetBank Saver' in await pg.inner_text('body')
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/accounts'); await pg.wait_for_timeout(400)
        await pg.locator('[data-sheet="search"]').click(); await pg.wait_for_timeout(300)
        await pg.locator('#sq').fill('sav'); await pg.wait_for_timeout(300)
        assert 'NetBank Saver' in await pg.inner_text('#sq-list')
        await pg.screenshot(path=str(SHOTS / '07-search.png'))
        await pg.locator('#scrim').click(position={'x': 20, 'y': 20}); await pg.wait_for_timeout(200)
        checks.append('ceba-search')

        await b.close()
    print('CHECKS PASSED:', len(checks), checks)
    print('ERRORS:', errors[:10])
    print('FAILED:', failed[:10])
    print('SMOKE PASS' if not errors and not failed else 'SMOKE PASS WITH WARNINGS')

asyncio.run(main())
