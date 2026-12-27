#!/usr/bin/env python3
"""Objective cross-check: row-darkness profiles of real screenshots vs clone shots.
Finds the best vertical shift and reports the mean abs profile difference."""
import pathlib, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
S = ROOT / '/' if False else ROOT
S = ROOT
def gray(path):
    tmp = tempfile.NamedTemporaryFile(suffix='.raw', delete=False).name
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(path),'-vf','scale=440:956,format=gray','-f','rawvideo',tmp],check=True)
    return open(tmp,'rb').read()

def profile(buf, x0=15, x1=425):
    out=[]
    for y in range(956):
        row=buf[y*440+x0:y*440+x1]
        out.append(sum(1 for v in row if v<130)/ (x1-x0))
    return out

def best(a,b,lo=-80,hi=81):
    best=(-1,None)
    for shift in range(lo,hi):
        s=0;n=0
        for y in range(120,900):
            yy=y+shift
            if 0<=yy<956:
                s+=abs(a[y]-b[yy]); n+=1
        v=s/n
        if best[1] is None or v<best[0]: best=(v,shift)
    # zero-shift score
    z=sum(abs(a[y]-b[y]) for y in range(120,900))/780
    return best, z

PAIRS = [
 ('home top', 'screenshots/actual-app-4/G2.png', 'shots/home-0.png'),
 ('home H5', 'screenshots/actual-app-5/H5.png', 'shots/home-0.png'),
 ('home H4', 'screenshots/actual-app-7/K4.png', 'shots/home-0.png'),
 ('accounts top H3', 'screenshots/actual-app-5/H3.png', 'shots/accounts-0.png'),
 ('home scrolled', 'screenshots/actual-app/home.png', 'shots/home-shortcuts.png'),
 ('accounts top', 'screenshots/actual-app/accounts-top.png', 'shots/accounts-0.png'),
 ('accounts scrolled', 'screenshots/actual-app/accounts-scrolled.png', 'shots/accounts-scrolled.png'),
 ('inbox 1', 'screenshots/actual-app/inbox-1.png', 'shots/inbox-0.png'),
 ('inbox 2', 'screenshots/actual-app/inbox-2.png', 'shots/inbox-scrolled.png'),
 ('account detail C', 'screenshots/actual-app-2/C.png', 'shots/account-complete-top.png'),
 ('tx list A', 'screenshots/actual-app-2/A.png', 'shots/account-complete-a.png'),
 ('tx list B', 'screenshots/actual-app-2/B.png', 'shots/account-complete-b.png'),
 ('splash D', 'screenshots/actual-app-2/D.png', 'shots/splash.png'),
 ('pin E', 'screenshots/actual-app-2/E.png', 'shots/login.png'),
 ('receipt', 'screenshots/actual-app/receipt-weatherby.png', 'shots/tx-weatherby.png'),
]
if __name__ == '__main__':
  for name, ref, mine in PAIRS:
      rp, mp = S/'research'/ref, S/'research'/mine
      if not rp.exists() or not mp.exists():
          print(f"{name:18s} MISSING {rp.exists()} {mp.exists()}"); continue
      a, b = profile(gray(rp)), profile(gray(mp))
      (v, sh), z = best(a, b)
      print(f"{name:18s} best shift {sh:+d}px  score {v:.4f}  (zero-shift score {z:.4f})")
