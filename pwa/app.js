/* CommBank PWA clone — a working, offline-first recreation of the CommBank iPhone app.
   Built 24 Dec 2026 from the App Store design evidence (9 screenshots), the official
   "How to use the CommBank app" guide (2025) and the decrypt.day IPA page. */

/* ------------------------------------------------------------------ icons */
const I = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9.5 20v-6h5v6"/></svg>',
  accounts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>',
  pay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.4-1-1.4-1.6-2.6-1.6-1.6 0-2.8.9-2.8 2.2 0 1.2.9 1.8 2.6 2.2 1.9.4 2.9 1 2.9 2.3 0 1.3-1.2 2.3-2.9 2.3-1.4 0-2.5-.6-2.9-1.7"/><path d="M12 6v12"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.3.9-4.5 4.4 1 6.1L12 17l-5.5 3 1-6.1L3 9.5l6.3-.9L12 3Z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2A1.7 1.7 0 0 0 4.7 8.9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.4 1Z"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.6"/></svg>',
  eyeoff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 6.2A9.9 9.9 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3 3.6"/><path d="M6.3 7.7A17 17 0 0 0 2 12s3.6 6 10 6c1.3 0 2.4-.2 3.4-.6"/><path d="M9.6 9.7a3.4 3.4 0 0 0 4.7 4.7"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2.5"/><path d="M3 12.5h18M12 8v13"/><path d="M8.2 8a2.6 2.6 0 1 1 0-5.2C11 2.8 12 8 12 8s1-5.2 3.8-5.2A2.6 2.6 0 1 1 15.8 8"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".8" fill="currentColor"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6l-7-3Z"/><path d="m9.2 12 2 2 3.6-3.8"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 20V10M12 20V4M19 20v-7"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M16 12.5h3"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 20 4l-6 16-3.2-6.8L4 12Z"/></svg>',
  ceba: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 14.5a5.5 5.5 0 1 1 7.5-5c0 2-1 3.3-2.6 4"/><path d="M9.5 17.5h6"/><path d="M10 20.5h4"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>',
  faceid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 10v1M15 10v1M9.5 15a3.4 3.4 0 0 0 5 0"/></svg>'
};

/* ------------------------------------------------------------------ data */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const TODAY = new Date(2026, 11, 24); // 24 Dec 2026 (the day this clone was built)

const DEFAULTS = {
  user: { name: 'Lydia', yello: 'CommBank Yello Gold' },
  points: 91928,
  hidden: false,
  accounts: [
    { id: 'smart', name: 'Smart Access', kind: 'Transaction account', bsb: '062-000', number: '1234 5678', balance: 2400.00, available: 2420.00 },
    { id: 'awards', name: 'Ultimate Awards', kind: 'Transaction account', bsb: '062-000', number: '8765 4321', balance: 7500.00, available: 7500.00 },
    { id: 'savings', name: 'Savings Account', kind: 'Savings', bsb: '062-000', number: '5522 1190', balance: 10000.00, available: 10000.00 },
    { id: 'netsaver', name: 'NetBank Saver', kind: 'Savings', bsb: '062-000', number: '9081 3345', balance: 15000.00, available: 15000.00 }
  ],
  cards: [
    { id: 'debit', type: 'debit', name: 'Smart Access Visa Debit', number: '4123 4567 8912 5678', expiry: '08/29', locked: false, account: 'smart' },
    { id: 'credit', type: 'credit', name: 'Awards Mastercard', number: '5234 8812 3312 4419', expiry: '02/28', locked: false, account: null }
  ],
  transactions: [
    { id: 't1', account: 'smart', date: '2026-12-24', merchant: 'Woolworths Metro', category: 'Groceries', amount: -23.80 },
    { id: 't2', account: 'smart', date: '2026-12-23', merchant: 'Salary — Ironbark Pty Ltd', category: 'Income', amount: 2140.00 },
    { id: 't3', account: 'smart', date: '2026-12-23', merchant: 'Opal Travel', category: 'Transport', amount: -6.50 },
    { id: 't4', account: 'smart', date: '2026-12-22', merchant: 'Netflix', category: 'Subscriptions', amount: -18.99 },
    { id: 't5', account: 'smart', date: '2026-12-21', merchant: 'Ampol Foodary', category: 'Fuel', amount: -62.40 },
    { id: 't6', account: 'smart', date: '2026-12-20', merchant: 'Transfer to NetBank Saver', category: 'Transfer', amount: -500.00 },
    { id: 't7', account: 'netsaver', date: '2026-12-20', merchant: 'Transfer from Smart Access', category: 'Transfer', amount: 500.00 },
    { id: 't8', account: 'savings', date: '2026-12-19', merchant: 'Interest', category: 'Income', amount: 11.42 },
    { id: 't9', account: 'awards', date: '2026-12-18', merchant: 'Bunnings Warehouse', category: 'Home', amount: -148.50 },
    { id: 't10', account: 'smart', date: '2026-12-17', merchant: 'CommBank Yello — DoorDash', category: 'Cashback', amount: 12.00 },
    { id: 't11', account: 'credit', date: '2026-12-16', merchant: 'Qantas Airways', category: 'Travel', amount: -640.00 },
    { id: 't12', account: 'smart', date: '2026-12-15', merchant: 'AGL Energy', category: 'Bills', amount: -186.20 }
  ],
  insights: {
    week: { range: '22–28 Dec 2026', left: '3 days left', income: 1040, spending: 462, saving: 498, investing: 213 }
  },
  offers: [
    { merchant: 'DoorDash', offer: '15% cashback on your next 3 orders', pts: '2x points' },
    { merchant: 'Origin Energy', offer: '10% back on your next bill', pts: '1x points' },
    { merchant: 'EVEN', offer: 'Win a $500 gift card', pts: '500 pts' },
    { merchant: 'Hopper', offer: '10% back on flight & hotel bookings', pts: 'Perk' }
  ],
  notifications: [
    { id: 'n1', title: 'You have 1 payment awaiting approval', at: 'Today' },
    { id: 'n2', title: 'Woolworths Metro: $23.80', at: 'Today' },
    { id: 'n3', title: 'CommBank Yello: you earned 18 points', at: 'Yesterday' }
  ],
  login: { pin: '1234', attempts: 0 }
};

const KEY = 'commbank-clone-v1';
let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const s = JSON.parse(raw);
    return Object.assign(structuredClone(DEFAULTS), s);
  } catch { return structuredClone(DEFAULTS); }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }

/* ------------------------------------------------------------------ helpers */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const hb = n => state.hidden ? '••••••' : money(n);
const fmtDate = iso => { const d = new Date(iso + 'T00:00:00'); return `${d.getDate()} ${MONTHS[d.getMonth()]}`; };
const acc = id => state.accounts.find(a => a.id === id);
const totalBalance = () => state.accounts.reduce((s, a) => s + a.balance, 0);

let session = { loggedIn: sessionStorage.getItem('cb-logged-in') === '1', tab: 'home', sub: null, stack: [] };

function route(hash) { location.hash = hash; }
function goBack() { history.back(); }

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => t.hidden = true, 2200);
}

function openSheet(html) {
  const s = $('#sheet'); s.innerHTML = '<div class="grab"></div>' + html; s.hidden = false; $('#scrim').hidden = false;
  document.body.style.overflow = 'hidden';
  s.scrollTop = 0;
}
function closeSheet() { $('#sheet').hidden = true; $('#scrim').hidden = true; document.body.style.overflow = ''; }

function addTxn(account, merchant, category, amount) {
  const a = acc(account); if (!a) return;
  a.balance = Math.round((a.balance + amount) * 100) / 100;
  a.available = Math.round(((a.available ?? a.balance) + amount) * 100) / 100;
  state.transactions.unshift({ id: 't' + Date.now(), account, date: '2026-12-24', merchant, category, amount });
  save();
}

/* avatar: small illustrated portrait (Lydia) */
const AVATAR = `<svg viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" fill="#FFE000"/><circle cx="22" cy="17" r="8" fill="#3B2A20"/><circle cx="22" cy="18.5" r="6.2" fill="#E8B48C"/><path d="M14 18c0-6 3.6-9 8-9s8 3 8 9c0-3.4-2.6-5.4-8-5.4S14 14.6 14 18Z" fill="#3B2A20"/><path d="M8 44c1.5-8.5 7-12 14-12s12.5 3.5 14 12Z" fill="#1A1A1A"/><path d="M18.6 15.2h.01M25.4 15.2h.01" stroke="#3B2A20" stroke-width="1.4" stroke-linecap="round"/><path d="M19 20.4c1.8 1.4 4.2 1.4 6 0" stroke="#9A5B3B" stroke-width="1.2" stroke-linecap="round" fill="none"/></svg>`;

/* ------------------------------------------------------------------ login */
let pin = '';
function renderLogin() {
  pin = '';
  const app = $('#app');
  app.classList.add('no-tabs');
  $('#tabbar').hidden = true;
  app.innerHTML = `
  <section class="login" aria-label="Log on">
    <img class="logo" src="icons/mark.svg" alt="CommBank">
    <h1>Good to see you</h1>
    <p>Enter your 4-digit app PIN to log on.<br><span class="tiny muted">Demo PIN: 1234</span></p>
    <div class="pin-dots" id="pinDots">${[0,1,2,3].map(i => `<span class="pin-dot${i===0?'':''}" data-i="${i}"></span>`).join('')}</div>
    <div class="pin-err" id="pinErr" role="alert"></div>
    <div class="keypad" id="keypad">
      ${[1,2,3,4,5,6,7,8,9].map(n => `<button class="key" data-k="${n}">${n}</button>`).join('')}
      <button class="key fn" data-k="face">Face ID</button>
      <button class="key" data-k="0">0</button>
      <button class="key fn" data-k="del" aria-label="Delete">Delete</button>
    </div>
    <div class="login-foot">
      <button class="btn ghost sm" data-k="face" style="border-radius:999px">${I.faceid}<span>Log on with Face ID</span></button>
      <button class="small muted" id="forgotPin" style="text-decoration:underline;margin-top:12px">Forgot your PIN?</button>
    </div>
  </section>`;
  $('#keypad').addEventListener('click', e => {
    const k = e.target.closest('[data-k]')?.dataset.k; if (!k) return;
    if (k === 'face') return loginOk();
    if (k === 'del') { pin = pin.slice(0, -1); paintPin(); return; }
    if (pin.length >= 4) return;
    pin += k; paintPin();
    if (pin.length === 4) setTimeout(() => {
      if (pin === state.login.pin) loginOk();
      else { $('#pinErr').textContent = 'Incorrect PIN. Try again.'; pin = ''; paintPin(); $('#pinDots').animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:220}); }
    }, 120);
  });
  $('#forgotPin').addEventListener('click', () => toast('In the real app this opens NetBank to reset your PIN.'));
  function paintPin() { $$('#pinDots .pin-dot').forEach((d, i) => d.classList.toggle('on', i < pin.length)); }
}
function loginOk() {
  session.loggedIn = true; sessionStorage.setItem('cb-logged-in', '1');
  route('#/home');
}

/* ------------------------------------------------------------------ home */
function renderHome() {
  const u = state.user;
  const main = acc('smart'), rest = state.accounts.filter(a => a.id !== 'smart');
  const recent = state.transactions.filter(t => t.account === 'smart').slice(0, 4);
  return `
  <section class="screen">
    <header class="topbar" style="border:0;background:transparent">
      <div class="avatar">${AVATAR}</div>
      <button class="icon-btn" aria-label="Notifications" data-act="notifications">${I.bell}</button>
      <button class="icon-btn" aria-label="Search" data-act="search">${I.search}</button>
      <button class="icon-btn" aria-label="Help" data-act="ceba">${I.info}</button>
    </header>
    <div class="greet">Hi ${esc(u.name)}</div>
    <span class="pill gold">★ ${esc(u.yello)}</span>

    <label class="searchbar" for="globalSearch">
      ${I.search}
      <input id="globalSearch" type="search" placeholder='Search "Transactions"' aria-label="Search accounts and transactions">
    </label>

    <div class="account-hero">
      <div class="hero-top">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <span class="name">${esc(main.name)}</span>
          <button aria-label="Account options" data-act="account-menu" data-id="${main.id}" style="padding:4px">•••</button>
        </div>
        <div class="balances">
          <div>
            <div class="bal" data-balance>${hb(main.balance)}</div>
            <div class="avail">Balance ${hb(main.available)}</div>
          </div>
          <button class="btn primary sm" data-act="transfer" data-from="${main.id}">Transfer</button>
        </div>
      </div>
      <div class="hero-bottom">
        ${rest.map(a => `
          <div class="row" data-act="open-account" data-id="${a.id}" role="button" tabindex="0">
            <div class="grow"><div class="title">${esc(a.name)}</div></div>
            <div class="right">${hb(a.balance)}</div>
          </div>`).join('')}
      </div>
    </div>

    <div class="section-title"><h2>Quick actions</h2><button data-act="all-actions">View all</button></div>
    <div class="tile-grid">
      <button class="tile" data-act="transfer"><span class="ic">${I.send}</span><b>Transfer money</b><span>Between your accounts</span></button>
      <button class="tile" data-act="pay"><span class="ic">${I.pay}</span><b>Pay someone</b><span>PayID, BSB or BPAY</span></button>
      <button class="tile" data-act="cards"><span class="ic">${I.cards}</span><b>Cards</b><span>Lock, limits &amp; details</span></button>
      <button class="tile" data-act="for-you"><span class="ic">${I.star}</span><b>CommBank Yello</b><span>${state.points.toLocaleString()} pts</span></button>
    </div>

    <div class="section-title"><h2>Recent activity</h2><button data-act="open-account" data-id="smart">See all</button></div>
    <div class="card" style="padding:4px 16px">
      ${recent.map(txnRow).join('')}
    </div>

    <div class="section-title"><h2>For you</h2><button data-act="for-you">Open</button></div>
    <div class="card white">
      <div style="display:flex;gap:12px;align-items:center">
        <span class="ic" style="width:38px;height:38px;border-radius:12px;background:var(--yellow);display:grid;place-items:center">${I.gift}</span>
        <div class="grow"><b style="font-size:15px">${esc(state.offers[0].merchant)}</b><div class="small muted">${esc(state.offers[0].offer)}</div></div>
      </div>
    </div>
  </section>`;
}

function txnRow(t) {
  const isCredit = t.amount > 0;
  return `<div class="row" data-act="txn" data-id="${t.id}" role="button" tabindex="0">
    <div class="grow">
      <div class="title">${esc(t.merchant)}</div>
      <div class="sub">${fmtDate(t.date)} · ${esc(t.category || 'Card purchase')}</div>
    </div>
    <div class="right ${isCredit ? 'pos' : ''}">${hb(Math.abs(t.amount))}${isCredit ? '' : ''}</div>
  </div>`;
}

/* ------------------------------------------------------------------ accounts */
function renderAccounts() {
  const list = state.accounts;
  const inc = state.insights.week;
  return `
  <section class="screen">
    <header class="topbar">
      <button class="avatar" data-act="profile" aria-label="Profile">${AVATAR}</button>
      <h1>Accounts</h1>
      <button class="icon-btn" data-act="settings" aria-label="Settings">${I.gear}</button>
    </header>
    <div class="seg" role="tablist">
      <button role="tab" aria-selected="true" class="active" data-act="acc-overview">Overview</button>
      <button role="tab" aria-selected="false" data-act="acc-insights">Insights</button>
    </div>

    <div class="section-title" style="margin-top:18px"><h2>Total balance</h2><button data-act="toggle-hide">${state.hidden ? 'Show' : 'Hide'}</button></div>
    <div class="card yellow" style="display:flex;align-items:center;justify-content:space-between">
      <div><div class="small" style="opacity:.75">All accounts</div><div style="font-size:28px;font-weight:800;letter-spacing:-.5px">${hb(totalBalance())}</div></div>
      <span style="opacity:.75">${I.chart}</span>
    </div>

    <div class="section-title"><h2>Your accounts</h2><button data-act="add-account">+ Open</button></div>
    ${list.map(a => `
      <div class="card white" style="margin-bottom:10px" data-act="open-account" data-id="${a.id}" role="button" tabindex="0">
        <div style="display:flex;justify-content:space-between;gap:12px;align-items:center">
          <div>
            <div style="font-weight:650">${esc(a.name)}</div>
            <div class="sub">${esc(a.kind)} · ${esc(a.number)}</div>
          </div>
          <div class="right" style="font-size:17px">${hb(a.balance)}</div>
        </div>
      </div>`).join('')}

    <div class="section-title"><h2>Weekly insights</h2><button data-act="edit-cycle">Edit cycle</button></div>
    <div class="small muted" style="margin:-4px 0 10px">${inc.range} · ${inc.left}</div>
    <div class="card">
      <div class="small muted">Cash flow</div>
      <div style="font-weight:650;margin:4px 0 8px">You’re <b>spending less</b> than usual. Nice.</div>
      ${cashflowChart(inc)}
    </div>
    <div class="section-title"><h2>Spending &amp; bills</h2><span class="small muted">64% of income</span></div>
    <div class="tile-grid">
      <button class="tile" data-act="insights-detail"><span class="ic" style="background:#FDEDE8">${I.wallet}</span><b>Spending</b><span>$462 this week</span></button>
      <button class="tile" data-act="insights-detail"><span class="ic" style="background:#E6F4F5">${I.clock}</span><b>Bills</b><span>Next: AGL 15 Jan</span></button>
    </div>
  </section>`;
}

function cashflowChart(inc) {
  const max = Math.max(inc.income, inc.spending, inc.saving, inc.investing);
  const bars = [
    ['Income', inc.income, 'var(--yellow)'],
    ['Spending', inc.spending, 'var(--coral)'],
    ['Saving', inc.saving, 'var(--peri)'],
    ['Investing', inc.investing, 'var(--teal)']
  ];
  return `<div class="chart" role="img" aria-label="Weekly cash flow: income $1,040, spending $462, saving $498, investing $213">
    ${bars.map(([lbl, v, c]) => `
      <div class="bar"><span class="val">$${v.toLocaleString()}</span>
        <span class="fill" style="height:${Math.max(8, Math.round(v / max * 100))}%;background:${c}"></span>
        <span class="lbl">${lbl}</span></div>`).join('')}
  </div>`;
}

/* ------------------------------------------------------------------ account detail */
function renderAccount(id) {
  const a = acc(id); if (!a) return `<section class="screen"><p>Account not found.</p></section>`;
  const txns = state.transactions.filter(t => t.account === id);
  return `
  <section class="screen">
    <header class="topbar">
      <button class="icon-btn" data-act="back" aria-label="Back">${I.back}</button>
      <h1>${esc(a.name)}</h1>
      <button class="icon-btn" data-act="account-menu" data-id="${a.id}" aria-label="Options">${I.plus}</button>
    </header>
    <div class="card ${a.balance > 0 ? 'yellow' : ''}" style="display:flex;justify-content:space-between;align-items:flex-end">
      <div><div class="small" style="opacity:.75">Available</div><div style="font-size:30px;font-weight:800;letter-spacing:-.5px">${hb(a.available)}</div></div>
      <div class="right"><div class="small" style="opacity:.75">Balance</div><div style="font-weight:700">${hb(a.balance)}</div></div>
    </div>
    <div class="small muted" style="margin:10px 2px">BSB ${esc(a.bsb)} · Account ${esc(a.number)}</div>
    <div style="display:flex;gap:10px;margin:12px 0">
      <button class="btn primary" data-act="transfer" data-from="${a.id}">Transfer</button>
      <button class="btn ghost" data-act="account-menu" data-id="${a.id}">More</button>
    </div>
    <div class="section-title"><h2>Transactions</h2><span class="small muted">${txns.length} shown</span></div>
    <div class="card" style="padding:4px 16px">
      ${txns.length ? txns.map(txnRow).join('') : `<p class="muted small" style="padding:12px 0">No transactions yet.</p>`}
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ pay */
function renderPay() {
  const recent = state.transactions.filter(t => t.category === 'Transfer').slice(0, 3);
  return `
  <section class="screen">
    <header class="topbar"><h1>Pay</h1><button class="icon-btn" data-act="pay-help" aria-label="Help">${I.info}</button></header>
    <div class="tile-grid" style="margin-top:6px">
      <button class="tile" data-act="transfer"><span class="ic">${I.send}</span><b>Transfer between accounts</b><span>Move money</span></button>
      <button class="tile" data-act="pay-someone"><span class="ic">${I.pay}</span><b>Pay someone</b><span>PayID or BSB</span></button>
      <button class="tile" data-act="bpay"><span class="ic">${I.wallet}</span><b>BPAY</b><span>Bills &amp; invoices</span></button>
      <button class="tile" data-act="pay-overseas"><span class="ic">${I.globe}</span><b>Overseas transfer</b><span>35+ currencies</span></button>
    </div>
    <div class="section-title"><h2>Recent recipients</h2><button data-act="pay-someone">+ New</button></div>
    <div class="card">
      <div class="row" data-act="pay-someone" role="button" tabindex="0"><div class="avatar" style="width:36px;height:36px;background:var(--surface)">LC</div><div class="grow"><div class="title">Lauren Cheng</div><div class="sub">PayID · lauren@example.com</div></div><span class="muted">${I.chev}</span></div>
      <div class="row" data-act="pay-someone" role="button" tabindex="0"><div class="avatar" style="width:36px;height:36px;background:var(--surface)">JM</div><div class="grow"><div class="title">James Mitchell</div><div class="sub">BSB 123-456 · 1234 5678</div></div><span class="muted">${I.chev}</span></div>
      <div class="row" data-act="pay-someone" role="button" tabindex="0"><div class="avatar" style="width:36px;height:36px;background:var(--surface)">+</div><div class="grow"><div class="title">New recipient</div><div class="sub">Add a PayID or bank account</div></div><span class="muted">${I.chev}</span></div>
    </div>
    <div class="section-title"><h2>Recent transfers</h2></div>
    <div class="card" style="padding:4px 16px">
      ${recent.length ? recent.map(txnRow).join('') : `<p class="small muted" style="padding:12px 0">Your transfers will show here.</p>`}
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ cards */
function renderCards() {
  return `
  <section class="screen">
    <header class="topbar"><h1>Cards</h1><button class="icon-btn" data-act="card-settings" aria-label="Card settings">${I.gear}</button></header>
    <div class="chips" style="margin-bottom:8px">
      ${state.cards.map((c, i) => `<button class="chipbtn ${i === 0 ? 'active' : ''}" data-act="card-chip" data-id="${c.id}">${c.type === 'debit' ? 'Visa Debit' : 'Awards Mastercard'}</button>`).join('')}
    </div>
    <div id="cardStage">
      ${state.cards.map((c, i) => cardFace(c, i)).join('')}
    </div>
    <div style="display:flex;gap:10px;margin:14px 0">
      <button class="btn ghost" data-act="card-toggle-lock">${state.cards[0].locked ? 'Unlock card' : 'Lock card'}</button>
      <button class="btn primary" data-act="card-actions">Manage</button>
    </div>
    <div class="section-title"><h2>Card activity</h2><button data-act="open-account" data-id="smart">All</button></div>
    <div class="card" style="padding:4px 16px">
      ${state.transactions.filter(t => t.account === 'smart' && t.amount < 0).slice(0, 5).map(txnRow).join('')}
    </div>
    <div class="notice">${I.shield}<div><b>Your card, your control.</b><div class="small muted">Lock, set limits and block online payments any time.</div></div></div>
  </section>`;
}
function cardFace(c, i) {
  return `<div class="card-face ${c.type}" data-card="${c.id}" style="${i === 0 ? '' : 'display:none;'}">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">
      <div class="brand">CommBank</div>${c.type === "debit" ? `<span style="font-weight:800;font-style:italic;letter-spacing:.5px">VISA</span>` : `<div class="dot-logo"><i></i><i></i></div>`}
    </div>
    <div class="chip" style="margin-top:6px"></div>
    <div class="num">${c.number}</div>
    <div class="foot"><span>${esc(c.name)}</span><span>EXP ${c.expiry}</span></div>
    ${c.locked ? `<div style="position:absolute;inset:0;border-radius:20px;background:rgba(0,0,0,.45);color:#fff;display:grid;place-items:center;font-weight:700;letter-spacing:1px">CARD LOCKED</div>` : ''}
  </div>`;
}

/* ------------------------------------------------------------------ for you (Yello) */
function renderForYou() {
  return `
  <section class="screen">
    <header class="topbar">
      <button class="avatar" data-act="profile" aria-label="Profile">${AVATAR}</button>
      <h1>CommBank Yello</h1>
      <button class="icon-btn" data-act="settings" aria-label="Settings">${I.gear}</button>
    </header>
    <div class="yello-card">
      <div style="display:flex;justify-content:space-between;align-items:center"><b>Gold</b><button aria-label="Yello details">${I.chev}</button></div>
      <div class="pts" style="margin:10px 0 4px">${state.points.toLocaleString()} pts</div>
      <div style="display:flex;gap:16px;font-size:13px"><button style="text-decoration:underline">View activity</button><button style="text-decoration:underline">Use points</button></div>
    </div>
    <div class="tile-grid" style="margin-top:12px">
      <button class="tile" data-act="yello-offers"><span class="ic">${I.gift}</span><b>Offers</b><span>Earn points</span></button>
      <button class="tile" data-act="yello-banking"><span class="ic">${I.shield}</span><b>Banking</b><span>Earn points</span></button>
      <button class="tile" data-act="yello-perks"><span class="ic">${I.star}</span><b>Perks</b><span>For your tier</span></button>
      <button class="tile" data-act="yello-win"><span class="ic">${I.chart}</span><b>Win $10k</b><span>Monthly draw</span></button>
    </div>
    <div class="section-title"><h2>Featured (4)</h2></div>
    ${state.offers.map(o => `
      <div class="card white" style="margin-bottom:10px;display:flex;gap:12px;align-items:center">
        <span style="width:44px;height:44px;border-radius:14px;background:var(--surface);display:grid;place-items:center;font-weight:700">${esc(o.merchant[0])}</span>
        <div class="grow"><div style="font-weight:650">${esc(o.merchant)}</div><div class="small muted">${esc(o.offer)}</div></div>
        <span class="tiny" style="background:var(--yellow-50);padding:6px 10px;border-radius:999px;font-weight:650">${esc(o.pts)}</span>
      </div>`).join('')}
  </section>`;
}

/* ------------------------------------------------------------------ profile / settings */
function renderProfile() {
  return `
  <section class="screen">
    <header class="topbar"><button class="icon-btn" data-act="back" aria-label="Back">${I.back}</button><h1>Profile</h1><button class="icon-btn" data-act="settings" aria-label="Settings">${I.gear}</button></header>
    <div class="card" style="display:flex;gap:14px;align-items:center">
      <div class="avatar" style="width:56px;height:56px">${AVATAR}</div>
      <div><div style="font-size:19px;font-weight:750">${esc(state.user.name)}</div><span class="pill gold">★ ${esc(state.user.yello)}</span></div>
    </div>
    <div class="card white" style="margin-top:12px;padding:4px 16px">
      <div class="row" data-act="open-account" data-id="smart" role="button" tabindex="0"><div class="grow"><div class="title">Personal details</div><div class="sub">Name, address, contact</div></div><span class="muted">${I.chev}</span></div>
      <div class="row" data-act="settings" role="button" tabindex="0"><div class="grow"><div class="title">App settings</div><div class="sub">Security, notifications, appearance</div></div><span class="muted">${I.chev}</span></div>
      <div class="row" data-act="ceba" role="button" tabindex="0"><div class="grow"><div class="title">Help &amp; support</div><div class="sub">Chat with Ceba 24/7</div></div><span class="muted">${I.chev}</span></div>
      <div class="row" data-act="logout" role="button" tabindex="0"><div class="grow"><div class="title">Log off</div><div class="sub">End this session</div></div><span class="muted">${I.chev}</span></div>
    </div>
    <div class="section-title"><h2>Investing</h2><button data-act="investing">Open</button></div>
    <div class="card white"><div style="display:flex;justify-content:space-between"><span>Total</span><b>$900.20</b></div><div class="small muted" style="margin-top:4px">Everyday Investing · Pocket ETFs · CommSec</div></div>
  </section>`;
}

function renderSettings() {
  return `
  <section class="screen">
    <header class="topbar"><button class="icon-btn" data-act="back" aria-label="Back">${I.back}</button><h1>Settings</h1></header>
    <div class="card white" style="padding:4px 16px">
      <div class="row"><div class="grow"><div class="title">Hide balances</div><div class="sub">Mask amounts across the app</div></div>
        <button class="chipbtn ${state.hidden ? 'active' : ''}" data-act="toggle-hide">${state.hidden ? 'On' : 'Off'}</button></div>
      <div class="row"><div class="grow"><div class="title">Face ID</div><div class="sub">Log on with Face ID</div></div>
        <button class="chipbtn" data-act="faceid-toggle">On</button></div>
      <div class="row"><div class="grow"><div class="title">Notifications</div><div class="sub">Balance alerts, payments</div></div>
        <button class="chipbtn active" data-act="notif-toggle">On</button></div>
      <div class="row"><div class="grow"><div class="title">Reset demo data</div><div class="sub">Restore the starting balances</div></div>
        <button class="chipbtn" data-act="reset-demo">Reset</button></div>
    </div>
    <p class="tiny muted" style="margin-top:16px;line-height:1.5">A clone built for demonstration. Not affiliated with Commonwealth Bank of Australia. Data is local to this device only.</p>
  </section>`;
}

/* ------------------------------------------------------------------ Ceba chat */
let chatLog = null;
function renderCeba() {
  if (!chatLog) chatLog = [
    { who: 'bot', text: 'I’m your virtual assistant. I can get you instant answers or connect you to the right specialist.' },
    { who: 'bot', text: 'How can I help?' }
  ];
  return `
  <section class="screen" style="display:flex;flex-direction:column;min-height:calc(100dvh - 24px);padding-bottom:0">
    <header class="topbar"><button class="icon-btn" data-act="back" aria-label="Back">${I.back}</button><h1>Ceba</h1><span class="tiny muted">Online</span></header>
    <div class="chat" id="chatLog">
      ${chatLog.map(m => m.who === 'bot'
        ? `<div class="msg bot"><div class="who"><span class="ava">${I.ceba}</span>Ceba</div>${esc(m.text)}</div>`
        : `<div class="msg user">${esc(m.text)}</div>`).join('')}
    </div>
    <div class="quick" id="quickReplies">
      <button data-q="What's my balance?">What's my balance?</button>
      <button data-q="Block my card">Block my card</button>
      <button data-q="Update my mobile number">Update my mobile number</button>
      <button data-q="Recent transactions">Recent transactions</button>
    </div>
    <form class="chat-input" id="chatForm">
      <input id="chatInput" placeholder="Message Ceba" aria-label="Message Ceba">
      <button type="submit" aria-label="Send">${I.send}</button>
    </form>
  </section>`;
}
function cebaReply(q) {
  const ql = q.toLowerCase();
  if (/balance/.test(ql)) return `Your Smart Access balance is ${money(acc('smart').balance)}. You have ${money(acc('smart').available)} available. Want me to open your accounts?`;
  if (/block|lock|card/.test(ql)) {
    const c = state.cards[0]; c.locked = true; save();
    return `Done — your Smart Access Visa Debit is now locked. You can unlock it any time in Cards.`;
  }
  if (/mobile|number/.test(ql)) return `I can help you update your mobile number. Choose if your new mobile number is an Australian mobile phone number or an international number.`;
  if (/transaction|recent|spend/.test(ql)) {
    const t = state.transactions.slice(0, 3).map(x => `${x.merchant} ${money(x.amount)}`).join(', ');
    return `Here are your latest three: ${t}.`;
  }
  if (/transfer|pay/.test(ql)) return `You can transfer money from Pay → Transfer between accounts. Shall I open Pay for you?`;
  if (/statement/.test(ql)) return `You can download statements from each account. Open Accounts and choose the account you want.`;
  return `I can help with balances, cards, payments, statements and updating your details. Which one would you like?`;
}

/* ------------------------------------------------------------------ investing */
function renderInvesting() {
  return `
  <section class="screen">
    <header class="topbar"><button class="icon-btn" data-act="back" aria-label="Back">${I.back}</button><h1>Investing</h1><button class="icon-btn" data-act="investing-help">${I.info}</button></header>
    <div class="seg"><button class="active">Portfolio</button><button>Explore</button><button>Learn</button></div>
    <div class="card yellow" style="margin-top:14px;display:flex;justify-content:space-between"><span class="small">Total</span><b style="font-size:22px">$900.20</b></div>
    <div class="card white" style="margin-top:12px;padding:4px 16px">
      <div class="row"><div class="grow"><div class="title">Everyday Investing</div><div class="sub">Balance</div></div><div class="right">$100.00</div></div>
      <div class="row"><div class="grow"><div class="title">Pocket ETFs</div><div class="sub">Balance · <span class="pos">▲ $1.38 (0.69%)</span></div></div><div class="right">$300.00</div></div>
      <div class="row"><div class="grow"><div class="title">CommSec Australian Shares</div><div class="sub">Balance · <span style="color:var(--red)">▼ $1.38 (0.69%)</span></div></div><div class="right">$500.20</div></div>
    </div>
    <p class="tiny muted" style="margin-top:14px">Total as at 12:34 pm 07 Oct 2026 (Syd time).</p>
  </section>`;
}

/* ------------------------------------------------------------------ transfer / pay flows */
function transferSheet(fromId) {
  const from = acc(fromId || 'smart');
  const opts = state.accounts.map(a => `<option value="${a.id}" ${a.id === from.id ? 'selected' : ''}>${esc(a.name)} — ${money(a.balance)}</option>`).join('');
  openSheet(`
    <h3>Transfer between accounts</h3>
    <p class="small muted">Move money instantly between your CommBank accounts.</p>
    <div class="field"><label for="tFrom">From</label><div class="box sel"><select id="tFrom" style="border:0;outline:0;flex:1;font-size:15px;background:transparent">${opts}</select></div></div>
    <div class="field"><label for="tTo">To</label><div class="box sel"><select id="tTo" style="border:0;outline:0;flex:1;font-size:15px;background:transparent">${state.accounts.filter(a => a.id !== from.id).map(a => `<option value="${a.id}">${esc(a.name)} — ${money(a.balance)}</option>`).join('')}</select></div></div>
    <div class="field"><label for="tAmt">Amount</label><div class="box"><span>$</span><input id="tAmt" inputmode="decimal" placeholder="0.00" autocomplete="off"></div></div>
    <div class="field"><label for="tDesc">Description (optional)</label><div class="box"><input id="tDesc" placeholder="What's it for?"></div></div>
    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="btn ghost" data-act="close-sheet">Cancel</button>
      <button class="btn primary" data-act="do-transfer">Transfer</button>
    </div>`);
}
function doTransfer() {
  const from = $('#tFrom')?.value, to = $('#tTo')?.value;
  const amt = parseFloat(($('#tAmt')?.value || '').replace(/[^0-9.]/g, ''));
  const desc = ($('#tDesc')?.value || '').trim() || 'Transfer';
  if (!amt || amt <= 0) return toast('Enter an amount to transfer.');
  if (from === to) return toast('Pick two different accounts.');
  if (amt > acc(from).balance) return toast('Not enough available funds.');
  addTxn(from, `Transfer to ${acc(to).name}`, 'Transfer', -amt);
  addTxn(to, `Transfer from ${acc(from).name}`, 'Transfer', amt);
  closeSheet(); render(); toast(`Transferred ${money(amt)} to ${acc(to).name}`);
  sessionStorage.setItem('cb-last-txn', JSON.stringify({ to: acc(to).name, amt }));
}

function paySomeoneSheet() {
  openSheet(`
    <h3>Pay someone</h3>
    <p class="small muted">PayID, BSB &amp; account, or a saved recipient.</p>
    <div class="field"><label for="pName">To</label><div class="box"><input id="pName" value="Lauren Cheng" placeholder="Name or PayID"></div></div>
    <div class="field"><label for="pBsb">BSB</label><div class="box"><input id="pBsb" value="123-456" inputmode="numeric"></div></div>
    <div class="field"><label for="pAcc">Account number</label><div class="box"><input id="pAcc" value="1234 5678" inputmode="numeric"></div></div>
    <div class="field"><label for="pAmt">Amount</label><div class="box"><span>$</span><input id="pAmt" inputmode="decimal" placeholder="0.00"></div></div>
    <div class="field"><label for="pFrom">From</label><div class="box sel"><select id="pFrom" style="border:0;outline:0;flex:1;font-size:15px;background:transparent">${state.accounts.map(a => `<option value="${a.id}">${esc(a.name)} — ${money(a.balance)}</option>`).join('')}</select></div></div>
    <button class="btn primary" style="margin-top:14px" data-act="do-pay">Next</button>
    <p class="tiny muted" style="margin-top:12px">We’ll check the account name before you pay. Anyone can fall victim to a scam.</p>`);
}
function payCheckSheet() {
  const name = $('#pName')?.value || 'Lauren Cheng', bsb = $('#pBsb')?.value || '123-456', an = $('#pAcc')?.value || '1234 5678';
  const amt = parseFloat(($('#pAmt')?.value || '0').replace(/[^0-9.]/g, '')) || 0;
  const from = $('#pFrom')?.value || 'smart';
  openSheet(`
    <h3>Recipient name check</h3>
    <p class="small muted">We searched the account details you entered to check you’re paying the right recipient.</p>
    <div class="notice" style="background:#EFF6FF"><span style="color:#1668D6">${I.info}</span><div><b>The account is in the name of ${esc(name)}</b><div class="small muted">The recipient bank has confirmed the name you entered matches the account holder’s name.</div></div></div>
    <div class="divider"></div>
    <div class="small muted">You entered</div>
    <div style="margin:8px 0 2px"><div class="tiny muted">Account name</div><div>${esc(name)}</div></div>
    <div style="margin:8px 0 2px"><div class="tiny muted">BSB</div><div>${esc(bsb)}</div></div>
    <div style="margin:8px 0 2px"><div class="tiny muted">Account number</div><div>${esc(an)}</div></div>
    <div class="divider"></div>
    <div style="display:flex;justify-content:space-between"><span>Amount</span><b>${money(amt)}</b></div>
    <div style="display:flex;justify-content:space-between;margin-top:6px"><span>From</span><span>${esc(acc(from).name)}</span></div>
    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="btn ghost" data-act="close-sheet">Cancel</button>
      <button class="btn primary" data-act="do-pay-now" data-amt="${amt}" data-from="${from}" data-name="${esc(name)}">Pay now</button>
    </div>`);
}

/* ------------------------------------------------------------------ render + events */
function render() {
  const hash = location.hash.replace(/^#\/?/, '') || 'home';
  const [head, arg] = hash.split('/');
  const app = $('#app');

  if (!session.loggedIn) { renderLogin(); return; }

  const tabs = ['home', 'accounts', 'pay', 'cards', 'foryou'];
  const showTabs = tabs.includes(head) || head === 'profile';
  $('#tabbar').hidden = !showTabs;
  app.classList.toggle('no-tabs', !showTabs);

  let html = '';
  switch (head) {
    case 'home': html = renderHome(); break;
    case 'accounts': html = renderAccounts(); break;
    case 'account': html = renderAccount(arg); break;
    case 'pay': html = renderPay(); break;
    case 'cards': html = renderCards(); break;
    case 'foryou': html = renderForYou(); break;
    case 'profile': html = renderProfile(); break;
    case 'settings': html = renderSettings(); break;
    case 'ceba': html = renderCeba(); break;
    case 'investing': html = renderInvesting(); break;
    default: html = renderHome();
  }
  app.innerHTML = html;
  app.scrollTop = 0;
  paintTab(head);
  bindScreen();
}

function paintTab(active) {
  const tabs = [
    ['home', 'Home', I.home],
    ['accounts', 'Accounts', I.accounts],
    ['pay', 'Pay', I.pay],
    ['cards', 'Cards', I.cards],
    ['foryou', 'For you', I.star]
  ];
  $('#tabbar').innerHTML = tabs.map(([id, label, ic]) => `
    <a class="tab ${active === id ? 'active' : ''}" href="#/${id}" aria-current="${active === id ? 'page' : 'false'}">
      ${ic}<span>${label}</span>${id === 'foryou' ? '<span class="dot"></span>' : ''}
    </a>`).join('');
}

function bindScreen() {
  const app = $('#app');
  app.onclick = e => {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const act = el.dataset.act, id = el.dataset.id;

    switch (act) {
      case 'back': return goBack();
      case 'profile': return route('#/profile');
      case 'settings': return route('#/settings');
      case 'ceba': return route('#/ceba');
      case 'investing': return route('#/investing');
      case 'notifications': return openSheet(`<h3>Notifications</h3>${state.notifications.map(n => `<div class="row"><div class="grow"><div class="title">${esc(n.title)}</div><div class="sub">${esc(n.at)}</div></div></div>`).join('')}<button class="btn ghost" style="margin-top:12px" data-act="close-sheet">Close</button>`);
      case 'search': return $('#globalSearch')?.focus();
      case 'transfer': return transferSheet(el.dataset.from);
      case 'do-transfer': return doTransfer();
      case 'pay-someone': return paySomeoneSheet();
      case 'do-pay': return payCheckSheet();
      case 'do-pay-now': {
        const amt = parseFloat(el.dataset.amt || '0') || 0, from = el.dataset.from, name = el.dataset.name;
        if (!amt || amt <= 0) return toast('Enter an amount first.');
        if (amt > acc(from).balance) return toast('Not enough available funds.');
        addTxn(from, `Payment to ${name}`, 'Transfer', -amt);
        closeSheet(); render(); toast(`Paid ${money(amt)} to ${name}`);
        return;
      }
      case 'bpay': return openSheet(`<h3>BPAY</h3><p class="small muted">Choose a biller to pay.</p><div class="card white" style="padding:4px 16px"><div class="row"><div class="grow"><div class="title">AGL Energy</div><div class="sub">Biller 123456 · Ref 0091 2233 4411</div></div><span class="muted">${I.chev}</span></div><div class="row"><div class="grow"><div class="title">+ Add a biller</div><div class="sub">Enter BPAY details from your bill</div></div><span class="muted">${I.chev}</span></div></div><button class="btn primary" style="margin-top:14px" data-act="close-sheet">Done</button>`);
      case 'pay-overseas': return openSheet(`<h3>Send money to Japan</h3><p class="small muted">Overseas transfer</p><div class="field"><label>From</label><div class="box">Smart Access · ${money(acc('smart').balance)}</div></div><div class="field"><label>Amount in Australian Dollars</label><div class="box"><span>AUD</span><input placeholder="0.00" inputmode="decimal"></div></div><div class="notice" style="background:var(--cream)">${I.globe}<div><b>1 AUD = 109.98 YEN</b><div class="small muted">The exchange rate has been updated.</div></div></div><button class="btn primary" data-act="close-sheet">Continue</button>`);
      case 'pay-help': return toast('Ceba can help 24/7.');
      case 'open-account': return route(`#/account/${id}`);
      case 'account-menu': return openSheet(`<h3>${esc(acc(id)?.name || 'Account')}</h3><div class="card white" style="padding:4px 16px"><div class="row"><div class="grow"><div class="title">Copy BSB &amp; account number</div></div></div><div class="row"><div class="grow"><div class="title">View statements</div></div></div><div class="row"><div class="grow"><div class="title">Account settings</div></div></div></div><button class="btn ghost" style="margin-top:12px" data-act="close-sheet">Close</button>`);
      case 'acc-insights': return route('#/accounts') || toast('Weekly insights are below.');
      case 'insights-detail': return toast('Spending detail is in the Insights tab below.');
      case 'edit-cycle': return toast('Weekly cycle: Mon–Sun. Edit it in the full app.');
      case 'all-actions': return openSheet(`<h3>All actions</h3><div class="tile-grid"><button class="tile" data-act="transfer"><span class="ic">${I.send}</span><b>Transfer</b><span></span></button><button class="tile" data-act="pay-someone"><span class="ic">${I.pay}</span><b>Pay someone</b><span></span></button><button class="tile" data-act="bpay"><span class="ic">${I.wallet}</span><b>BPAY</b><span></span></button><button class="tile" data-act="cards"><span class="ic">${I.cards}</span><b>Cards</b><span></span></button></div>`);
      case 'card-chip': {
        $$('#cardStage .card-face').forEach(c => c.style.display = c.dataset.card === id ? '' : 'none');
        $$('.chipbtn[data-act="card-chip"]').forEach(b => b.classList.toggle('active', b.dataset.id === id));
        return;
      }
      case 'card-toggle-lock': {
        const c = state.cards[0]; c.locked = !c.locked; save(); render(); toast(c.locked ? 'Card locked' : 'Card unlocked');
        return;
      }
      case 'card-actions': return openSheet(`<h3>Card controls</h3><div class="card white" style="padding:4px 16px"><div class="row"><div class="grow"><div class="title">View card details</div><div class="sub">${state.cards[0].number} · EXP ${state.cards[0].expiry}</div></div><span class="muted">${I.eye}</span></div><div class="row"><div class="grow"><div class="title">Set a card limit</div><div class="sub">Daily spend limit</div></div><span class="muted">${I.chev}</span></div><div class="row"><div class="grow"><div class="title">Block online payments</div></div></div><div class="row"><div class="grow"><div class="title">Report lost, stolen or damaged</div></div></div></div><button class="btn ghost" style="margin-top:12px" data-act="close-sheet">Close</button>`);
      case 'card-settings': return openSheet(`<h3>Card settings</h3><p class="small muted">Lock your card, set limits, change your PIN.</p><button class="btn primary" data-act="card-toggle-lock">${state.cards[0].locked ? 'Unlock card' : 'Lock card'}</button><button class="btn ghost" style="margin-top:10px" data-act="close-sheet">Close</button>`);
      case 'toggle-hide': { state.hidden = !state.hidden; save(); render(); return; }
      case 'faceid-toggle': case 'notif-toggle': return toast('Saved');
      case 'reset-demo': { state = structuredClone(DEFAULTS); save(); render(); return toast('Demo data reset'); }
      case 'logout': { session.loggedIn = false; sessionStorage.removeItem('cb-logged-in'); route('#/login'); return; }
      case 'yello-offers': return openSheet(`<h3>Offers</h3>${state.offers.map(o => `<div class="row"><div class="grow"><div class="title">${esc(o.merchant)}</div><div class="sub">${esc(o.offer)}</div></div><span class="tiny">${esc(o.pts)}</span></div>`).join('')}<button class="btn ghost" style="margin-top:12px" data-act="close-sheet">Close</button>`);
      case 'yello-banking': return toast('You earn Yello points on everyday banking.');
      case 'yello-perks': return toast('Gold perks: offers, competitions and partner benefits.');
      case 'yello-win': return toast('You’re in the monthly $10k draw.');
      case 'txn': return openSheet(`<h3>${esc(state.transactions.find(t => t.id === id)?.merchant || 'Transaction')}</h3><p class="small muted">Card purchase</p><div class="divider"></div><div style="display:flex;justify-content:space-between"><span>Amount</span><b>${hb(state.transactions.find(t => t.id === id)?.amount || 0)}</b></div><div style="display:flex;justify-content:space-between;margin-top:6px"><span>Date</span><span>${fmtDate(state.transactions.find(t => t.id === id)?.date || '2026-12-24')}</span></div><div style="display:flex;justify-content:space-between;margin-top:6px"><span>Category</span><span>${esc(state.transactions.find(t => t.id === id)?.category || '')}</span></div><button class="btn ghost" style="margin-top:14px" data-act="close-sheet">Close</button>`);
      case 'close-sheet': return closeSheet();
      default: return;
    }
  };

  app.oninput = e => {
    if (e.target.id === 'globalSearch') {
      const q = e.target.value.trim().toLowerCase();
      if (!q) return;
      const hits = state.transactions.filter(t => (t.merchant + ' ' + (t.category || '')).toLowerCase().includes(q)).slice(0, 6);
      let box = $('#searchResults');
      if (!box) { box = document.createElement('div'); box.id = 'searchResults'; box.className = 'card white'; box.style.padding = '4px 16px'; e.target.closest('.screen').insertBefore(box, e.target.closest('.searchbar').nextSibling); }
      box.innerHTML = hits.length ? hits.map(txnRow).join('') : `<p class="small muted" style="padding:12px 0">No results for “${esc(q)}”.</p>`;
    }
  };

  const cfa = $('#chatForm');
  if (cfa) {
    cfa.onsubmit = e => {
      e.preventDefault();
      const inp = $('#chatInput'); const q = (inp.value || '').trim(); if (!q) return;
      chatLog.push({ who: 'user', text: q });
      chatLog.push({ who: 'bot', text: cebaReply(q) });
      inp.value = ''; render();
      const log = $('#chatLog'); if (log) log.scrollIntoView({ block: 'end', behavior: 'smooth' });
    };
  }
  const qr = $('#quickReplies');
  if (qr) qr.onclick = e => {
    const b = e.target.closest('button[data-q]'); if (!b) return;
    chatLog.push({ who: 'user', text: b.dataset.q });
    chatLog.push({ who: 'bot', text: cebaReply(b.dataset.q) });
    render();
    const log = $('#chatLog'); if (log) log.scrollIntoView({ block: 'end' });
  };
}

/* sheet actions (outside #app) */
$('#sheet').addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act;
  if (act === 'close-sheet') closeSheet();
  if (act === 'do-transfer') doTransfer();
  if (act === 'do-pay') payCheckSheet();
  if (act === 'do-pay-now') {
    const amt = parseFloat(el.dataset.amt || '0') || 0, from = el.dataset.from, name = el.dataset.name;
    if (!amt || amt <= 0) return toast('Enter an amount first.');
    if (amt > acc(from).balance) return toast('Not enough available funds.');
    addTxn(from, `Payment to ${name}`, 'Transfer', -amt);
    closeSheet(); render(); toast(`Paid ${money(amt)} to ${name}`);
  }
  if (act === 'card-toggle-lock') {
    state.cards[0].locked = !state.cards[0].locked; save(); closeSheet(); render(); toast(state.cards[0].locked ? 'Card locked' : 'Card unlocked');
  }
});
$('#scrim').addEventListener('click', closeSheet);

/* ------------------------------------------------------------------ boot */
window.addEventListener('hashchange', () => {
  if (!session.loggedIn && !location.hash.startsWith('#/login')) { renderLogin(); return; }
  render();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
if (!location.hash) location.hash = session.loggedIn ? '#/home' : '#/login';
render();
