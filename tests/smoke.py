"""Smoke test the CommBank PWA clone (round 5: ledger, held payments, account detail, PIN keypad)."""
import asyncio, time, pathlib, http.server, socketserver, threading, functools

ROOT = pathlib.Path('/workspace/ironbark/dev/commbank-pwa/pwa')
SHOTS = pathlib.Path('/workspace/ironbark/dev/commbank-pwa/notes/shots')
SHOTS.mkdir(parents=True, exist_ok=True)
PORT = 8126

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
        await pg.wait_for_timeout(1200)

        # 1. launch: splash → Face ID screen signs you in by itself
        body = await pg.inner_text('body')
        assert 'Face ID' in body and 'to open CommBank' in body, 'Face ID screen missing: ' + body[:200]
        await pg.screenshot(path=str(SHOTS / '01-faceid.png'))
        await pg.wait_for_timeout(1800)
        body = await pg.inner_text('body')
        assert 'Weekly cash flow' in body, 'home did not appear after Face ID: ' + body[:200]
        assert 'Hi Thomas' in body, 'name must be Thomas: ' + body[:200]
        assert 'Lydia' not in body, 'stale name Lydia still shown'
        checks.append('faceid')

        # 1b. log off → PIN screen + keypad + Face ID button → PIN signs in
        await pg.locator('[data-act="logoff"]').click(); await pg.wait_for_timeout(600)
        body = await pg.inner_text('body')
        assert 'Enter your PIN' in body, 'login screen missing'
        assert await pg.locator('.keypad .key').count() == 12, 'keypad should have 12 keys'
        assert 'Face ID' in body and 'Forgotten PIN?' in body and 'Log on with NetBank password' in body
        await pg.screenshot(path=str(SHOTS / '01-login.png'))
        for k in ['1', '2', '3', '4']:
            await pg.locator(f'[data-act="pin"][data-k="{k}"]').click(); await pg.wait_for_timeout(80)
        await pg.wait_for_timeout(700)
        body = await pg.inner_text('body')
        assert 'Weekly cash flow' in body, 'home did not appear: ' + body[:120]
        checks.append('login')

        # 2. home shell
        for need in ['Bills & payments', 'Truyu', 'Investing Hub', 'Products', 'Weekly budgets', 'Edit widgets', 'Log off', 'CBA Yello', 'Income', '$6,201.46']:
            assert need in body, 'home missing: ' + need
        tabs = await pg.locator('.tab span').all_inner_texts()
        assert [t.strip() for t in tabs] == ['Home', 'Accounts', 'Pay', 'Cards', 'CBA Yello'], tabs
        checks.append('home-shell')

        # 3. accounts overview with the new balances and computed total/credits/debits
        await pg.locator('.tab:has-text("Accounts")').click(); await pg.wait_for_timeout(500)
        acc = await pg.inner_text('body')
        for need in ['Complete Access', '$87,316.65', '$87,324.62', 'NetBank Saver', '$403,100.00',
                     'Total', '$1,216,174.62', 'Credits', '$2,106,404.62', 'Debits', '-$890,230.00',
                     'CDIA', '$512,480.00', 'CommSec Shares', '$640,000.00', 'Home Loan', '-$328,450.00', '-$561,780.00']:
            assert need in acc, 'accounts missing: ' + need
        await pg.screenshot(path=str(SHOTS / '03-accounts.png'))
        checks.append('accounts')

        # 4. Complete Access detail: hero, pending, weekly spend, ledger list
        await pg.locator('.acc:has-text("Complete Access")').first.click(); await pg.wait_for_timeout(500)
        det = await pg.inner_text('body')
        for need in ['Available', '$87,316.65', 'Balance', '$87,324.62', 'Pending', '-$7.97',
                     'BSB', '063-106', 'Account', '1067 3206', 'Transfer', 'Pay', 'Manage',
                     'See 21 - 27 Dec spending', '-$1,000.04 spend this week', 'PENDING: Unlid Wilmington USA',
                     'Transfer to xx0913 CommBank app', 'Fast Transfer from Craig Francis Tom', 'Sat 26 Dec']:
            assert need in det, 'account detail missing: ' + need
        n_tx = await pg.locator('.tx').count()
        assert n_tx > 50, f'expected a long scrollable list, got {n_tx}'
        await pg.screenshot(path=str(SHOTS / '04-account-complete.png'))
        app_h = await pg.evaluate("document.querySelector('#app').scrollHeight")
        assert app_h > 3000, 'account detail should scroll'
        checks.append('account-detail')

        # 5. transaction detail: the 23 Dec payment to Benjamin Peter Weatherby (receipt from the real screenshot)
        await pg.evaluate("document.querySelectorAll('.tx')[0].click()"); await pg.wait_for_timeout(400)
        # go via a known row instead: open page and click the row with receipt N322369415815
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/account/complete'); await pg.wait_for_timeout(400)
        await pg.locator('.tx:has-text("Benjamin Peter Weatherby")').first.click(); await pg.wait_for_timeout(450)
        txb = await pg.inner_text('body')
        assert 'Receipt number: N32' in txb or 'Receipt number: N3' in txb, txb[:200]
        assert 'Payment details' in txb and 'CommBank app P2' in txb and '063145 • 10261077' in txb
        await pg.screenshot(path=str(SHOTS / '05-tx-detail.png'))
        checks.append('tx-detail')

        # 6. the three Weatherby payments have different receipt numbers, and two were returned
        refs = await pg.evaluate("""() => {
            const t = JSON.parse(localStorage.getItem('cbaCloneV4')).transactions;
            const pay = t.filter(x => x.title === 'Transfer to Benjamin Peter Weatherby');
            const ret = t.filter(x => x.title.startsWith('Transfer returned - Benjamin Peter Weatherby'));
            return {pay: pay.map(p => p.ref + '|' + p.d), ret: ret.map(p => p.ref + '|' + p.d)};
        }""")
        assert len(refs['pay']) == 3, refs
        assert len(set(r.split('|')[0] for r in refs['pay'])) == 3, 'receipt numbers must differ'
        assert len(refs['ret']) == 2, refs
        assert any('N322369415815' in r for r in refs['pay']), refs
        # and no JobSeeker anywhere
        assert 'JobSeeker' not in (await pg.inner_text('body'))
        checks.append('held-payments')

        # 7. inbox has the hold + return messages for 18 Dec and 2 Dec
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/inbox'); await pg.wait_for_timeout(450)
        ib = await pg.inner_text('body')
        for need in ['Payment on hold for a security check', 'Payment returned to your account', '18 Dec', '20 Dec', '02 Dec', '04 Dec',
                     'First-time payment to new account']:
            assert need in ib, 'inbox missing: ' + need
        assert ib.count('Payment on hold for a security check') == 2
        assert ib.count('Payment returned to your account') == 2
        await pg.screenshot(path=str(SHOTS / '06-inbox.png'))
        await pg.locator('.msg:has-text("Payment on hold for a security check")').first.click(); await pg.wait_for_timeout(600)
        md = await pg.inner_text('body')
        assert 'temporary hold on your $460.00 payment to Benjamin Peter Weatherby' in md, md[:300]
        assert 'To: Benjamin Peter Weatherby' in md and 'Receipt number: N320923476109' in md
        assert 'Delete' in md and '18/12/2026, 10:02' in md
        await pg.screenshot(path=str(SHOTS / '06b-message-detail.png'))
        await pg.locator('.msgv-back').click(); await pg.wait_for_timeout(500)
        assert 'Bank messages' in await pg.inner_text('body'), 'back to inbox failed'
        checks.append('inbox-holds')

        # 8. NetBank Saver detail scrolls too
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/account/netsaver'); await pg.wait_for_timeout(450)
        nb = await pg.inner_text('body')
        assert 'NetBank Saver' in nb and '$403,100.00' in nb
        assert await pg.locator('.tx').count() > 20, 'NetBank Saver should have a ledger too'
        checks.append('netsaver-detail')

        # 9. transfer moves money and the totals stay consistent
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/account/complete'); await pg.wait_for_timeout(400)
        await pg.locator('.ap-btn:has-text("Transfer")').click(); await pg.wait_for_timeout(400)
        await pg.locator('#tf-from').select_option('complete')
        await pg.locator('#tf-to').select_option('netsaver')
        await pg.locator('#tf-amt').fill('1000')
        await pg.locator('[data-act="tf-go"]').click(); await pg.wait_for_timeout(700)
        t = await pg.inner_text('#toast')
        assert 'Transferred' in t, t
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/accounts'); await pg.wait_for_timeout(450)
        after = await pg.inner_text('body')
        assert '$86,316.65' in after and '$404,100.00' in after, 'balances did not move'
        assert '$1,216,174.62' in after, 'total must stay the same after an internal transfer'
        checks.append('transfer')

        # 10. ceba + search + Face ID path
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/ceba'); await pg.wait_for_timeout(400)
        await pg.locator('#ceba-in').fill('Why is my payment on hold?'); await pg.locator('[data-act="ceba-send"]').click()
        await pg.wait_for_timeout(400)
        assert 'security check' in await pg.inner_text('body')
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html#/accounts'); await pg.wait_for_timeout(400)
        await pg.locator('[data-sheet="search"]').click(); await pg.wait_for_timeout(300)
        await pg.locator('#sq').fill('Benjamin'); await pg.wait_for_timeout(400)
        assert 'Benjamin' in await pg.inner_text('#sq-list')
        await pg.locator('#scrim').click(position={'x': 20, 'y': 20}); await pg.wait_for_timeout(200)
        checks.append('ceba-search')

        # 11. PWA icons: manifest icons resolve and the iOS touch icon is the real 180x180 CommBank mark
        man = await pg.evaluate("() => fetch('manifest.webmanifest').then(r => r.json())")
        for ic in man['icons']:
            if ic['src'].endswith('.png'):
                st = await pg.evaluate("(u) => fetch(u).then(r => r.status)", f"http://127.0.0.1:{PORT}/{ic['src']}")
                assert st == 200, (ic['src'], st)
        dims = await pg.evaluate("() => new Promise(res => { const i = new Image(); i.onload = () => res([i.width, i.height]); i.src = 'icons/apple-touch-icon.png'; })")
        assert dims == [180, 180], dims
        assert await pg.evaluate("document.querySelectorAll('link[rel=apple-touch-icon]').length") >= 1
        checks.append('icons')

        await b.close()
    print('CHECKS PASSED:', len(checks), checks)
    print('ERRORS:', errors[:10])
    print('FAILED:', failed[:10])
    print('SMOKE PASS' if not errors and not failed else 'SMOKE PASS WITH WARNINGS')

asyncio.run(main())
