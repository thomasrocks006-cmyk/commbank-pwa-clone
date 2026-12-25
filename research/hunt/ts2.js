const { chromium } = require("playwright-core");
const exe = process.env.HOME + "/.cache/ms-playwright/chromium-1194/chrome-linux/chrome";
(async () => {
  const b = await chromium.launch({ executablePath: exe, headless: true, args: ["--no-sandbox","--disable-blink-features=AutomationControlled"] });
  const ctx = await b.newContext({ viewport: {width:1280,height:900}, userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36" });
  await ctx.route("**/*", r => /googlesyndication|doubleclick|fundingchoices|googleadservices|googletagmanager|google-analytics|ko-fi|pagead2|clarity/.test(r.request().url()) ? r.abort() : r.continue());
  const pg = await ctx.newPage();
  pg.on("console", m => { if (/turnstile/i.test(m.text())) console.log("CON", m.text().slice(0,200)); });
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
    console.log("FRAME", f.url().slice(0,120));
    try { const t = await f.evaluate(() => document.body ? document.body.innerText.slice(0,200) : ""); console.log("  text:", JSON.stringify(t)); } catch(e) { console.log("  err", e.message.slice(0,80)); }
  }
  // try clicking the turnstile checkbox
  try {
    const fr = pg.frames().find(f => f.url().includes("challenges.cloudflare.com"));
    if (fr) {
      console.log("inputs:", await fr.evaluate(() => Array.from(document.querySelectorAll("input,button,label,div[role=checkbox]")).map(e=>e.tagName+"|"+(e.getAttribute("type")||"")+"|"+(e.id||"")+"|"+(e.className||"").toString().slice(0,40)).slice(0,10)));
      await fr.locator("input[type=checkbox], label, #challenge-stage").first().click({timeout:5000}).catch(e=>console.log("click err", e.message.slice(0,80)));
    }
  } catch(e) { console.log("fr err", e.message.slice(0,100)); }
  for (let i=0;i<12;i++) {
    await pg.waitForTimeout(2000);
    const st = await pg.evaluate(() => [window.__tok || null, window.__err || null, document.querySelectorAll("iframe").length]);
    console.log(i, "tok", String(st[0]).slice(0,80), "err", st[1], "ifr", st[2]);
    if (st[0] || st[1]) break;
  }
  await pg.screenshot({path:"ts.png"});
  await b.close();
})();
