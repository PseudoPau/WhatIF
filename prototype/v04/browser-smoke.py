# Optional real Chromium acceptance, isolated local state. pip install playwright; playwright install chromium
import json, os, pathlib, subprocess, tempfile, time, urllib.request
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent
port=int(os.environ.get("WHATIF_TEST_PORT","44318"))
url=f"http://127.0.0.1:{port}"
with tempfile.TemporaryDirectory() as td:
    state=pathlib.Path(td)/"state.json"
    env={**os.environ,"WHATIF_PORT":str(port),"WHATIF_STATE":str(state),"WHATIF_NETWORK":"0","WHATIF_OLLAMA_MODEL":"","WHATIF_STEP_MS":"100"}
    p=subprocess.Popen(["node",str(root/"server.mjs")],env=env)
    try:
        for i in range(80):
            if p.poll() is not None: raise RuntimeError("server exited")
            try:
                urllib.request.urlopen(url+"/api/state",timeout=1).close();break
            except Exception: time.sleep(.1)
        else: raise RuntimeError("server startup failed")
        with sync_playwright() as pw:
            browser=pw.chromium.launch(headless=True)
            page=browser.new_page(viewport={"width":390,"height":844},has_touch=True)
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            page.goto(url)
            page.get_by_role("button",name="和小猫说话").wait_for()
            page.get_by_role("button",name="和小猫说话").click()
            page.get_by_placeholder("说点什么…").fill("想了解另一种职业")
            page.get_by_role("button",name="记录",exact=True).click()
            page.get_by_text("想了解另一种职业",exact=True).wait_for()
            page.get_by_role("button",name="关闭",exact=True).click()
            page.locator('[data-id="future1"]').scroll_into_view_if_needed()
            page.locator('[data-id="future1"]').focus()
            page.keyboard.press("Enter")
            page.get_by_role("button",name="出发",exact=True).click()
            page.locator("#mailDot").wait_for(state="visible",timeout=15000)
            page.locator("#mail").click()
            page.get_by_role("button",name="留下",exact=True).click()
            page.get_by_role("button",name="关闭",exact=True).click()
            page.locator("#journal").click()
            page.get_by_text("已收藏",exact=False).wait_for()
            page.get_by_role("button",name="关闭",exact=True).click()
            page.reload()
            page.locator("#modeStatus").get_by_text("资料快照",exact=False).wait_for()
            page.screenshot(path=str(root/"v04-mobile.png"))
            page.set_viewport_size({"width":1440,"height":900})
            page.screenshot(path=str(root/"v04-desktop.png"))
            assert not errors,errors
            raw=json.loads(state.read_text())
            assert len(raw["cards"])==1 and len(raw["messages"])==1 and raw["votes"][-1]["action"]=="keep"
            browser.close()
        print("Browser smoke passed. Screenshots are local acceptance evidence.")
    finally:
        p.terminate();p.wait(timeout=10)
