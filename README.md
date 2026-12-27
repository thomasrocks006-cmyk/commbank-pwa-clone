# CommBank PWA clone

**Live:** https://thomasrocks006-cmyk.github.io/commbank-pwa-clone/pwa/
**Repo:** https://github.com/thomasrocks006-cmyk/commbank-pwa-clone
**Built:** 24 Dec 2026

A working, installable clone of the CommBank iPhone app, rebuilt 27 Dec 2026 against a further
five real screens: the Complete Access account detail (yellow card, Available/Balance/Pending,
Transfer/Pay/Manage, BSB row, weekly spend insight), the Complete Access transaction list with
date headers and a pending row, the transaction detail (receipt number, Payment details, Spend
details), the 'Enter your PIN' screen with a square-panel keypad + Face ID, and the launch splash.

Data is a full December 2026 ledger (121 Complete Access transactions + 57 NetBank Saver rows)
that reconciles to the cent: Complete Access Balance $87,324.62 (Pending -$7.97, Available
$87,316.65), NetBank Saver $403,100.00. From round 9 the accounts are: NetBank Saver $403,100.00,
Complete Access $87,324.62, CDIA $512,480.00, Smart Access $218,500.00 and $245,000.00,
CommSec Shares $640,000.00 → Credits $2,106,404.62; plus two Home Loans shown as debits
-$328,450.00 and -$561,780.00 → Debits -$890,230.00; Total $1,216,174.62. Weekly cash flow income
$6,201.46 (spending $1,927). Loans follow the real app: leading minus on the balance, house icon,
Repay / Redraw / Manage loan, and a Manage loan sheet with the interest rate, available-to-redraw
and redraw balance wording (CommBank: Credits = money you possess, Debits = money you owe).
and 21-27 Dec spending of -$1,000.04 (exactly the screen's insight line). Three payments to
Benjamin Peter Weatherby ($460 each, receipts N320912774863 / N320923476109 / N322369415815) sit
in the list; two were put on hold for a security check (2 Dec and 18 Dec) and returned
(4 Dec and 20 Dec) with matching Inbox messages.

Run locally: `cd pwa && python3 -m http.server 8123` and open http://127.0.0.1:8123/
Test: `python3 tests/smoke.py` (headless 440×956, 11 checks, all pass) · `python3 tests/live_check.py`

# CommBank PWA clone: North Star, roadmap and tracker (from 24 Dec 2026)

What this build is for, how far along it is, and what comes next. Read by Tom each round and by any agent before it works here.

**Serves:** Tom's rule of 9 Dec 2026 (CLAUDE.md / AGENTS.md / Hermes SOUL.md, "North Star, roadmap and tracker"). **Run by:** `python3 scripts/roadmap.py .` (the view), `--record <round> --start` and `--record <round> --scores ...` at each round's start and end, `--page ./README.md` to refresh the view below.

<!-- roadmap:start -->
<!-- made by scripts/roadmap.py from NORTH-STAR.csv and ROADMAP.csv: edit those, never this section -->
**North Star:** A faithful, working iPhone-style clone of the CommBank app as an installable PWA, built from the real IPA and App Store design evidence.

**Complete:** 40% (weakest pillar: P3 The real decrypted iPhone IPA secured in the project home., 0%) · **Picture confidence:** 100% · **Connected:** 5 · **Behind:** 19 done · **Ahead:** 11 · **Plan accuracy:** no booked items closed yet

| Pillar | Progress | Measures (value of target, progress) |
|---|---|---|
| P1 The clone opens and works like the app: eleven screens, a real transfer that moves balances, cards, Ceba and the five-tab shell. | 56% | screens built and verified (SCREENS.csv status=done): 10 of 16 (62%); smoke-test checks passing (CHECKS.csv result=pass): 10 of 20 (50%) |
| P2 Design evidence from real CommBank sources (screenshots, official guide, brand mark) used to build it. | 62% | App Store screenshots captured: 9 of 12 (75%); official CommBank app guide PDF filed: 1 of 2 (50%) |
| P3 The real decrypted iPhone IPA secured in the project home. | 0% | decrypted IPA downloaded (IPA.csv have=yes): 0 of 1 (0%) |

| Picture: what decides whether we see it all | Have | Of | Coverage |
|---|---|---|---|
| C1 All known sources of the app's design are accounted for (App Store, guide, brand site, decrypt.day page and file record). | 4 | 4 | 100% |

**Ahead (11), the most completion first (forecast, `--plan`):**

| ID | What | Pillar | Kind | Status | Booked for | Forecast | Moves |
|---|---|---|---|---|---|---|---|
| N1-01 | Get one Cloudflare Turnstile token for decrypt.day (Tom clicks once, or a 10c solver) and POST the verify form to get the direct IPA link | P3 | asked | next |  | +33.3 pts | M3a=1 |
| N1-02 | Download the 401 MB au.com.commbank.commbank_5.54.0.170010_und3fined.ipa and verify its sha256 and Info.plist | P3 | asked | next |  | +0.8 pts | M1b+1 |
| N1-04 | Add dark mode following iOS appearance with the same tokens | P1 | breadth | next |  | +0.8 pts | M1b+1 |
| N1-05 | Add install prompt (beforeinstallprompt) and an a2hs hint for iOS Safari | P1 | breadth | next |  | +0.8 pts | M1b+1 |
| N1-06 | Add a pull-to-refresh gesture and skeleton loading states | P1 | breadth | next |  | +0.8 pts | M1b+1 |
| N1-07 | Add a BPAY biller flow, an overseas-transfer calculation and scheduled transfers | P1 | breadth | next |  | +0.8 pts | M1b+1 |
| N1-08 | Add statement download (generated PDF) and a transaction dispute flow | P1 | breadth | next |  | +0.8 pts | M1b+1 |
| N1-09 | Add offline change notifications and a service-worker update prompt | P1 | breadth | next |  | +0.8 pts | M1b+1 |
| N1-10 | Publish the clone to a public URL (Cloudflare Pages / GitHub Pages) and the phone Files | P1 | beyond | next |  | +0.8 pts | M1b+1 |
| N1-03 | Extract the IPA's Assets.car / Info.plist / Localizable.strings and re-check the clone's colours, labels and tab bar against the real build | P2 | breadth | next |  | none | none: follows the IPA unlock |
| R2-10 | Add dark mode, install prompt and pull-to-refresh on top of the rebuilt design | P1 | beyond | next |  | not forecast |  |

**Behind (19 done), newest first:**

| ID | What | Round | How it moved us | Evidence |
|---|---|---|---|---|
| R2-09 | Update service worker cache (v2 + Inter font) and live check for the deployed build | 2 | M1b+1 | pwa/sw.js |
| R2-08 | Restyle Pay, Cards, CBA Yello, account detail, Ceba, profile and login to the new design system | 2 | M1a+1 | notes/shots |
| R2-07 | Rewrite smoke test for the new design and run it (10 checks) | 2 | M1b+1 | CHECKS.csv |
| R2-06 | Screenshot harness tools/shots.py (Playwright 440x956) + band-measure script to align text rows within a few px of the real screenshots | 2 | M2a+1 | research/compare/all-four.png |
| R2-05 | Match type scale to 440x956 screenshots with local Inter variable font; floating tab bar 64px with active pill | 2 | M2a+1 | research/shots |
| R2-04 | Make header/title/tabs sticky and status bar blurred so content scrolls under (matches scrolled screenshots) | 2 | M2a+1 | research/compare/cmp-acc-scrolled.png |
| R2-03 | Add Inbox screen: header with X + gear, Notifications/Bank messages tabs, NetBank banner, filters, month-grouped messages with Important badges | 2 | M2a+1;M1a+1 | research/compare/cmp-inbox-top.png |
| R2-02 | Rebuild Accounts Overview: title, Overview/Insights tabs, blue banner, 6 account rows with exact numbers, Total $32.06 / Credits / Debits | 2 | M2a+1;M1a+1 | research/compare/cmp-acc-top.png |
| R2-01 | Rebuild Home screen pixel-for-pixel from Tom's real screenshot: header avatar + utility pill, 4 shortcuts, Weekly cash flow, Weekly budgets, Edit widgets / Log off, floating tab bar | 2 | M2a+1; | research/compare/cmp-home.png |
| R1-10 | Capture design evidence: 9 App Store screenshots, official guide PDF, brand mark, IPA page record | 1 | M2a+9;M2b+1 | research/ |
| R1-09 | Build profile, settings, investing; five-tab shell from the official guide | 1 | M1a+1 | notes/shots/05-pay.png |
| R1-08 | Build Ceba chat with quick replies and scripted answers | 1 | M1b+1 | notes/shots/09-ceba.png |
| R1-07 | Build For you (CommBank Yello): gold card, points, offers, feature tiles | 1 | M1a+1 | notes/shots/08-foryou.png |
| R1-06 | Build Cards: card faces, lock toggle, manage sheet, card activity | 1 | M1a+1 | notes/shots/07-cards.png |
| R1-05 | Build Pay tab and a working transfer that moves money between accounts | 1 | M1a+1;M1b+1 | notes/shots/06-transfer-sheet.png |
| R1-04 | Build account detail with BSB/number, transfer and transaction list | 1 | M1a+1 | notes/shots/04-account.png |
| R1-03 | Build Accounts with total balance, account cards and weekly insights cash-flow chart | 1 | M1a+1 | notes/shots/03-accounts.png |
| R1-02 | Build the home screen: greeting, Yello pill, search, Smart Access hero card, quick actions, recent activity | 1 | M1a+1 | notes/shots/02-home.png |
| R1-01 | Build the login screen: CommBank mark, 4-digit PIN pad, Face ID, wrong-PIN shake | 1 | M1a+1 | notes/shots/01-login.png |

**Watch:** the star is not cut into clause rows: nothing checks that every part of it has a pillar; measures carry no level (real, modelled, declared): completion cannot say how much of it is real; completion moved between rounds, outside any round (the star, a target or a source changed; say why): 1 -> 2 -1.04 points; 1 items next carry no forecast: R2-10
<!-- roadmap:end -->
