const { chromium } = require("playwright-core");
const exe = process.env.HOME + "/.cache/ms-playwright/chromium-1194/chrome-linux/chrome";
(async () => {
  const b = await chromium.launch({ executablePath: exe, headless: false, args: ["--no-sandbox","--disable-blink-features=AutomationControlled","--host-resolver-rules=MAP brunhild.challenges.cloudflare.com 104.18.17.146"] });
  const ctx = await b.newContext({ viewport: {width:1280,height:900}, userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36" });
  const pg = await ctx.newPage();
  pg.on("requestfailed", r => console.log("FAILED", r.url().slice(0,110), r.failure() && r.failure().errorText));
  pg.on("response", r => { if (/challenges\.cloudflare\.com/.test(r.url()) || r.status() >= 400) console.log("RESP", r.status(), r.url().slice(0,110)); });
  pg.on("console", m => { if (/turnstile|cors|error/i.test(m.text())) console.log("CON", m.type(), m.text().slice(0,160)); });
  await pg.goto("https://decrypt.day/app/id310251202", {waitUntil:"domcontentloaded", timeout:60000});
  await pg.waitForTimeout(2500);
  await pg.goto("https://decrypt.day/app/id310251202/dl/4d328fb939e9f92c85f619f9e57c2772", {referer:"https://decrypt.day/app/id310251202", waitUntil:"domcontentloaded", timeout:60000});
  await pg.waitForTimeout(4000);
  const r = await pg.evaluate(() => {
    const d=document.createElement("div"); d.id="myts"; d.style.cssText="width:300px;height:65px;display:block;position:fixed;top:10px;left:10px;z-index:99999;background:#fff"; document.body.appendChild(d);
    try { const id = window.turnstile.render("#myts", {sitekey:"0x4AAAAAAAMESrNIX1v6kpoj", callback: t => window.__tok=t, "error-callback": e => window.__err=String(e)}); return {id}; } catch(e) { return "ERR "+e.message; }
  });
  console.log("render", JSON.stringify(r));
  for (let i=0;i<12;i++) {
    await pg.waitForTimeout(2000);
    const st = await pg.evaluate(() => [window.__tok || null, window.__err || null, document.querySelectorAll("iframe").length]);
    console.log(i, "tok", String(st[0]).slice(0,80), "err", st[1], "ifr", st[2]);
    if (st[0] || st[1]) break;
  }
  await b.close();
})();
