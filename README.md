# CommBank PWA clone

**Live:** https://thomasrocks006-cmyk.github.io/commbank-pwa-clone/pwa/
**Repo:** https://github.com/thomasrocks006-cmyk/commbank-pwa-clone
**Built:** 24 Dec 2026

A working, installable clone of the CommBank iPhone app. Eleven screens — login (PIN 1234),
home, accounts, account detail, pay + real transfer, cards, For you (Yello), profile, settings,
Ceba chat, investing — on the real five-tab shell (Home · Accounts · Pay · Cards · For you).

Design evidence: 9 official App Store screenshots, the official "How to use the CommBank app"
guide (Jan 2025), the CommBank brand mark, and the decrypt.day IPA record (`notes/FINDINGS.md`).

Run locally: `cd pwa && python3 -m http.server 8123` and open http://127.0.0.1:8123/
Test: `python3 tests/smoke.py` (headless iPhone-size, 10 checks) · `python3 tests/live_check.py`

# CommBank PWA clone: North Star, roadmap and tracker (from 24 Dec 2026)

What this build is for, how far along it is, and what comes next. Read by Tom each round and by any agent before it works here.

**Serves:** Tom's rule of 9 Dec 2026 (CLAUDE.md / AGENTS.md / Hermes SOUL.md, "North Star, roadmap and tracker"). **Run by:** `python3 scripts/roadmap.py .` (the view), `--record <round> --start` and `--record <round> --scores ...` at each round's start and end, `--page ./README.md` to refresh the view below.

<!-- roadmap:start -->
<!-- made by scripts/roadmap.py from NORTH-STAR.csv and ROADMAP.csv: edit those, never this section -->
**North Star:** A faithful, working iPhone-style clone of the CommBank app as an installable PWA, built from the real IPA and App Store design evidence.

**Complete:** 41% (weakest pillar: P3 The real decrypted iPhone IPA secured in the project home., 0%) · **Picture confidence:** 100% · **Connected:** 5 · **Behind:** 10 done · **Ahead:** 10 · **Plan accuracy:** no booked items closed yet

| Pillar | Progress | Measures (value of target, progress) |
|---|---|---|
| P1 The clone opens and works like the app: eleven screens, a real transfer that moves balances, cards, Ceba and the five-tab shell. | 59% | screens built and verified (SCREENS.csv status=done): 11 of 16 (69%); smoke-test checks passing (CHECKS.csv result=pass): 10 of 20 (50%) |
| P2 Design evidence from real CommBank sources (screenshots, official guide, brand mark) used to build it. | 62% | App Store screenshots captured: 9 of 12 (75%); official CommBank app guide PDF filed: 1 of 2 (50%) |
| P3 The real decrypted iPhone IPA secured in the project home. | 0% | decrypted IPA downloaded (IPA.csv have=yes): 0 of 1 (0%) |

| Picture: what decides whether we see it all | Have | Of | Coverage |
|---|---|---|---|
| C1 All known sources of the app's design are accounted for (App Store, guide, brand site, decrypt.day page and file record). | 4 | 4 | 100% |

**Ahead (10), the most completion first (forecast, `--plan`):**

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

**Behind (10 done), newest first:**

| ID | What | Round | How it moved us | Evidence |
|---|---|---|---|---|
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

**Watch:** the star is not cut into clause rows: nothing checks that every part of it has a pillar; measures carry no level (real, modelled, declared): completion cannot say how much of it is real
<!-- roadmap:end -->
