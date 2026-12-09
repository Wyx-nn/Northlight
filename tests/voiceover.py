"""VOICEOVER batch 1 (2026-12-08): the new takes play in real voyages.
  Both routes are played from the Day 23 briefing to the Day 25 end card through the real controls, with sound on.
  Every voiced line logs `voice_play`; the check is on what was logged: new takes of Day 23 and of the route played,
  none of the other route, every one registered, each with a length read from its file.
  That every listed line is found is checked in tests/voice.py (no 'voiced line not found' warning).
Not covered: how the takes sound."""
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
        ok = to_end(pg, r, d24, d25)
        ck(f'{r}: the voyage reached the Day 25 end card', ok)
        played = pg.evaluate(VK); keys = [k for k, _ in played]; files = pg.evaluate("window.VOYAGE_AUDIO_FILES")
        mine = sorted({k for k in keys if k.startswith(f'NL-{r.upper()}-')})
        print(f'   {r}: {len(keys)} voiced lines, {len(mine)} of this route\'s takes:', mine)
        ck(f'{r}: this route\'s new takes play along the voyage (at least 12 different ones)', len(mine) >= 12, mine)
        ck(f'{r}: no take of the other route plays', not any(k.startswith(f'NL-{other}-') for k in keys), keys)
        ck(f'{r}: Day 23 plays its new takes (end-of-day and route reports)', any(re.match(r'NL-(MAREK-04[3-8]|CLAIRE-0(2[7-9]|3[19])|SAM-0[456])', k) for k in keys), keys)
        ck(f'{r}: every take that played is registered and has a length from its file (over half a second)', all(k in files and (ms or 0) > 500 for k, ms in played), [x for x in played if x[0] not in files or (x[1] or 0) <= 500])
        ck(f'{r}: no page errors', not errs, errs)
        cx.close()
    br.close()
print(f'\n{sum(R)} passed, {len(R) - sum(R)} failed')
