const { chromium } = require("playwright-core");
const exe = process.env.HOME + "/.cache/ms-playwright/chromium-1194/chrome-linux/chrome";
(async () => {
  const b = await chromium.launch({ executablePath: exe, headless: false, args: ["--no-sandbox","--disable-blink-features=AutomationControlled","--host-resolver-rules=MAP brunhild.challenges.cloudflare.com 104.18.17.146"] });
  const ctx = await b.newContext({ viewport: {width:1280,height:900}, userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36" });
  const pg = await ctx.newPage();
  await pg.goto("https://decrypt.day/app/id310251202", {waitUntil:"domcontentloaded", timeout:60000});
  await pg.waitForTimeout(2500);
  await pg.goto("https://decrypt.day/app/id310251202/dl/4d328fb939e9f92c85f619f9e57c2772", {referer:"https://decrypt.day/app/id310251202", waitUntil:"domcontentloaded", timeout:60000});
  await pg.waitForTimeout(4000);
  const r = await pg.evaluate(() => {
    const d=document.createElement("div"); d.id="myts"; d.style.cssText="width:300px;height:65px;display:block;position:fixed;top:10px;left:10px;z-index:99999;background:#fff"; document.body.appendChild(d);
    try { const id = window.turnstile.render("#myts", {sitekey:"0x4AAAAAAAMESrNIX1v6kpoj", callback: t => window.__tok=t, "error-callback": e => window.__err=String(e)}); return {id}; } catch(e) { return "ERR "+e.message; }
  });
  console.log("render", JSON.stringify(r));
  await pg.waitForTimeout(3000);
  for (const f of pg.frames()) {
    if (f.url().includes("challenges.cloudflare.com")) {
      console.log("FRAME", f.url().slice(0,120));
      try {
        const info = await f.evaluate(() => document.body ? document.body.innerText.slice(0,300) : "");
        console.log("TEXT", JSON.stringify(info));
      } catch(e) { console.log("frame eval err", e.message.slice(0,80)); }
    }
  }
  await pg.screenshot({path:"w1.png", clip:{x:0,y:0,width:360,height:120}});
  // wiggle mouse
  await pg.mouse.move(200, 60); await pg.mouse.move(260, 80); await pg.mouse.move(150, 40);
  await pg.waitForTimeout(2000);
  await pg.mouse.click(170, 42);
  await pg.waitForTimeout(3000);
  const st = await pg.evaluate(() => [window.__tok || null, window.__err || null, document.querySelectorAll("iframe").length]);
  console.log("after click", JSON.stringify(st).slice(0,200));
  for (let i=0;i<10;i++) {
    await pg.waitForTimeout(2000);
    const s2 = await pg.evaluate(() => [window.__tok || null, window.__err || null]);
    console.log(i, "tok", String(s2[0]).slice(0,80), "err", s2[1]);
    if (s2[0] || s2[1]) break;
  }
  await pg.screenshot({path:"w2.png", clip:{x:0,y:0,width:360,height:120}});
  await b.close();
})();
