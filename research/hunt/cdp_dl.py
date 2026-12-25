"""Drive a CDP Chrome (no Runtime.enable — Turnstile chokes on it) through the decrypt.day download flow."""
import json, time, requests, re, sys
from websocket import create_connection

ENDPOINT = "http://127.0.0.1:9222"
APP = "https://decrypt.day/app/id310251202"
DL = "https://decrypt.day/app/id310251202/dl/4d328fb939e9f92c85f619f9e57c2772"

tabs = [t for t in requests.get(f"{ENDPOINT}/json/list", timeout=5).json() if t.get("type") == "page"]
if not tabs:
    print("no tab"); sys.exit(1)
tab = tabs[0]
ws = create_connection(tab["webSocketDebuggerUrl"], timeout=60)
mid = 0
def send(method, params=None, timeout=60):
    global mid
    mid += 1
    ws.send(json.dumps({"id": mid, "method": method, "params": params or {}}))
    ws.settimeout(timeout)
    while True:
        m = json.loads(ws.recv())
        if m.get("id") == mid:
            return m

def eval_dom():
    r = send("DOM.getDocument", {"depth": 12})
    root = r["result"]["root"]["nodeId"]
    r = send("DOM.querySelector", {"nodeId": root, "selector": "button.btn-download"})
    nid = r.get("result", {}).get("nodeId")
    if not nid: return None, None
    h = send("DOM.getOuterHTML", {"nodeId": nid})["result"]["outerHTML"]
    txt = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", h)).strip()
    return nid, txt

def click(nid):
    send("DOM.scrollIntoViewIfNeeded", {"nodeId": nid})
    time.sleep(0.5)
    m = send("DOM.getBoxModel", {"nodeId": nid})["result"].get("model", {}).get("content")
    if not m: return False
    x = (m[0] + m[2]) / 2; y = (m[1] + m[5]) / 2
    for a in [{"type": "mouseMoved", "x": x, "y": y},
              {"type": "mousePressed", "x": x, "y": y, "button": "left", "clickCount": 1},
              {"type": "mouseReleased", "x": x, "y": y, "button": "left", "clickCount": 1}]:
        send("Input.dispatchMouseEvent", a); time.sleep(0.12)
    print("clicked at", round(x), round(y), flush=True)
    return True

send("Page.enable")
try:
    cf = open("cf.txt").read().strip()
    meta = json.load(open("cf_meta.json"))
    send("Network.enable")
    r = send("Network.setCookie", {"name":"cf_clearance","value":cf,"domain":"decrypt.day","path":"/","secure":True,"httpOnly":True,"sameSite":meta.get("sameSite","None")})
    print("setCookie ok:", r.get("result"), flush=True)
except Exception as e:
    print("cookie err", e, flush=True)
send("Page.navigate", {"url": DL, "referrer": APP})
time.sleep(8)
nid, text = eval_dom()
for i in range(30):
    if nid and text and ("Get download link" in text or text == "Download"):
        break
    time.sleep(1); nid, text = eval_dom()
print("button:", text, flush=True)
if text and "Get download link" in text:
    click(nid)
    for i in range(90):
        time.sleep(2)
        nid2, t2 = eval_dom()
        body = send("DOM.getDocument", {"depth": 12}); root = body["result"]["root"]["nodeId"]
        bb = send("DOM.getOuterHTML", {"nodeId": root})["result"].get("outerHTML", "")
        err = "600010" in bb or "error occurred" in bb
        print(i*2, "s ->", t2, "| err" if err else "", flush=True)
        if t2 == "Download":
            nid = nid2; break
    if t2 == "Download":
        click(nid)
        time.sleep(4)
        for t in requests.get(f"{ENDPOINT}/json/list", timeout=5).json():
            if t.get("type") == "page":
                print("TAB:", t.get("url")[:200], flush=True)
print("done")
