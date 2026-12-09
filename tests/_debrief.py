# Shared by tests/debrief_outer.py and tests/debrief_inner.py (exec'd, like _helpers.py): play a voyage to the Day 25
# end card through the real controls, open the Debrief from the end card, walk its screens, check what it says
# against the voyage's own records, and check the layout at the three desktop sizes.
import json, pathlib, re
exec(open(HERE / '_helpers.py').read())
_src = (HERE / 'inner_route_state.py').read_text(encoding='utf-8'); exec(_src[_src.index('def play('):_src.index('ROUTE_OPS =')])
R = []
SHOTS = OUT / 'debrief'; SHOTS.mkdir(parents=True, exist_ok=True)
DB = "(() => { const d = document.getElementById('db'); return d && !d.hidden ? d.dataset.mode : null; })()"
PICK = ['proceed', 'confirm', 'keep', 'confirm_wider', 'hold', 'cape', 'mess', 'skip', 'finish', 'look']

def to_end(pg, r, d24, d25, prefer=()):
    for _ in range(4000):
        if pg.evaluate("Voyage.state.scene") == r + '_d25_log' and pg.query_selector('#title [data-ending-continue]') and not st(pg)['dlg']: return True
        s = st(pg); db = pg.evaluate(DB)
        if db == 'plan':
            day = pg.evaluate("VoyageCampaign.active().voyage.day"); pg.wait_for_timeout(600)
            for c, t in (d24 if day == 24 else d25):
                if pg.query_selector(f'#db [data-choose="{t}"]'): pg.click(f'#db [data-choose="{t}"]'); pg.wait_for_timeout(150); continue
                if not pg.query_selector(f'#db .cb-crew[data-crew="{c}"]:not([aria-disabled="true"])') or not pg.query_selector(f'#db button.cb-slot[data-task="{t}"]'): continue
                pg.click(f'#db .cb-crew[data-crew="{c}"]'); pg.wait_for_timeout(80); pg.click(f'#db button.cb-slot[data-task="{t}"] >> nth=0'); pg.wait_for_timeout(120)
            pg.click('#db [data-act="confirm"]'); pg.wait_for_timeout(500); continue
        if db in ('report_end', 'report', 'results', 'wall'): pg.wait_for_timeout(500); pg.click('#db [data-act="go"]'); pg.wait_for_timeout(400); continue
        if s['choice']:
            opts = pg.evaluate("[...document.querySelectorAll('.choice')].map(b => b.dataset.option)")
            pick = next((o for o in list(prefer) + PICK if o in opts), opts[0]); pg.click(f'.choice[data-option="{pick}"]'); pg.wait_for_timeout(200); continue
        if s['dlg']: pg.evaluate("document.activeElement && document.activeElement.blur()"); pg.keyboard.press('Space'); pg.wait_for_timeout(60); continue
        if not s['busy'] and s['hs'] > 0:
            ids = pg.evaluate("[...document.querySelectorAll('.hs[data-id]')].map(h => h.dataset.id)")
            target = next((i for i in ids if i in (r + '_board_d24', r + '_board_d25', r + '_night_log')), None)
            if target: pg.click(f'.hs[data-id="{target}"]'); pg.wait_for_timeout(300); continue
            if pg.query_selector('.hs-back'): pg.click('.hs-back'); pg.wait_for_timeout(300); continue
        pg.wait_for_timeout(80)
    return False

def S(pg, sid, **v):
    t = pg.evaluate("id => (Voyage.settings.lang !== 'en' && Voyage.i18n.zh.prompts[id] != null ? Voyage.i18n.zh.prompts[id] : Voyage.content.prompts[id])", sid) or ''
    for k, x in v.items(): t = t.replace('{{' + k + '}}', str(x))
    return t
def low(x): return re.sub(r'\s+', ' ', x or '').lower()
def has(text, *needles): return all(low(n) in low(text) for n in needles)
PANE = "(() => { const p = document.querySelector('#debrief .dbf-pane'); return p ? p.innerText : ''; })()"
DSNAP = """() => { const a = VoyageCampaign.active(), ls = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k !== 'voyage.proto.settings' && !k.startsWith('voyage.session.')) ls[k] = localStorage.getItem(k); } } catch (e) {}
  return { campaign: JSON.stringify(a), flags: JSON.stringify(Voyage.state.flags), persistent: JSON.stringify(Voyage.persistent || null), d23: JSON.stringify(VoyageDays.S.d23), storage: JSON.stringify(Object.keys(ls).sort().map(k => [k, ls[k]])), events: Voyage.log.events.length }; }"""

def walk(pg, tag, shots=True):
    """Continue on the end card → the Debrief; every screen in turn. Returns the text of each screen."""
    T = {}
    pg.click('#title [data-ending-continue]'); pg.wait_for_timeout(300)
    def shot(n):
        if shots: pg.screenshot(path=str(SHOTS / f'{tag}_{n}.png'))
    T['entry'] = pg.evaluate(PANE); shot('entry')
    pg.click('#debrief [data-go="p1"]'); pg.wait_for_timeout(250); T['p1'] = pg.evaluate(PANE); shot('p1')
    if pg.query_selector('#debrief [data-act="momentrec"]'): pg.click('#debrief [data-act="momentrec"]'); pg.wait_for_timeout(150); T['p1rec'] = pg.evaluate(PANE)
    pg.click('#debrief .dbf-foot [data-go="p2"]'); pg.wait_for_timeout(250); T['p2'] = pg.evaluate(PANE); shot('p2')
    T['foot2'] = pg.evaluate("document.querySelector('#debrief .dbf-foot').innerText")
    if pg.query_selector('#debrief [data-act="water"]'): pg.click('#debrief [data-act="water"]'); pg.wait_for_timeout(150); T['p2water'] = pg.evaluate(PANE); pg.click('#debrief [data-act="water"]'); pg.wait_for_timeout(100)
    if pg.query_selector('#debrief .dbf-foot [data-act="reveal"]'): pg.click('#debrief .dbf-foot [data-act="reveal"]'); pg.wait_for_timeout(250)
    T['p2b'] = pg.evaluate(PANE); shot('p2b')
    pg.click('#debrief .dbf-foot [data-go="p3"]'); pg.wait_for_timeout(250); T['p3'] = pg.evaluate(PANE); shot('p3')
    T['edges'] = []
    while True:
        T['edges'].append(pg.evaluate("(document.querySelector('#debrief .dbf-explain') || {}).innerText || ''"))
        if not pg.query_selector('#debrief [data-act="relnext"]'): break
        pg.click('#debrief [data-act="relnext"]'); pg.wait_for_timeout(100)
    pg.click('#debrief .dbf-foot [data-go="p4"]'); pg.wait_for_timeout(250); pg.click('#debrief [data-lean] >> nth=0'); pg.wait_for_timeout(150); T['p4'] = pg.evaluate(PANE); shot('p4')
    return T

def common(pg, errs, tag, T, s0):
    allt = ' '.join(x if isinstance(x, str) else ' '.join(x) for x in T.values())
    chk = pg.evaluate("VoyageDebrief.check()")
    ck(f'{tag} no raw ids, unfilled values, internal codes or enums on any screen; every string found', not re.search(r'DB\.[A-Z]|\{\{|\bep_|undefined|NaN|\b[HEXW]0\b|_[A-Z]{3,}|INSPECTED_|LOCKED_|WIDER_MARGIN', allt) and not chk['missing'] and not chk['unresolved'], (chk, re.findall(r'DB\.[A-Z][^ ]*|\{\{\w+\}\}|\b[HEXW]0\b|[A-Z]+_[A-Z_]+', allt)[:6]))
    ck(f'{tag} Screen 2 state A: the footer’s primary action is “See what happened” (no answer needed)', has(T['foot2'], S(pg, 'DB.UI.see_outcome')) or has(T['p2'], S(pg, 'DB.P.nocase')), T['foot2'])
    pg.click('#debrief .dbf-foot [data-act="finish"]'); pg.wait_for_timeout(300)
    ck(f'{tag} Finish leads to the Ending Preview Hub', pg.evaluate("VoyageEndingPreview.isOpen() && VoyageEndingPreview.view() === 'hub'") and not pg.evaluate("VoyageDebrief.isOpen()"))
    s1 = pg.evaluate(DSNAP); new = pg.evaluate(f"Voyage.log.events.slice({s0['events']}).map(e => e.type)")
    ck(f'{tag} the Debrief changed nothing: Campaign State, flags, persistent, Day 23 record, storage; no event but the language switches (and the music the audio mixer logs when its track changes)', all(s0[k] == s1[k] for k in s0 if k != 'events') and set(new) <= {'language_changed', 'music'}, ([k for k in s0 if k != 'events' and s0[k] != s1[k]], new))
    ck(f'{tag} no page errors', not errs, errs[:3])

LAYOUT = """() => { const r = document.getElementById('debrief'), vw = innerWidth, vh = innerHeight, pane = r.querySelector('.dbf-pane').getBoundingClientRect();
  const inView = n => { if (!n) return true; const b = n.getBoundingClientRect(); return b.top >= pane.top - 1 && b.bottom <= pane.bottom + 1; };
  const foot = [...r.querySelectorAll('.dbf-foot button')].every(b => { const x = b.getBoundingClientRect(); return x.bottom <= vh + 1 && x.right <= vw + 1 && x.left >= 0; });
  const g = r.querySelector('.dbf-graph'); let graph = null;
  if (g) { const hit = (a, b) => !(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top), boxes = [...g.querySelectorAll('.dbf-node rect.box')].map(n => n.getBoundingClientRect());
    const texts = [...g.querySelectorAll('.dbf-node')].map(n => ({ box: n.querySelector('rect.box').getBoundingClientRect(), t: [...n.querySelectorAll('text')].map(x => x.getBoundingClientRect()) }));
    let over = 0; boxes.forEach((a, i) => boxes.forEach((b, j) => { if (i < j && hit(a, b)) over++; }));
    const nums = [...g.querySelectorAll('circle.num')].map(x => x.getBoundingClientRect()); let numOn = 0; nums.forEach(a => { if (boxes.some(b => hit(a, b))) numOn++; });
    const outside = texts.filter(n => n.t.some(t => t.left < n.box.left - 1 || t.right > n.box.right + 1)).length; graph = { over, numOn, outside }; }
  return { foot, hscroll: document.documentElement.scrollWidth > vw + 1 || r.scrollWidth > vw + 1, insight: inView(r.querySelector('.dbf-insight')), compare: inView(r.querySelector('.dbf-compare')),
    explain: inView(r.querySelector('.dbf-explain')), conclude: inView(r.querySelector('.dbf-conclude')), moment: inView(r.querySelector('.dbf-moment')), graph }; }"""
def layout(pg, tag):
    """The open Debrief at 1366×768, 1440×900 and 1920×1080, every screen (and Screen 2 in both states)."""
    probs = []
    # the hub is open after Finish and keeps the rest of the page inert: set it aside for the layout pass
    pg.evaluate("(() => { const e = document.getElementById('ending-preview'); if (e) e.hidden = true; [...document.body.children].forEach(n => { n.inert = false; }); })()")
    pg.evaluate("VoyageDebrief.open({ onComplete() {} })"); pg.wait_for_timeout(250)
    for w, h in ((1366, 768), (1440, 900), (1920, 1080)):
        pg.set_viewport_size({'width': w, 'height': h}); pg.wait_for_timeout(200)
        for scr in ('p1', 'p2', 'p2b', 'p3', 'p4'):
            go = 'p2' if scr == 'p2b' else scr
            pg.evaluate(f"document.querySelector('#debrief [data-go=\"{go}\"]') ? document.querySelector('#debrief [data-go=\"{go}\"]').click() : null"); pg.wait_for_timeout(200)
            if scr == 'p2' and pg.query_selector('#debrief [data-act="unreveal"]'): pg.click('#debrief [data-act="unreveal"]'); pg.wait_for_timeout(150)
            if scr == 'p2b' and pg.query_selector('#debrief .dbf-foot [data-act="reveal"]'): pg.click('#debrief .dbf-foot [data-act="reveal"]'); pg.wait_for_timeout(150)
            m = pg.evaluate(LAYOUT); bad = []
            if not m['foot']: bad.append('footer');
            if m['hscroll']: bad.append('hscroll')
            if scr == 'p1' and not m['moment']: bad.append('moment needs scrolling')
            if scr == 'p2b' and not (m['compare'] and m['insight']) and pg.query_selector('#debrief .dbf-compare'): bad.append('outcome needs scrolling')
            if scr == 'p3' and pg.query_selector('#debrief .dbf-graph') and not (m['explain'] and m['conclude']): bad.append('explanation needs scrolling')
            if m['graph'] and (m['graph']['over'] or m['graph']['numOn'] or m['graph']['outside']): bad.append('graph ' + str(m['graph']))
            if bad: probs.append([w, scr, bad])
            if w != 1440 and scr in ('p2b', 'p3'): pg.screenshot(path=str(SHOTS / f'{tag}_{w}_{scr}.png'))
    pg.set_viewport_size({'width': 1440, 'height': 900})
    ck(f'{tag} layout at 1366×768, 1440×900, 1920×1080: footer controls in the window, no horizontal overflow, the outcome and the link explanation without scrolling, graph clean', not probs, probs[:4])
