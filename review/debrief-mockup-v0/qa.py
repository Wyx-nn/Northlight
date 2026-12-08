"""QA for the Day 25 debrief mockup: screenshots and automated checks. Serves site/ on a local port."""
import json, sys, pathlib, subprocess, time, http.server, threading, functools
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent; SITE = HERE / 'site'; SHOTS = HERE / 'shots'; SHOTS.mkdir(exist_ok=True)
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(SITE))
class Q(http.server.SimpleHTTPRequestHandler):
    extensions_map = dict(http.server.SimpleHTTPRequestHandler.extensions_map, **{'.html': 'text/html; charset=utf-8', '.json': 'application/json; charset=utf-8'})
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8781), functools.partial(Q, directory=str(SITE))); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = 'http://127.0.0.1:8781/index.html'
CHECK = """() => { const D = window.__debrief, out = {};
  out.missing = [...D.missing]; out.unresolved = [...D.unresolved];
  out.hscroll = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
  out.rawIds = /DB\\.[A-Z]|\\{\\{/.test(document.body.innerText);
  const clip = []; document.querySelectorAll('.pane *').forEach(n => { const cs = getComputedStyle(n); if ((cs.overflow === 'hidden' || cs.textOverflow === 'ellipsis') && n.scrollWidth > n.clientWidth + 1) clip.push(n.className); }); out.clipped = clip;
  const foot = document.querySelector('.foot').getBoundingClientRect(); out.footVisible = foot.bottom <= innerHeight + 1 && foot.top >= 0;
  // graph: labels inside their boxes, no label overlaps another node box or label
  const g = document.querySelector('.graph'); out.graph = null;
  if (g) { const nodes = [...g.querySelectorAll('.node')].map(n => ({ box: n.querySelector('rect.box').getBoundingClientRect(), texts: [...n.querySelectorAll('text')].map(x => x.getBoundingClientRect()) }));
    const inside = (a, b) => a.left >= b.left - 1 && a.right <= b.right + 1 && a.top >= b.top - 1 && a.bottom <= b.bottom + 1;
    const hit = (a, b) => !(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);
    const outside = nodes.filter(n => n.texts.some(t => !inside(t, n.box))).length;
    let over = 0; nodes.forEach((a, i) => nodes.forEach((b, j) => { if (i < j && hit(a.box, b.box)) over++; }));
    const el = [...g.querySelectorAll('text.el')].map(x => x.getBoundingClientRect()); const elHit = el.filter(r => nodes.some(n => hit(r, n.box))).length;
    out.graph = { nodes: nodes.length, labelOutside: outside, boxOverlap: over, edgeLabelOnNode: elHit }; }
  return out; }"""
def view(pg, h, w, ht):
    pg.set_viewport_size({'width': w, 'height': ht}); pg.goto('about:blank'); pg.goto(URL + '#' + h); pg.wait_for_function("window.__debrief && document.querySelector('#pane .wrap')"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(350)
results, problems = [], []
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    for size in ((1440, 900), (1366, 768), (1920, 1080)):
        for fx in 'abc':
            for lang in ('en', 'zh'):
                for scr in ('entry', 'p1', 'p2', 'p3', 'p4', 'close'):
                    view(pg, f'{fx}-{scr}-{lang}', *size)
                    if scr == 'p1': pg.click('[data-rec]') if pg.query_selector('[data-rec]') else None
                    if scr == 'p2': pg.click('input[name="reason"] >> nth=0'); pg.fill('textarea[data-field="note"]', 'Example note'); pg.click('[data-act="compare"]'); pg.wait_for_timeout(200)
                    if scr == 'p2' and pg.query_selector('[data-act="model"]'): pg.click('[data-act="model"]')
                    if scr == 'p2': pg.click('[data-act="insight"]'); pg.wait_for_timeout(150)
                    if scr == 'p3': pg.click('.graph .node >> nth=1'); pg.wait_for_timeout(100)
                    if scr == 'p4': pg.click('[data-act="principles"]'); pg.click('#pane input[type="checkbox"] >> nth=1')
                    c = pg.evaluate(CHECK); c.update(view=f'{fx}-{scr}-{lang}', size=size); results.append(c)
                    bad = c['missing'] or c['unresolved'] or c['hscroll'] or c['rawIds'] or c['clipped'] or not c['footVisible'] or (c['graph'] and (c['graph']['labelOutside'] or c['graph']['boxOverlap'] or c['graph']['edgeLabelOnNode']))
                    if bad: problems.append(c)
                    if size == (1440, 900) and scr in ('p1', 'p2', 'p3', 'p4') and (lang == 'en' or fx in 'ab'):
                        pg.evaluate("(() => { const p = document.getElementById('pane'); p.style.scrollBehavior = 'auto'; p.scrollTop = 0; })()"); pg.wait_for_timeout(120); pg.screenshot(path=str(SHOTS / f'{size[0]}_{fx}_{scr}_{lang}.png'))
                        if scr == 'p2': pg.evaluate("(() => { const p = document.getElementById('pane'); p.style.scrollBehavior = 'auto'; p.scrollTop = 1e6; })()"); pg.wait_for_timeout(150); pg.screenshot(path=str(SHOTS / f'{size[0]}_{fx}_{scr}_{lang}_reveal.png'))
                    if size != (1440, 900) and fx == 'a' and lang == 'en' and scr in ('p1', 'p3'): pg.screenshot(path=str(SHOTS / f'{size[0]}_{fx}_{scr}_{lang}.png'))
                    if size == (1440, 900) and scr in ('entry', 'close') and fx == 'a': pg.screenshot(path=str(SHOTS / f'{size[0]}_{fx}_{scr}_{lang}.png'))
    # behaviour: drafts per history, back keeps input, skip, copy, scenario switch
    pg.set_viewport_size({'width': 1440, 'height': 900}); pg.goto('about:blank'); pg.goto(URL + '#a-p2-en'); pg.wait_for_function("window.__debrief && document.querySelector('#pane .wrap')")
    beh = {}
    beh['compareDisabledFirst'] = pg.evaluate("document.querySelector('[data-act=compare]').disabled")
    pg.fill('textarea[data-field="note"]', 'note A'); pg.click('[data-fx="inner_recovered_water"]'); pg.wait_for_timeout(100)
    beh['innerNoteEmpty'] = pg.input_value('textarea[data-field="note"]') == ''
    beh['innerOptions'] = pg.evaluate("[...document.querySelectorAll('input[name=reason]')].length")
    pg.click('[data-act="skip"]'); pg.wait_for_timeout(100)
    beh['skipReveals'] = bool(pg.query_selector('#reveal')) and pg.evaluate("document.querySelectorAll('.side.actual').length") == 1
    beh['innerOneActualOneUnavailable'] = pg.evaluate("[document.querySelectorAll('.side.actual').length, document.querySelectorAll('.side.model').length, !!document.querySelector('[data-act=model]')]")
    pg.click('[data-fx="outer_reassign"]'); pg.wait_for_timeout(100); beh['outerNoteKept'] = pg.input_value('textarea[data-field="note"]') == 'note A'
    pg.click('[data-go="p3"]'); pg.fill('textarea[data-field="mapNote"]', 'map note'); pg.click('[data-go="p4"]'); pg.click('[data-go="p3"]'); beh['backKeepsMap'] = pg.input_value('textarea[data-field="mapNote"]') == 'map note'
    pg.click('[data-go="p4"]'); pg.fill('textarea[data-field="transfer"]', 'transfer text')
    ctx_copy = pg.evaluate("""async () => { let got = null; const orig = navigator.clipboard; Object.defineProperty(navigator, 'clipboard', { value: { writeText: s => { got = s; return Promise.resolve(); } }, configurable: true });
      document.querySelector('[data-act=copy]').click(); await new Promise(r => setTimeout(r, 50)); return [got, document.getElementById('copystatus').textContent]; }""")
    beh['copy'] = ctx_copy
    pg.click('[data-go="close"]'); beh['closing'] = pg.evaluate("document.querySelector('#pane h1').innerText")
    beh['prevNoCounterfactual'] = None
    pg.goto('about:blank'); pg.goto(URL + '#c-p2-en'); pg.wait_for_function("window.__debrief && document.querySelector('#pane .wrap')"); pg.click('[data-act="skip"]'); beh['prevNoCounterfactual'] = 'does not establish' in pg.inner_text('#reveal') and not pg.query_selector('[data-act=model]')
    beh['errs'] = errs
    br.close()
srv.shutdown()
print(json.dumps({'views': len(results), 'problems': problems[:12], 'nproblems': len(problems), 'behaviour': beh}, indent=1, ensure_ascii=False)[:6000])
