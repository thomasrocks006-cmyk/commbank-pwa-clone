"""Build the December ledger for Complete Access + NetBank Saver and verify the maths."""
# (date, time, title, sub, cat, amount, icon, extra)
C = []
def add(d,t,title,sub,cat,amt,ic,**kw):
    C.append(dict(d=d,t=t,title=title,sub=sub,cat=cat,amt=amt,ic=ic,**kw))

# Sat 26 Dec
add('2026-12-26','14:32','Transfer to xx0913 CommBank app','','Transfers & payments',-100.00,'transfer')
add('2026-12-26','13:05','Fast Transfer from Craig Francis Tom','Present Remainder','Uncategorised',100.00,'fast')
add('2026-12-26','12:47','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-26','12:47','Logvpkg Los Angeles USA (via Vast.Ai)','Usd10.00 Card xx6776','Entertainment',-15.41,'ent')
add('2026-12-26','11:20','Transfer from xx0913 CommBank app','','Transfers & payments',2.00,'transfer')
add('2026-12-26','11:18','Transfer from xx0913 CommBank app','','Transfers & payments',12.00,'transfer')
add('2026-12-26','10:02','Unlid Wilmington USA','','Entertainment',-7.97,'ent',pending=True)
add('2026-12-26','09:41','Transfer from xx0913 CommBank app','','Transfers & payments',10.00,'transfer')
# Fri 25 Dec
add('2026-12-25','21:15','Unlid Wilmington USA Card xx6776','','Entertainment',-15.95,'ent')
add('2026-12-25','20:40','Transfer from xx0913 CommBank app','','Transfers & payments',1.00,'transfer')
add('2026-12-25','20:38','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
add('2026-12-25','19:22','FastSpring','','Entertainment',-10.66,'ent')
add('2026-12-25','19:22','International Purchase Fee Card xx6776','','Fees & interest',-0.37,'fee')
add('2026-12-25','18:03','Transfer from xx0913 CommBank app','','Transfers & payments',11.00,'transfer')
add('2026-12-25','17:41','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-25','16:20','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
add('2026-12-25','15:10','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-25','15:10','Fytf142 Los Angeles USA (via Vast.Ai)','Usd10.00 Card xx6776','Entertainment',-15.41,'ent')
add('2026-12-25','14:02','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Thu 24 Dec
add('2026-12-24','19:48','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
add('2026-12-24','19:46','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-24','19:46','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-24','18:20','FastSpring','','Entertainment',-10.66,'ent')
add('2026-12-24','18:20','International Purchase Fee Card xx6776','','Fees & interest',-0.37,'fee')
add('2026-12-24','17:02','Transfer from xx0913 CommBank app','','Transfers & payments',11.00,'transfer')
add('2026-12-24','16:15','Fytf142 Los Angeles USA (via Vast.Ai)','Usd10.00 Card xx6776','Entertainment',-15.41,'ent')
add('2026-12-24','14:30','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Wed 23 Dec
add('2026-12-23','07:51','Transfer to Benjamin Peter Weatherby','CommBank app P2','Transfers & payments',-460.00,'transfer',ref='N322369415815',payee='Benjamin Peter Weatherby',acct='063145 • 10261077')
add('2026-12-23','19:12','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
add('2026-12-23','18:05','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-23','18:05','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-23','15:40','FastSpring','','Entertainment',-10.66,'ent')
add('2026-12-23','12:20','Transfer from xx0913 CommBank app','','Transfers & payments',30.00,'transfer')
# Tue 22 Dec
add('2026-12-22','16:10','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-22','13:44','Bunnings Warehouse','','Home',-148.50,'shop')
add('2026-12-22','13:44','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-22','13:44','International Purchase Fee Card xx6776','','Fees & interest',-0.50,'fee')
add('2026-12-22','11:32','Fytf142 Los Angeles USA (via Vast.Ai)','Usd10.00 Card xx6776','Entertainment',-15.41,'ent')
add('2026-12-22','09:10','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Mon 21 Dec
add('2026-12-21','17:05','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-21','10:12','AGL Energy','','Bills & utilities',-114.73,'bill')
add('2026-12-21','08:55','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Sun 20 Dec
add('2026-12-20','09:12','Transfer returned - Benjamin Peter Weatherby','CommBank app P2','Transfers & payments',460.00,'transfer',ref='N321045533208',payee='Benjamin Peter Weatherby',acct='063145 • 10261077')
add('2026-12-20','08:40','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Sat 19 Dec
add('2026-12-19','15:22','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
add('2026-12-19','14:01','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-19','14:01','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-19','11:45','Transfer from xx0913 CommBank app','','Transfers & payments',11.00,'transfer')
# Fri 18 Dec
add('2026-12-18','10:02','Transfer to Benjamin Peter Weatherby','CommBank app P2','Transfers & payments',-460.00,'transfer',ref='N320923476109',payee='Benjamin Peter Weatherby',acct='063145 • 10261077')
add('2026-12-18','19:30','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
add('2026-12-18','18:12','FastSpring','','Entertainment',-10.66,'ent')
add('2026-12-18','18:12','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-18','12:40','Transfer from xx0913 CommBank app','','Transfers & payments',11.00,'transfer')
# Thu 17 Dec
add('2026-12-17','16:20','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-17','15:10','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-17','15:10','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-17','12:02','Fytf142 Los Angeles USA (via Vast.Ai)','Usd10.00 Card xx6776','Entertainment',-15.41,'ent')
add('2026-12-17','09:30','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Wed 16 Dec
add('2026-12-16','18:45','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-16','17:20','FastSpring','','Entertainment',-10.66,'ent')
add('2026-12-16','17:20','International Purchase Fee Card xx6776','','Fees & interest',-0.37,'fee')
add('2026-12-16','10:05','Transfer from xx0913 CommBank app','','Transfers & payments',11.00,'transfer')
# Tue 15 Dec
add('2026-12-15','19:10','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-15','18:00','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-15','18:00','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-15','11:20','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Mon 14 Dec
add('2026-12-14','17:35','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-14','16:12','Logvpkg Los Angeles USA (via Vast.Ai)','Usd10.00 Card xx6776','Entertainment',-15.41,'ent')
add('2026-12-14','16:12','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-14','10:40','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Sun 13 Dec
add('2026-12-13','15:20','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
add('2026-12-13','14:15','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-13','09:50','Transfer from xx0913 CommBank app','','Transfers & payments',11.00,'transfer')
# Sat 12 Dec
add('2026-12-12','18:05','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-12','17:10','Fytf142 Los Angeles USA (via Vast.Ai)','Usd10.00 Card xx6776','Entertainment',-15.41,'ent')
add('2026-12-12','17:10','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-12','11:00','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Fri 11 Dec
add('2026-12-11','19:30','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-11','18:40','FastSpring','','Entertainment',-10.66,'ent')
add('2026-12-11','18:40','International Purchase Fee Card xx6776','','Fees & interest',-0.37,'fee')
add('2026-12-11','12:15','Transfer from xx0913 CommBank app','','Transfers & payments',11.00,'transfer')
# Thu 10 Dec
add('2026-12-10','18:55','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-10','17:22','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-10','17:22','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-10','11:05','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Wed 9 Dec
add('2026-12-09','19:15','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-09','18:02','FastSpring','','Entertainment',-10.66,'ent')
add('2026-12-09','18:02','International Purchase Fee Card xx6776','','Fees & interest',-0.37,'fee')
add('2026-12-09','10:30','Transfer from xx0913 CommBank app','','Transfers & payments',11.00,'transfer')
# Tue 8 Dec
add('2026-12-08','16:40','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-08','15:10','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-08','15:10','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-08','10:15','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Mon 7 Dec
add('2026-12-07','17:36','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-07','16:15','Logvpkg Los Angeles USA (via Vast.Ai)','Usd10.00 Card xx6776','Entertainment',-15.41,'ent')
add('2026-12-07','16:15','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-07','09:44','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Sun 6 Dec
add('2026-12-06','14:10','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
add('2026-12-06','13:05','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-06','10:22','Transfer from xx0913 CommBank app','','Transfers & payments',11.00,'transfer')
# Sat 5 Dec
add('2026-12-05','16:40','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-05','15:12','Fytf142 Los Angeles USA (via Vast.Ai)','Usd10.00 Card xx6776','Entertainment',-15.41,'ent')
add('2026-12-05','15:12','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-05','10:05','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Fri 4 Dec
add('2026-12-04','08:40','Transfer returned - Benjamin Peter Weatherby','CommBank app P2','Transfers & payments',460.00,'transfer',ref='N320926614857',payee='Benjamin Peter Weatherby',acct='063145 • 10261077')
add('2026-12-04','17:30','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
add('2026-12-04','16:44','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-04','11:25','Transfer from xx0913 CommBank app','','Transfers & payments',11.00,'transfer')
# Thu 3 Dec
add('2026-12-03','18:12','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-03','17:35','FastSpring','','Entertainment',-10.66,'ent')
add('2026-12-03','17:35','International Purchase Fee Card xx6776','','Fees & interest',-0.37,'fee')
add('2026-12-03','10:10','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
# Wed 2 Dec
add('2026-12-02','09:58','Transfer to Benjamin Peter Weatherby','CommBank app P2','Transfers & payments',-460.00,'transfer',ref='N320912774863',payee='Benjamin Peter Weatherby',acct='063145 • 10261077')
add('2026-12-02','18:20','Transfer from xx0913 CommBank app','','Transfers & payments',15.00,'transfer')
add('2026-12-02','17:10','Unlid Wilmington USA Card xx6776','','Entertainment',-15.96,'ent')
add('2026-12-02','17:10','International Purchase Fee Card xx6776','','Fees & interest',-0.54,'fee')
add('2026-12-02','11:00','Transfer from xx0913 CommBank app','','Transfers & payments',11.00,'transfer')
# Tue 1 Dec
add('2026-12-01','09:00','Salary - Ironbark Pty Ltd','','Salary',2480.00,'salary')
add('2026-12-01','10:30','Transfer from xx0913 CommBank app','','Transfers & payments',20.00,'transfer')
add('2026-12-01','12:15','Woolworths Metro','','Groceries',-86.40,'shop')
add('2026-12-01','17:40','Netflix','','Entertainment',-18.99,'ent')

nonpending = [t for t in C if not t.get('pending')]
s = round(sum(t['amt'] for t in nonpending),2)
print('count', len(C), 'sum', s, 'opening', round(87324.62 - s, 2))
deb = round(-sum(t['amt'] for t in nonpending if t['amt']<0 and '2026-12-21' <= t['d'] <= '2026-12-27'), 2)
print('debits 21-27', deb)
pend = round(sum(t['amt'] for t in C if t.get('pending')),2)
print('pending', pend, 'available', round(87324.62 + pend,2))
# netbank saver mirror
ns = []
for t in C:
    if 'Transfer from xx0913' in t['title']:
        ns.append(('2026-12-'+t['d'][-2:], t['t'], 'Transfer to xx3206 CommBank app','','Transfers & payments', -t['amt'],'transfer'))
    if t['title'].startswith('Transfer to xx0913'):
        ns.append(('2026-12-'+t['d'][-2:], t['t'], 'Transfer from xx3206 CommBank app','','Transfers & payments', -t['amt'],'transfer'))
ss = round(sum(x[5] for x in ns),2)
print('netsaver mirror count', len(ns), 'sum', ss, 'opening', round(403100.00 - ss,2))
# totals
credits = round(403100.00 + 87324.62,2); debits = -108.47
print('credits',credits,'debits',debits,'total', round(credits+debits,2))

# ---- Netsaver extras ----
ns.append(('2026-12-01','06:00','Interest','','Interest',28.44,'salary'))
ns.sort(key=lambda x: (x[0], x[1]), reverse=True)

import json
def js(t):
    d = {'d':t[0],'t':t[1],'title':t[2],'sub':t[3],'cat':t[4],'amt':t[5],'ic':t[6]}
    return json.dumps(d, ensure_ascii=False)

complete_js = ",\n    ".join(js((x['d'],x['t'],x['title'],x['sub'],x['cat'],x['amt'],x['ic']) )[:-1] + (',"pending":true}' if x.get('pending') else '') for x in C)
# rebuild complete entries to carry ref/payee/acct
def js_c(x):
    d = {'d':x['d'],'t':x['t'],'title':x['title'],'sub':x['sub'],'cat':x['cat'],'amt':x['amt'],'ic':x['ic']}
    for k in ('pending','ref','payee','acct'):
        if k in x: d[k]=x[k]
    return json.dumps(d, ensure_ascii=False)

lines = ["/* Generated by tools/ledger.py — December 2026 ledger. Do not edit by hand. */",
         "window.TXDATA = {",
         "  today: '2026-12-27',",
         "  complete: ["]
for x in C:
    lines.append("    " + js_c(x) + ",")
lines.append("  ],")
lines.append("  netsaver: [")
for t in ns:
    d = {'d':t[0],'t':t[1],'title':t[2],'sub':t[3],'cat':t[4],'amt':t[5],'ic':t[6]}
    lines.append("    " + json.dumps(d, ensure_ascii=False) + ",")
lines.append("  ]")
lines.append("};")
open('pwa/txdata.js','w').write("\n".join(lines)+"\n")

ss2 = round(sum(x[5] for x in ns),2)
print('netsaver now n=',len(ns),'sum',ss2,'opening',round(403100.00 - ss2,2))
print('wrote pwa/txdata.js', len(open('pwa/txdata.js').read()), 'bytes')
