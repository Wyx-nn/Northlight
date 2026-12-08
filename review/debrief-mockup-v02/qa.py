"""QA for the Day 25 debrief mockup V0.2: screenshots and the acceptance checks of the V0.2 review. Serves site/ locally.
   python3 qa.py            all three histories × EN / ZH × 1366×768, 1440×900, 1920×1080, then behaviour checks."""
import json, pathlib, http.server, threading, functools
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent; SITE = HERE / 'site'; SHOTS = HERE / 'screenshots'; SHOTS.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    extensions_map = dict(http.server.SimpleHTTPRequestHandler.extensions_map, **{'.html': 'text/html; charset=utf-8', '.json': 'application/json; charset=utf-8'})
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8782), functools.partial(Q, directory=str(SITE))); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = 'http://127.0.0.1:8782/index.html'
STR = json.load(open(SITE / 'data/strings.json', encoding='utf-8'))['strings']
CHECK = """() => { const D = window.__debrief, out = {}, pane = document.getElementById('pane'), pr = pane.getBoundingClientRect(), txt = pane.innerText;
  out.missing = [...D.missing]; out.unresolved = [...D.unresolved];
  out.hscroll = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
  out.rawIds = /DB\\.[A-Z]|\\{\\{/.test(document.body.innerText);
  out.codes = (txt.match(/\\b[HEXW]0\\b/g) || []).concat(document.querySelector('.graph') ? (document.querySelector('.graph').textContent.match(/\\b[HEXW]0\\b/g) || []) : []);
  const clip = []; document.querySelectorAll('.pane *').forEach(n => { const cs = getComputedStyle(n); if ((cs.overflow === 'hidden' || cs.textOverflow === 'ellipsis') && n.scrollWidth > n.clientWidth + 1) clip.push(n.className); }); out.clipped = clip;
  const foot = document.querySelector('.foot').getBoundingClientRect(); out.footVisible = foot.bottom <= innerHeight + 1 && foot.top >= 0;
  out.fwd = (document.querySelector('.foot .btn.primary') || {}).innerText || '';
  const vis = sel => { const n = document.querySelector(sel); if (!n) return null; const r = n.getBoundingClientRect(); return r.top >= pr.top - 1 && r.bottom <= pr.bottom + 1; };
  out.insightVisible = vis('.insight'); out.compareVisible = vis('.compare'); out.concludeVisible = vis('.conclude'); out.explainVisible = vis('.explain'); out.legendVisible = vis('.legend');
  out.momentVisible = vis('.moment .summary');
  out.figures = /63\\.5|123\\.5|800 ?L|800 升|216|75 h|75 小时/.test(txt);
  out.text = txt;
  const g = document.querySelector('.graph'); out.graph = null;
  if (g) { const nodes = [...g.querySelectorAll('.node')].map(n => ({ box: n.querySelector('rect.box').getBoundingClientRect(), texts: [...n.querySelectorAll('text')].map(x => x.getBoundingClientRect()) }));
    const inside = (a, b) => a.left >= b.left - 1 && a.right <= b.right + 1 && a.top >= b.top - 1 && a.bottom <= b.bottom + 1;
    const hit = (a, b) => !(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);
    const nums = [...g.querySelectorAll('circle.num')].map(x => x.getBoundingClientRect());
    let over = 0; nodes.forEach((a, i) => nodes.forEach((b, j) => { if (i < j && hit(a.box, b.box)) over++; }));
    let numHit = 0; nums.forEach((a, i) => { if (nodes.some(n => hit(a, n.box))) numHit++; nums.forEach((b, j) => { if (i < j && hit(a, b)) numHit++; }); });
    out.graph = { nodes: nodes.length, labelOutside: nodes.filter(n => n.texts.some(t => !inside(t, n.box))).length, boxOverlap: over, numberOnNode: numHit }; }
  return out; }"""
def view(pg, h, w, ht):
    pg.set_viewport_size({'width': w, 'height': ht}); pg.goto('about:blank'); pg.goto(URL + '#' + h)
    pg.wait_for_function("window.__debrief && document.querySelector('#pane .wrap')"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(300)
def s(i, lang='en'): return STR[i][lang]
results, problems = [], []
SCREENS = ('entry', 'p1', 'p2', 'p2b', 'p3', 'p3all', 'p4', 'close')
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    for size in ((1440, 900), (1366, 768), (1920, 1080)):
        for fx in 'abc':
            for lang in ('en', 'zh'):
                for scr in SCREENS:
                    view(pg, f'{fx}-{scr}-{lang}', *size)
                    if scr == 'p4': pg.click('[data-lean] >> nth=0'); pg.wait_for_timeout(80)
                    c = pg.evaluate(CHECK); c.update(view=f'{fx}-{scr}-{lang}', size=size)
                    bad = []
                    if c['missing'] or c['unresolved']: bad.append('strings')
                    if c['hscroll']: bad.append('hscroll')
                    if c['rawIds']: bad.append('raw ids')
                    if c['codes']: bad.append('internal location codes ' + str(c['codes']))
                    if c['clipped']: bad.append('clipped')
                    if not c['footVisible']: bad.append('footer')
                    if c['graph'] and (c['graph']['labelOutside'] or c['graph']['boxOverlap'] or c['graph']['numberOnNode']): bad.append('graph ' + str(c['graph']))
                    if scr == 'p2b' and not (c['compareVisible'] and c['insightVisible']): bad.append('feedback needs scrolling')
                    if scr == 'p2' and fx and c['fwd'].strip().rstrip(' →') != s('DB.UI.see_outcome', lang): bad.append('footer primary is not “see what happened”')
                    if scr in ('p3', 'p3all') and not (c['legendVisible'] and c['explainVisible'] and c['concludeVisible']): bad.append('legend / explanation / insight need scrolling')
                    if scr == 'p1' and not c['momentVisible']: bad.append('moment summary needs scrolling')
                    if fx == 'b' and scr in ('p2', 'p2b', 'p3', 'p3all') and c['figures']: bad.append('technical figures shown by default')
                    if fx == 'b' and scr in ('p2', 'p2b') and s('DB.UI.actual_choice', lang) in c['text']: bad.append('sole feasible plan shown as a free choice')
                    if fx == 'c' and scr == 'p2' and (s('DB.F.PRE.3.body', lang) in c['text'] or s('DB.S05.context', lang) in c['text'] or s('DB.S05.question', lang) in c['text']): bad.append('later outcome in “what you knew then”')
                    c.pop('text')
                    results.append(c)
                    if bad: problems.append({'view': c['view'], 'size': size, 'bad': bad})
                    name = f'{size[0]}_{fx}_{scr}_{lang}.png'
                    if size == (1440, 900) and scr not in ('entry', 'close', 'p3all'): pg.screenshot(path=str(SHOTS / name))
                    if size == (1440, 900) and scr in ('entry', 'close') and fx == 'a': pg.screenshot(path=str(SHOTS / name))
                    if size != (1440, 900) and lang == 'en' and scr in ('p1', 'p2b', 'p3'): pg.screenshot(path=str(SHOTS / name))
                    if size != (1440, 900) and lang == 'zh' and fx == 'b' and scr in ('p2b', 'p3'): pg.screenshot(path=str(SHOTS / name))
    # ── behaviour ──
    B = {}
    view(pg, 'b-p2-en', 1440, 900)
    B['I04 water record closed by default, opens on request with the figures'] = (not pg.evaluate("/63\\.5/.test(document.getElementById('pane').innerText)")) and (pg.click('[data-act="water"]') or pg.wait_for_timeout(60) or pg.evaluate("/63\\.5 L/.test(document.getElementById('pane').innerText) && /123\\.5 L/.test(document.getElementById('pane').innerText)"))
    B['I04 no plan radio: the reasons are the only inputs'] = pg.evaluate("[...document.querySelectorAll('#pane input')].every(i => i.name === 'reason')")
    pg.click('.foot [data-act="reveal"]'); pg.wait_for_timeout(80)
    B['skip: “see what happened” without an answer shows the outcome'] = bool(pg.query_selector('#reveal')) and pg.evaluate("document.querySelectorAll('.side.actual').length === 1 && document.querySelectorAll('.side.model').length === 1")
    B['I04 comparison says the other plan was not available'] = s('DB.UI.unavailable_compare').lower() in pg.inner_text('#reveal').lower() and s('DB.UI.alternative').lower() not in pg.inner_text('#reveal').lower()
    view(pg, 'a-p2-en', 1440, 900)
    pg.click('input[name="reason"] >> nth=1'); pg.click('[data-act="note"]'); pg.fill('textarea[data-field="note"]', 'note A')
    pg.click('.foot [data-act="reveal"]'); pg.wait_for_timeout(60)
    B['O02 outcome: actual, the legal modelled alternative, deferred-not-interrupted note, one insight'] = all(x in pg.inner_text('#reveal') for x in (s('DB.O02.move_actual'), s('DB.O02.keep_model'), s('DB.O02.deferred_note'), s('DB.O02.insight')))
    pg.click('[data-act="unreveal"]'); pg.wait_for_timeout(60)
    B['back to the decision keeps the answer and the note'] = pg.evaluate("document.querySelector('input[name=reason]:checked') && document.querySelector('input[name=reason]:checked').value") == 'DB.O02.reason2' and pg.input_value('textarea[data-field="note"]') == 'note A'
    pg.click('[data-fx="inner_recovered_water"]'); pg.wait_for_timeout(60)
    B['each history keeps its own draft'] = not pg.query_selector('textarea[data-field="note"]') and not pg.evaluate("!!document.querySelector('input[name=reason]:checked')")
    pg.click('[data-fx="outer_reassign"]'); pg.wait_for_timeout(60); B['switching back restores it'] = pg.input_value('textarea[data-field="note"]') == 'note A'
    pg.click('.foot [data-act="reveal"]'); pg.click('.foot [data-go="p3"]'); pg.wait_for_timeout(60)
    first = pg.inner_text('.explain .paper'); pg.click('[data-act="relnext"]'); pg.wait_for_timeout(40); second = pg.inner_text('.explain .paper')
    B['relationships: step 1 and 2 explain the fixture links in plain words'] = s('DB.REL.outer_reassign.ref_report') in first and s('DB.REL.outer_reassign.report_noon') in second
    pg.click('[data-act="relall"]'); pg.wait_for_timeout(40); pg.click('[data-edge="4"] circle.num'); pg.wait_for_timeout(40)
    B['whole map: a numbered link selected by click explains itself (deferred, not interrupted)'] = s('DB.REL.outer_reassign.noon_sc') in pg.inner_text('.explain') and pg.evaluate("document.querySelectorAll('.graph .edge.dim').length") == 0
    pg.focus('[data-edge="5"]'); pg.keyboard.press('Enter'); pg.wait_for_timeout(40)
    B['keyboard: Enter on a link selects it'] = s('DB.REL.outer_reassign.sc_lock') in pg.inner_text('.explain')
    pg.click('[data-act="map"]'); pg.fill('textarea[data-field="mapNote"]', 'map note'); pg.click('.foot [data-go="p4"]'); pg.click('.foot [data-go="p3"]')
    B['back keeps the map note'] = pg.input_value('textarea[data-field="mapNote"]') == 'map note'
    pg.click('.foot [data-go="p2"]'); B['Screen 2 is still in its outcome state after coming back'] = bool(pg.query_selector('#reveal'))
    pg.click('.foot [data-go="p3"]'); pg.click('.foot [data-go="p4"]')
    B['transfer: principles wait for the lean (or a skip)'] = not pg.query_selector('[data-act="principles"]')
    pg.click('[data-act="leanskip"]'); B['transfer: skipping the lean opens the principles, no score'] = bool(pg.query_selector('.principles fieldset')) and 'score' not in pg.inner_text('#pane').lower().replace(s('DB.UI.no_grade').lower(), '')
    pg.click('[data-act="transfer"]'); pg.fill('textarea[data-field="transfer"]', 'transfer text'); pg.click('.principles input >> nth=1')
    B['copy: the reflection, its answers and the chosen principle'] = pg.evaluate("""async () => { let got = null; Object.defineProperty(navigator, 'clipboard', { value: { writeText: s => { got = s; return Promise.resolve(); } }, configurable: true });
      document.querySelector('[data-act=copy]').click(); await new Promise(r => setTimeout(r, 50)); return !!got && got.includes('note A') && got.includes('map note') && got.includes('transfer text') && document.getElementById('copystatus').textContent.length > 0; }""")
    pg.click('.foot [data-go="close"]'); B['closing: no score, no arrival'] = pg.evaluate("document.querySelector('#pane h1').innerText") == s('DB.UI.finish_title')
    view(pg, 'c-p2-en', 1440, 900); pg.click('.foot [data-act="reveal"]'); r = pg.inner_text('#reveal')
    B['S05 outcome only after the reveal: Hold 2 secured and Day 25 freedom; the comparison is the general rule, no invented event'] = s('DB.F.PRE.3.body') in r and s('DB.S05.rule') in r and s('DB.UI.alternative').lower() not in r.lower()
    B['no page errors'] = not errs
    br.close()
srv.shutdown()
print(json.dumps({'views': len(results), 'nproblems': len(problems), 'problems': problems[:20], 'behaviour': B, 'errors': errs[:5]}, indent=1, ensure_ascii=False))
