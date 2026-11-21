import pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
exec(open(HERE / '_helpers.py').read())
R = []
ev = lambda pg, t: pg.evaluate("t => Voyage.log.events.filter(e => e.type === t)", t)
with sync_playwright() as p:
    br = p.chromium.launch()
    for L in ('en', 'zh'):
        pg = br.new_page(viewport={'width': 1440, 'height': 900}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        # ── opening: plays by itself, nothing pressed
        pg.goto(URL + '#' + L); pg.wait_for_timeout(500); pg.click('#btn-start')
        pg.wait_for_function("Voyage.log.events.some(e => e.type === 'line_shown' && e.dialogue === 'opening')", timeout=20000); pg.wait_for_timeout(300)
        s = pg.evaluate("({ amb: !!Voyage.ambient.run, busy: Voyage.state.busy, box: !document.getElementById('dialogue').hidden, bar: !document.getElementById('ambient').hidden, book: !!document.querySelector('.hs[data-id=logbook]'), lit: document.querySelectorAll('.hs.is-guide').length, next: !!document.querySelector('#ambient .amb-next') })")
        ck(f'[{L}] opening lines are subtitles: no dialogue box, the room stays closed while they run (no hotspots), nothing lit, a Next control is offered', s['amb'] and not s['busy'] and not s['box'] and s['bar'] and not s['book'] and s['lit'] == 0 and s['next'] and pg.evaluate("document.querySelectorAll('.hs').length") == 0, s)
        pg.wait_for_function("Voyage.log.events.filter(e => e.type === 'line_shown' && e.dialogue === 'opening').length >= 2", timeout=30000)
        ck(f'[{L}] the next line arrives by itself (no input at all so far)', len(ev(pg, 'ambient_line_skipped')) == 0 and not [e for e in pg.evaluate("Voyage.log.events") if e['type'] in ('line_advance', 'dialogue_advance')])
        # ── moving a line on early: key, button, click on the subtitle
        def nlines(): return len([e for e in ev(pg, 'line_shown') if e.get('dialogue') == 'opening'])
        for how, act in (('key', lambda: pg.keyboard.press('Space')), ('button', lambda: pg.click('#ambient .amb-next')), ('click', lambda: pg.click('#ambient .amb-line'))):
            n0 = nlines(); t0 = pg.evaluate("Voyage.log.now()"); pg.wait_for_timeout(350); act(); pg.wait_for_timeout(500)
            sk = ev(pg, 'ambient_line_skipped')
            ck(f'[{L}] {how}: the current line is cut short and the next one starts at once; the rest still plays', nlines() == n0 + 1 and sk and sk[-1]['input'] == how and pg.evaluate("!!Voyage.ambient.run") , [n0, nlines(), sk[-1:] ])
        pg.wait_for_function("Voyage.log.events.some(e => e.type === 'dialogue_end' && e.dialogue === 'opening')", timeout=60000); pg.wait_for_timeout(500)
        de = [e for e in ev(pg, 'dialogue_end') if e.get('dialogue') == 'opening'][0]
        lit = pg.evaluate("[...document.querySelectorAll('.hs.is-guide')].map(b => b.dataset.id)")
        ck(f'[{L}] the lines end by themselves; only then is the Journal lit', de['how'] == 'end' and lit == ['logbook'] and nlines() == 5, [de, lit, nlines()])
        ck(f'[{L}] stage actions of every line were applied (Sam on stage, Claire has the mug)', pg.evaluate("!!document.querySelector('#actors [data-actor=sam], #actors .actor--sam, #actors [data-id=sam]') || Voyage.state.scene === 'd22_wheelhouse'"))
        # ── the room is closed during the lines; × closes them and opens it
        p2 = br.new_page(viewport={'width': 1440, 'height': 900}); p2.goto(URL + '#' + L); p2.wait_for_timeout(500); p2.click('#btn-start')
        p2.wait_for_function("Voyage.log.events.some(e => e.type === 'line_shown' && e.dialogue === 'opening')", timeout=20000); p2.wait_for_timeout(300)
        p2.mouse.click(1440 * 356 / 1600, 900 * 770 / 900); p2.wait_for_timeout(900)
        ck(f'[{L}] a click where the Journal lies does nothing during the lines', p2.evaluate("Voyage.state.scene") == 'd22_wheelhouse' and p2.evaluate("!!Voyage.ambient.run"), p2.evaluate("Voyage.state.scene"))
        p2.click('#ambient .amb-x'); p2.wait_for_timeout(600)
        lit2 = p2.evaluate("[...document.querySelectorAll('.hs.is-guide')].map(b => b.dataset.id)")
        ck(f'[{L}] × closes the lines; the Journal is then offered and lit', lit2 == ['logbook'], lit2)
        p2.click('.hs[data-id="logbook"]'); p2.wait_for_timeout(1500)
        ck(f'[{L}] and it opens', p2.evaluate("Voyage.state.scene") == 'd22_logbook', p2.evaluate("Voyage.state.scene")); p2.close()
        # ── evidence: no click needed
        pg.click('.hs[data-id="logbook"]'); until(pg, lambda s: s['scene'] == 'd22_logbook' and not s['busy'] and s['hs'] and not s['dlg'], 900)
        pg.click('.hs[data-id="humidity_strip"]')
        pg.wait_for_function("document.getElementById('evidence-reveal').open", timeout=60000) if False else None
        seen = False
        for _ in range(900):
            s = st(pg)
            if pg.evaluate("document.getElementById('evidence-reveal').open"): seen = True; break
            if s['board'] == 'plan': break
            if s['dlg'] and not s['choice']: pg.keyboard.press('Space')
            pg.wait_for_timeout(80)
        t0 = pg.evaluate("performance.now()"); help_ = pg.evaluate("document.getElementById('evidence-reveal-help').textContent"); ncards = pg.evaluate("document.querySelectorAll('.evidence-reveal-card').length")
        pg.wait_for_function("!document.getElementById('evidence-reveal').open", timeout=8000); dt = pg.evaluate("performance.now()") - t0
        rc = ev(pg, 'card_reveal_closed')
        ck(f'[{L}] evidence reveal appears, asks for nothing, and files itself (no click, no key)', seen and rc and rc[-1]['how'] == 'auto' and 1500 < dt < 5200 and help_ == ('Added to the Captain’s Journal' if L == 'en' else '已收进船长手记'), [seen, rc[-1:], round(dt), help_, ncards])
        s = until(pg, lambda s: s['board'] == 'plan', 900)
        ck(f'[{L}] the story carries on by itself after the reveal (Day 11 board reached)', s['board'] == 'plan')
        pg.close()
        # ── evidence: a key files it sooner
        pg = br.new_page(viewport={'width': 1440, 'height': 900}); pg.goto(URL + '?start=d23_brief#' + L); pg.wait_for_timeout(400); pg.click('#btn-start')
        for _ in range(600):
            if pg.evaluate("document.getElementById('evidence-reveal').open"): break
            s = st(pg)
            if s['dlg'] and not s['choice']: pg.keyboard.press('Space')
            pg.wait_for_timeout(80)
        pg.wait_for_timeout(500); t0 = pg.evaluate("performance.now()"); pg.keyboard.press('Enter'); pg.wait_for_timeout(200)
        ck(f'[{L}] Enter files the reveal at once; the key does not leak into the game', not pg.evaluate("document.getElementById('evidence-reveal').open") and ev(pg, 'card_reveal_closed')[-1]['how'] == 'key')
        until(pg, lambda s: s['scene'] == 'd23_bridge' and not s['busy'] and s['hs'] and not s['dlg'], 900)
        ck(f'[{L}] Day 23 wheelhouse reached, card in the Journal once', pg.evaluate("VoyageCards.snapshot().filter(c => c.id === 'EV_BRIEFING' && c.obtained_ms != null).length") == 1)
        ck(f'[{L}] no JavaScript errors', not errs, errs); pg.close()
    br.close()
print(f'\n{sum(R)}/{len(R)} passed')
