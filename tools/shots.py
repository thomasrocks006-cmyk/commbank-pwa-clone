#!/usr/bin/env python3
"""Screenshot the PWA at 440x956 (1x) in the states matching the real CommBank screenshots (rounds 4 + 5)."""
import threading, http.server, socketserver, functools, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PWA = ROOT / "pwa"
OUT = ROOT / "research" / "shots"
OUT.mkdir(parents=True, exist_ok=True)
PORT = 8813

def serve():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(PWA))
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(("127.0.0.1", PORT), h)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd

SETTOP = """(args) => {
  const [sel, idx, y] = args;
  const app = document.querySelector('#app');
  const el = idx === null ? document.querySelector(sel) : document.querySelectorAll(sel)[idx];
  if (!el) { console.log('anchor not found', sel); return; }
  const r = el.getBoundingClientRect(), a = app.getBoundingClientRect();
  app.scrollTop += (r.top - a.top) - y;
}"""

def main():
    serve()
    url = f"http://127.0.0.1:{PORT}/index.html"
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=["--force-color-profile=srgb", "--font-render-hinting=none"])
        ctx = b.new_context(viewport={"width": 440, "height": 956}, device_scale_factor=1)
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(url)
        page.wait_for_timeout(1550)
        page.screenshot(path=str(OUT / "faceid.png"))       # Face ID sign-in screen (scanning)
        page.wait_for_timeout(1200)
        page.evaluate("localStorage.setItem('cbaCloneV4', JSON.stringify({authed:true}))")
        page.goto(url + "#/home"); page.reload(); page.wait_for_timeout(2600)

        def shot(name, route, anchor=None, scroll=None):
            page.goto(url + "#" + route); page.wait_for_timeout(400)
            if anchor:
                page.evaluate(SETTOP, list(anchor)); page.wait_for_timeout(250)
            if scroll is not None:
                page.evaluate("(y) => { document.querySelector('#app').scrollTop = y; }", scroll); page.wait_for_timeout(250)
            page.screenshot(path=str(OUT / name))

        # round 4 states (regression)
        shot("home-0.png", "/home")
        shot("home-shortcuts.png", "/home", (".shortcuts", None, 91))
        shot("accounts-0.png", "/accounts")
        shot("accounts-scrolled.png", "/accounts", (".acc", 3, 265))
        # accounts bottom aligned like the real H1 (CommSec Shares name at y=418)
        page.goto(url + "#/accounts"); page.wait_for_timeout(400)
        page.evaluate("""() => { const app=document.querySelector('#app'); const rows=[...document.querySelectorAll('.acc')];
            const el=rows.find(r=>r.textContent.includes('CommSec')); app.scrollTop = el.offsetTop - 400; }""")
        page.wait_for_timeout(250); page.screenshot(path=str(OUT / "accounts-aligned.png"))
        shot("inbox-0.png", "/inbox")
        shot("inbox-scrolled.png", "/inbox", (".month", 1, 60))

        # round 5 states
        shot("account-complete-top.png", "/account/complete")
        shot("account-loan.png", "/account/loan1")
        shot("accounts-bottom.png", "/accounts", None, 99999)
        # scrolled states A and B (scroll offsets found by band matching to the real screens)
        shot("account-complete-b.png", "/account/complete", None, 440)
        shot("account-complete-a.png", "/account/complete", None, 900)
        # transaction detail: the 23 Dec Weatherby payment (receipt N322369415815)
        txid = page.evaluate("""() => { const a = window.TXDATA.complete || []; const i = a.findIndex(x => x.ref === 'N322369415815'); return i >= 0 ? 'c' + (i + 1) : null; }""")
        shot("tx-weatherby.png", "/tx/" + str(txid))
        # message detail screens (real layout) + login: log off, then enter 2 digits
        shot("msg-m01.png", "/msg/m01")
        shot("msg-m02.png", "/msg/m02")
        page.goto(url + "#/home"); page.wait_for_timeout(500)
        page.locator('[data-act="logoff"]').click(); page.wait_for_timeout(600)
        page.locator('[data-act="pin"][data-k="1"]').click(); page.wait_for_timeout(80)
        page.locator('[data-act="pin"][data-k="2"]').click(); page.wait_for_timeout(120)
        page.screenshot(path=str(OUT / "login.png"))
        # splash state: fresh load screenshot quickly
        page.reload()
        page.wait_for_timeout(150)
        page.screenshot(path=str(OUT / "splash.png"))
        print("errors:", errors)
        print("txid:", txid)
        b.close()

if __name__ == "__main__":
    main()
