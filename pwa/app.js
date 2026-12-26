/* CommBank PWA clone — rebuilt 26 Dec 2026 to match 5 real iPhone screenshots
   (Home, Accounts ×2 scroll positions, Inbox ×2 scroll positions), 1320×2868 @3x = 440×956 CSS px. */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* ------------------------------------------------------------------ icons */
const I = {
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.4" r="3.5"/><path d="M4.8 19.6c.7-3.4 3.6-5.4 7.2-5.4s6.5 2 7.2 5.4"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.6" y="5" width="18.8" height="14" rx="2.6"/><path d="m3.4 7.2 8.6 6.2 8.6-6.2"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.4 4.8h15.2a2 2 0 0 1 2 2v7.6a2 2 0 0 1-2 2h-7.4L7.6 20.4v-4H4.4a2 2 0 0 1-2-2V6.8a2 2 0 0 1 2-2Z"/><text x="12" y="14.2" text-anchor="middle" font-size="10.5" font-weight="600" fill="currentColor" stroke="none" font-family="Arial,sans-serif">?</text></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2A1.7 1.7 0 0 0 4.7 8.9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.4 1Z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.6"/><path d="m16 16 4.4 4.4"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.4" stroke-linecap="round"/><circle cx="12" cy="7.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  imp: '<svg viewBox="0 0 24 24" fill="none" stroke="#B3261E" stroke-width="1.9"><path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z"/><path d="M12 8v5.2" stroke-linecap="round"/><circle cx="12" cy="16.4" r="1" fill="#B3261E" stroke="none"/></svg>',
  sq: '<svg viewBox="0 0 10 10" width="9" height="9" style="vertical-align:-1px"><rect width="10" height="10" fill="#1A1A1A"/></svg>',

  /* status bar */
  signal: '<svg width="18" height="12" viewBox="0 0 18 12" fill="#000"><rect x="0" y="7.4" width="3" height="4.6" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.4" width="3" height="9.6" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1" opacity=".35"/></svg>',
  wifi: '<svg width="17" height="12" viewBox="0 0 17 12" fill="none"><path d="M1.2 4.2a10.6 10.6 0 0 1 14.6 0" stroke="#000" stroke-width="1.8" stroke-linecap="round"/><path d="M4.1 7a6.4 6.4 0 0 1 8.8 0" stroke="#000" stroke-width="1.8" stroke-linecap="round"/><circle cx="8.5" cy="10.3" r="1.5" fill="#000"/></svg>',
  bolt: '<svg width="8" height="10" viewBox="0 0 8 10" fill="#fff"><path d="M4.6 0 0 5.6h2.8L2.4 10 7.2 4.2H4.2L4.6 0Z"/></svg>',
  loc: '<svg width="11" height="14" viewBox="0 0 12 15"><path d="M7.8 1 1 14l3.4-5.2L11 6.6Z" fill="#000"/></svg>',
  bed: '<svg width="16" height="13" viewBox="0 0 16 13" fill="#000"><circle cx="4" cy="3.2" r="2"/><path d="M0 11.6V6.4h16v5.2h-1.6v-1.4H1.6v1.4H0Zm6.3-5.2h8v1.2h-8V6.4Zm-4.7 0h3.2v1.2H1.6V6.4Z"/></svg>',

  /* tab bar */
  home: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2.6 21.4 12 12 21.4 2.6 12Z"/></svg>',
  homeActive: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2 21.8 12 12 21.8 2.2 12Z" fill="#F5D33A"/><path d="M12 21.8 21.8 12H12Z" fill="#DDB31E"/></svg>',
  accounts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4.8" width="18" height="5.8" rx="2.9"/><rect x="3" y="13.4" width="18" height="5.8" rx="2.9"/></svg>',
  pay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.2" cy="12" r="7.4"/><path d="M18.3 12h3.5m0 0-2-2m2 2-2 2" stroke-linecap="round" stroke-linejoin="round"/><text x="10.2" y="15.9" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" stroke="none" font-family="Arial,sans-serif">$</text></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2.4" y="5.4" width="19.2" height="13.2" rx="2.6"/><path d="M7.6 9.2 10.2 12l-2.6 2.8L5 12Z" fill="currentColor" stroke="none"/></svg>',
  yello: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="9" width="18" height="11.6" rx="2.2"/><path d="M3 12.6h18M12 9v11.6"/><path d="M8.4 9a2.4 2.4 0 1 1 0-4.8C10.8 4.2 12 9 12 9s1.2-4.8 3.6-4.8a2.4 2.4 0 1 1 0 4.8"/></svg>',

  /* account icons */
  acc_card: '<svg viewBox="0 0 44 44" width="44" height="44"><rect x="5" y="10" width="34" height="24" rx="5" fill="#F5D400"/><path d="M7 18c7 5 16 9 29 10v3c-11 2-21 1-29-2Z" fill="#FFE955" opacity=".65"/><path d="M14.4 16.4 20 22l-5.6 5.4L8.8 22Z" fill="#1A1A1A" opacity=".8"/><circle cx="33" cy="29" r="4.2" fill="#E44A3D"/><rect x="28" y="15.6" width="7" height="2" rx="1" fill="#1A1A1A" opacity=".45"/></svg>',
  acc_coins: '<svg viewBox="0 0 44 44" width="44" height="44"><circle cx="20" cy="19" r="11.5" fill="#fff" stroke="#1A1A1A" stroke-width="2.2"/><circle cx="18" cy="26" r="10.5" fill="#fff" stroke="#1A1A1A" stroke-width="2.2"/><circle cx="25" cy="22" r="10.5" fill="#FFE000" stroke="#1A1A1A" stroke-width="2.2"/><text x="25" y="26.6" font-size="13.5" font-weight="700" text-anchor="middle" fill="#1A1A1A" font-family="Arial,sans-serif">$</text></svg>',
  acc_graph: '<svg viewBox="0 0 44 44" width="44" height="44" fill="none" stroke="#1A1A1A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 32 15 21.5l7 6L34 13.5"/><circle cx="7" cy="32" r="3" fill="#fff"/><circle cx="15" cy="21.5" r="3" fill="#fff"/><circle cx="22" cy="27.5" r="3" fill="#fff"/><circle cx="34" cy="13.5" r="3.4" fill="#FFE000"/></svg>',

  /* shortcuts */
  sc_bills: '<svg viewBox="0 0 44 44" width="32" height="32" fill="none" stroke="#1A1A1A" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M6 15 22 26l16-11v18.6a3.2 3.2 0 0 1-3.2 3.2H9.2A3.2 3.2 0 0 1 6 33.6V15Z"/><path d="M14.5 5.5h15v11h-15z" fill="#fff"/><path d="M17.5 9h5M17.5 12h5"/><path d="M26.4 5.8 22.6 11.4h2.8L24.6 15.8 29.4 9.6h-3l1-3.8Z" fill="#F5D400" stroke="none"/></svg>',
  sc_truyu: '<svg viewBox="0 0 44 44" width="32" height="32" fill="none" stroke="#1A1A1A" stroke-width="2.2" stroke-linejoin="round"><rect x="5" y="12" width="34" height="22" rx="4" fill="#fff"/><path d="M5 17a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v3H5v-3Z" fill="#F5D400" stroke="none"/><rect x="5" y="12" width="34" height="22" rx="4"/><circle cx="31" cy="25" r="3"/><path d="M26.4 31c.5-2 2.2-3.2 4.6-3.2s4.1 1.2 4.6 3.2" stroke-linecap="round"/><path d="M10 25.5h9M10 29h6" stroke-linecap="round"/></svg>',
  sc_invest: '<svg viewBox="0 0 44 44" width="32" height="32" fill="none" stroke="#1A1A1A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 33 16 22l7 6.5L35 14"/><circle cx="7" cy="33" r="3.2" fill="#fff"/><circle cx="16" cy="22" r="3.2" fill="#fff"/><circle cx="23" cy="28.5" r="3.2" fill="#fff"/><circle cx="35" cy="14" r="3.6" fill="#FFE000"/></svg>',
  sc_products: '<svg viewBox="0 0 44 44" width="32" height="32" fill="none" stroke="#1A1A1A" stroke-width="2.2"><rect x="7" y="7" width="13" height="13" rx="3.2" fill="#fff"/><rect x="24" y="7" width="13" height="13" rx="3.2" fill="#FFE000"/><rect x="7" y="24" width="13" height="13" rx="3.2" fill="#fff"/><rect x="24" y="24" width="13" height="13" rx="3.2" fill="#fff"/></svg>',

  /* misc tiles */
  tile_pay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 8.5h6M9 11.5h6M12 8.5V16"/></svg>',
  tile_bpay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9h10M7 13h6"/></svg>',
  tile_transfer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14m0 0-3-3m3 3-3 3M20 16H6m0 0 3-3m-3 3 3 3"/></svg>',
  tile_cardless: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9.5 8h5M9.5 12h5M9.5 16h2"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 20 4l-6 16-3.2-6.8L4 12Z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.5 9.5 0 0 1-3.4-.6L3 21l1.8-4.6A8 8 0 0 1 3.5 11.5a8.4 8.4 0 0 1 9-8.4 8.4 8.4 0 0 1 8.5 8.4Z"/></svg>'
};

/* ------------------------------------------------------------------ format */
const fmt = n => (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmt0 = n => '$' + Number(n).toLocaleString('en-AU');

/* ------------------------------------------------------------------ state */
const KEY = 'cbaCloneV2';
const DEFAULTS = {
  authed: false,
  user: { name: 'Lydia' },
  bannerAccounts: true,
  bannerInbox: true,
  inboxTab: 'bank',
  inboxFilter: 'all',
  accounts: [
    { id: 'netsaver', name: 'NetBank Saver', number: '062-692 4118 0913', available: 130.25, balance: 130.25, icon: 'coins' },
    { id: 'complete', name: 'Complete Access', number: '063-106 1067 3206', available: 2.31, balance: 10.28, icon: 'card' },
    { id: 'cdia', name: 'CDIA', number: '067-167 2851 8340', available: 0, balance: 0, icon: 'graph' },
    { id: 'smart1', name: 'Smart Access', number: '067-873 1954 4570', available: -108.47, balance: -108.47, icon: 'card' },
    { id: 'smart2', name: 'Smart Access', number: '067-873 2545 6331', available: 0, balance: 0, icon: 'card' },
    { id: 'commsec', name: 'CommSec Shares', number: '3920813', available: null, balance: 0, icon: 'graph', shares: true }
  ],
  totals: { credits: 140.53, debits: -108.47 },
  cashflow: { income: 1152, spending: 1927, foot: '21 - 27 Dec (resets tomorrow)' },
  budgets: {
    headline: '$69 over and resets tomorrow',
    items: [
      { name: 'Eating out & takeaway', amt: '$81 left', pct: 19, limit: '$100 limit' },
      { name: 'Entertainment', amt: '$150 over', pct: 100, limit: '$100 limit' }
    ]
  },
  messages: [
    { id: 'm01', month: 'December', title: 'First-time payment to new account', sub: 'Successful transactions', date: '23 Dec', unread: true },
    { id: 'm02', month: 'November', title: 'Security Alert: Please check a recent card transaction', sub: 'Security', date: '01 Nov', important: true, unread: false },
    { id: 'm03', month: 'November', title: 'Security Alert: Please check a recent card transaction', sub: 'Security', date: '01 Nov', important: true, unread: true },
    { id: 'm04', month: 'October', title: 'Successful payment', sub: 'Successful transactions', date: '28 Oct', unread: true },
    { id: 'm05', month: 'October', title: 'Successful payment', sub: 'Successful transactions', date: '13 Oct', unread: true },
    { id: 'm06', month: 'October', title: "Your statement's ready", sub: 'Online statements', date: '03 Oct', unread: true },
    { id: 'm07', month: 'September', title: 'Successful payment', sub: 'Successful transactions', date: '30 Sep', unread: true },
    { id: 'm08', month: 'September', title: 'Security Alert: Please check a recent card transaction', sub: 'Security', date: '27 Sep', important: true, unread: true },
    { id: 'm09', month: 'September', title: 'Security Alert: Please check a recent card transaction', sub: 'Security', date: '27 Sep', important: true, unread: true }
  ],
  notifications: [],
  cards: [
    { id: 'debit', type: 'debit', name: 'Complete Access Visa Debit', number: '4123 4567 8912 5678', expiry: '08/29', locked: false },
    { id: 'credit', type: 'credit', name: 'Awards Mastercard', number: '5234 8812 3312 4419', expiry: '02/28', locked: false }
  ],
  yello: { tier: 'Gold', points: 91928, offers: [
    { merchant: 'DoorDash', offer: '15% cashback on your next 3 orders', pts: '2x points' },
    { merchant: 'Origin Energy', offer: '10% back on your next bill', pts: '1x points' },
    { merchant: 'EVEN', offer: 'Win a $500 gift card', pts: '500 pts' },
    { merchant: 'Hopper', offer: '10% back on flight & hotel bookings', pts: 'Perk' }
  ] },
  transactions: [
    { id: 't1', account: 'smart1', date: '23 Dec', merchant: 'Woolworths Metro', category: 'Groceries', amount: -23.80 },
    { id: 't2', account: 'smart1', date: '22 Dec', merchant: 'Salary — Ironbark Pty Ltd', category: 'Income', amount: 2140.00 },
    { id: 't3', account: 'smart1', date: '22 Dec', merchant: 'Opal Travel', category: 'Transport', amount: -6.50 },
    { id: 't4', account: 'smart1', date: '21 Dec', merchant: 'Netflix', category: 'Subscriptions', amount: -18.99 },
    { id: 't5', account: 'smart1', date: '20 Dec', merchant: 'Ampol Foodary', category: 'Fuel', amount: -62.40 },
    { id: 't6', account: 'smart1', date: '19 Dec', merchant: 'AGL Energy', category: 'Bills', amount: -186.20 },
    { id: 't7', account: 'netsaver', date: '20 Dec', merchant: 'Transfer from Smart Access', category: 'Transfer', amount: 500.00 },
    { id: 't8', account: 'netsaver', date: '19 Dec', merchant: 'Interest', category: 'Income', amount: 11.42 },
    { id: 't9', account: 'complete', date: '18 Dec', merchant: 'Bunnings Warehouse', category: 'Home', amount: -148.50 },
    { id: 't10', account: 'cdia', date: '17 Dec', merchant: 'CommSec settlement', category: 'Transfer', amount: 0 },
    { id: 't11', account: 'smart2', date: '16 Dec', merchant: 'Qantas Airways', category: 'Travel', amount: -640.00 }
  ]
};

let S = load();
function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) return Object.assign(structuredClone(DEFAULTS), JSON.parse(raw)); } catch (e) {}
  return structuredClone(DEFAULTS);
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

let loginPin = '';
let loginErr = '';
let lastRoute = '';
let scrollMemo = {};

/* ------------------------------------------------------------------ status bar */
function renderStatus(focus) {
  const sb = $('#statusbar');
  if (!sb) return;
  sb.innerHTML = `<div class="sb-l"><span>00:08</span>${focus === 'bed' ? I.bed : I.loc}</div>` +
    `<div class="sb-r">${I.signal}${I.wifi}<span class="battery">52<span class="bolt">${I.bolt}</span></span></div>`;
}

/* ------------------------------------------------------------------ router */
function route() {
  const h = location.hash.replace(/^#\/?/, '') || 'home';
  const parts = h.split('/');
  return { name: parts[0] || 'home', params: parts.slice(1) };
}

/* ------------------------------------------------------------------ tab bar */
const TABS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'accounts', label: 'Accounts', icon: 'accounts' },
  { id: 'pay', label: 'Pay', icon: 'pay' },
  { id: 'cards', label: 'Cards', icon: 'cards' },
  { id: 'yello', label: 'CBA Yello', icon: 'yello' }
];
function renderTabs(active) {
  const tb = $('#tabbar');
  tb.innerHTML = TABS.map(t => {
    const icon = t.id === 'home' && t.id === active ? I.homeActive : I[t.icon];
    return `<button class="tab ${t.id === active ? 'active' : ''}" data-go="#/${t.id}"${t.id === active ? ' aria-current="page"' : ''}>${icon}<span>${t.label}</span></button>`;
  }).join('');
}

/* ------------------------------------------------------------------ header */
function headerHome() {
  return `<header class="header">
    <button class="avatar-btn" data-go="#/profile" aria-label="Profile"><span class="inner">${I.user}</span></button>
    <div class="util-pill">
      <button data-go="#/inbox" aria-label="Inbox">${I.mail}<i class="badge-dot"></i></button>
      <button data-go="#/ceba" aria-label="Help">${I.help}</button>
    </div>
  </header>`;
}
function headerAccounts() {
  return `<header class="header">
    <button class="avatar-btn" data-go="#/profile" aria-label="Profile"><span class="inner">${I.user}</span></button>
    <div class="util-pill">
      <button data-sheet="settings" aria-label="Settings">${I.gear}</button>
      <button data-sheet="search" aria-label="Search">${I.search}</button>
      <button data-go="#/ceba" aria-label="Help">${I.help}</button>
    </div>
  </header>`;
}

/* ------------------------------------------------------------------ home */
const SHORTCUTS = [
  { key: 'bills', icon: 'sc_bills', label: 'Bills & payments' },
  { key: 'truyu', icon: 'sc_truyu', label: 'Truyu' },
  { key: 'invest', icon: 'sc_invest', label: 'Investing Hub' },
  { key: 'products', icon: 'sc_products', label: 'Products and features', html: 'Products<br>and features', beige: true }
];
function homeAccRow(a) {
  return `<button class="acc home-acc-row" data-go="#/account/${a.id}">
    <span class="acc-ic">${I['acc_' + a.icon]}</span>
    <span class="acc-body"><span class="acc-name">${a.name}</span><span class="acc-num">${a.number}</span></span>
    <span class="acc-amt">${fmt(a.balance)}</span>
  </button>`;
}
function cashflowWidget() {
  const c = S.cashflow, max = Math.max(c.income, c.spending);
  return `<section class="widget">
    <div class="whead"><span>Weekly cash flow</span><button class="dots" data-sheet="widget-cash" aria-label="Weekly cash flow options">•••</button></div>
    <div class="cf-row"><span class="lab">Income</span><div class="cf-track"><div class="cf-bar income" style="width:${Math.round(c.income / max * 100)}%">${fmt0(c.income)}</div></div></div>
    <div class="cf-row"><span class="lab">Spending</span><div class="cf-track"><div class="cf-bar spend" style="width:${Math.round(c.spending / max * 100)}%">${fmt0(c.spending)}</div></div></div>
    <div class="cf-foot">${c.foot}</div>
  </section>`;
}
function budgetsWidget() {
  const b = S.budgets;
  return `<section class="widget">
    <div class="whead"><span>Weekly budgets</span><button class="dots" data-sheet="widget-budgets" aria-label="Weekly budgets options">•••</button></div>
    <div class="budget-head">${b.headline}</div>
    ${b.items.map(it => `<div class="bud">
        <div class="bud-row"><span>${it.name}</span><span class="amt">${it.amt}</span></div>
        <div class="bar-wrap"><div class="fill" style="width:${it.pct}%"></div></div>
        <div class="bud-limit">${it.limit}</div>
      </div>`).join('')}
  </section>`;
}
function homeView() {
  return `${headerHome()}
    <h1 class="page-title">Good afternoon, ${S.user.name}</h1>
    <div class="acc-list home-acc">${S.accounts.slice(0, 3).map(homeAccRow).join('')}</div>
    <div class="shortcuts">${SHORTCUTS.map(s => `<button class="shortcut ${s.beige ? 'beige' : ''}" data-act="shortcut" data-key="${s.key}">
        <span class="box">${I[s.icon]}</span><span>${s.html || s.label}</span></button>`).join('')}</div>
    ${cashflowWidget()}
    ${budgetsWidget()}
    <button class="btn-wide btn-outline" data-sheet="edit-widgets">Edit widgets</button>
    <button class="btn-wide btn-dark" data-act="logoff">Log off</button>`;
}

/* ------------------------------------------------------------------ accounts */
function accRow(a) {
  if (a.shares) {
    return `<div class="acc" data-go="#/account/${a.id}">
      <span class="acc-ic">${I['acc_' + a.icon]}</span>
      <div class="acc-body">
        <div class="acc-head"><span class="acc-name">${a.name}</span><span class="acc-dots">•••</span></div>
        <div class="acc-num">${a.number}</div>
        <div class="acc-row balance"><span class="k">Balance</span><span class="v">${fmt(a.balance)}</span></div>
        <div class="acc-sub">${I.sq} ${fmt(0)} (0.00%)</div>
      </div>
    </div>`;
  }
  return `<div class="acc" data-go="#/account/${a.id}">
    <span class="acc-ic">${I['acc_' + a.icon]}</span>
    <div class="acc-body">
      <div class="acc-head"><span class="acc-name">${a.name}</span><span class="acc-dots">•••</span></div>
      <div class="acc-num">${a.number}</div>
      <div class="acc-row"><span class="k">Available</span><span class="v">${fmt(a.available)}</span></div>
      <div class="acc-row balance"><span class="k">Balance</span><span class="v">${fmt(a.balance)}</span></div>
    </div>
  </div>`;
}
function totalOf() { return S.accounts.reduce((s, a) => s + (a.shares ? 0 : a.balance), 0); }
function accountsView(tab) {
  const t = tab || 'overview';
  return `<div class="acc-top">
      ${headerAccounts()}
      <h1 class="page-title">Accounts</h1>
      <div class="seg2">
        <button class="${t === 'overview' ? 'active' : ''}" data-act="seg" data-tab="overview">Overview</button>
        <button class="${t === 'insights' ? 'active' : ''}" data-act="seg" data-tab="insights">Insights</button>
      </div>
    </div>
    ${t === 'insights' ? insightsBlock() : overviewBlock()}`;
}
function overviewBlock() {
  return `${S.bannerAccounts ? `<div class="banner">
      <span class="bi">${I.info}</span>
      <div class="bt"><b>We’ve moved upcoming bills &amp; scheduled payments</b><br>You’ll now find them in Insights.</div>
      <button class="bx" data-act="dismiss-accounts-banner" aria-label="Dismiss">${I.x}</button>
    </div>` : ''}
    <div class="acc-list">${S.accounts.map(accRow).join('')}</div>
    <div class="total-box">
      <div class="total-yellow"><span class="t">Total</span><span class="v">${fmt(totalOf())}</span></div>
      <div class="total-rows">
        <div class="acc-row"><span class="k">Credits</span><span class="v">${fmt(S.totals.credits)}</span></div>
        <div class="acc-row"><span class="k">Debits</span><span class="v">-${fmt(S.totals.debits).replace('-', '')}</span></div>
      </div>
    </div>
    <div class="bottom-grey"></div>`;
}
function insightsBlock() {
  return `${cashflowWidget()}
    <div class="widget">
      <div class="whead"><span>Upcoming bills</span></div>
      <div class="bud"><div class="bud-row"><span>AGL Energy</span><span class="amt">$186.20</span></div><div class="bud-limit">Due 30 Dec</div></div>
      <div class="bud"><div class="bud-row"><span>Telstra</span><span class="amt">$65.00</span></div><div class="bud-limit">Due 2 Jan</div></div>
    </div>
    ${budgetsWidget()}`;
}

/* ------------------------------------------------------------------ account detail */
function accountView(id) {
  const a = S.accounts.find(x => x.id === id);
  if (!a) return `<p>Account not found</p>`;
  const txs = S.transactions.filter(t => t.account === id);
  return `<div class="inbox-head">
      <button class="icon-circle" data-go="#/accounts" aria-label="Back">${I.back}</button>
      <h1>${a.name}</h1>
      <span style="width:44px"></span>
    </div>
    <div class="total-yellow" style="border-radius:16px;margin-top:8px">
      <span class="t">${a.shares ? 'Balance' : 'Available'}</span>
      <span class="v">${fmt(a.shares ? a.balance : a.available)}</span>
    </div>
    <p class="muted small" style="margin:10px 2px 0">${a.number}</p>
    ${txs.length ? txs.map(t => `<div class="acc-row" style="border-bottom:1px solid var(--line);padding:12px 0;margin:0">
        <span class="k" style="color:var(--ink);font-size:15px">${t.merchant}<br><span class="small muted">${t.category} · ${t.date}</span></span>
        <span class="v">${fmt(t.amount)}</span></div>`).join('') : '<p class="muted" style="padding:20px 0">No recent transactions</p>'}
    <button class="btn-wide btn-dark" data-sheet="transfer" data-from="${a.id}">Transfer money</button>`;
}

/* ------------------------------------------------------------------ inbox */
function groupMessages(list) {
  const order = [];
  const map = {};
  list.forEach(m => { if (!map[m.month]) { map[m.month] = []; order.push(m.month); } map[m.month].push(m); });
  return order.map(mo => `<div class="month">${mo}</div>${map[mo].map(msgRow).join('')}`).join('');
}
function msgRow(m) {
  return `<button class="msg ${m.unread ? '' : 'read'}" data-act="open-msg" data-id="${m.id}">
    <div class="m-left">
      ${m.important ? `<div><span class="imp">${I.imp}Important</span></div>` : ''}
      <div class="m-title">${m.title}</div>
      <div class="m-sub">${m.sub}</div>
    </div>
    <div class="m-right">
      <span class="m-date">${m.date}</span>
      ${m.unread ? '<span class="unread-dot"></span>' : ''}
    </div>
  </button>`;
}
function inboxView() {
  const view = S.inboxTab || 'bank';
  const notif = S.notifications || [];
  let body;
  if (view === 'notif') {
    body = notif.length ? notif.map(n => `<div class="msg"><div class="m-left"><div class="m-title">${n.title}</div><div class="m-sub">${n.at}</div></div></div>`).join('')
      : `<p class="muted" style="padding:28px 4px">No notifications.</p>`;
  } else {
    const list = S.messages.filter(m => S.inboxFilter !== 'unread' || m.unread);
    body = `${S.bannerInbox ? `<div class="banner full">
        <div class="bt">To delete multiple bank messages at once, you’ll need to log on to NetBank.<div><button class="link-u" data-act="netbank">Go to NetBank</button></div></div>
        <button class="bx" data-act="dismiss-inbox-banner" aria-label="Dismiss">${I.x}</button>
      </div>` : ''}
      <div class="filter-row">
        <button class="pill-btn ${S.inboxFilter === 'all' ? 'active' : ''}" data-act="inbox-filter" data-f="all">All</button>
        <button class="pill-btn ${S.inboxFilter === 'unread' ? 'active' : ''}" data-act="inbox-filter" data-f="unread">Unread</button>
        <button class="mark" data-act="mark-all-read">Mark all as read</button>
      </div>
      ${groupMessages(list)}`;
  }
  return `<div class="inbox-head">
      <button class="icon-circle" data-act="inbox-back" aria-label="Close">${I.x}</button>
      <h1>Inbox</h1>
      <button class="icon-circle" data-sheet="inbox-settings" aria-label="Inbox settings">${I.gear}</button>
    </div>
    <div class="seg2">
      <button class="${view === 'notif' ? 'active' : ''}" data-act="inbox-tab" data-tab="notif">Notifications (0)</button>
      <button class="${view === 'bank' ? 'active' : ''}" data-act="inbox-tab" data-tab="bank">Bank messages (36)</button>
    </div>
    ${body}`;
}

/* ------------------------------------------------------------------ pay / cards / yello / ceba / profile */
function payView() {
  return `${headerAccounts()}
    <h1 class="page-title">Pay</h1>
    <div class="tile-grid">
      <button class="tile" data-sheet="transfer"><span class="ic">${I.tile_pay}</span><b>Pay anyone</b><span>New or saved payee</span></button>
      <button class="tile" data-sheet="bpay"><span class="ic">${I.tile_bpay}</span><b>BPAY</b><span>Bill payment</span></button>
      <button class="tile" data-sheet="transfer"><span class="ic">${I.tile_transfer}</span><b>Transfer between accounts</b><span>Move your money</span></button>
      <button class="tile" data-sheet="cardless"><span class="ic">${I.tile_cardless}</span><b>Cardless cash</b><span>Withdraw at an ATM</span></button>
    </div>
    <div class="month" style="margin-top:22px">Recent payees</div>
    <div class="acc-row" style="padding:12px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Lachlan McPherson<br><span class="small muted">BSB 062-000 1234 5678</span></span><span class="v">Send</span></div>
    <div class="acc-row" style="padding:12px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Woolworths Metro<br><span class="small muted">PayID</span></span><span class="v">Send</span></div>`;
}
function cardsView() {
  return `${headerAccounts()}
    <h1 class="page-title">Cards</h1>
    ${S.cards.map(c => `<div class="card-face ${c.type}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start"><span class="brand">CommBank</span>${c.type === 'credit' ? '<span class="dot-logo"><i></i><i></i></span>' : ''}</div>
        <div><div class="chip"></div></div>
        <div><div class="num">•••• •••• •••• ${c.number.slice(-4)}</div>
          <div class="foot"><span>${c.name}</span><span>${c.expiry}</span></div></div>
      </div>
      <div class="acc-row" style="padding:12px 2px;border-bottom:1px solid var(--line);margin:0">
        <span class="k" style="color:var(--ink)">${c.locked ? 'Card locked' : 'Card unlocked'}</span>
        <button class="pill-btn" data-act="toggle-lock" data-card="${c.id}">${c.locked ? 'Unlock' : 'Lock'}</button>
      </div>`).join('')}`;
}
function yelloView() {
  return `${headerAccounts()}
    <h1 class="page-title">CBA Yello</h1>
    <div class="yello-card">
      <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-weight:700">${S.yello.tier} member</span><span class="dot-logo"><i></i><i></i></span></div>
      <div class="pts" style="margin-top:18px">${S.yello.points.toLocaleString('en-AU')} pts</div>
      <div class="small" style="margin-top:4px">Yello points balance</div>
    </div>
    <div class="month" style="margin-top:22px">Offers for you</div>
    ${S.yello.offers.map(o => `<div class="acc-row" style="padding:12px 0;border-bottom:1px solid var(--line);margin:0;align-items:center">
        <span class="k" style="color:var(--ink)"><b>${o.merchant}</b><br><span class="small muted">${o.offer}</span></span>
        <span class="v" style="font-size:13px;white-space:nowrap">${o.pts}</span></div>`).join('')}`;
}
function cebaView() {
  return `<div class="inbox-head">
      <button class="icon-circle" data-go="#/home" aria-label="Close">${I.x}</button>
      <h1>Ceba</h1>
      <span style="width:44px"></span>
    </div>
    <div class="chat" id="chat">
      <div class="msg bot">Hi ${S.user.name}, I'm Ceba — CommBank's virtual assistant. Ask me anything about your accounts or payments.</div>
      <div class="quick">
        <button data-act="ceba-quick">What's my balance?</button>
        <button data-act="ceba-quick">How do I dispute a transaction?</button>
        <button data-act="ceba-quick">Reset my card PIN</button>
      </div>
    </div>
    <div class="chat-input"><input id="ceba-in" placeholder="Message Ceba" aria-label="Message Ceba"><button data-act="ceba-send" aria-label="Send">${I.send}</button></div>`;
}
function profileView() {
  return `<div class="inbox-head">
      <button class="icon-circle" data-go="#/home" aria-label="Close">${I.x}</button>
      <h1>Profile</h1>
      <span style="width:44px"></span>
    </div>
    <div style="display:flex;align-items:center;gap:14px;margin-top:18px">
      <span class="avatar-btn" style="width:64px;height:64px"><span class="inner" style="width:52px;height:52px">${I.user}</span></span>
      <div><div style="font-size:20px;font-weight:700">${S.user.name}</div><div class="small muted">Yello ${S.yello.tier} member</div></div>
    </div>
    <div class="acc-list" style="margin-top:20px">
      ${['Personal details', 'Security and passcode', 'Notifications', 'Help and support'].map(x => `<div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0;align-items:center"><span class="k" style="color:var(--ink)">${x}</span><span class="acc-dots">${I.chev}</span></div>`).join('')}
    </div>
    <button class="btn-wide btn-dark" data-act="logoff">Log off</button>`;
}
function loginView() {
  return `<div class="login">
    <img class="logo" src="icons/icon-192.png" alt="CommBank">
    <h1>CommBank</h1>
    <p>Enter your passcode to log on</p>
    <div class="pin-dots">${[0, 1, 2, 3].map(i => `<span class="pin-dot ${i < loginPin.length ? 'on' : ''}"></span>`).join('')}</div>
    <div class="pin-err">${loginErr || 'Demo passcode: 1234'}</div>
    <div class="keypad">
      ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button class="key" data-act="pin" data-k="${n}">${n}</button>`).join('')}
      <button class="key fn" data-act="pin" data-k="face">Face ID</button>
      <button class="key" data-act="pin" data-k="0">0</button>
      <button class="key fn" data-act="pin" data-k="del">⌫</button>
    </div>
  </div>`;
}

/* ------------------------------------------------------------------ sheets */
let sheetOpen = null;
function openSheet(kind, data) {
  const scrim = $('#scrim'), sheet = $('#sheet');
  let html = '';
  if (kind === 'transfer') {
    const opts = S.accounts.filter(a => !a.shares).map(a => `<option value="${a.id}" ${data.from === a.id ? 'selected' : ''}>${a.name} — ${a.number}</option>`).join('');
    html = `<div class="grab"></div><h3>Transfer money</h3>
      <div class="field"><label>From</label><div class="box"><select id="tf-from">${opts}</select></div></div>
      <div class="field"><label>To</label><div class="box"><select id="tf-to"><option value="netsaver">NetBank Saver — 062-692 4118 0913</option><option value="complete">Complete Access — 063-106 1067 3206</option><option value="smart1">Smart Access — 067-873 1954 4570</option><option value="cdia">CDIA — 067-167 2851 8340</option></select></div></div>
      <div class="field"><label>Amount</label><div class="box"><span>$</span><input id="tf-amt" type="number" min="0.01" step="0.01" placeholder="0.00" inputmode="decimal"></div></div>
      <button class="btn primary" data-act="tf-go">Transfer</button>
      <button class="btn ghost" data-act="sheet-close" style="margin-top:8px">Cancel</button>`;
  } else if (kind === 'search') {
    html = `<div class="grab"></div><h3>Search</h3>
      <div class="field"><div class="box">${I.search}<input id="sq" placeholder="Search accounts, payees, help" aria-label="Search"></div></div>
      <div id="sq-list" class="muted small">Type to search accounts and messages…</div>
      <button class="btn ghost" data-act="sheet-close" style="margin-top:12px">Close</button>`;
  } else if (kind === 'settings') {
    html = `<div class="grab"></div><h3>Settings</h3>
      <div class="acc-list">
        <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Hide balances</span><button class="pill-btn" data-act="toggle-hide">${S.hideBalances ? 'On' : 'Off'}</button></div>
        <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Reset demo data</span><button class="pill-btn" data-act="reset">Reset</button></div>
      </div>
      <button class="btn ghost" data-act="sheet-close" style="margin-top:12px">Close</button>`;
  } else if (kind === 'widget-cash' || kind === 'widget-budgets') {
    html = `<div class="grab"></div><h3>${kind === 'widget-cash' ? 'Weekly cash flow' : 'Weekly budgets'}</h3>
      <p class="muted small">You can hide, move or remove this widget from the Home screen.</p>
      <button class="btn ghost" data-act="sheet-close" style="margin-top:12px">Close</button>`;
  } else if (kind === 'edit-widgets') {
    html = `<div class="grab"></div><h3>Edit widgets</h3>
      <p class="muted small">Choose what appears on your Home screen.</p>
      <div class="acc-list">
        <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Weekly cash flow</span><span class="v">On</span></div>
        <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Weekly budgets</span><span class="v">On</span></div>
      </div>
      <button class="btn primary" data-act="sheet-close" style="margin-top:12px">Done</button>`;
  } else if (kind === 'inbox-settings') {
    html = `<div class="grab"></div><h3>Inbox settings</h3>
      <p class="muted small">Choose how CommBank sends you bank messages.</p>
      <button class="btn ghost" data-act="sheet-close" style="margin-top:12px">Close</button>`;
  } else if (kind === 'bpay' || kind === 'cardless') {
    html = `<div class="grab"></div><h3>${kind === 'bpay' ? 'BPAY' : 'Cardless cash'}</h3>
      <p class="muted small">${kind === 'bpay' ? 'Pay a bill using a BPAY biller code.' : 'Generate a code to withdraw cash at a CommBank ATM.'}</p>
      <button class="btn ghost" data-act="sheet-close" style="margin-top:12px">Close</button>`;
  } else if (kind === 'message') {
    const m = S.messages.find(x => x.id === data.id);
    html = `<div class="grab"></div><h3>${m.title}</h3>
      <p class="small muted">${m.month} · ${m.date} · ${m.sub}</p>
      <p style="font-size:15px;line-height:1.45">${m.sub === 'Security' ? 'We noticed unusual activity on your card ending 5678. If this was not you, please check your recent transactions and contact us immediately.' : 'This is a summary of a recent notification about your account. Log on to NetBank for full details.'}</p>
      <button class="btn ghost" data-act="sheet-close" style="margin-top:12px">Close</button>`;
  }
  sheet.innerHTML = html;
  scrim.hidden = false; sheet.hidden = false;
  sheetOpen = kind;
  const inp = sheet.querySelector('input');
  if (inp) inp.addEventListener('input', () => onSheetInput(kind));
  const any = sheet.querySelector('input,select');
  if (any) setTimeout(() => any.focus(), 30);
}
function closeSheet() { $('#scrim').hidden = true; $('#sheet').hidden = true; sheetOpen = null; }

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, 2400);
}

/* ------------------------------------------------------------------ actions */
function act(name, d, el) {
  switch (name) {
    case 'pin': {
      const k = d.k;
      if (k === 'face') { loginPin = '1234'; finishPin(); return; }
      if (k === 'del') { loginPin = loginPin.slice(0, -1); render(); return; }
      if (loginPin.length < 4) loginPin += k;
      if (loginPin.length === 4) finishPin(); else render();
      return;
    }
    case 'logoff': S.authed = false; loginPin = ''; loginErr = ''; save(); location.hash = '#/login'; render(); return;
    case 'seg': location.hash = '#/accounts/' + d.tab; return;
    case 'dismiss-accounts-banner': S.bannerAccounts = false; save(); render(); return;
    case 'dismiss-inbox-banner': S.bannerInbox = false; save(); render(); return;
    case 'inbox-tab': S.inboxTab = d.tab; save(); render(); return;
    case 'inbox-filter': S.inboxFilter = d.f; save(); render(); return;
    case 'inbox-back': location.hash = '#/home'; return;
    case 'mark-all-read': S.messages.forEach(m => { m.unread = false; }); save(); toast('All messages marked as read'); render(); return;
    case 'open-msg': { const m = S.messages.find(x => x.id === d.id); if (m) { m.unread = false; save(); } openSheet('message', { id: d.id }); render(); return; }
    case 'netbank': toast('Opening NetBank in your browser…'); return;
    case 'shortcut': toast((SHORTCUTS.find(s => s.key === d.key) || {}).label + ' — demo link'); return;
    case 'toggle-lock': { const c = S.cards.find(x => x.id === d.card); if (c) { c.locked = !c.locked; save(); render(); toast(c.name + (c.locked ? ' locked' : ' unlocked')); } return; }
    case 'toggle-hide': S.hideBalances = !S.hideBalances; save(); render(); return;
    case 'reset': S = structuredClone(DEFAULTS); S.authed = true; save(); closeSheet(); location.hash = '#/home'; render(); return;
    case 'sheet-close': closeSheet(); return;
    case 'tf-go': doTransfer(); return;
    case 'ceba-quick': cebaReply(el.textContent); return;
    case 'ceba-send': { const inp = $('#ceba-in'); if (inp && inp.value.trim()) { cebaReply(inp.value.trim()); inp.value = ''; } return; }
  }
}
function finishPin() {
  if (loginPin === '1234') { S.authed = true; loginErr = ''; save(); location.hash = '#/home'; render(); }
  else { loginErr = 'Incorrect passcode. Try 1234.'; loginPin = ''; render(); }
}
function doTransfer() {
  const from = $('#tf-from').value, to = $('#tf-to').value, amt = parseFloat($('#tf-amt').value || '0');
  if (!(amt > 0)) { toast('Enter an amount'); return; }
  if (from === to) { toast('Choose two different accounts'); return; }
  const a = S.accounts.find(x => x.id === from), b = S.accounts.find(x => x.id === to);
  a.available -= amt; a.balance -= amt; b.available += amt; b.balance += amt;
  S.transactions.unshift({ id: 't' + Date.now(), account: to, date: 'Today', merchant: 'Transfer from ' + a.name, category: 'Transfer', amount: amt });
  S.transactions.unshift({ id: 't' + (Date.now() + 1), account: from, date: 'Today', merchant: 'Transfer to ' + b.name, category: 'Transfer', amount: -amt });
  save(); closeSheet(); toast(`Transferred ${fmt(amt)} to ${b.name}`); render();
}
function cebaReply(text) {
  const chat = $('#chat');
  if (!chat) return;
  chat.querySelectorAll('.quick').forEach(q => q.remove());
  chat.insertAdjacentHTML('beforeend', `<div class="msg user">${text.replace(/</g, '&lt;')}</div>`);
  let reply = 'I can help with that. Is there anything else?';
  const t = text.toLowerCase();
  if (t.includes('balance')) reply = `Your available balances: NetBank Saver ${fmt(S.accounts[0].available)}, Complete Access ${fmt(S.accounts[1].available)}.`;
  else if (t.includes('dispute')) reply = 'To dispute a transaction: open the account, tap the transaction, then choose "Dispute transaction".';
  else if (t.includes('pin')) reply = 'To reset your card PIN: Cards → select your card → Reset PIN.';
  chat.insertAdjacentHTML('beforeend', `<div class="msg bot">${reply}</div>`);
  chat.scrollIntoView({ block: 'end' });
  const app = $('#app'); app.scrollTop = app.scrollHeight;
}
function onSheetInput(kind) {
  if (kind === 'search') {
    const q = ($('#sq') || {}).value || '';
    const l = $('#sq-list');
    if (!l) return;
    if (!q.trim()) { l.textContent = 'Type to search accounts and messages…'; return; }
    const ql = q.toLowerCase();
    const hits = S.accounts.filter(a => a.name.toLowerCase().includes(ql) || a.number.includes(ql));
    const mh = S.messages.filter(m => m.title.toLowerCase().includes(ql) || m.sub.toLowerCase().includes(ql)).slice(0, 4);
    l.innerHTML = (hits.map(a => `<div class="acc-row" style="padding:10px 0;border-bottom:1px solid var(--line)"><span class="k" style="color:var(--ink)">${a.name}</span><span class="v">${fmt(a.balance)}</span></div>`).join('') +
      mh.map(m => `<div class="acc-row" style="padding:10px 0;border-bottom:1px solid var(--line)"><span class="k" style="color:var(--ink)">${m.title}</span><span class="v small">${m.date}</span></div>`).join('')) || 'No results';
  }
}

/* ------------------------------------------------------------------ render */
function render() {
  const r = route();
  const app = $('#app');
  if (!S.authed) {
    renderStatus('arrow');
    app.innerHTML = loginView();
    app.classList.add('no-tabs');
    $('#tabbar').hidden = true;
    return;
  }
  if (r.name === 'login') { location.hash = '#/home'; return; }
  let html = '', showTabs = true, focus = 'arrow';
  switch (r.name) {
    case 'home': html = homeView(); break;
    case 'accounts': html = accountsView(r.params[0]); break;
    case 'inbox': html = inboxView(); showTabs = false; focus = 'bed'; break;
    case 'account': html = accountView(r.params[0]); showTabs = false; break;
    case 'pay': html = payView(); break;
    case 'cards': html = cardsView(); break;
    case 'yello': html = yelloView(); break;
    case 'ceba': html = cebaView(); showTabs = false; break;
    case 'profile': html = profileView(); showTabs = false; break;
    default: location.hash = '#/home'; return;
  }
  renderStatus(focus);
  document.body.classList.toggle('is-home', r.name === 'home');
  app.innerHTML = html;
  app.classList.toggle('no-tabs', !showTabs);
  $('#tabbar').hidden = !showTabs;
  if (showTabs) renderTabs(r.name);
  // scroll management
  const key = location.hash || '#/home';
  if (key === lastRoute) app.scrollTop = scrollMemo[key] || 0;
  else { app.scrollTop = 0; lastRoute = key; }
}

/* ------------------------------------------------------------------ events */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-act],[data-sheet]');
  if (e.target.id === 'scrim' || e.target.closest('[data-act="sheet-close"]')) { closeSheet(); }
  if (!t) return;
  if (t.dataset.go) { location.hash = t.dataset.go; return; }
  if (t.dataset.sheet) { openSheet(t.dataset.sheet, t.dataset); return; }
  if (t.dataset.act) { act(t.dataset.act, t.dataset, t); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSheet();
  if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'ceba-in') {
    const inp = document.activeElement; if (inp.value.trim()) { cebaReply(inp.value.trim()); inp.value = ''; }
  }
});
window.addEventListener('hashchange', render);
$('#app').addEventListener('scroll', () => { if (lastRoute) scrollMemo[lastRoute] = $('#app').scrollTop; }, { passive: true });

render();

/* service worker */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
