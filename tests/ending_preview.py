"""Day 28 ending previews (src/ui/ending-preview.js): the hub after the Day 25 end card, three illustrative endings.
  I   BOTH ROUTES, REAL PLAY: Outer Pelagic (with saving on) and Sherrard Sound played from Day 23 to the Day 25 end card.
      The end card is unchanged and carries Continue; Continue goes through the Debrief seam (a stand-in Debrief that
      completes on request: the hub opens only after it completes; without a Debrief the hub opens directly).
      Hub wording exactly as approved, all three endings in any order and again, back to the hub each time, language
      switch in place. Nothing changes: Campaign State, ledger, flags, photographs, save status, storage, event log.
      Return to Main Menu: confirmation (saved / not saved), Stay, then the start screen; the save is still there.
  II  LAYOUT at 1366×768, 1440×900, 1920×1080 in English and Chinese: no unresolved text, no internal keys, nothing
      live from the HUD in view, primary controls inside the window, no horizontal overflow; screenshots.
Not covered: real screens, sound; an integrated Day 25 Debrief (none exists in the game yet: the seam is tested)."""
import json, pathlib, re
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
exec(open(HERE / '_helpers.py').read())
_src = (HERE / 'inner_route_state.py').read_text(encoding='utf-8'); _play = _src[_src.index('def play('):_src.index('ROUTE_OPS =')]
exec(_play)
# a voyage with real saves (?save=1, a browser profile on disk) starts at the prologue: the save helpers and the
# prologue → Day 23 path of tests/day24_loop.py
_s3 = (HERE / 'save_load_storage.py').read_text(encoding='utf-8'); exec(_s3[:_s3.index('\nwith sync_playwright() as p:')])
_dl = (HERE / 'day24_loop.py').read_text(encoding='utf-8'); exec(_dl[_dl.index('def prologue_to_day23('):_dl.index('LEDGER = ')])
import tempfile
R = []
DB = "(() => { const d = document.getElementById('db'); return d && !d.hidden ? d.dataset.mode : null; })()"
PICK = ['proceed', 'confirm', 'keep', 'confirm_wider', 'hold', 'cape', 'mess', 'skip', 'finish', 'look', 'reassign']
HUB_EN = ['NORTHLIGHT · DAY 25', 'End of the Current Build', 'Northlight is currently playable through Day 25.', 'Explore three possible Day 28 endings through the following design mockups.',
          'Smooth Arrival', 'Arrival at a Cost', 'A Troubled Arrival', 'Illustrative endings, not outcomes of your current voyage.']
HUB_ZH = ['NORTHLIGHT · 第25天', '本次试玩到此结束', 'Northlight 目前的可玩内容截至第25天。', '你可以通过以下设计示意稿，探索第28天三种可能的航程结局。', '顺利抵达', '带着代价抵达', '艰难抵达', '以上为结局设计示意，并非本次航程的实际结果。']
CLS = {'a': ['On-time arrival', 'Cohesive', 'All cargo intact'], 'b': ['On-time arrival', 'Strained', 'Core cargo compromised'], 'c': ['Delayed arrival', 'Divided', 'Severe loss']}

def to_end(pg, r, d24, d25):
    """From the Day 24 start to the Day 25 end card of route r ('outer' / 'inner') through the real controls."""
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
            pick = next((o for o in PICK if o in opts), opts[0]); pg.click(f'.choice[data-option="{pick}"]'); pg.wait_for_timeout(200); continue
        if s['dlg']: pg.evaluate("document.activeElement && document.activeElement.blur()"); pg.keyboard.press('Space'); pg.wait_for_timeout(60); continue
        if not s['busy'] and s['hs'] > 0:
            ids = pg.evaluate("[...document.querySelectorAll('.hs[data-id]')].map(h => h.dataset.id)")
            target = next((i for i in ids if i in (r + '_board_d24', r + '_board_d25', r + '_night_log')), None)
            if target: pg.click(f'.hs[data-id="{target}"]'); pg.wait_for_timeout(300); continue
            if pg.query_selector('.hs-back'): pg.click('.hs-back'); pg.wait_for_timeout(300); continue
        pg.wait_for_timeout(80)
    return False

# Everything the ending previews must leave as it was (the voyage, its save, its storage, its records).
SNAP = """() => { const K = window.VoyageCampaign, a = K && K.active(), S = window.VoyageSave ? VoyageSave.status() : null, ls = {};
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k !== 'voyage.proto.settings' && !k.startsWith('voyage.session.')) ls[k] = localStorage.getItem(k); } } catch (e) {}   // left out: the language preference (the player's own setting) and the session log's debounced copy of the event log, whose new entries are checked below
  return { campaign: a ? JSON.stringify(a) : null, flags: JSON.stringify(Voyage.state.flags), persistent: JSON.stringify(Voyage.persistent || null), scene: Voyage.state.scene, day: Voyage.day(),
    save: S ? JSON.stringify({ enabled: S.enabled, state: S.state, saved: S.saved, generation: S.generation, voyage: S.voyage_id }) : null, storage: JSON.stringify(Object.keys(ls).sort().map(k => [k, ls[k]])),
    photos: a ? JSON.stringify(a.shared.photography) : null, events: Voyage.log.events.length }; }"""
EP = "document.getElementById('ending-preview')"
def ep_text(pg): return pg.evaluate(f"{EP} && !{EP}.hidden ? {EP}.innerText.replace(/\\s+/g, ' ').trim() : ''")
def view(pg): return pg.evaluate("VoyageEndingPreview.isOpen() ? VoyageEndingPreview.view() : null")

def route_checks(pg, errs, r, saved):
    L = r.upper()
    end = pg.evaluate("document.getElementById('title').innerText.replace(/\\s+/g, ' ').trim()")
    ck(f'I {L} reached the Day 25 end card through real play; the card is unchanged and offers Continue', 'end of this build' in end.lower() and 'Day 26 is not part of this build' in end and 'Continue' in end, end)
    s0 = pg.evaluate(SNAP)
    # the Debrief seam: a stand-in Debrief that finishes when told to
    pg.evaluate("window.VoyageDebrief = { open(o) { window.__debriefOpened = (window.__debriefOpened || 0) + 1; window.__debriefDone = o.onComplete; } }")
    pg.click('#title [data-ending-continue]'); pg.wait_for_timeout(200)
    ck(f'I {L} Continue opens the Debrief first: the hub waits for the Debrief to complete', pg.evaluate("window.__debriefOpened") == 1 and view(pg) is None)
    pg.evaluate("window.__debriefDone()"); pg.wait_for_timeout(250)
    t = ep_text(pg)
    ck(f'I {L} after the Debrief completes, the Ending Preview Hub with the approved wording (all of it, in order)', view(pg) == 'hub' and all(x in t for x in HUB_EN) and [t.index(x) for x in HUB_EN] == sorted(t.index(x) for x in HUB_EN), t)
    ck(f'I {L} the hub covers the HUD: nothing live (ship time, morale, cargo) is in view on it',
       pg.evaluate("(() => { const h = document.getElementById('hud'); if (!h) return true; const b = h.getBoundingClientRect(); const n = document.elementFromPoint(b.left + b.width / 2, b.top + Math.min(20, b.height / 2)); return !!(n && n.closest('#ending-preview')); })()")
       and not re.search(r'\b\d{1,2}:\d{2}\b|\bST\b|Crew morale|Problem found', t), t)
    seen = []
    for k in ['c', 'a', 'b', 'a', 'c']:   # any order, and again
        pg.click(f'[data-ep-open="{k}"]'); pg.wait_for_timeout(200); tx = ep_text(pg); seen.append((k, view(pg), all(c.lower() in tx.lower() for c in CLS[k]) and all(x.lower() in tx.lower() for x in ('DAY 28 · ENDING MOCKUP', 'Back to Ending Previews', 'Return to Main Menu'))))
        pg.click('[data-ep-go="hub"]'); pg.wait_for_timeout(150); seen.append(('hub', view(pg), 'End of the Current Build' in ep_text(pg)))
    ck(f'I {L} all three endings open in any order and again; each shows its three classifications, the label and both controls; Back returns to the hub every time', all(v == (k if k != 'hub' else 'hub') and ok for k, v, ok in seen), seen)
    pg.click('[data-ep-open="b"]'); pg.wait_for_timeout(150); pg.click('[data-ep-lang="zh"]'); pg.wait_for_timeout(250); zt = ep_text(pg)
    ck(f'I {L} language switch on an ending: the whole page is Chinese at once (label, classifications, controls)', all(x in zt for x in ['第28天 · 结局示意', '带着代价抵达', '按时抵达', '紧张', '核心货物受损', '返回结局预览', '返回主菜单', '船长日志']) and 'Smooth' not in zt and 'Schedule' not in zt, zt)
    pg.click('[data-ep-go="hub"]'); pg.wait_for_timeout(150); zt = ep_text(pg)
    ck(f'I {L} the hub in Chinese: the approved wording, exactly', all(x in zt for x in HUB_ZH), zt)
    pg.click('[data-ep-lang="en"]'); pg.wait_for_timeout(200)
    bad = [x for x in (ep_text(pg), zt) if re.search(r'ep_[a-z]|\{\{|\{[a-z]+\}|undefined|null|NaN|DB\.', x)]
    ck(f'I {L} no internal keys, placeholders or raw values in the hub or the endings', not bad, bad)
    # Return to Main Menu: the confirmation first, Stay keeps the page
    pg.click('[data-ep-open="a"]'); pg.wait_for_timeout(150); pg.click('[data-ep-menu]'); pg.wait_for_timeout(150); ct = pg.inner_text('.ep-confirm')
    want = 'Your saved voyage stays on this device' if saved else 'This voyage is not saved on this device'
    ck(f'I {L} Return to Main Menu asks first, and says truthfully whether a saved voyage stays ({"saved" if saved else "not saved"})', want in ct, ct)
    pg.click('[data-ep-stay]'); pg.wait_for_timeout(150)
    ck(f'I {L} Stay closes the question and keeps the ending open', not pg.query_selector('.ep-confirm') and view(pg) == 'a')
    s1 = pg.evaluate(SNAP)
    diff = [k for k in s0 if s0[k] != s1[k] and k != 'events']
    if 'storage' in diff: a0, a1 = dict(json.loads(s0['storage'])), dict(json.loads(s1['storage'])); diff.append(sorted(k for k in set(a0) | set(a1) if a0.get(k) != a1.get(k)))
    new = pg.evaluate(f"Voyage.log.events.slice({s0['events']}).map(e => e.type)")
    ck(f'I {L} the previews changed nothing: Campaign State, flags, persistent days, scene, day, save, storage (other than the language preference), photographs ({len(s0["campaign"] or "")} chars of Campaign State compared)', not diff, diff)
    ck(f'I {L} no event recorded for viewing an ending (only the language switches the player made, and the audio mixer\'s track changes)', set(new) <= {'language_changed', 'music'}, new)
    # and on to the start screen
    store = pg.evaluate("(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; })()")
    pg.click('[data-ep-menu]'); pg.wait_for_timeout(100); pg.click('[data-ep-menu-go]'); pg.wait_for_timeout(1800)
    pg.wait_for_function("window.Voyage && document.getElementById('start')")
    st0 = pg.evaluate("({ start: !document.getElementById('start').hidden && !document.getElementById('start').classList.contains('is-gone'), started: Voyage.state.started, url: location.search, text: document.getElementById('start').innerText.replace(/\\s+/g, ' ') })")
    after = pg.evaluate("(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; })()")
    save_kept = all(after.get(k) == v for k, v in store.items() if k.startswith('voyage.save') or 'save' in k)
    ck(f'I {L} confirmed, it returns to the start screen (no scene jump in the address); every save key is exactly as it was' + ('; Continue Voyage is offered' if saved else ''),
       st0['start'] and not st0['started'] and 'start=' not in st0['url'] and save_kept and (not saved or 'Continue Voyage' in st0['text']), (st0, [k for k in store if store.get(k) != after.get(k)]))
    ck(f'I {L} no page errors', not errs, errs[:3])

with sync_playwright() as p:
    br = p.chromium.launch()
    # Outer Pelagic, saving on (the save must survive the previews and the return to the menu)
    prof = tempfile.mkdtemp(prefix='northlight-ep-')
    cx = p.chromium.launch_persistent_context(prof, viewport={'width': 1440, 'height': 900}, reduced_motion='reduce'); cx.add_init_script(FAULT)
    put(cx, {}, {'voyage.d23.world': json.dumps({'mode': 'fixed', 'seed': '12345', 'hold2': 'LATENT_SLACK'})})
    pg = page(cx); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    prologue_to_day23(pg); day23(pg, 'A', False, 'OUTER_PELAGIC')
    ok = to_end(pg, 'outer', [['MAREK', 'SEA_CHEST'], ['CLAIRE', 'O24-ETA'], ['SAM', 'D24-SWELL']], [['MAREK', 'HOLD2'], ['CLAIRE', 'O25-RECV']])
    ck('I OUTER played to the end card', ok, pg.evaluate("Voyage.state.scene"))
    if ok:
        pg.wait_for_function("VoyageSave.status().saved && VoyageSave.status().saved.checkpoint === 'outer_d25_log'", timeout=40000)
        route_checks(pg, errs, 'outer', True)
    cx.close()
    # Sherrard Sound, saving off (the default)
    cx, pg, errs = play(br, 'A', 'SHERRARD_SOUND', 'en')
    ok = to_end(pg, 'inner', [['SAM', 'DECK_TIDY'], ['CLAIRE', 'SHORELINE_VIS'], ['CAPTAIN', '24-O1'], ['MAREK', 'HOLD2']], [['CAPTAIN', 'FRESHWATER_PLAN'], ['SAM', 'COASTAL_RADIO'], ['CLAIRE', '25-O1']])
    ck('I INNER played to the end card', ok, pg.evaluate("Voyage.state.scene"))
    if ok:
        pg.evaluate("delete window.VoyageDebrief")
        route_checks(pg, errs, 'inner', False)
    cx.close()
    # Without a Debrief: the end card's Continue goes straight to the hub (one more short check on a fresh voyage is not
    # needed: the module's seam is the same; checked on a page with the module and no Debrief)
    cx = br.new_context(viewport={'width': 1440, 'height': 900}); pg = cx.new_page()
    pg.goto(URL + '#en'); pg.wait_for_function('window.VoyageEndingPreview'); pg.wait_for_timeout(300)
    pg.evaluate("document.body.insertAdjacentHTML('beforeend', '<button id=fake data-ending-continue>x</button>'); document.getElementById('fake').click()"); pg.wait_for_timeout(200)
    ck('I without an integrated Debrief, Continue opens the hub directly', view(pg) == 'hub')
    cx.close()

    # ── II layout ──
    probs, shots = [], 0
    for w, h in ((1366, 768), (1440, 900), (1920, 1080)):
        for lang in ('en', 'zh'):
            cx = br.new_context(viewport={'width': w, 'height': h}); pg = cx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(URL + '#' + lang); pg.wait_for_function('window.VoyageEndingPreview'); pg.wait_for_timeout(500); pg.evaluate('VoyageEndingPreview.open()'); pg.wait_for_timeout(250)
            for v in ('hub', 'a', 'b', 'c'):
                if v != 'hub': pg.click(f'[data-ep-open="{v}"]'); pg.wait_for_timeout(250)
                m = pg.evaluate("""() => { const root = document.getElementById('ending-preview'), vw = innerWidth, vh = innerHeight;
                  const inView = n => { const b = n.getBoundingClientRect(); return b.left >= 0 && b.right <= vw && b.top >= 0 && b.bottom <= vh && b.width > 0; };
                  const ctl = [...root.querySelectorAll('[data-ep-open], [data-ep-go], [data-ep-menu], [data-ep-lang]')];
                  const clip = [...root.querySelectorAll('.ep-card *, .ep-log *, .ep-col *')].filter(n => n.scrollWidth > n.clientWidth + 1 && getComputedStyle(n).overflow === 'hidden').length;
                  return { controls: ctl.length, outside: ctl.filter(n => !inView(n)).map(n => n.textContent.trim()), hscroll: root.scrollWidth > vw + 1 || document.documentElement.scrollWidth > vw + 1, clip,
                    raw: /ep_[a-z]|\\{\\{|undefined|NaN/.test(root.innerText) }; }""")
                if m['outside'] or m['hscroll'] or m['clip'] or m['raw'] or errs: probs.append([w, lang, v, m, errs[:1]])
                pg.screenshot(path=str(OUT / f'ending_preview_{w}_{v}_{lang}.png')); shots += 1
                if v != 'hub': pg.click('[data-ep-go="hub"]'); pg.wait_for_timeout(150)
            cx.close()
    ck(f'II 3 sizes × 2 languages × hub and three endings: every primary control inside the window, no horizontal overflow, nothing clipped, no raw keys ({shots} screenshots)', not probs, probs[:4])
    br.close()
print(f'{sum(R)} passed, {len(R) - sum(R)} failed')
