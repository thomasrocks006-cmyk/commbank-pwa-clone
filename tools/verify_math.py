#!/usr/bin/env python3
"""Check the clone's December ledger maths against the numbers shown in the app."""
import json, re, pathlib
p = pathlib.Path(__file__).resolve().parent.parent / 'pwa' / 'txdata.js'
import subprocess
js = subprocess.check_output(['node','-e', "global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));process.stdout.write(JSON.stringify(window.TXDATA))", str(p)])
data = json.loads(js)
c = data['complete']; n = data['netsaver']
nonpend = [x for x in c if not x.get('pending')]
s = round(sum(x['amt'] for x in nonpend), 2)
pend = round(sum(x['amt'] for x in c if x.get('pending')), 2)
bal = 87324.62
print('complete: n=%d sum=%.2f opening=%.2f closing=%.2f pending=%.2f available=%.2f' % (len(c), s, bal - s, bal, pend, bal + pend))
week = round(sum(x['amt'] for x in nonpend if x['amt'] < 0 and '2026-12-21' <= x['d'] <= '2026-12-27'), 2)
print('debits 21-27 Dec:', week, '(screenshot says -$1,000.04)')
ns = round(sum(x['amt'] for x in n), 2)
print('netsaver: n=%d sum=%.2f opening=%.2f closing=%.2f' % (len(n), ns, 403100.00 - ns, 403100.00))
pay = [x for x in c if x['title'] == 'Transfer to Benjamin Peter Weatherby']
ret = [x for x in c if x['title'].startswith('Transfer returned')]
print('payment to Benjamin: %d rows' % len(pay), [(x['d'], x['t'], x['amt'], x['ref']) for x in pay])
print('returned: %d rows' % len(ret), [(x['d'], x['amt'], x['ref']) for x in ret])
assert round(s + (bal - s), 2) == bal
assert week == -1000.04
assert len(pay) == 3 and len({x['ref'] for x in pay}) == 3 and len(ret) == 2
# accounts summary: Credits = money you possess, Debits = money you owe (CommBank's own wording)
import re as _re
app_js = (pathlib.Path(__file__).resolve().parent.parent / 'pwa' / 'app.js').read_text()
blk = app_js[app_js.index('  accounts: [') : app_js.index('  cashflow:')]
bals = [float(x) for x in _re.findall(r'balance: (-?[0-9.]+)', blk)]
credits = round(sum(b for b in bals if b > 0), 2)
debits = round(sum(b for b in bals if b < 0), 2)
total = round(credits + debits, 2)
print('accounts: %d, credits %.2f, debits %.2f, total %.2f' % (len(bals), credits, debits, total))
assert credits == 2106404.62 and debits == -890230.00 and total == 1216174.62, (credits, debits, total)
assert round(sum(bals), 2) == total
print('MATH OK')
