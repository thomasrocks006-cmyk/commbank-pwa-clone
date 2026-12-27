/* CommBank PWA clone — round 5 (27 Dec 2026): account detail + full December ledger,
   held/returned payments, transaction detail, PIN keypad redesign, splash. */

/* installed PWA on iPhone draws the real status bar: mark <html> so CSS hides the simulated one */
(function () {
  const mq = w => window.matchMedia && window.matchMedia('(display-mode: ' + w + ')').matches;
  if (window.navigator.standalone === true || mq('standalone') || mq('fullscreen') || mq('minimal-ui')) {
    document.documentElement.classList.add('standalone');
  }
})();

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* ------------------------------------------------------------------ icons */
const I = {
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.4" r="3.5"/><path d="M4.8 19.6c.7-3.4 3.6-5.4 7.2-5.4s6.5 2 7.2 5.4"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.6" y="5" width="18.8" height="14" rx="2.6"/><path d="m3.4 7.2 8.6 6.2 8.6-6.2"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1.1.9-1.1 1.7"/><circle cx="12" cy="16.6" r=".9" fill="currentColor" stroke="none"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2A1.7 1.7 0 0 0 4.7 8.9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.4 1Z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.6"/><path d="m16 16 4.4 4.4"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.4" stroke-linecap="round"/><circle cx="12" cy="7.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4m0 0L8.5 7.5M12 4l3.5 3.5"/><path d="M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  imp: '<svg viewBox="0 0 24 24" fill="none" stroke="#B3261E" stroke-width="1.9"><path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z"/><path d="M12 8v5.2" stroke-linecap="round"/><circle cx="12" cy="16.4" r="1" fill="#B3261E" stroke="none"/></svg>',
  sq: '<svg viewBox="0 0 10 10" width="9" height="9" style="vertical-align:-1px"><rect width="10" height="10" fill="#1A1A1A"/></svg>',

  /* status bar */
  signal: '<svg width="18" height="12" viewBox="0 0 18 12" fill="#000"><rect x="0" y="7.4" width="3" height="4.6" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.4" width="3" height="9.6" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1" opacity=".35"/></svg>',
  wifi: '<svg width="17" height="12" viewBox="0 0 17 12" fill="none"><path d="M1.2 4.2a10.6 10.6 0 0 1 14.6 0" stroke="#000" stroke-width="1.8" stroke-linecap="round"/><path d="M4.1 7a6.4 6.4 0 0 1 8.8 0" stroke="#000" stroke-width="1.8" stroke-linecap="round"/><circle cx="8.5" cy="10.3" r="1.5" fill="#000"/></svg>',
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
  acc_card: '<svg viewBox="0 0 44 44" width="44" height="44"><defs><linearGradient id="cbCard" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.45" stop-color="#FFF9C4"/><stop offset="0.8" stop-color="#FFD54F"/><stop offset="1" stop-color="#FFC107"/></linearGradient></defs><rect x="5" y="9.5" width="34" height="23" rx="4.5" fill="url(#cbCard)"/><path d="M10.4 12.4 13 15l-2.6 2.6L7.8 15Z" fill="#FFD600"/><path d="M13 15v2.6h-2.6Z" fill="#F9A825"/><circle cx="29.6" cy="27.4" r="4" fill="#EB001B"/><circle cx="34" cy="27.4" r="4" fill="#F79E1B" opacity="0.9"/></svg>',
  acc_coins: '<svg viewBox="0 0 44 44" width="44" height="44"><path d="M16.3 3.5 L22.8 7.3 L26.2 14.0 L23.6 21.1 L17.5 25.5 L10.1 24.2 L4.7 19.0 L4.7 11.5 L8.9 5.2 Z" fill="#fff" stroke="#1A1A1A" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12.2" cy="30.2" r="6" fill="#fff" stroke="#1A1A1A" stroke-width="1.7"/><circle cx="27.4" cy="26.2" r="8.4" fill="#FFE94A" stroke="#1A1A1A" stroke-width="1.7"/><text x="27.4" y="30" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1A1A1A" font-family="Arial,sans-serif">$</text></svg>',
  acc_graph: '<svg viewBox="0 0 44 44" width="44" height="44" fill="none" stroke="#1A1A1A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 16 21 25 25 34 13"/><circle cx="10" cy="30" r="3" fill="#fff"/><circle cx="16" cy="21" r="3" fill="#fff"/><circle cx="25" cy="25" r="3" fill="#fff"/><circle cx="34" cy="13" r="3.4" fill="#FFE94A"/></svg>',

  acc_home: '<svg viewBox="0 0 44 44" width="44" height="44" fill="none" stroke="#1A1A1A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 23 22 9.5 37.5 23"/><path d="M11 20.8V35h22V20.8"/><rect x="18.6" y="25.6" width="6.8" height="9.4" fill="#FFE000" stroke="#1A1A1A" stroke-width="1.6"/></svg>',

  msg_info: '<svg viewBox="0 0 54 54" fill="none"><circle cx="27" cy="27" r="24.8" stroke="#1A1A1A" stroke-width="2.4"/><path d="M27 14.4v4.4" stroke="#1A1A1A" stroke-width="3.6" stroke-linecap="round"/><rect x="25.1" y="22" width="3.8" height="17.6" rx="1.9" fill="#1A1A1A"/></svg>',
  msg_bang: '<svg viewBox="0 0 54 54" fill="none"><circle cx="27" cy="27" r="24.8" stroke="#1A1A1A" stroke-width="2.4"/><rect x="25.1" y="13.4" width="3.8" height="18.6" rx="1.9" fill="#1A1A1A"/><circle cx="27" cy="38.4" r="2.6" fill="#1A1A1A"/></svg>',

  /* shortcuts */
  sc_bills: '<svg viewBox="0 0 44 44" width="32" height="32" fill="none" stroke="#1A1A1A" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M6 15 22 26l16-11v18.6a3.2 3.2 0 0 1-3.2 3.2H9.2A3.2 3.2 0 0 1 6 33.6V15Z"/><path d="M14.5 5.5h15v11h-15z" fill="#fff"/><path d="M17.5 9h5M17.5 12h5"/><path d="M26.4 5.8 22.6 11.4h2.8L24.6 15.8 29.4 9.6h-3l1-3.8Z" fill="#F5D400" stroke="none"/></svg>',
  sc_truyu: '<svg viewBox="0 0 44 44" width="32" height="32" fill="none" stroke="#1A1A1A" stroke-width="2.2" stroke-linejoin="round"><rect x="5" y="12" width="34" height="22" rx="4" fill="#fff"/><path d="M5 17a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v3H5v-3Z" fill="#F5D400" stroke="none"/><rect x="5" y="12" width="34" height="22" rx="4"/><circle cx="31" cy="25" r="3"/><path d="M26.4 31c.5-2 2.2-3.2 4.6-3.2s4.1 1.2 4.6 3.2" stroke-linecap="round"/><path d="M10 25.5h9M10 29h6" stroke-linecap="round"/></svg>',
  sc_invest: '<svg viewBox="0 0 44 44" width="32" height="32" fill="none" stroke="#1A1A1A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 33 16 22l7 6.5L35 14"/><circle cx="7" cy="33" r="3.2" fill="#fff"/><circle cx="16" cy="22" r="3.2" fill="#fff"/><circle cx="23" cy="28.5" r="3.2" fill="#fff"/><circle cx="35" cy="14" r="3.6" fill="#FFE000"/></svg>',
  sc_products: '<svg viewBox="0 0 44 44" width="32" height="32" fill="none" stroke="#1A1A1A" stroke-width="2.2"><rect x="7" y="7" width="13" height="13" rx="3.2" fill="#fff"/><rect x="24" y="7" width="13" height="13" rx="3.2" fill="#FFE000"/><rect x="7" y="24" width="13" height="13" rx="3.2" fill="#fff"/><rect x="24" y="24" width="13" height="13" rx="3.2" fill="#fff"/></svg>',

  /* transaction type icons (grey circles) */
  tx_transfer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5h13.5m0 0-3.2-3.2m3.2 3.2-3.2 3.2M20 15.5H6.5m0 0 3.2-3.2m-3.2 3.2 3.2 3.2"/></svg>',
  tx_fast: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.2" stroke-dasharray="3.2 2.8"/><path d="M8.6 12h6.8m0 0-2.4-2.4M15.4 12l-2.4 2.4"/></svg>',
  tx_fee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5.5 20V5a1.5 1.5 0 0 1 1-1.5Z"/><path d="M14.5 3.5v4h4"/><circle cx="9.6" cy="13.6" r="1.1"/><circle cx="13.6" cy="17.2" r="1.1"/><path d="m9.8 17.6 3.6-3.6"/></svg>',
  tx_ent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.4a1.6 1.6 0 0 0 0 3.2V15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.4a1.6 1.6 0 0 0 0-3.2V9Z"/><path d="M10.6 7v10" stroke-dasharray="2 2"/></svg>',
  tx_shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M5.4 8.4h13.2l.9 11.2a1.4 1.4 0 0 1-1.4 1.5H5.9a1.4 1.4 0 0 1-1.4-1.5l.9-11.2Z"/><path d="M9 8.4a3 3 0 0 1 6 0"/></svg>',
  tx_bill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3.5" width="14" height="17" rx="1.8"/><path d="M8.6 8h6.8M8.6 12h6.8M8.6 16h4"/></svg>',
  tx_salary: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5.5m0 0-4.5 4.5M12 5.5l4.5 4.5"/></svg>',

  /* misc */
  tile_pay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 8.5h6M9 11.5h6M12 8.5V16"/></svg>',
  tile_bpay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9h10M7 13h6"/></svg>',
  tile_transfer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14m0 0-3-3m3 3-3 3M20 16H6m0 0 3-3m-3 3 3 3"/></svg>',
  tile_cardless: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9.5 8h5M9.5 12h5M9.5 16h2"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 20 4l-6 16-3.2-6.8L4 12Z"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="5.6"/><path d="m14.2 14.2 4.4 4.4M16.5 8.6h4M17.5 11.4h3"/></svg>',
  insight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.4h-4.4"/><path d="M12 8.4v7M10 10.2c.4-.6 1.1-1 2-1 1 0 1.8.5 1.8 1.4 0 .8-.6 1.1-1.8 1.4-1.2.3-1.9.7-1.9 1.5 0 .9.8 1.4 1.9 1.4.9 0 1.6-.3 2-.9"/></svg>',
  diamond: '<svg viewBox="0 0 48 48" width="65" height="65" aria-hidden="true"><path d="M24 3 45 24 24 45 3 24Z" fill="#FFD400"/><path d="M24 45 45 24H24Z" fill="#E0A800"/></svg>',
  faceid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 10v1.2M15 10v1.2M9.4 15a3.6 3.6 0 0 0 5.2 0"/></svg>',
  del: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5.5h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-6-6.5L9 5.5Z"/><path d="m12.5 9.5 4.5 5M17 9.5l-4.5 5"/></svg>',
  splash: '<svg viewBox="0 0 120 120" width="96" height="96"><rect width="120" height="120" rx="28" fill="#111"/><path d="M30 46V36a8 8 0 0 1 8-8h9M82 28h9a8 8 0 0 1 8 8v10M99 74v10a8 8 0 0 1-8 8h-9M38 92h-9a8 8 0 0 1-8-8V74" stroke="#99E78C" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M46 50v6M74 50v6" stroke="#99E78C" stroke-width="5.5" stroke-linecap="round"/><path d="M60 48v16c0 2-1 3.2-3.2 3.2" stroke="#99E78C" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M45 75c4.5 5.5 9.5 7.5 15 7.5s10.5-2 15-7.5" stroke="#99E78C" stroke-width="5.5" fill="none" stroke-linecap="round"/></svg>',
  mc: '<svg viewBox="0 0 40 24" width="38" height="24" aria-hidden="true"><circle cx="14" cy="12" r="11" fill="#EB001B"/><circle cx="26" cy="12" r="11" fill="#F79E1B" fill-opacity=".85"/></svg>'
};

/* ------------------------------------------------------------------ format */
const fmt = n => (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmt0 = n => '$' + Number(n).toLocaleString('en-AU');
const round2 = n => Math.round(n * 100) / 100;

/* ------------------------------------------------------------------ dates */
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const TD = (window.TXDATA && window.TXDATA.today) || '2026-12-27';
function parseD(s) { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); }
function dayLabel(iso) { const d = parseD(iso); return `${DOW[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]}`; }
function relLabel(iso) {
  const days = Math.round((parseD(TD) - parseD(iso)) / 86400000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days <= 7) return days + ' days ago';
  return '';
}
function to12(hhmm) { let [h, m] = hhmm.split(':').map(Number); const ap = h >= 12 ? 'PM' : 'AM'; let hh = h % 12; if (hh === 0) hh = 12; return `${String(hh).padStart(2, '0')}:${String(m).padStart(2, '0')} ${ap}`; }
function fullWhen(t) { const d = parseD(t.d); return `${DOW[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}, ${to12(t.t || '12:00')} (Syd/Melb time)`; }

/* ------------------------------------------------------------------ state */
const KEY = 'cbaCloneV4';

function seedTransactions() {
  const out = [];
  const add = (acct, arr, pfx) => (arr || []).forEach((x, i) => {
    out.push(Object.assign({ id: pfx + (i + 1), account: acct }, x, { ref: x.ref || ('N' + (310000000000 + (i + 1) * 7919 + (acct === 'netsaver' ? 500000 : 0))) }));
  });
  if (window.TXDATA) { add('complete', window.TXDATA.complete, 'c'); add('netsaver', window.TXDATA.netsaver, 'n'); }
  return out;
}

const DEFAULTS = {
  authed: false,
  user: { name: 'Thomas' },
  bannerAccounts: false,
  bannerInbox: true,
  inboxTab: 'bank',
  inboxFilter: 'all',
  txFilter: 'all',
  accounts: [
    { id: 'netsaver', name: 'NetBank Saver', number: '062-692 4118 0913', available: 403100.00, balance: 403100.00, icon: 'coins' },
    { id: 'complete', name: 'Complete Access', number: '063-106 1067 3206', available: 87316.65, balance: 87324.62, pending: -7.97, icon: 'card' },
    { id: 'cdia', name: 'CDIA', number: '067-167 2851 8340', available: 512480.00, balance: 512480.00, icon: 'graph' },
    { id: 'smart1', name: 'Smart Access', number: '067-873 1954 4570', available: 218500.00, balance: 218500.00, icon: 'card' },
    { id: 'smart2', name: 'Smart Access', number: '067-873 2545 6331', available: 245000.00, balance: 245000.00, icon: 'card' },
    { id: 'loan1', name: 'Home Loan', number: '063-106 4412 9087', available: 12400.00, balance: -328450.00, icon: 'home', loan: true, rate: 6.24, repayment: 2020.19, nextRepay: '1 Jan 2027', term: '30 years', loanType: 'Standard Variable Rate' },
    { id: 'loan2', name: 'Home Loan', number: '063-106 4412 9095', available: 8120.00, balance: -561780.00, icon: 'home', loan: true, rate: 6.09, repayment: 3400.73, nextRepay: '1 Jan 2027', term: '30 years', loanType: 'Standard Variable Rate' },
    { id: 'commsec', name: 'CommSec Shares', number: '3920813', available: 640000.00, balance: 640000.00, icon: 'graph', shares: true, dayAmt: 1280.00, dayPct: 0.20 },
  ],
  cashflow: { income: 6201.46, spending: 1927, foot: '21 - 27 Dec (resets tomorrow)' },
  budgets: {
    headline: '$69 over and resets tomorrow',
    items: [
      { name: 'Eating out & takeaway', amt: '$81 left', pct: 19, limit: '$100 limit' },
      { name: 'Entertainment', amt: '$150 over', pct: 100, limit: '$100 limit' }
    ]
  },
  messages: [
    { id: 'm01', month: 'December', date: '23 Dec', title: 'First-time payment to new account', sub: 'Successful transactions', unread: true,
      body: 'Your payment of $460.00 to Benjamin Peter Weatherby has been sent. Receipt number N322369415815.' },
    { id: 'm10', month: 'December', date: '20 Dec', title: 'Payment returned to your account', sub: 'Successful transactions', unread: true,
      body: 'The $460.00 payment to Benjamin Peter Weatherby that we put on hold on 18 Dec has been returned to your Complete Access account (063-106 1067 3206). Nothing more is needed from you.' },
    { id: 'm11', month: 'December', date: '18 Dec', title: 'Payment on hold for a security check', sub: 'Security', important: true, unread: true,
      body: 'We’ve placed a temporary hold on your $460.00 payment to Benjamin Peter Weatherby while we complete a security check. This can happen with a first-time payment to a new payee. You don’t need to do anything – we’ll let you know as soon as the payment is on its way. Receipt number N320923476109.' },
    { id: 'm12', month: 'December', date: '04 Dec', title: 'Payment returned to your account', sub: 'Successful transactions', unread: false,
      body: 'The $460.00 payment to Benjamin Peter Weatherby that we put on hold on 2 Dec has been returned to your Complete Access account (063-106 1067 3206). Nothing more is needed from you.' },
    { id: 'm13', month: 'December', date: '02 Dec', title: 'Payment on hold for a security check', sub: 'Security', important: true, unread: false,
      body: 'We’ve placed a temporary hold on your $460.00 payment to Benjamin Peter Weatherby while we complete a security check. This can happen with a first-time payment to a new payee. You don’t need to do anything – we’ll let you know as soon as the payment is on its way. Receipt number N320912774863.' },
    { id: 'm02', month: 'November', date: '01 Nov', title: 'Security Alert: Please check a recent card transaction', sub: 'Security', important: true, unread: false,
      body: 'We noticed unusual activity on your card ending 6776. If this was not you, please check your recent transactions and contact us immediately.' },
    { id: 'm03', month: 'November', date: '01 Nov', title: 'Security Alert: Please check a recent card transaction', sub: 'Security', important: true, unread: true,
      body: 'We noticed unusual activity on your card ending 6776. If this was not you, please check your recent transactions and contact us immediately.' },
    { id: 'm04', month: 'October', date: '28 Oct', title: 'Successful payment', sub: 'Successful transactions', unread: true },
    { id: 'm05', month: 'October', date: '13 Oct', title: 'Successful payment', sub: 'Successful transactions', unread: true },
    { id: 'm06', month: 'October', date: '03 Oct', title: "Your statement's ready", sub: 'Online statements', unread: true },
    { id: 'm07', month: 'September', date: '30 Sep', title: 'Successful payment', sub: 'Successful transactions', unread: true },
    { id: 'm08', month: 'September', date: '27 Sep', title: 'Security Alert: Please check a recent card transaction', sub: 'Security', important: true, unread: true },
    { id: 'm09', month: 'September', date: '27 Sep', title: 'Security Alert: Please check a recent card transaction', sub: 'Security', important: true, unread: true }
  ],
  notifications: [],
  cards: [
    { id: 'debit', type: 'debit', name: 'Complete Access Visa Debit', number: '4123 4567 8912 6776', expiry: '08/29', locked: false },
    { id: 'credit', type: 'credit', name: 'Awards Mastercard', number: '5234 8812 3312 4419', expiry: '02/28', locked: false }
  ],
  yello: { tier: 'Gold', points: 91928, offers: [
    { merchant: 'DoorDash', offer: '15% cashback on your next 3 orders', pts: '2x points' },
    { merchant: 'Origin Energy', offer: '10% back on your next bill', pts: '1x points' },
    { merchant: 'EVEN', offer: 'Win a $500 gift card', pts: '500 pts' },
    { merchant: 'Hopper', offer: '10% back on flight & hotel bookings', pts: 'Perk' }
  ] },
  transactions: seedTransactions().concat([
    { id: 'ln1', account: 'loan1', d: '2026-12-01', t: '09:00', title: 'Interest charged', sub: '', cat: 'Fees & interest', amt: -1707.34, ic: 'fee', ref: 'HL00000001' },
    { id: 'ln2', account: 'loan1', d: '2026-12-01', t: '09:00', title: 'Repayment from Complete Access', sub: '', cat: 'Transfers & payments', amt: 2020.19, ic: 'transfer', ref: 'HL00000002' },
    { id: 'ln3', account: 'loan2', d: '2026-12-01', t: '09:00', title: 'Interest charged', sub: '', cat: 'Fees & interest', amt: -2835.42, ic: 'fee', ref: 'HL00000003' },
    { id: 'ln4', account: 'loan2', d: '2026-12-01', t: '09:00', title: 'Repayment from Complete Access', sub: '', cat: 'Transfers & payments', amt: 3400.73, ic: 'transfer', ref: 'HL00000004' }
  ])
};

let S = load();
function load() {
  let st = null;
  try { const raw = localStorage.getItem(KEY); if (raw) st = Object.assign(structuredClone(DEFAULTS), JSON.parse(raw)); } catch (e) {}
  if (!st) st = structuredClone(DEFAULTS);
  // older saved state (and pre-27 Dec builds) carried the placeholder name 'Lydia'
  if (st.user && st.user.name === 'Lydia') st.user.name = 'Thomas';
  return st;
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
  sb.innerHTML = `<div class="sb-l"><span>08:24</span>${focus === 'bed' ? I.bed : I.loc}</div>` +
    `<span class="island" aria-hidden="true"></span>` +
    `<div class="sb-r">${I.signal}${I.wifi}<span class="battery">100</span></div>`;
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
    <div class="cf-row"><span class="lab">Income</span><div class="cf-track"><div class="cf-bar income" style="width:${Math.round(c.income / max * 100)}%">${c.income % 1 ? fmt(c.income) : fmt0(c.income)}</div></div></div>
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
const HINT = ['Contact us', 'How do I lock my card?', 'Transactions', 'How do I dispute a transaction?'];
let hintIdx = 0, hintTimer = null;
function startHintRotate() {
  clearInterval(hintTimer);
  hintTimer = setInterval(() => {
    const el = document.getElementById('rectext');
    if (!el) { clearInterval(hintTimer); return; }
    hintIdx = (hintIdx + 1) % HINT.length;
    el.textContent = `Search “${HINT[hintIdx]}”`;
  }, 5000);
}
function homeHero() {
  const a = S.accounts[0];
  const others = S.accounts.slice(1, 3); // the real Home card shows the hero account plus the next two only
  return `<section class="hero-acc">
    <div class="hero-main">
      <div class="hero-row"><span class="hero-name">${a.name}</span><button class="hero-dots" data-go="#/accounts" aria-label="Accounts">•••</button></div>
      <div class="hero-actions">
        <button class="hero-transfer" data-sheet="transfer" data-from="${a.id}">Transfer</button>
        <div class="hero-bal">
          <div class="hero-amt">${fmt(a.balance)}</div>
          <div class="hero-sub">Balance ${fmt(a.balance)}</div>
        </div>
      </div>
    </div>
    <div class="hero-rows">
      ${others.map(o => `<button class="hero-line" data-go="#/account/${o.id}"><span>${o.name}</span><b>${fmt(o.balance)}</b></button>`).join('')}
    </div>
  </section>`;
}
function homeView() {
  return `${headerHome()}
    <h1 class="greet">Hi ${S.user.name}</h1>
    <button class="yello-badge" data-go="#/yello">CommBank Yello</button>
    <button class="searchbar" data-sheet="search">${I.search}<span id="rectext">Search “${HINT[0]}”</span>${I.mic}</button>
    ${homeHero()}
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
        <div class="acc-row"><span class="k">Balance</span><span class="v">${fmt(a.balance)}</span></div>
        <div class="acc-sub">${I.sq} ${a.dayAmt >= 0 ? '+' : ''}${fmt(a.dayAmt || 0)} (${Number(a.dayPct || 0).toFixed(2)}%)</div>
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
function creditsOf() { return round2(S.accounts.filter(a => a.balance > 0).reduce((s, a) => s + a.balance, 0)); }
function debitsOf() { return round2(S.accounts.filter(a => a.balance < 0).reduce((s, a) => s + a.balance, 0)); }
function totalOf() { return round2(creditsOf() + debitsOf()); }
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
        <div class="acc-row"><span class="k">Credits</span><span class="v">${fmt(creditsOf())}</span></div>
        <div class="acc-row"><span class="k">Debits</span><span class="v">${fmt(debitsOf())}</span></div>
      </div>
    </div>
    <div class="acc-gap"></div>
    <div class="link-card">
      <button class="link-row" data-act="link-services"><span>Link third-party services</span><span class="chev">${I.chev}</span></button>
      <button class="link-row" data-act="browse-products"><span>Browse products &amp; services</span><span class="chev">${I.chev}</span></button>
    </div>`;
}
function insightsBlock() {
  return `${cashflowWidget()}
    <div class="widget">
      <div class="whead"><span>Upcoming bills</span></div>
      <div class="bud"><div class="bud-row"><span>AGL Energy</span><span class="amt">$114.73</span></div><div class="bud-limit">Due 30 Dec</div></div>
      <div class="bud"><div class="bud-row"><span>Telstra</span><span class="amt">$65.00</span></div><div class="bud-limit">Due 2 Jan</div></div>
    </div>
    ${budgetsWidget()}`;
}

/* ------------------------------------------------------------------ transactions helpers */
const TX_ICON = { transfer: 'tx_transfer', fast: 'tx_fast', fee: 'tx_fee', ent: 'tx_ent', shop: 'tx_shop', bill: 'tx_bill', salary: 'tx_salary' };
function txIcon(t) { return I[TX_ICON[t.ic] || 'tx_transfer']; }
function txList(account) {
  let list = S.transactions.filter(t => t.account === account);
  if (S.txFilter === 'in') list = list.filter(t => t.amt > 0);
  else if (S.txFilter === 'out') list = list.filter(t => t.amt < 0);
  else if (S.txFilter === 'pending') list = list.filter(t => t.pending);
  return list;
}
function groupTx(list) {
  const out = []; let cur = null;
  list.forEach(t => { if (!cur || cur.d !== t.d) { cur = { d: t.d, items: [] }; out.push(cur); } cur.items.push(t); });
  out.forEach(g => g.items.sort((a, b) => (b.pending ? 1 : 0) - (a.pending ? 1 : 0)));
  return out;
}
function txRow(t) {
  const title = t.pending ? `<b>PENDING:</b> ${t.title}` : t.title;
  const amtCls = t.pending ? 'tx-amt pend' : (t.amt > 0 ? 'tx-amt pos' : 'tx-amt');
  return `<button class="tx ${t.pending ? 'pending' : ''}" data-act="open-tx" data-id="${t.id}">
    <span class="tx-ic">${txIcon(t)}</span>
    <span class="tx-body">
      <span class="tx-title">${title}</span>
      ${t.sub ? `<span class="tx-sub">${t.sub}</span>` : ''}
      <span class="tx-cat">${t.cat}</span>
    </span>
    <span class="${amtCls}">${fmt(t.amt)}</span>
  </button>`;
}
function txGroupsHTML(list) {
  return groupTx(list).map(g => `<div class="tx-day"><b>${dayLabel(g.d)}</b><span>${relLabel(g.d)}</span></div>${g.items.map(txRow).join('')}`).join('');
}
function weekSpend(account) {
  return round2(S.transactions.filter(t => t.account === account && !t.pending && t.amt < 0 && t.d >= '2026-12-21' && t.d <= '2026-12-27').reduce((s, t) => s + t.amt, 0));
}

/* ------------------------------------------------------------------ account detail (real screen) */
function accountView(id) {
  const a = S.accounts.find(x => x.id === id);
  if (!a) return `<p>Account not found</p>`;
  const isCard = a.icon === 'card';
  const isLoan = !!a.loan;
  const list = txList(id);
  const [bsb, ...rest] = a.number.split(' ');
  const acctNo = rest.join(' ');
  const ws = weekSpend(id);
  return `<div class="acct-top">
      <button class="icon-circle" data-go="#/accounts" aria-label="Back">${I.back}</button>
      <h1>${a.name}</h1>
      <span style="width:44px"></span>
    </div>
    ${isCard ? `<div class="acct-card" aria-hidden="true"><span class="acard-diamond">${I.diamond}</span><span class="acard-mc">${I.mc}</span></div>` : '<div class="acct-card plain" aria-hidden="true"></div>'}
    <section class="acct-panel">
      <div class="ap-label">${a.shares ? 'Balance' : 'Available'}</div>
      <div class="ap-amount">${fmt(a.shares ? a.balance : a.available)}</div>
      ${a.shares ? '' : `<div class="ap-row"><span>Balance</span><span>${fmt(a.balance)}</span></div>`}
      ${a.pending ? `<div class="ap-row"><span>Pending</span><span>${fmt(a.pending)}</span></div>` : ''}
      <div class="ap-btns">
        ${isLoan ? `<button class="ap-btn" style="flex:110" data-sheet="transfer" data-from="complete" data-to="${a.id}">Repay</button>
        <button class="ap-btn" style="flex:110" data-sheet="transfer" data-from="${a.id}" data-to="complete">Redraw</button>
        <button class="ap-btn" style="flex:156" data-sheet="manage" data-acc="${a.id}">Manage loan</button>`
        : `<button class="ap-btn" style="flex:140" data-sheet="transfer" data-from="${a.id}">Transfer</button>
        <button class="ap-btn" style="flex:90" data-sheet="transfer" data-from="${a.id}">Pay</button>
        <button class="ap-btn" style="flex:146" data-sheet="manage" data-acc="${a.id}">Manage</button>`}
      </div>
    </section>
    <div class="acct-rowline">
      <span><span class="k">BSB</span> <span class="num">${bsb}</span> &nbsp;<span class="k">Account</span> <span class="num">${acctNo}</span></span>
      <button class="sharebtn" data-act="share-acc" aria-label="Share account details">${I.share}</button>
    </div>
    ${ws < 0 ? `<div class="acct-insight">
      <span class="ins-ic">${I.insight}</span>
      <div><div class="small muted">See 21 - 27 Dec spending</div><div class="ins-amt">${fmt(ws)} spend this week</div></div>
    </div>` : ''}
    <div class="tx-list">${list.length ? txGroupsHTML(list) : '<p class="muted" style="padding:20px 0">No recent transactions</p>'}</div>
    <button class="fab" data-sheet="txfilter" aria-label="Filter transactions">${I.filter}</button>`;
}

/* ------------------------------------------------------------------ transaction detail (real screen) */
function txView(id) {
  const t = S.transactions.find(x => x.id === id);
  if (!t) return `<p>Transaction not found</p>`;
  const isTransfer = t.ic === 'transfer' || t.payee;
  const desc = (t.sub && t.sub.indexOf('CommBank') === 0) ? (t.sub.split(' ').pop()) : 'P2';
  const acct = S.accounts.find(x => x.id === t.account);
  const spendCat = (t.cat === 'Transfers & payments') ? 'Uncategorised' : t.cat;
  return `<div class="acct-top tx-top">
      <button class="icon-circle" data-go="#/account/${t.account}" aria-label="Back">${I.back}</button>
      <span></span>
      <div class="tx-tools">
        <button class="icon-circle" data-act="tx-share" aria-label="Share">${I.share}</button>
        <button class="icon-circle" data-go="#/ceba" aria-label="Help">${I.help}</button>
      </div>
    </div>
    <div class="tx-hero">
      <div class="tx-badge"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#111" stroke-width="1.8"><circle cx="12" cy="12" r="8.4" stroke-dasharray="3.2 2.8"/></svg></div>
      <div class="tx-name">${t.title}</div>
      ${t.sub ? `<div class="tx-kind">${t.sub}</div>` : ''}
      <div class="tx-big">${fmt(t.amt)}</div>
      <div class="tx-when">${fullWhen(t)}</div>
      <div class="tx-receipt">Receipt number: ${t.ref}</div>
    </div>
    <section class="tx-card">
      <h4>${isTransfer ? 'Payment details' : 'Transaction details'}</h4>
      ${isTransfer ? `<div class="kv col"><span class="kv-k">Description</span><span class="kv-v">${desc}</span></div>
        <div class="divider"></div>
        <div class="kv col"><span class="kv-k">Account details</span><span class="kv-v">${t.payee || ''}</span><span class="kv-v sub">${t.acct || (acct ? acct.number : '')}</span></div>`
        : `<div class="kv col"><span class="kv-k">Description</span><span class="kv-v">${t.title}</span></div>
           <div class="divider"></div>
           <div class="kv col"><span class="kv-k">Card</span><span class="kv-v">xx6776</span></div>`}
    </section>
    <section class="tx-card">
      <h4>Spend details</h4>
      <div class="kv"><span class="spend-ic"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#111" stroke-width="1.9"><circle cx="12" cy="12" r="8.2" stroke-dasharray="3 2.6"/></svg></span><span class="kv-v">${spendCat}</span><button class="link-u" data-act="change-cat" style="margin-left:auto">Change</button></div>
    </section>`;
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
    body = `<div class="filter-row">
        <button class="pill-btn ${S.inboxFilter === 'all' ? 'active' : ''}" data-act="inbox-filter" data-f="all">All</button>
        <button class="pill-btn ${S.inboxFilter === 'unread' ? 'active' : ''}" data-act="inbox-filter" data-f="unread">Unread</button>
        <button class="mark" data-act="mark-all-read">Mark all as read</button>
      </div>
      ${groupMessages(list)}`;
  }
  const banner = (view === 'bank' && S.bannerInbox) ? `<div class="banner full">
        <div class="bt">To delete multiple bank messages at once, you’ll need to log on to NetBank.<div><button class="link-u" data-act="netbank">Go to NetBank</button></div></div>
        <button class="bx" data-act="dismiss-inbox-banner" aria-label="Dismiss">${I.x}</button>
      </div>` : '';
  return `<div class="inbox-top">
    <div class="inbox-head">
      <button class="icon-circle" data-act="inbox-back" aria-label="Close">${I.x}</button>
      <h1>Inbox</h1>
      <button class="icon-circle" data-sheet="inbox-settings" aria-label="Inbox settings">${I.gear}</button>
    </div>
    <div class="seg2">
      <button class="${view === 'notif' ? 'active' : ''}" data-act="inbox-tab" data-tab="notif">Notifications (0)</button>
      <button class="${view === 'bank' ? 'active' : ''}" data-act="inbox-tab" data-tab="bank">Bank messages (40)</button>
    </div>
    ${banner}
  </div>
  <div class="inbox-body">${body}</div>`;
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
    <div class="acc-row" style="padding:12px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Benjamin Peter Weatherby<br><span class="small muted">BSB 063145 10261077</span></span><span class="v">Send</span></div>
    <div class="acc-row" style="padding:12px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Craig Francis Tom<br><span class="small muted">PayID</span></span><span class="v">Send</span></div>`;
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
        <button data-act="ceba-quick">Why is my payment on hold?</button>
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
    <div class="login-logo">${I.diamond}</div>
    <h1>Enter your PIN</h1>
    <div class="pin-dots">${[0, 1, 2, 3].map(i => `<span class="pin-dot ${i < loginPin.length ? 'on' : ''}"></span>`).join('')}</div>
    <div class="pin-err">${loginErr}</div>
    <div class="login-links">
      <button class="lk" data-act="forgot-pin">Forgotten PIN?</button>
      <button class="lk blue" data-act="netbank-pw">Log on with NetBank password</button>
    </div>
    <div class="keypad">
      ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button class="key" data-act="pin" data-k="${n}">${n}</button>`).join('')}
      <button class="key fn" data-act="pin" data-k="face">${I.faceid}<span>Face ID</span></button>
      <button class="key" data-act="pin" data-k="0">0</button>
      <button class="key fn" data-act="pin" data-k="del" aria-label="Delete">${I.del}</button>
    </div>
    <div class="login-hint">Demo passcode: 1234</div>
  </div>`;
}

/* ------------------------------------------------------------------ message detail (real screen: back chevron, icon, big title, letter) */
function msgDetail(m) {
  const pay = [
    'To: Benjamin Peter Weatherby',
    'Account: 063-145 1026 1077',
    'Amount: $460.00',
    'From: Complete Access 063-106 **** 3206',
    'Reference:',
    'Description: P2'
  ];
  const security = [
    'Hi Thomas,',
    'We need to confirm the following transaction you made on your CommBank card.',
    'Date 01/11/2026 at 5:03am (Syd/Melb time)',
    'Amount AUD139.56',
    'Paid To ANTHROPIC* CLAUDE SUB SAN FRANCISCO USA',
    'Card Number x6776',
    'Please note the merchant name may appear differently in your CommBank app.',
    'For your security, we’ve sent you a notification in your secure inbox in the CommBank app.',
    'Please confirm if this transaction was made by you by tapping the ‘Did you try to make this transaction’ notification on the home screen of the CommBank app, then follow the prompts.',
    'If you can’t see this notification or haven’t been notified by us in your CommBank app and this transaction was not authorised by you, contact us straight away by messaging us in the CommBank app or visit commbank.com.au/contact-us.',
    'Yours sincerely,',
    'CommBank',
    'Replies to these messages are not monitored. Please do not reply to this message.'
  ];
  switch (m.id) {
    case 'm01': return { stamp: '23/12/2026, 07:51', lines: [
      'Dear THOMAS FRANCIS,',
      'Your first payment to the following account has been submitted.',
      ...pay,
      'Date: 23 Dec 2026 07:51am (Syd/Melb time)',
      'Receipt number: N322369415815',
      'Didn’t make this payment? Call 13 2221 immediately or +61 2 9999 3283 if overseas.'
    ] };
    case 'm11': return { stamp: '18/12/2026, 10:02', lines: [
      'Hi THOMAS FRANCIS,',
      'We’ve placed a temporary hold on your $460.00 payment to Benjamin Peter Weatherby while we complete a security check. This can happen with a first-time payment to a new payee. You don’t need to do anything – we’ll let you know as soon as the payment is on its way.',
      ...pay,
      'Date: 18 Dec 2026 10:02am (Syd/Melb time)',
      'Receipt number: N320923476109'
    ] };
    case 'm13': return { stamp: '02/12/2026, 09:58', lines: [
      'Hi THOMAS FRANCIS,',
      'We’ve placed a temporary hold on your $460.00 payment to Benjamin Peter Weatherby while we complete a security check. This can happen with a first-time payment to a new payee. You don’t need to do anything – we’ll let you know as soon as the payment is on its way.',
      ...pay,
      'Date: 02 Dec 2026 09:58am (Syd/Melb time)',
      'Receipt number: N320912774863'
    ] };
    case 'm10': return { stamp: '20/12/2026, 09:12', lines: [
      'Hi THOMAS FRANCIS,',
      'The $460.00 payment to Benjamin Peter Weatherby that we put on hold on 18 Dec has been returned to your Complete Access account 063-106 1067 3206. Nothing more is needed from you.',
      ...pay,
      'Date: 20 Dec 2026 09:12am (Syd/Melb time)',
      'Receipt number: N321045533208'
    ] };
    case 'm12': return { stamp: '04/12/2026, 08:40', lines: [
      'Hi THOMAS FRANCIS,',
      'The $460.00 payment to Benjamin Peter Weatherby that we put on hold on 2 Dec has been returned to your Complete Access account 063-106 1067 3206. Nothing more is needed from you.',
      ...pay,
      'Date: 04 Dec 2026 08:40am (Syd/Melb time)',
      'Receipt number: N320926614857'
    ] };
    case 'm02': case 'm03': return { stamp: '01/11/2026, 05:03', lines: security };
    case 'm08': case 'm09': return { stamp: '27/09/2026, 09:14', lines: security.map(l => l.replace('01/11/2026', '27/09/2026').replace('5:03am', '9:14am')) };
    case 'm04': return { stamp: '28/10/2026, 11:40', lines: [
      'Hi THOMAS FRANCIS,', 'Your payment has been processed successfully. You can view the details in your CommBank app.',
      'From: Complete Access 063-106 **** 3206', 'Card Number x6776',
      'Replies to these messages are not monitored. Please do not reply to this message.' ] };
    case 'm05': return { stamp: '13/10/2026, 16:20', lines: [
      'Hi THOMAS FRANCIS,', 'Your payment has been processed successfully. You can view the details in your CommBank app.',
      'From: Complete Access 063-106 **** 3206', 'Card Number x6776',
      'Replies to these messages are not monitored. Please do not reply to this message.' ] };
    case 'm07': return { stamp: '30/09/2026, 15:05', lines: [
      'Hi THOMAS FRANCIS,', 'Your payment has been processed successfully. You can view the details in your CommBank app.',
      'From: Complete Access 063-106 **** 3206', 'Card Number x6776',
      'Replies to these messages are not monitored. Please do not reply to this message.' ] };
    case 'm06': return { stamp: '03/10/2026, 08:00', lines: [
      'Hi Thomas,',
      'Your statement for Complete Access 063-106 1067 3206 is ready to view.',
      'Statement period: 01 Sep 2026 – 30 Sep 2026',
      'Log on to the CommBank app or NetBank to view or download your statement.' ] };
    default: return { stamp: '', lines: [m.body || ''] };
  }
}
function msgView(id) {
  const m = S.messages.find(x => x.id === id);
  if (!m) return `<p class="muted" style="padding:40px 16px">Message not found</p>`;
  const d = msgDetail(m);
  const bang = m.sub === 'Security' || m.important;
  return `<div class="msgv">
    <div class="msgv-top"><button class="msgv-back" data-go="#/inbox" aria-label="Back">${I.back}</button></div>
    <div class="msgv-ic">${bang ? I.msg_bang : I.msg_info}</div>
    <h1 class="msgv-title">${m.title}</h1>
    <div class="msgv-sub">${m.sub}</div>
    <div class="msgv-date">${d.stamp}</div>
    <div class="msgv-body">${d.lines.map(l => `<p>${l}</p>`).join('')}</div>
    <button class="msgv-del" data-act="msg-delete" data-id="${m.id}">Delete</button>
  </div>`;
}

/* ------------------------------------------------------------------ sheets */
let sheetOpen = null;
function openSheet(kind, data) {
  const scrim = $('#scrim'), sheet = $('#sheet');
  let html = '';
  if (kind === 'transfer') {
    const list = S.accounts.filter(a => !a.shares);
    const opts = list.map(a => `<option value="${a.id}" ${data.from === a.id ? 'selected' : ''}>${a.name} — ${a.number}</option>`).join('');
    const optsTo = list.map(a => `<option value="${a.id}" ${(data.to || 'netsaver') === a.id ? 'selected' : ''}>${a.name} — ${a.number}</option>`).join('');
    html = `<div class="grab"></div><h3>Transfer money</h3>
      <div class="field"><label>From</label><div class="box"><select id="tf-from">${opts}</select></div></div>
      <div class="field"><label>To</label><div class="box"><select id="tf-to">${optsTo}</select></div></div>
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
    const body = m.body || (m.sub === 'Security' ? 'We noticed unusual activity on your card. If this was not you, please check your recent transactions and contact us immediately.' : 'This is a summary of a recent notification about your account. Log on to NetBank for full details.');
    html = `<div class="grab"></div><h3>${m.title}</h3>
      <p class="small muted">${m.month} · ${m.date} · ${m.sub}</p>
      <p style="font-size:15px;line-height:1.45">${body}</p>
      <button class="btn ghost" data-act="sheet-close" style="margin-top:12px">Close</button>`;
  } else if (kind === 'manage') {
    const a = S.accounts.find(x => x.id === data.acc) || {};
    if (a.loan) {
      html = `<div class="grab"></div><h3>Manage loan</h3>
        <p class="muted small">${a.loanType || 'Home Loan'} · ${a.number || ''}</p>
        <div class="acc-list">
          <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Interest rate</span><span class="v">${Number(a.rate).toFixed(2)}% p.a.</span></div>
          <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Available to redraw</span><span class="v">${fmt(a.available)}</span></div>
          <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Redraw balance</span><span class="v">${fmt(a.available)}</span></div>
          <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Repayment</span><span class="v">${fmt(a.repayment)} monthly</span></div>
          <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Next repayment</span><span class="v">${a.nextRepay || ''}</span></div>
          <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Loan term</span><span class="v">${a.term || ''}</span></div>
        </div>
        <p class="muted small" style="margin-top:14px">Summary · Repayments · Redraw &amp; Offset · Change your loan · Statements</p>
        <button class="btn ghost" data-act="sheet-close" style="margin-top:12px">Close</button>`;
      sheet.innerHTML = html; scrim.hidden = false; sheet.hidden = false; sheetOpen = kind; return;
    }
    html = `<div class="grab"></div><h3>${a.name || 'Account'}</h3>
      <p class="muted small">${a.number || ''}</p>
      <div class="acc-list">
        <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Account nickname</span><span class="v small">${a.name || ''}</span></div>
        <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Share account details</span><span class="v small">Copy</span></div>
        <div class="acc-row" style="padding:14px 0;border-bottom:1px solid var(--line);margin:0"><span class="k" style="color:var(--ink)">Hide account</span><span class="v small">Off</span></div>
      </div>
      <button class="btn ghost" data-act="sheet-close" style="margin-top:12px">Close</button>`;
  } else if (kind === 'txfilter') {
    const f = S.txFilter || 'all';
    html = `<div class="grab"></div><h3>Filter transactions</h3>
      <div class="acc-list">
        ${[['all', 'All transactions'], ['in', 'Money in'], ['out', 'Money out'], ['pending', 'Pending']].map(([k, l]) =>
          `<button class="acc-row" style="width:100%;text-align:left;padding:14px 0;border-bottom:1px solid var(--line);margin:0;align-items:center" data-act="tx-filter" data-f="${k}"><span class="k" style="color:var(--ink)">${l}</span><span class="v">${f === k ? I.check : ''}</span></button>`).join('')}
      </div>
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
      if (k === 'face') { runFaceId(); return; }
      if (k === 'del') { loginPin = loginPin.slice(0, -1); render(); return; }
      if (loginPin.length < 4) loginPin += k;
      if (loginPin.length === 4) finishPin(); else render();
      return;
    }
    case 'forgot-pin': toast('We’ve sent a code to your mobile to reset your PIN'); return;
    case 'netbank-pw': toast('Opening NetBank log on…'); return;
    case 'logoff': S.authed = false; loginPin = ''; loginErr = ''; save(); location.hash = '#/login'; render(); return;
    case 'seg': location.hash = '#/accounts/' + d.tab; return;
    case 'dismiss-accounts-banner': S.bannerAccounts = false; save(); render(); return;
    case 'dismiss-inbox-banner': S.bannerInbox = false; save(); render(); return;
    case 'inbox-tab': S.inboxTab = d.tab; save(); render(); return;
    case 'inbox-filter': S.inboxFilter = d.f; save(); render(); return;
    case 'inbox-back': location.hash = '#/home'; return;
    case 'mark-all-read': S.messages.forEach(m => { m.unread = false; }); save(); toast('All messages marked as read'); render(); return;
    case 'open-msg': { const m = S.messages.find(x => x.id === d.id); if (m) { m.unread = false; save(); } location.hash = '#/msg/' + d.id; return; }
    case 'msg-delete': { const i = S.messages.findIndex(x => x.id === d.id); if (i >= 0) { S.messages.splice(i, 1); save(); } location.hash = '#/inbox'; render(); return; }
    case 'netbank': toast('Opening NetBank in your browser…'); return;
    case 'shortcut': toast((SHORTCUTS.find(s => s.key === d.key) || {}).label + ' — demo link'); return;
    case 'toggle-lock': { const c = S.cards.find(x => x.id === d.card); if (c) { c.locked = !c.locked; save(); render(); toast(c.name + (c.locked ? ' locked' : ' unlocked')); } return; }
    case 'toggle-hide': S.hideBalances = !S.hideBalances; save(); render(); return;
    case 'reset': S = structuredClone(DEFAULTS); S.authed = true; save(); closeSheet(); location.hash = '#/home'; render(); return;
    case 'sheet-close': closeSheet(); return;
    case 'tf-go': doTransfer(); return;
    case 'ceba-quick': cebaReply(el.textContent); return;
    case 'ceba-send': { const inp = $('#ceba-in'); if (inp && inp.value.trim()) { cebaReply(inp.value.trim()); inp.value = ''; } return; }
    case 'open-tx': location.hash = '#/tx/' + d.id; return;
    case 'tx-filter': S.txFilter = d.f; save(); closeSheet(); render(); return;
    case 'share-acc': toast('Account details copied'); return;
    case 'link-services': toast('Link third-party services — demo link'); return;
    case 'browse-products': toast('Browse products & services — demo link'); return;
    case 'tx-share': toast('Receipt shared'); return;
    case 'change-cat': toast('Choose a category'); return;
  }
}
function finishPin() {
  if (loginPin === '1234') { S.authed = true; loginErr = ''; save(); location.hash = '#/home'; render(); }
  else { loginErr = 'Incorrect PIN. Try 1234.'; loginPin = ''; render(); }
}
function doTransfer() {
  const from = $('#tf-from').value, to = $('#tf-to').value, amt = parseFloat($('#tf-amt').value || '0');
  if (!(amt > 0)) { toast('Enter an amount'); return; }
  if (from === to) { toast('Choose two different accounts'); return; }
  const a = S.accounts.find(x => x.id === from), b = S.accounts.find(x => x.id === to);
  a.available = round2(a.available - amt); a.balance = round2(a.balance - amt);
  b.available = round2(b.available + amt); b.balance = round2(b.balance + amt);
  const shortName = id => ({ netsaver: 'xx0913', complete: 'xx3206', cdia: 'xx8340', smart1: 'xx4570', smart2: 'xx6331', loan1: 'Home Loan', loan2: 'Home Loan' }[id] || id);
  S.transactions.unshift({ id: 't' + Date.now(), account: to, d: TD, t: '08:24', title: 'Transfer from ' + shortName(from) + (/_/.test(shortName(from)) ? '' : ' CommBank app'), sub: '', cat: 'Transfers & payments', amt: amt, ic: 'transfer', ref: 'N' + Date.now() });
  S.transactions.unshift({ id: 't' + (Date.now() + 1), account: from, d: TD, t: '08:24', title: 'Transfer to ' + shortName(to) + (/_/.test(shortName(to)) ? '' : ' CommBank app'), sub: '', cat: 'Transfers & payments', amt: -amt, ic: 'transfer', ref: 'N' + (Date.now() + 1) });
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
  else if (t.includes('hold')) reply = 'We sometimes hold a first-time payment to a new payee for up to 24 hours while we run a security check. We’ll let you know when it’s on its way, or if it’s returned to your account.';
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
    const th = S.transactions.filter(t => t.title.toLowerCase().includes(ql)).slice(0, 6);
    l.innerHTML = (hits.map(a => `<div class="acc-row" style="padding:10px 0;border-bottom:1px solid var(--line)"><span class="k" style="color:var(--ink)">${a.name}</span><span class="v">${fmt(a.balance)}</span></div>`).join('') +
      mh.map(m => `<div class="acc-row" style="padding:10px 0;border-bottom:1px solid var(--line)"><span class="k" style="color:var(--ink)">${m.title}</span><span class="v small">${m.date}</span></div>`).join('') +
      th.map(t => `<div class="acc-row" style="padding:10px 0;border-bottom:1px solid var(--line)"><span class="k" style="color:var(--ink)">${t.title}</span><span class="v small">${fmt(t.amt)}</span></div>`).join('')) || 'No results';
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
    document.body.classList.remove('is-home');
    return;
  }
  if (r.name === 'login') { location.hash = '#/home'; return; }
  let html = '', showTabs = true, focus = 'arrow', tabActive = r.name;
  switch (r.name) {
    case 'home': html = homeView(); break;
    case 'accounts': html = accountsView(r.params[0]); break;
    case 'inbox': html = inboxView(); showTabs = false; focus = 'bed'; break;
    case 'account': html = accountView(r.params[0]); tabActive = 'accounts'; break;
    case 'tx': html = txView(r.params[0]); tabActive = 'accounts'; break;
    case 'msg': html = msgView(r.params[0]); showTabs = false; break;
    case 'pay': html = payView(); break;
    case 'cards': html = cardsView(); break;
    case 'yello': html = yelloView(); break;
    case 'ceba': html = cebaView(); showTabs = false; break;
    case 'profile': html = profileView(); showTabs = false; break;
    default: location.hash = '#/home'; return;
  }
  renderStatus(focus);
  document.body.classList.toggle('is-home', r.name === 'home');
  const oldHTML = app.innerHTML, prevName = lastScreenName;
  app.innerHTML = html;
  app.classList.toggle('txpage', r.name === 'tx');
  app.classList.toggle('no-tabs', !showTabs);
  $('#tabbar').hidden = !showTabs;
  if (showTabs) renderTabs(tabActive);
  if (r.name === 'home') startHintRotate(); else { clearInterval(hintTimer); }
  const key = location.hash || '#/home';
  if (key === lastRoute) app.scrollTop = scrollMemo[key] || 0;
  else { app.scrollTop = 0; lastRoute = key; }
  // iOS-style push / pop / modal transitions between screens
  if (prevName && prevName !== r.name && oldHTML) {
    const dep = n => (DEPTH[n] || 0);
    let dir = null;
    if (dep(r.name) > dep(prevName)) dir = (r.name === 'inbox') ? 'up' : 'push';
    else if (dep(r.name) < dep(prevName)) dir = 'pop';
    if (dir) playTransition(dir, oldHTML);
  }
  lastScreenName = r.name;
}
const DEPTH = { home: 0, accounts: 0, pay: 0, cards: 0, yello: 0, inbox: 1, account: 1, ceba: 1, profile: 1, tx: 2, msg: 2 };
let lastScreenName = null;
function playTransition(dir, oldHTML) {
  const dev = document.querySelector('.device'), app = $('#app');
  if (!dev || !app) return;
  const snap = document.createElement('div');
  snap.className = 'route-snap ' + dir;
  snap.innerHTML = oldHTML;
  dev.appendChild(snap);
  app.classList.remove('anim-push', 'anim-pop', 'anim-up');
  app.classList.add('anim-' + dir);
  setTimeout(() => { snap.remove(); app.classList.remove('anim-' + dir); }, 380);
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

/* Face ID sign-in screen (real timing: glyph in → scan → recognised → signed in) */
function runFaceId() {
  const el = document.getElementById('faceid');
  if (!el) { finishFaceId(); return; }
  el.hidden = false; el.className = 'faceid';
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  el._scan = setTimeout(() => el.classList.add('scan'), 260);
  el._ok = setTimeout(() => { el.classList.remove('scan'); el.classList.add('ok'); }, 950);
  el._end = setTimeout(() => { el.hidden = true; el.className = 'faceid'; finishFaceId(); }, 1330);
}
function finishFaceId() {
  S.authed = true; loginPin = ''; loginErr = ''; save();
  const h = location.hash || '';
  if (!h || h === '#' || h === '#/' || h === '#/login') location.hash = '#/home';
  render();
}
/* splash: the launch icon, then Face ID signs you in */
(function splash() {
  const sp = document.getElementById('splash');
  if (!sp) { runFaceId(); return; }
  sp.hidden = false;
  document.body.classList.add('splashing');
  setTimeout(() => { sp.hidden = true; document.body.classList.remove('splashing'); runFaceId(); }, 900);
})();

/* service worker */
if ('serviceWorker' in navigator) {
  let hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController) location.reload();
    hadController = true;
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
