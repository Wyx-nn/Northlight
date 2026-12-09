"""VOICEOVER batch 1 (2026-12-08): the new takes play in real voyages.
  Both routes are played from the Day 23 briefing to the Day 25 end card through the real controls, with sound on.
  Every voiced line logs `voice_play`; the check is on what was logged: new takes of Day 23 and of the route played,
  none of the other route, every one registered, each with a length read from its file.
  That every listed line is found is checked in tests/voice.py (no 'voiced line not found' warning).
  Third batch (same voyages): the mixer is sampled every 250 ms with the scene's art: Gull Cut plays the channel-in-fog
  bed and the Sherrard engine room the engine-room bed; a photograph taken plays the shutter; the Day 25 11:30 call (outer)
  and the local broadcasts (inner) the VHF; then the Debrief plays bgm_reflection, the ending hub too, and each ending
  its own cue, with every ship bed silent.
Not covered: how any of it sounds."""
import json, pathlib, re
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
exec(open(HERE / '_debrief.py').read())
VK = "Voyage.log.events.filter(e => e.type === 'voice_play').map(e => [e.key, e.ms])"
ROUTES = {
    'outer': ('OUTER_PELAGIC', [['MAREK', 'SEA_CHEST'], ['SAM', 'D24-SWELL'], ['CLAIRE', 'O24-ETA']], [['MAREK', 'SEA_CHEST'], ['CLAIRE', 'O25-RECV']]),
    'inner': ('SHERRARD_SOUND', [['SAM', 'DECK_TIDY'], ['CLAIRE', 'SHORELINE_VIS'], ['CAPTAIN', '24-O1'], ['MAREK', 'HOLD2']], [['CAPTAIN', 'FRESHWATER_PLAN'], ['SAM', 'COASTAL_RADIO'], ['CLAIRE', '25-O1']]),
}
with sync_playwright() as p:
    br = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    for r, (route, d24, d25) in ROUTES.items():
        other = 'INNER' if r == 'outer' else 'OUTER'
        cx, pg, errs = play(br, 'A', route, 'en')
        pg.evaluate("""window.__mix = []; setInterval(() => { const sc = Voyage.content.scenes[Voyage.state.scene] || {};
          window.__mix.push([sc.art || null, Voyage.state.scene, VoyageAudio.levels()]); }, 250)""")
        ok = to_end(pg, r, d24, d25, prefer=['take'])
        ck(f'{r}: the voyage reached the Day 25 end card', ok)
        played = pg.evaluate(VK); keys = [k for k, _ in played]; files = pg.evaluate("window.VOYAGE_AUDIO_FILES")
        mine = sorted({k for k in keys if k.startswith(f'NL-{r.upper()}-')})
        print(f'   {r}: {len(keys)} voiced lines, {len(mine)} of this route\'s takes:', mine)
        ck(f'{r}: this route\'s new takes play along the voyage (at least 12 different ones)', len(mine) >= 12, mine)
        ck(f'{r}: no take of the other route plays', not any(k.startswith(f'NL-{other}-') for k in keys), keys)
        ck(f'{r}: Day 23 plays its new takes (end-of-day and route reports)', any(re.match(r'NL-(MAREK-04[3-8]|CLAIRE-0(2[7-9]|3[19])|SAM-0[456])', k) for k in keys), keys)
        ck(f'{r}: every take that played is registered and has a length from its file (over half a second)', all(k in files and (ms or 0) > 500 for k, ms in played), [x for x in played if x[0] not in files or (x[1] or 0) <= 500])
        mix = pg.evaluate("window.__mix"); sfx = pg.evaluate("Voyage.log.events.filter(e => e.type === 'sfx' && e.file).map(e => e.name)")
        ck(f'{r}: the VHF played for the radio ({"the 11:30 call" if r == "outer" else "local broadcasts"})', 'radio_vhf' in sfx, sfx)
        if r == 'inner':
            g = [m[2] for m in mix if m[0] == 'inner_gull']
            ck('inner: Gull Cut plays the channel-in-fog bed, not the open inner-channel one', g and all(x['amb_channel_fog'] > 0.5 and x['amb_sherrard'] < 0.05 for x in g[4:]), g[-1:] if g else 'never at Gull Cut')
        else:
            ck('outer: the new beds stay silent on this route', all(m[2]['amb_channel_fog'] == 0 and m[2]['amb_engine_room'] == 0 for m in mix), [m for m in mix if m[2]['amb_channel_fog'] or m[2]['amb_engine_room']][:2])
        TR = "[VoyageAudio.track, VoyageAudio.levels()]"
        def music(want):
            for _ in range(40):
                tr, lv = pg.evaluate(TR)
                if tr == want and lv[want] > 0.15 and all(v < 0.02 for k, v in lv.items() if k.startswith('amb_')): return True
                pg.wait_for_timeout(150)
            return pg.evaluate(TR)
        pg.click('#title [data-ending-continue]'); pg.wait_for_timeout(400)
        ck(f'{r}: the Debrief plays bgm_reflection and no ship bed', pg.evaluate("VoyageDebrief.isOpen()") and music('bgm_reflection') is True, music('bgm_reflection'))
        pg.evaluate("VoyageEndingPreview.open()"); pg.wait_for_timeout(300)
        ck(f'{r}: the ending hub keeps bgm_reflection', music('bgm_reflection') is True, music('bgm_reflection'))
        for k, cue in (('a', 'bgm_ending_smooth'), ('b', 'bgm_ending_cost'), ('c', 'bgm_ending_troubled')):
            pg.click(f'[data-ep-open="{k}"]'); pg.wait_for_timeout(300)
            ck(f'{r}: ending {k} plays {cue}', music(cue) is True, music(cue))
            pg.click('[data-ep-go="hub"]'); pg.wait_for_timeout(300)
        ck(f'{r}: no page errors', not errs, errs)
        cx.close()
        # The played voyage passes neither a photo spot nor the engine room: a fresh Day 24 of each route goes there directly.
        cx, pg, errs = play(br, 'A', route, 'en')
        if r == 'inner':
            pg.evaluate("Voyage.go('inner_d24_walk_engine')")
            for _ in range(30):
                lv = pg.evaluate("VoyageAudio.levels()")
                if lv['amb_engine_room'] > 1 and lv['amb_hold'] == 0: break
                pg.wait_for_timeout(200)
            ck('inner: the engine room (Day 24) plays the engine-room bed, not the hold', lv['amb_engine_room'] > 1 and lv['amb_hold'] == 0, lv)
        ph = 'outer_photo_d24_fulmars' if r == 'outer' else 'inner_photo_ss_d24_shore_cabin'
        pg.evaluate("id => Voyage.run([{ dayPhoto: id }])", ph); pg.wait_for_timeout(800)
        ev = pg.evaluate("Voyage.log.events.filter(e => e.type === 'photo_captured' || (e.type === 'sfx' && e.file)).map(e => e.type === 'sfx' ? e.name : 'captured')")
        ck(f'{r}: a photograph taken (Day 24) plays the shutter once', ev.count('captured') == 1 and ev.count('camera_shutter') == 1, ev)
        ck(f'{r}: no page errors (Day 24 checks)', not errs, errs)
        cx.close()
    br.close()
print(f'\n{sum(R)} passed, {len(R) - sum(R)} failed')
