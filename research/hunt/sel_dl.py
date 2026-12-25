import time, json, sys
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By

APP = "https://decrypt.day/app/id310251202"
URL = "https://decrypt.day/app/id310251202/dl/4d328fb939e9f92c85f619f9e57c2772"

opts = Options()
opts.binary_location = "/usr/bin/google-chrome"
opts.add_argument("--no-sandbox"); opts.add_argument("--disable-dev-shm-usage")
opts.add_argument("--window-size=1280,900")
opts.add_argument("--user-agent=Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15")
opts.add_argument("--disable-blink-features=AutomationControlled")
opts.add_argument("--host-resolver-rules=MAP brunhild.challenges.cloudflare.com 104.18.17.146")
opts.add_experimental_option("excludeSwitches", ["enable-automation"])
opts.add_experimental_option("useAutomationExtension", False)
opts.add_argument("--user-data-dir=/srv/ironbark/hermes-vast-20261125/state/cache/scratch/commbank/sel_prof")

svc = Service("/srv/ironbark/hermes-vast-20261125/state/cache/scratch/commbank/cdrv/chromedriver-linux64/chromedriver")
d = webdriver.Chrome(service=svc, options=opts)
d.execute_script("Object.defineProperty(navigator,'webdriver',{get:()=>undefined})")

try:
    d.get(APP); time.sleep(4)
    print("app title:", d.title, "| url:", d.current_url, flush=True)
    d.execute_script("location.href = arguments[0]", URL); time.sleep(6)
    print("dl title:", d.title, "| url:", d.current_url, flush=True)
    print("body:", d.find_element(By.TAG_NAME, "body").text[:200].replace("\n"," | "), flush=True)
    btns = d.find_elements(By.CSS_SELECTOR, "button.btn-download")
    print("buttons:", len(btns), flush=True)
    if btns:
        b = btns[0]
        print("disabled?", b.get_attribute("disabled"), b.text[:40], flush=True)
        d.execute_script('arguments[0].click()', b)
        for i in range(15):
            time.sleep(2)
            txt = d.find_element(By.TAG_NAME, "body").text
            errs = [l for l in txt.split("\n") if "[" in l]
            print(i, "url", d.current_url[:110], "| btn", d.find_elements(By.CSS_SELECTOR, "button.btn-download")[0].text[:30].replace("\n"," ") if d.find_elements(By.CSS_SELECTOR,"button.btn-download") else "-", "| err", errs[:1], flush=True)
            if errs or ("/app/" in d.current_url and "dl/" not in d.current_url):
                break
    print("FINAL", d.current_url, flush=True)
    print("TAIL", d.find_element(By.TAG_NAME, "body").text[-400:].replace("\n"," | "), flush=True)
finally:
    d.quit()
