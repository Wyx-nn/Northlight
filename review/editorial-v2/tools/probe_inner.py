"""Focused browser probe of the editorial V2 wording on Sherrard Sound (screenshots where the changed texts show)."""
import sys, pathlib, json
ROOT = pathlib.Path('/data/Northlight'); sys.path.insert(0, str(ROOT / 'tests')); import os; os.chdir(ROOT)
SH = pathlib.Path(__file__).parent / 'shots'
import subprocess, socket, atexit
with socket.socket() as _s: _s.bind(('127.0.0.1', 0)); PORT = _s.getsockname()[1]
_srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); atexit.register(_srv.terminate)
import time; time.sleep(1)
os.environ.update(NORTHLIGHT_URL=f'http://127.0.0.1:{PORT}/index.html', NORTHLIGHT_FAST='1', NORTHLIGHT_AUTOREVEAL='1', NORTHLIGHT_OUT=str(SH))
src = (ROOT / 'tests/inner_route_play.py').read_text(encoding='utf-8')
src = src[:src.index('with sync_playwright() as p:')]
src = src.replace("        s = st(pg); db = pg.evaluate(DB); sid = pg.evaluate(\"Voyage.state.scene\")\n", "        s = st(pg); db = pg.evaluate(DB); sid = pg.evaluate(\"Voyage.state.scene\"); HOOK(pg, sid, db, s, out, TAG)\n")
assert 'HOOK(' in src
TAG = ''; DONE = set(); FOUND = {}
def HOOK(pg, sid, db, s, out, tag):
    hud = pg.evaluate("(document.getElementById('hud') || document.body).innerText.replace(/\\s+/g, ' ').slice(0, 300)")
    if sid == 'inner_d24_gull' and (tag, 'gull') not in DONE: DONE.add((tag, 'gull')); FOUND[tag + ' gull HUD'] = hud; pg.screenshot(path=str(SH / f'{tag}_gull.png'))
    if s['choice'] and pg.query_selector('.choice[data-option="confirm_wider"]') and (tag, 'water') not in DONE: DONE.add((tag, 'water')); pg.screenshot(path=str(SH / f'{tag}_water_choice.png'))
    if sid == 'inner_d25_log' and s['dlg'] and (tag, 'log') not in DONE:
        t = pg.evaluate("document.getElementById('dialogue').innerText")
        if 'Gull Cut' in t or '淡水' in t or 'Freshwater' in t: DONE.add((tag, 'log')); pg.screenshot(path=str(SH / f'{tag}_log.png'))
src = src.replace('HERE = pathlib.Path(__file__).resolve().parent', 'HERE = ROOT / "tests"').replace('HERE = pathlib.Path(__file__).parent', 'HERE = ROOT / "tests"'); exec(src)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br = p.chromium.launch()
    for TAG, plan, sc, lang in (('inner_en_recover', 'A', 'C_RECOVER_NEXT_DAY', 'en'), ('inner_zh_persist', 'A', 'C_PERSIST_NEXT_DAY', 'zh')):
        o = run(br, plan, sc, lang, [['SAM', 'DECK_TIDY'], ['CLAIRE', 'SHORELINE_VIS'], ['CAPTAIN', '24-O1'], ['MAREK', 'HOLD2']], [['CAPTAIN', 'FRESHWATER_PLAN'], ['SAM', 'COASTAL_RADIO'], ['CLAIRE', '25-O1']], prefer=(['wait1', 'wait2'] if 'RECOVER' in sc else []))
        FOUND[TAG + ' seen (changed wording)'] = [t for t in o['seen'] if any(k in t for k in ('spare-box', '周转箱', 'Gull Cut 外', 'outside Gull Cut', 'full scope', '全部范围', 'holding area', '待航水域'))]
        FOUND[TAG + ' end card'] = o['title']; FOUND[TAG + ' bad'] = o['bad']; FOUND[TAG + ' errs'] = o['errs']
    br.close()
print(json.dumps(FOUND, ensure_ascii=False, indent=1))
