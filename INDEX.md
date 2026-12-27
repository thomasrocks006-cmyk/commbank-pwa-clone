# CommBank PWA clone — project index and denominator

**Project:** CommBank PWA clone (Hermes & Jarvis build; a faithful, working iPhone-app clone of CommBank).
**Home:** `/workspace/ironbark/dev/commbank-pwa/` (Vast, durable dev workspace; its own git repo, created 24 Dec 2026).
**Master index:** this file. **Owner/steward:** Hermes (single lane this round).
**Baseline (before work):** 24 Dec 2026 19:30 UTC — folder created with `research/screenshots` (9 App Store shots), `research/pdf`, `pwa/` (empty), `notes/` (empty).
**After snapshot:** 24 Dec 2026 20:35 UTC — 54 files in git (53 tracked + `README`), listed below; published to GitHub Pages.

## Section being worked on

| Section | What feeds it | What it feeds | What could change |
|---|---|---|---|
| IPA acquisition (`research/ipa-evidence/`, `notes/FINDINGS.md`) | App Store lookup API, decrypt.day site + its JS, Google search | PWA fidelity reference; a real `.ipa` if downloaded | Whether an IPA becomes downloadable (Turnstile block) |
| PWA build (`pwa/`) | 9 App Store screenshots, official "How to use the CommBank app" PDF guide (Jan 2025), decrypt.day app metadata | `tests/smoke.py`, screenshots in `notes/shots/` | Any design correction from visual review |
| Verification (`tests/smoke.py`, `notes/shots/`) | `pwa/` | The reported result | n/a |

## Inventory (after snapshot, 2026-12-24 20:30 UTC)

| Path | Role | Owner | Source | Status |
|---|---|---|---|---|
| `README.md` | North Star + roadmap view | Hermes | roadmap tool `--init` | active |
| `NORTH-STAR.csv` | Senior theory of the build (pillars, measures) | Hermes | written 24 Dec | active |
| `ROADMAP.csv` | 10-behind / 10-ahead items with evidence | Hermes | written 24 Dec | active |
| `INDEX.md` | This denominator | Hermes | this round | active |
| `pwa/index.html` | App shell | Hermes | built 24 Dec | shipped (local) |
| `pwa/app.css` | Design system (tokens, components) | Hermes | built 24 Dec | shipped |
| `pwa/app.js` | Data model, router, 11 screens, flows | Hermes | built 24 Dec | shipped |
| `pwa/manifest.webmanifest` | Installable PWA manifest + shortcuts | Hermes | built 24 Dec | shipped |
| `pwa/sw.js` | Offline shell cache | Hermes | built 24 Dec | shipped |
| `pwa/icons/*` | App icons (192/512/180/maskable) + CommBank mark SVG | Hermes | App Store icon + commbank.com.au SVG | shipped |
| `index.html` | Redirect to `pwa/` for GitHub Pages | Hermes | 24 Dec | shipped |
| `tests/live_check.py` | Live-site check (login, home, SW, manifest) | Hermes | 24 Dec | passing |
| `SCREENS.csv` / `CHECKS.csv` / `IPA.csv` / `ROADMAP-HISTORY.csv` | Measure sources for the roadmap | Hermes | 24 Dec | active |
| `tests/smoke.py` | Headless iPhone-size smoke test (10 steps) | Hermes | built 24 Dec | passing |
| `notes/FINDINGS.md` | IPA evidence + what blocked the download | Hermes | round notes | active |
| `notes/shots/*.png` | 9 verification screenshots (iPhone 15 size @2x) | Hermes | smoke run | evidence |
| `research/screenshots/*` | 9 official App Store screenshots, 1290×2796 | Apple / CommBank | itunes lookup API | reference |
| `research/pdf/how-to-use-CommBank-app.pdf` + 4 page PNGs | Official 2025 easy-English guide (navigation labels, tabs) | CommBank | commbank.com.au | reference |
| `research/commBank-logo.svg` | Official CommBank mark (64×64 SVG) | CommBank | commbank.com.au | reference |
| `research/icon-commbank-appstore.png` | App Store icon, 512px | Apple | mzstatic | reference |
| `research/commbank_home.html` | commbank.com.au home (for logo/assets) | CommBank | live fetch | reference |
| `research/hunt/*` | Round-1 IPA hunt probes: probe screenshots, logs, scripts (d4 scripts, CDP scripts, Astify wallet file) | Hermes | scratch, filed this round | evidence |
| `research/ipa-evidence/*` | decrypt.day app page, /dl page, `?/files` request + response | decrypt.day | direct curl | evidence |

**Not in this folder (owned elsewhere):** the working scratch where the IPA hunt ran
(`/srv/ironbark/hermes-vast-20261125/state/cache/scratch/commbank/` — scripts + Astify wallet) and the
evidence copies are already in `research/ipa-evidence/`. Astify wallet key is in scratch
(`astify_auth.json`) and marked private; **follow-up:** move it to `credentials/` if reused.

## Changes from the baseline

- Created: `INDEX.md`, `notes/FINDINGS.md`, `notes/shots/` (9), `pwa/` (10 files), `tests/smoke.py`,
  `research/ipa-evidence/` (4), `research/commBank-logo.svg`, `research/icon-commbank-appstore.png`,
  `research/commbank_home.html`, `research/pdf/page-12.png`, `page-13.png`, `pg-19.png`, `pg-20.png`.
- Mutated: `NORTH-STAR.csv`, `ROADMAP.csv`, `README.md` (initialised by the roadmap tool, then filled).
- Removed: none.

## Round 4 update (26 Dec 2026)

**New inputs:** 5 real CommBank iPhone screenshots from Tom (1320×2868 @3x) → filed as
`research/screenshots/actual-app/{home,inbox-1,inbox-2,accounts-top,accounts-scrolled}.png`
plus `cmp-*.png` 440-wide copies.
**New files:** `pwa/fonts/inter-var.woff2` (Inter variable), `tools/shots.py` (Playwright 440×956
screenshot harness), `research/shots/*.png` (clone renders), `research/compare/*.png` (side-by-sides).
**Changed:** `pwa/app.css` + `pwa/app.js` rebuilt to the real design (Home, Accounts, Inbox, floating
tab bar, sticky headers, Inter), `pwa/index.html` (statusbar + gradient), `pwa/sw.js` (v2 + font),
`tests/smoke.py` (rewritten, 10 checks pass), `tests/live_check.py`, `SCREENS.csv`, `CHECKS.csv`,
`ROADMAP.csv` (round 2 rows), `README.md`, `notes/FINDINGS.md`.
**Removed:** Chrome profile dirs untracked from git (they broke the Pages tar with dangling symlinks);
`.nojekyll` added so Pages serves the repo without Jekyll.
**After snapshot:** GitHub Pages rebuilt successfully (run 51961212636, 14:28 UTC); live check OK.

## Round 5 update (27 Dec 2026)

**New inputs:** 5 real screens from Tom in `research/screenshots/actual-app-2/`
(A complete-access-list-a, B complete-access-list-b, C complete-access-top, D splash, E pin-entry;
plus 440-wide `cmp-*.png`), and the receipt screen `research/screenshots/actual-app/transaction-detail-weatherby.png`.
**New files:** `pwa/txdata.js` (generated December ledger), `tools/ledger.py`, `tools/verify_math.py`,
`research/compare2/*` (round-5 side-by-sides), `research/shots/*` (round-5 clone renders).
**Changed:** `pwa/app.js` (new ledger, accountView, txView, loginView, inbox messages, transfer),
`pwa/app.css` (account detail, tx list, tx detail, PIN screen, splash, island status bar),
`pwa/index.html` (splash, txdata script), `pwa/sw.js` (v3, caches txdata.js),
`tests/smoke.py` (rewritten, 10 checks pass), `SCREENS.csv`, `CHECKS.csv`, `README.md`, `notes/FINDINGS.md`.
**LocalStorage key** moved to `cbaCloneV3` so old saved state does not shadow the new data.

## Round 7 update (27 Dec 2026)

**New inputs:** `research/screenshots/actual-app-3/` (F1 accounts, F2 home, F3 the real CommBank
home-screen icon) from Tom.
**Changed:** `pwa/app.js` (standalone detection + SW update reload), `pwa/app.css` (--sb/--sab
vars, html.standalone rules, native touch tweaks), `pwa/index.html` (icons, viewport, theme),
`pwa/manifest.webmanifest` (white theme, icons), `pwa/sw.js` (v5), icons rebuilt via
`tools/mkicons.py` (icon-120/152/167/180/192/512, maskable-512, apple-touch-icon),
`tests/smoke.py` (11 checks incl. icons), `notes/FINDINGS.md`.
**New shots:** `research/shots/standalone-accounts.png`, `standalone-home.png`.

## Round 8 update (27 Dec 2026)

**New inputs:** `research/screenshots/actual-app-4/` G1 (phone showing clone), G2 (real home),
G3 (login); `research/screenshots/actual-app/receipt-weatherby.png` (filed from state/images).
**New tools:** `tools/cmp_bands.py` (row-profile cross-check for all 12 screen pairs).
**Changed:** `pwa/app.js` (Hi Thomas home, Yello badge, search bar, yellow hero card, mic icon,
circled-? help icon, inbox pinned top restructure), `pwa/app.css` (home hero styles, tx-day sticky
headers, tx padding 15/16, receipt rebuild, standalone --sab 0, body bg white, splash 144),
`pwa/index.html` (splash svg 144 / #99E78C), `pwa/sw.js` v5, `tools/shots.py` (scroll anchors),
`tests/smoke.py` (Hi Thomas).
**New evidence:** `research/compare3/*` (12 side-by-sides incl. cmp-home-top, cmp-receipt2, cmp-txlist-A/B),
`research/shots/standalone-final-home.png`, `research/shots/standalone-sb62.png`.

## Round 9 update (27 Dec 2026)

**Changed:** `pwa/app.js` (accounts: CDIA 512,480 / Smart Access 218,500 & 245,000 / CommSec
Shares 640,000 (+day move) / two Home Loans -328,450 & -561,780 with loan fields; credits include
shares; acc_home icon; home hero lists every account; loan account screen Repay/Redraw/Manage loan;
Manage loan sheet; transfer sheet lists all accounts with preselected destination; income 6,201.46
with cents; storage key cbaCloneV4; loan Dec transactions), `pwa/sw.js` v7,
`tests/smoke.py` (new totals, Home Loan rows, $6,201.46), `tools/shots.py` (account-loan,
accounts-bottom, V4), `tools/verify_math.py` (accounts summary assertions), README, SCREENS.csv,
notes/FINDINGS.md.
**New evidence:** `research/official/appstore-shots/` (CommBank 5.68.0 App Store screenshots —
s8 shows the loan as -$8,414.21), `research/official/commbank-app-screen-accounts.jpg`,
`research/official/home-loan-redraw-guide.pdf`, `research/official/how-to-use-CommBank-app.pdf`,
`research/shots/r9-*.png`.

## Round 10 update (27 Dec 2026)

**New inputs:** `research/screenshots/actual-app-5/H1..H5` (real Accounts top/scrolled + Home).
**Changed:** `pwa/app.js` (two link rows + actions, banner off by default, rotating search hint,
shares Balance bold, redrawn acc_coins/acc_card/acc_graph), `pwa/app.css` (total band full-bleed
#F8ED55 70px square-top, 22px amount, 14.5px credits, link-card styles, acc typography 15/17/14.5,
gap 15, padding 28, acc-list margin 10), `pwa/sw.js` v8, `tools/cmp_bands.py` (H5/H3 pairs),
`notes/FINDINGS.md`.
**New evidence:** `research/shots/r10-*.png`, `research/compare3/cmp10-accounts-top.png`.

## Round 11 update (27 Dec 2026)

**New input:** `research/screenshots/actual-app-6/J1.png` — byte-identical to H1 (md5 a3094d6b…).
**Changed:** `pwa/app.js` (account order: Home Loans before CommSec Shares so CommSec is the last
account again), `pwa/app.css` (.acc-list .acc:last-child padding 15), `pwa/sw.js` v9,
`tools/shots.py` (accounts-aligned shot), `research/compare3/cmp11-accounts-aligned.png`.
**Note:** vision_analyze returned HTTP 503 all round — verification done with tesseract OCR and
the band matcher instead (`research/shots/accounts-aligned.png`, OCR positions in notes/FINDINGS.md).

## Round 12-13 update (27 Dec 2026)

**New inputs:** `research/screenshots/actual-app-7/K1..K4` (K1=H1, K2=H3, K4=H4 duplicates;
K3 = old round-4 clone screenshot).
**Changed:** `pwa/app.js` homeHero back to `slice(1, 3)` (hero + two rows only), `pwa/sw.js` v10,
`tools/cmp_bands.py` (home H4 pair), `research/compare3/cmp12-home-H4.png`.

## Round 14 update (27 Dec 2026)

**New inputs:** `research/screenshots/actual-app-8/L1..L3` (2 message details + Face ID screen).
**Changed:** `pwa/index.html` (#faceid overlay), `pwa/app.js` (runFaceId/finishFaceId + splash→FaceID
sequence, DEPTH + playTransition, msgView/msgDetail, #/msg route, msg-delete), `pwa/app.css`
(faceid, route transitions, msgv styles), `pwa/sw.js` v11, `tests/smoke.py` (faceid + msg detail),
`tests/live_check.py` (Face ID flow), `tools/shots.py` (faceid.png, msg-m01/m02).
**Evidence:** `research/shots/faceid.png`, `research/shots/msg-m01.png`, `msg-m02.png`,
`research/compare3/cmp14-msg-m01.png`, `cmp14-faceid.png`.
