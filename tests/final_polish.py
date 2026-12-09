"""Final polish (2026-12-08 playtest feedback), played through the real controls.
  J  Captain's Journal at the Outer Pelagic Day 24 09:00 board, at 1366×768, 1440×900 and 1920×1080: opened from the top
     bar with a crew card already placed; scrolled to the bottom, Close is still on screen; Close and Esc both close it;
     the placement, the scene, the day and the time are what they were; nothing in the voyage changed.
  N  Scene objects of the route days (content/meta.js config.affordances, engine.js affordances()):
     the mess door goes back to the wheelhouse like the Back button (back_click); the Hold 2 ladder and hatch on the
     foredeck, the radio and the weather fax in the wheelhouse say "not available at this stage" and change nothing;
     the night watch log opens the Journal; the chart opens the Map; English and Chinese.
  E  Sherrard Sound engine room: Day 24 a labelled entry at the top left (not on the ship's wheel) that goes below;
     Day 25 the same place says the engine room is not available, and nothing changes. English and Chinese.
  P  Ending Preview: the tag reads "Ending Preview" / "结局预览" (no "Placeholder"), the line under the title says the
     ending is illustrative; the Debrief still opens first from the Day 25 end card.
Not covered: phone layouts."""
import json, pathlib, re
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
exec(open(HERE / '_debrief.py').read())
SHOT = OUT / 'final_polish'; SHOT.mkdir(parents=True, exist_ok=True)
# what must not move: the Campaign State, the scene, the day and the time on the clock (the Journal's own "record opened"
# flags are its normal behaviour and are not compared)
VOY = """(() => { const a = VoyageCampaign.active(), h = ((document.querySelector('.hud') || {}).innerText || '').match(/(Day|第)\\s*\\d+[^\\n]*?\\d\\d:\\d\\d/); return JSON.stringify({ c: a, scene: Voyage.state.scene, clock: h ? h[0] : null }); })()"""
def free(pg, n=400):
    for _ in range(n):
        s = st(pg)
        if not s['busy'] and not s['dlg'] and s['hs'] and not pg.evaluate(DB): return True
        if s['dlg'] and not s['choice']: pg.keyboard.press('Space')
        elif s['choice']: pg.click('.choice')
        pg.wait_for_timeout(100)
    return False
def goto(pg, sid):
    pg.evaluate(f"void Voyage.go('{sid}')"); pg.wait_for_timeout(1200); free(pg, 80); pg.wait_for_timeout(400)
def ids(pg): return pg.evaluate("[...document.querySelectorAll('#scene-motion [data-id]')].map(h => h.dataset.id)")
def tip(pg): return pg.evaluate("(() => { const t = document.querySelector('.is-na-tip'); return t ? t.textContent : null; })()")
def in_view(pg, sel): return pg.evaluate("s => { const b = document.querySelector(s); if (!b) return false; const r = b.getBoundingClientRect(); const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth && !!e && (e === b || b.contains(e)); }", sel)

with sync_playwright() as p:
    br = p.chromium.launch()
    # ── J ──────────────────────────────────────────────────────────────────────────────────────────────
    cx, pg, errs = play(br, 'A', 'OUTER_PELAGIC', 'en')
    for _ in range(600):
        if pg.evaluate(DB) == 'plan': break
        s = st(pg)
        if s['dlg'] and not s['choice']: pg.keyboard.press('Space')
        elif s['choice']: pg.click('.choice')
        elif not s['busy'] and s['hs'] and pg.query_selector('.hs[data-id="outer_board_d24"]'): pg.click('.hs[data-id="outer_board_d24"]')
        pg.wait_for_timeout(100)
    pg.wait_for_timeout(800)
    pg.click('#db .cb-crew[data-crew="SAM"]'); pg.wait_for_timeout(100); pg.click('#db button.cb-slot[data-task="D24-SWELL"] >> nth=0'); pg.wait_for_timeout(300)
    PLACED = "[...document.querySelectorAll('#db .cb-slot.is-filled')].map(s => s.dataset.task + ':' + (s.innerText || '').trim().split('\\n')[0])"
    placed0 = pg.evaluate(PLACED); v0 = pg.evaluate(VOY)
    ck('J the Day 24 09:00 board is open with Sam placed on the swell watch', pg.evaluate(DB) == 'plan' and placed0 == ['D24-SWELL:Sam'], placed0)
    for W, H in ((1366, 768), (1440, 900), (1920, 1080)):
        pg.set_viewport_size({'width': W, 'height': H}); pg.wait_for_timeout(300)
        for how in ('close', 'esc'):
            pg.click('#btn-journal'); pg.wait_for_timeout(600)
            ok_open = pg.evaluate("!document.getElementById('cb-journal').hidden")
            top = in_view(pg, '#cb-journal .jb-close')
            pg.mouse.move(W * 0.25, H * 0.7); pg.mouse.wheel(0, 4000); pg.wait_for_timeout(400)
            pg.evaluate("document.querySelectorAll('#cb-journal *').forEach(n => { if (n.scrollHeight > n.clientHeight + 10) n.scrollTop = n.scrollHeight; }); document.getElementById('cb-journal').scrollTop = 1e6")
            pg.wait_for_timeout(300); bottom = in_view(pg, '#cb-journal .jb-close')
            if how == 'close' and W == 1366: pg.screenshot(path=str(SHOT / f'J_scrolled_{W}.png'))
            if how == 'close': pg.click('#cb-journal .jb-close')
            else: pg.keyboard.press('Escape')
            pg.wait_for_timeout(500)
            closed = pg.evaluate("document.getElementById('cb-journal').hidden")
            ck(f'J {W}×{H} {how}: the Journal opens, Close is on screen before and after scrolling to the bottom, and {"Close" if how == "close" else "Esc"} closes it', ok_open and top and bottom and closed, [ok_open, top, bottom, closed])
            ck(f'J {W}×{H} {how}: back on the same board, Sam still placed, same scene, day and time; the voyage unchanged', pg.evaluate(DB) == 'plan' and pg.evaluate(PLACED) == placed0 and pg.evaluate(VOY) == v0, [pg.evaluate(DB), pg.evaluate(PLACED)])
    pg.set_viewport_size({'width': 1440, 'height': 900})
    ck('J no page errors', not errs, errs); cx.close()

    # ── N / E, both languages ───────────────────────────────────────────────────────────────────────────
    for lang in ('en', 'zh'):
        NA = 'Not available at this stage.' if lang == 'en' else '当前阶段暂不可用。'
        cx, pg, errs = play(br, 'A', 'OUTER_PELAGIC', lang); free(pg)
        goto(pg, 'outer_d25_walk_mess')
        ck(f'N {lang} Day 25 mess: the door drawn in the room is usable', 'mess_door_wheelhouse' in ids(pg), ids(pg))
        pg.screenshot(path=str(SHOT / f'N_mess_{lang}.png'))
        b0 = pg.evaluate("Voyage.log.events.filter(e => e.type === 'back_click').length")
        pg.click('.hs[data-id="mess_door_wheelhouse"]'); pg.wait_for_timeout(1500); free(pg, 40)
        ck(f'N {lang} the mess door goes back up to the wheelhouse the way the Back button does', pg.evaluate("Voyage.state.scene") == 'outer_d25_walk_bridge' and pg.evaluate("Voyage.log.events.filter(e => e.type === 'back_click').length") == b0 + 1, pg.evaluate("Voyage.state.scene"))
        goto(pg, 'outer_d25_walk_deck'); v0 = pg.evaluate(VOY)
        for hid in ('hold2_below', 'hold2_hatch'):
            pg.click(f'.hs[data-id="{hid}"]', force=True); pg.wait_for_timeout(300); t = tip(pg)
            ck(f'N {lang} foredeck {hid}: says it is not available at this stage; nothing changes', t == NA and pg.evaluate(VOY) == v0 and pg.evaluate("Voyage.state.scene") == 'outer_d25_walk_deck', [t])
        pg.screenshot(path=str(SHOT / f'N_deck_{lang}.png'))
        goto(pg, 'outer_d25_walk_bridge'); v0 = pg.evaluate(VOY)
        for hid in ('radio', 'weather_fax'):
            pg.click(f'.hs[data-id="{hid}"]', force=True); pg.wait_for_timeout(300); t = tip(pg)
            ck(f'N {lang} wheelhouse {hid}: says it is not available at this stage; nothing changes', t == NA and pg.evaluate(VOY) == v0, [t])
        pg.screenshot(path=str(SHOT / f'N_radio_{lang}.png'))
        pg.click('.hs[data-id="night_log"]'); pg.wait_for_timeout(700)
        ck(f'N {lang} the night watch log opens the Journal; closing it returns to the wheelhouse unchanged', pg.evaluate("!document.getElementById('cb-journal').hidden"), '')
        pg.click('#cb-journal .jb-close'); pg.wait_for_timeout(500)
        ck(f'N {lang} … and the wheelhouse is as it was', pg.evaluate("document.getElementById('cb-journal').hidden") and pg.evaluate(VOY) == v0 and free(pg, 30), '')
        pg.click('.hs[data-id="desk_chart"]'); pg.wait_for_timeout(700)
        mp = pg.evaluate("(() => { const m = document.getElementById('navmap'); return !!m && !m.hidden; })()")
        ck(f'N {lang} the chart on the desk opens the Map', mp, '')
        pg.keyboard.press('Escape'); pg.wait_for_timeout(400)
        ck(f'N {lang} no page errors', not errs, errs); cx.close()

        cx, pg, errs = play(br, 'A', 'SHERRARD_SOUND', lang); free(pg)
        ENG = 'Engine Room — Click to enter' if lang == 'en' else '轮机舱 — 点击进入'
        b = pg.evaluate("(() => { const b = document.querySelector('[data-id=\"inner_ladder_engine\"]'); if (!b) return null; const r = b.getBoundingClientRect(); return { cls: b.className, text: b.textContent.trim(), x: r.x, y: r.y }; })()")
        ck(f'E {lang} Day 24 08:00 wheelhouse: a labelled engine-room entry at the top left, not on the wheel', pg.evaluate("Voyage.state.scene") == 'inner_d24_walk_bridge' and b and 'hs-nav' in b['cls'] and ENG in b['text'] and b['y'] < 200 and b['x'] < 400, b)
        pg.screenshot(path=str(SHOT / f'E_d24_{lang}.png'))
        pg.click('[data-id="inner_ladder_engine"]'); pg.wait_for_timeout(1500); free(pg, 60)
        ck(f'E {lang} the entry goes below to the engine room', pg.evaluate("Voyage.state.scene") == 'inner_d24_walk_engine', pg.evaluate("Voyage.state.scene"))
        goto(pg, 'inner_d25_walk_bridge'); v0 = pg.evaluate(VOY)
        NAE = 'Engine room access is not available at this stage.' if lang == 'en' else '当前阶段暂不可进入轮机舱。'
        pg.click('[data-id="inner_engine_closed_d25"]', force=True); pg.wait_for_timeout(300); t = tip(pg)
        ck(f'E {lang} Day 25 wheelhouse: the same place says the engine room is not available; nothing changes', t == NAE and pg.evaluate("Voyage.state.scene") == 'inner_d25_walk_bridge' and pg.evaluate(VOY) == v0, [t])
        pg.screenshot(path=str(SHOT / f'E_d25_{lang}.png'))
        ck(f'E {lang} no page errors', not errs, errs); cx.close()

    # ── P ──────────────────────────────────────────────────────────────────────────────────────────────
    for lang in ('en', 'zh'):
        cx, pg, errs = play(br, 'A', 'OUTER_PELAGIC', lang)
        ok = to_end(pg, 'outer', [['MAREK', 'SEA_CHEST'], ['SAM', 'D24-SWELL'], ['CLAIRE', 'O24-ETA']], [['MAREK', 'SEA_CHEST'], ['CLAIRE', 'O25-RECV']])
        pg.click('#title [data-ending-continue]'); pg.wait_for_timeout(500)
        ck(f'P {lang} the Day 25 end card opens the Debrief first', ok and pg.evaluate("VoyageDebrief.isOpen()"), ok)
        pg.click('#debrief [data-act="finish"]'); pg.wait_for_timeout(600)
        ck(f'P {lang} "Skip to the ending previews" leaves the Debrief for the Ending Preview hub', not pg.evaluate("VoyageDebrief.isOpen()") and pg.evaluate("VoyageEndingPreview.isOpen()") and pg.evaluate("VoyageEndingPreview.view()") == 'hub', '')
        pg.click('[data-ep-open="b"]'); pg.wait_for_timeout(500)
        tag = pg.evaluate("document.querySelector('.ep-ph').textContent"); dis = pg.evaluate("document.querySelector('.ep-disclaimer').textContent"); body = pg.evaluate("document.getElementById('ending-preview').innerText")
        want = ('Ending Preview', 'Illustrative ending — not the outcome of your playthrough.') if lang == 'en' else ('结局预览', '结局设计示例，并非本次航程的实际结果。')
        ck(f'P {lang} the ending page is tagged "{want[0]}" with the illustrative-ending line under the title, and no "Placeholder"', tag.strip().lower() == want[0].lower() and dis == want[1] and 'placeholder' not in body.lower() and '占位' not in body, [tag, dis])
        pg.screenshot(path=str(SHOT / f'P_{lang}.png'))
        ck(f'P {lang} no page errors', not errs, errs); cx.close()
    br.close()
print(f'\n{sum(R)} passed, {len(R) - sum(R)} failed')
