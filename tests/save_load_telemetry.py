"""Save/Load stage 4 · U2: research instrumentation for sessions that can be continued.

What is checked is what a researcher reads afterwards: the events of each play session, the stored session records
and their export. Everything is driven through the real page (Meet Your Crew, Continue Voyage, the boards); storage
faults are the stage 3 suite's test-only ones. Architecture cases closed here: C13, C14, C18, C19 and the telemetry
parts of C11 / C11b / C11c (their storage and interface parts are in save_load_storage and save_load_ui).

One voyage is played across three play sessions in one browser context:
  session 1  fresh start (code P21 from the address) → Day 23 bridge, the plan board opened and left, saved
  session 2  the wall clock set three hours on, Continue → the plan confirmed (C14) → 14:00 report saved → the 14:10
             decision made while every save write fails (the abandoned attempt of C18)
  session 3  Continue from the 14:00 checkpoint → the same decision made again and published (C18) → the route
             decision with the page hidden for measured stretches (C19) → the day ends

VISIBILITY IS SIMULATED: document.hidden / visibilityState are overridden and `visibilitychange` is dispatched. The
headless browser is never really put in the background; a real browser doing so is not verified here.
The wall clock of session 2 is moved by overriding Date in the page; performance.now() is not touched.
Evidence for the report (event excerpts, no real participant data) is written to tests/.out/save_load_telemetry/."""
import json, pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
_src = open(HERE / 'save_load_storage.py', encoding='utf-8').read()
exec(_src[:_src.index('\nwith sync_playwright() as p:')])          # the storage suite's helpers and, through it, the play helpers
EVID = OUT / 'save_load_telemetry'; EVID.mkdir(parents=True, exist_ok=True); EVIDENCE = {}
LATER = "(() => { const D0 = Date, off = 3 * 3600 * 1000; class D extends D0 { constructor(...a) { if (a.length) super(...a); else super(D0.now() + off); } static now() { return D0.now() + off; } } window.Date = D; })();"
VIS = """h => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (h ? 'hidden' : 'visible') }); document.dispatchEvent(new Event('visibilitychange')); return Voyage.log.session ? Voyage.log.now() : null; }"""
def hide(pg): return pg.evaluate(VIS, True)
def show(pg): return pg.evaluate(VIS, False)
def ev(pg, *types): return pg.evaluate("ts => Voyage.log.events.filter(e => !ts.length || ts.includes(e.type))", list(types))
def all_ev(pg): return pg.evaluate("Voyage.log.events")
def rec(pg): return pg.evaluate("VoyageTelemetry.record()")
def skeys(pg): return pg.evaluate("Object.keys(localStorage).filter(k => k.startsWith('voyage.session.')).sort()")
def raw(pg, k): return pg.evaluate("k => window.__raw(k)", k)
def sess(pg): return pg.evaluate("Voyage.log.session")
def stored_now(pg): pg.wait_for_timeout(1800); pg.evaluate("VoyageTelemetry.save('test')"); return raw(pg, 'voyage.session.' + sess(pg))
# A session's record is last written by its own page as it closes (pagehide). `final` reads it afterwards, from the next page.
def final(pg, session): return raw(pg, 'voyage.session.' + session)
def cont(pg, settle=900): pg.evaluate("Voyage.state.onboarding['coach:off'] = true"); pg.click('[data-sv="continue"]'); pg.wait_for_function("Voyage.state.started === true || !!Voyage.halted()", timeout=60000); pg.wait_for_timeout(settle)
def brief(e, *keys): return {k: e.get(k) for k in ('seq', 't', 'type') + keys if k in e or k in ('seq', 't', 'type')}
def prologue(pg):
    pg.wait_for_function("!!Voyage.ambient.run", timeout=30000); pg.wait_for_timeout(300); pg.click('#ambient .amb-x'); pg.wait_for_function("!Voyage.state.busy && !Voyage.ambient.run", timeout=20000); pg.wait_for_timeout(300)
    logbook(pg); pg.click('#scene-motion [data-id="humidity_strip"]'); until(pg, lambda s: s['board'] == 'plan'); pg.wait_for_timeout(500)
    pg.click('.cb-crew[data-crew="MAREK"]'); pg.click('.cb-slot[data-task="PROTECT_CARGO"][data-slot="1"]'); pg.wait_for_timeout(150); pg.click('[data-act="run"]'); pg.wait_for_timeout(400)
    pg.wait_for_function("!document.getElementById('cb-debrief').hidden", timeout=20000); pg.wait_for_timeout(600); pg.click('#cb-debrief [data-db-go]')
    until(pg, lambda s: s['scene'] == 'd22_wheelhouse_return' and not s['busy'] and s['hs'] and not s['dlg']); pg.wait_for_function("!document.querySelector('.stamp')", timeout=10000); pg.wait_for_timeout(500)
    pg.click('#scene-motion [data-id="wheelhouse_door"]'); until(pg, lambda s: s['scene'].startswith('d23')); to_bridge(pg); pg.wait_for_function("!Voyage.state.busy && !Voyage.ambient.run", timeout=30000); pg.wait_for_timeout(400)
def plan_a(pg):
    pg.click('.hs[data-id="chart_table"]'); until(pg, lambda s: s['board'] == 'plan'); pg.wait_for_timeout(500)
    for c_, tk in PLANS['A']: pg.click(f'.cb-crew[data-crew="{c_}"]'); pg.wait_for_timeout(60); pg.click(f'.cb-slot[data-task="{tk}"].can-drop:not(.is-filled) >> nth=0'); pg.wait_for_timeout(60)
    pg.click('[data-act="run"]'); pg.wait_for_timeout(250); pg.click('#cb-confirm [data-go]'); pg.wait_for_timeout(300)
COMMIT = ['run_turn', 'resolution', 'revision_decision', 'outcome', 'route_commit', 'slice_end']

with sync_playwright() as p:
    br = p.chromium.launch()
    cx = br.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce'); cx.add_init_script(FAULT); put(cx, {})
    LEGACY_KEY = 'voyage.session.vg-legacy0-0001'   # a record as an earlier build stored it: none of the U2 fields
    LEGACY = json.dumps({'schema_version': 2, 'session_id': 'vg-legacy0-0001', 'participant_id': 'P00', 'build': 'older', 'started_at': '2026-11-01T10:00:00.000Z', 'saved_at': '2026-11-01T10:20:00.000Z', 'status': 'day23_complete', 'started_via': 'normal', 'scene': 'd23_1800', 'phase': 'day23_end', 'last_seq': 2, 'event_count': 2, 'settings': {}, 'summary': {}, 'world_for_analysis': None,
                         'events': [{'t': 0, 'type': 'session_start', 'scene': None, 'lang': 'en', 'seq': 1, 'phase': 'start_screen'}, {'t': 900, 'type': 'run_turn', 'scene': 'd23_chart', 'lang': 'en', 'seq': 2, 'phase': 'planning', 'planning_ms': 800}]}, separators=(',', ':'))
    # ══ session 1 · a fresh start ══════════════════════════════════════════════════════════════════════════════
    pg = page(cx, q='?save=1&p=P21'); pg.evaluate("([k, v]) => localStorage.setItem(k, v)", [LEGACY_KEY, LEGACY])
    pre = pg.evaluate("({ session: Voyage.log.session, n: Voyage.log.events.length, p: VoyageTelemetry.participant })"); hide(pg); show(pg); pg.wait_for_timeout(100)
    ck('A1 before play there is no play session: the page loaded, the participant code came from the address (?p=P21), the page was hidden and shown: no session id, no event, no stored session record',
       pre == {'session': None, 'n': 0, 'p': 'P21'} and pg.evaluate("Voyage.log.events.length") == 0 and skeys(pg) == [LEGACY_KEY], (pre, skeys(pg)))
    pg.evaluate("Voyage.state.onboarding['coach:off'] = true"); pg.evaluate("() => { const b = document.getElementById('btn-start'); b.click(); b.click(); }"); pg.wait_for_function("!!Voyage.ambient.run", timeout=30000); pg.wait_for_timeout(300)
    e = all_ev(pg); ss = [x for x in e if x['type'] == 'session_start']; ps = [x for x in e if x['type'] == 'participant_set']; S1 = sess(pg); VID = json.loads(prod(pg)[HEAD])['voyage_id']; r = rec(pg)
    ck('A2 Meet Your Crew (pressed twice): exactly one play session: one session_start, the first event (seq 1), with formal_playtest false and the voyage_id the save coordinator created; not resumed',
       len(ss) == 1 and e[0]['type'] == 'session_start' and e[0]['seq'] == 1 and ss[0]['formal_playtest'] is False and ss[0].get('voyage_id') == VID and 'resumed' not in ss[0] and [x['seq'] for x in e] == list(range(1, len(e) + 1)), brief(ss[0], 'formal_playtest', 'voyage_id'))
    ck('A3 the participant code is tied to that session: one participant_set (P21, via before_start), after session_start and among the first events; the session record names the participant, the mode, the voyage and that it was not resumed',
       len(ps) == 1 and ps[0]['participant_id'] == 'P21' and ps[0]['via'] == 'before_start' and 1 < ps[0]['seq'] <= 4 and r['participant_id'] == 'P21' and r['formal_playtest'] is False and r['voyage_id'] == VID and r['resumed'] is False and r['schema_version'] == 2 and pg.evaluate("VoyageTelemetry.valid(VoyageTelemetry.record())"), (ps, {k: r[k] for k in ('participant_id', 'formal_playtest', 'voyage_id', 'resumed')}))
    EVIDENCE['1_fresh_ordinary_session'] = {'record': {k: r[k] for k in ('schema_version', 'session_id', 'participant_id', 'formal_playtest', 'voyage_id', 'resumed', 'status', 'started_via')}, 'first_events': [brief(x, 'formal_playtest', 'voyage_id', 'test_mode', 'participant_id', 'via') for x in e[:4]]}
    prologue(pg); settle_rest(pg)
    e = all_ev(pg); tr = [x for x in e if x['type'] == 'tutorial_run_turn']; tres = [x for x in e if x['type'] in ('tutorial_resolution', 'tutorial_outcome')]; ch = [x for x in e if x['type'] == 'choice_selected']
    ck('B1 the Guided Replay\'s commit events carry their own existing transaction ids (tutorial_run_turn: <day>:plan_commit; its settlement events: <day>:settle:<step>), and its board_ms has timing metadata: same session, nothing hidden',
       len(tr) == 1 and tr[0]['txn'].endswith(':plan_commit') and not tr[0]['txn'].startswith('d23') and tr[0]['spans_resume'] is False and tr[0]['hidden_ms'] == 0 and tr[0]['board_ms'] > 0 and tres and all(':settle:' in x['txn'] and x['txn'].split(':')[0] == tr[0]['txn'].split(':')[0] for x in tres) and set(x['id'] for x in pg.evaluate("VoyageDays.ledger()")) >= {tr[0]['txn']} | {x['txn'] for x in tres}, (brief(tr[0], 'txn', 'board_ms', 'spans_resume', 'hidden_ms') if tr else None, [x['txn'] for x in tres]))
    ck('B2 every dialogue choice of the session (choice_selected, decide_ms) has spans_resume false and hidden_ms 0: shown and taken in one session with the page visible', all(x['spans_resume'] is False and x['hidden_ms'] == 0 and x['decide_ms'] >= 0 for x in ch), [brief(x, 'decide_ms', 'spans_resume', 'hidden_ms') for x in ch][:3])
    # the plan board is opened, a draft is made, and the board is left: a valid checkpoint follows at rest
    pg.click('.hs[data-id="chart_table"]'); until(pg, lambda s: s['board'] == 'plan'); pg.wait_for_timeout(500); pg.click('.cb-crew[data-crew="SAM"]'); pg.wait_for_timeout(60); pg.click('.cb-slot[data-task="HOLD2"].can-drop:not(.is-filled) >> nth=0'); pg.wait_for_timeout(700)
    drafted = [x for x in all_ev(pg) if x['seq'] > e[-1]['seq']]
    pg.click('[data-act="back"]'); to_bridge(pg); settle_rest(pg); pg.wait_for_timeout(400); K_PLAN = prod(pg); e_plan = env_of(K_PLAN); opened_at = e_plan['days']['d23']['plan']['openedAt']
    ck('B3 actions that commit nothing carry no transaction id: opening the board, choosing a crew member, placing a draft, leaving the board', drafted and not any('txn' in x for x in drafted) and not any(x['type'] in COMMIT for x in drafted), sorted(set(x['type'] for x in drafted)))
    ck('C14a session 1 leaves a save at rest in which the plan board has been opened (plan.openedAt on the voyage clock) and nothing is planned: the draft was not saved', isinstance(opened_at, int) and opened_at > 0 and e_plan['days']['d23']['committed'] is False and all(v == [] for v in e_plan['days']['d23']['assign'].values()) and e_plan['meta']['active_play_ms'] >= opened_at, (opened_at, e_plan['meta']['active_play_ms'], e_plan['days']['d23']['assign']))
    OLD1 = stored_now(pg); o1 = json.loads(OLD1); t_s1 = pg.evaluate("Voyage.log.now()"); started1 = o1['started_at']; pg.close()

    # ══ session 2 · the page was closed for three hours; Continue ══════════════════════════════════════════════
    cx.add_init_script(LATER); pg = page(cx); keys0 = skeys(pg); OLD1 = final(pg, S1); o1 = json.loads(OLD1)
    pg.click('[data-sv="new"]'); pg.wait_for_timeout(100); pg.keyboard.press('Escape'); pg.click('#start-pt-in'); pg.keyboard.press('End'); pg.keyboard.type('x'); pg.keyboard.press('Backspace'); pg.wait_for_timeout(150)
    ck('A4 showing the saved voyage, cancelling New Game and editing the participant field begin no session: no session id, no event, no new stored record', pg.evaluate("Voyage.log.session") is None and pg.evaluate("Voyage.log.events.length") == 0 and skeys(pg) == keys0 and pg.evaluate("VoyageTelemetry.participant") == 'P21', skeys(pg))
    pg.evaluate("Voyage.state.onboarding['coach:off'] = true"); pg.evaluate("() => { const b = document.querySelector('[data-sv=continue]'); b.click(); document.querySelector('[data-sv=continue]').click(); }"); pg.wait_for_function("Voyage.state.started === true", timeout=60000); pg.wait_for_timeout(900)
    e = all_ev(pg); ss = [x for x in e if x['type'] == 'session_start']; sr = [x for x in e if x['type'] == 'session_resume']; ps = [x for x in e if x['type'] == 'participant_set']; S2 = sess(pg); r = rec(pg); hours = (pg.evaluate("Date.parse(Voyage.log.export().started_at)") - pg.evaluate("s => Date.parse(s)", started1)) / 3600000
    ck('C13a Continue (pressed twice): exactly one NEW play session: a new session id, one session_start (resumed, formal_playtest false, the same voyage_id) as seq 1, one session_resume; seq and t start again',
       S2 != S1 and len(ss) == 1 and len(sr) == 1 and e[0]['type'] == 'session_start' and e[0]['seq'] == 1 and e[0]['t'] < 2000 and ss[0]['resumed'] is True and ss[0]['formal_playtest'] is False and ss[0]['voyage_id'] == VID and [x['seq'] for x in e] == list(range(1, len(e) + 1)) and ss[0]['seq'] < sr[0]['seq'], (S1, S2, brief(ss[0], 'resumed', 'voyage_id')))
    ck('C13b session_resume names what was actually restored: the voyage, the generation and checkpoint position of the save, the previous play session, the carried active play time and the real time of the save; not recovered',
       sr[0]['voyage_id'] == VID and sr[0]['generation'] == e_plan['meta']['generation'] and sr[0]['previous_session'] == S1 and sr[0]['active_play_ms'] == e_plan['meta']['active_play_ms'] and sr[0]['saved_at'] == e_plan['meta']['saved_at'] and sr[0]['recovered'] is False and sr[0]['cursor']['scene'] == e_plan['cursor']['scene'], brief(sr[0], 'voyage_id', 'generation', 'previous_session', 'active_play_ms', 'saved_at', 'recovered', 'cursor'))
    ck('C13c the participant code (the stored preference) is tied to the new session: one participant_set, via before_resume, after session_resume; the record says resumed, with the voyage; the earlier session\'s stored record is byte-identical',
       len(ps) == 1 and ps[0] == {**ps[0], 'participant_id': 'P21', 'via': 'before_resume'} and ps[0]['seq'] > sr[0]['seq'] and r['resumed'] is True and r['voyage_id'] == VID and r['participant_id'] == 'P21' and raw(pg, 'voyage.session.' + S1) == OLD1 and not any(x['type'] in COMMIT + ['tutorial_run_turn', 'scene_enter'] for x in e), (ps, raw(pg, 'voyage.session.' + S1) == OLD1))
    EVIDENCE['2_resumed_ordinary_session'] = {'record': {k: r[k] for k in ('session_id', 'participant_id', 'formal_playtest', 'voyage_id', 'resumed')}, 'events': [brief(x, 'resumed', 'formal_playtest', 'voyage_id', 'generation', 'previous_session', 'active_play_ms', 'saved_at', 'recovered', 'cursor', 'participant_id', 'via', 'kind', 'checkpoint') for x in e if x['type'] in ('session_start', 'session_resume', 'scene_restore', 'participant_set')]}
    to_bridge(pg); settle_rest(pg)
    pg.click('.hs[data-id="chart_table"]'); until(pg, lambda s: s['board'] == 'plan'); pg.wait_for_timeout(500); filled = pg.evaluate("document.querySelectorAll('.cb-slot.is-filled').length"); pg.click('[data-act="back"]'); to_bridge(pg)
    base2 = pg.evaluate("Voyage.voyageNow() - Voyage.log.now()"); plan_a(pg); pg.wait_for_timeout(300); rt = ev(pg, 'run_turn')[0]; t_now = pg.evaluate("Voyage.log.now()")
    ck('C14b the plan is confirmed in session 2. planning_ms keeps its meaning: voyage clock from the plan board\'s first opening (in session 1, as saved) to the commit; the three hours with the page closed are not in it',
       hours > 2.9 and base2 == e_plan['meta']['active_play_ms'] and filled == 0 and abs(rt['planning_ms'] - (base2 + rt['t'] - opened_at)) <= 60 and rt['planning_ms'] < (e_plan['meta']['active_play_ms'] - opened_at) + t_now + 100 and rt['planning_ms'] < 30 * 60 * 1000, (round(hours, 2), rt['planning_ms'], base2, opened_at, rt['t']))
    ck('C14c that run_turn says so: txn d23:plan_commit, spans_resume true (the interval began before this session), and hidden_ms null, not 0: session 1\'s hidden intervals are not available to this session', rt['txn'] == 'd23:plan_commit' and rt['spans_resume'] is True and rt['hidden_ms'] is None and 'hidden_ms' in rt, brief(rt, 'txn', 'planning_ms', 'spans_resume', 'hidden_ms'))
    snap_saved = pg.evaluate("JSON.stringify(Object.keys(VoyageDays.serialize().days.d23.plan.snapshot).sort())")
    ck('C14d the metadata is on the event copy only: the plan snapshot kept in the game state has no txn, spans_resume or hidden_ms', not any(k in json.loads(snap_saved) for k in ('txn', 'spans_resume', 'hidden_ms')), snap_saved)
    EVIDENCE['6_decision_spanning_a_resume__7_hidden_ms_null'] = {'saved_plan_openedAt_voyage_ms': opened_at, 'session2_clock_base_ms': base2, 'hours_page_closed': round(hours, 2), 'event': brief(rt, 'txn', 'planning_ms', 'spans_resume', 'hidden_ms', 'chart_time_ms')}
    report_mid(pg); pg.wait_for_function("VoyageSave.status().saved && VoyageSave.status().saved.checkpoint === 'd23_1400_report'", timeout=30000); pg.wait_for_timeout(300); K_1400 = prod(pg); G_1400 = json.loads(K_1400[HEAD])['generation']
    res = ev(pg, 'resolution')[0]
    ck('B4 the 14:00 settlement event carries d23:settle:mid', res['txn'] == 'd23:settle:mid' and res['phase'] == '14:00', brief(res, 'txn'))
    # C18, first half: the decision is made and applied in the live game, and no save of it can be written
    pg.evaluate("() => { window.__fault.set['northlight.save.A'] = { mode: 'throw', n: -1 }; window.__fault.set['northlight.save.B'] = { mode: 'throw', n: -1 }; }")
    decide(pg, True); pg.wait_for_function("VoyageSave.status().state === 'FAILED'", timeout=15000); pg.wait_for_timeout(300)
    e = all_ev(pg); rd = [x for x in e if x['type'] == 'revision_decision']; dc = [x for x in e if x['type'] == 'decision_context_snapshot']; pubs = [x for x in e if x['type'] == 'save_published']; led = [x['id'] for x in pg.evaluate("VoyageDays.ledger()")]
    ck('C18a the 14:10 decision is made in session 2: revision_decision with txn d23:revision:1410, its context snapshot with the SAME txn and the same timing metadata; begun and finished in this session: spans_resume false, hidden_ms 0',
       len(rd) == 1 and len(dc) == 1 and rd[0]['txn'] == 'd23:revision:1410' and dc[0]['txn'] == rd[0]['txn'] and dc[0]['outcome'] != 'not_offered' and (rd[0]['spans_resume'], rd[0]['hidden_ms']) == (False, 0) == (dc[0]['spans_resume'], dc[0]['hidden_ms']) and rd[0]['decide_ms'] == dc[0]['decide_ms'] > 0, (brief(rd[0], 'txn', 'decide_ms', 'spans_resume', 'hidden_ms'), brief(dc[0], 'txn', 'outcome')))
    ck('C18b … it is in the live game\'s ledger, and it was NOT published: every save write failed, the last save_published of the session is the 14:00 checkpoint and none lists this transaction; storage still holds that checkpoint',
       'd23:revision:1410' in led and pubs and pubs[-1]['generation'] == G_1400 and pubs[-1]['seq'] < rd[0]['seq'] and not any('d23:revision:1410' in (x.get('txns') or []) for x in pubs) and prod(pg) == K_1400 and 'durable' not in rd[0], (pubs[-1]['generation'], pubs[-1].get('txns'), led))
    OLD2 = stored_now(pg); o2 = json.loads(OLD2); pg.close()
    ck('C18c the session log of session 2 was stored by the ordinary research path and holds the decision event', [x['txn'] for x in o2['events'] if x['type'] == 'revision_decision'] == ['d23:revision:1410'] and o2['session_id'] == S2 and o2['voyage_id'] == VID, o2['event_count'])

    # ══ session 3 · Continue from the earlier checkpoint; decide again ══════════════════════════════════════════
    pg = page(cx); OLD2 = final(pg, S2); o2 = json.loads(OLD2); cont(pg, 1200); e = all_ev(pg); sr = [x for x in e if x['type'] == 'session_resume'][0]; S3 = sess(pg)
    ck('C18d a new page continues from the 14:00 checkpoint, the generation actually restored (session_resume: that generation, that checkpoint, previous session = session 2); nothing was decided by the restore: no decision, settlement or commit event',
       sr['generation'] == G_1400 and sr['cursor']['checkpoint'] == 'd23_1400_report' and sr['previous_session'] == S2 and sr['voyage_id'] == VID and not any(x['type'] in COMMIT + ['decision_context_snapshot'] for x in e) and 'd23:revision:1410' not in [x['id'] for x in pg.evaluate("VoyageDays.ledger()")], brief(sr, 'generation', 'cursor', 'previous_session'))
    report_mid(pg); decide(pg, True); pg.wait_for_function("VoyageSave.status().saved && VoyageSave.status().saved.checkpoint === 'd23_1410_decided'", timeout=30000); pg.wait_for_timeout(300)
    e = all_ev(pg); rd3 = [x for x in e if x['type'] == 'revision_decision']; pub = [x for x in e if x['type'] == 'save_published' and 'd23:revision:1410' in (x.get('txns') or [])]; led = [x['id'] for x in pg.evaluate("VoyageDays.ledger()")]; e3 = env_of(prod(pg))
    ck('C18e the same decision opportunity is met again and committed: one revision_decision in session 3 with the SAME txn for the same voyage; this time a save_published lists the transaction, after the decision event',
       len(rd3) == 1 and rd3[0]['txn'] == 'd23:revision:1410' and len(pub) == 1 and pub[0]['seq'] > rd3[0]['seq'] and pub[0]['voyage_id'] == VID and pub[0]['generation'] > G_1400 and (rd3[0]['spans_resume'], rd3[0]['hidden_ms']) == (False, 0), (brief(rd3[0], 'txn', 'spans_resume', 'hidden_ms'), brief(pub[0], 'generation', 'txns')))
    ck('C18f the retained game holds the transaction ONCE (ledger of the live game and of the published save); the earlier session\'s stored log still has its own decision event and is byte-identical; nothing was deleted or merged',
       led.count('d23:revision:1410') == 1 and [t['id'] for t in e3['transactions']].count('d23:revision:1410') == 1 and raw(pg, 'voyage.session.' + S2) == OLD2 and raw(pg, 'voyage.session.' + S1) == OLD1 and len(e3['days']['d23']['changes']) == 1, led)
    last_pub2 = [x for x in o2['events'] if x['type'] == 'save_published'][-1]; d2 = [x for x in o2['events'] if x['type'] == 'revision_decision'][0]
    ck('C18g the evidence tells the two attempts apart without replaying anything: in session 2 the decision comes after that session\'s last save_published (generation g) and session 3 resumed from g: abandoned; in session 3 a later save_published contains the txn: retained',
       d2['seq'] > last_pub2['seq'] and last_pub2['generation'] == sr['generation'] == G_1400 and pub[0]['generation'] > sr['generation'], (last_pub2['generation'], d2['seq'], sr['generation'], pub[0]['generation']))
    EVIDENCE['4_same_transaction_in_two_sessions'] = {'voyage_id': VID, 'session_2_abandoned': {'session_id': S2, 'last_save_published': brief(last_pub2, 'generation', 'txns'), 'decision': brief(d2, 'txn', 'decide_ms', 'spans_resume', 'hidden_ms')},
                                                    'session_3_retained': {'session_id': S3, 'session_resume': brief(sr, 'generation', 'previous_session', 'cursor'), 'decision': brief(rd3[0], 'txn', 'decide_ms', 'spans_resume', 'hidden_ms'), 'save_published': brief(pub[0], 'generation', 'txns')}, 'ledger_count_of_txn': led.count('d23:revision:1410')}
    # ── C19 · the route decision with the page hidden for measured stretches (simulated visibility) ──
    until(pg, lambda s: s['board'] == 'report_end'); pg.wait_for_timeout(600); out = ev(pg, 'outcome')[0]
    g_before = status(pg)['generation']; h0 = hide(pg); pg.evaluate(VIS, True); pg.wait_for_timeout(260); s0 = show(pg); pg.evaluate(VIS, False); pg.wait_for_timeout(150)   # hidden and shown BEFORE the decision opens (each notified twice)
    h1 = hide(pg); pg.wait_for_timeout(120); pg.evaluate("document.querySelector('#cb [data-act=\"continue\"]').click()"); until(pg, lambda s: s['board'] == 'route'); pg.wait_for_timeout(350); s1 = show(pg)   # the route board opens while hidden: partial overlap
    pg.wait_for_timeout(300); h2 = hide(pg); pg.wait_for_timeout(420); s2 = show(pg); pg.wait_for_timeout(250)                                                                # one whole interval inside
    pg.click('button[data-route="SHERRARD_SOUND"]'); pg.wait_for_timeout(200); pg.click('[data-act="route_commit"]'); pg.wait_for_timeout(300); h3 = hide(pg); pg.wait_for_timeout(310)   # hidden again, and still hidden at the commit
    pg.evaluate("document.querySelector('#cb-confirm [data-go]').click()"); pg.wait_for_timeout(300); rc = ev(pg, 'route_commit')[0]; s3 = show(pg); pg.wait_for_timeout(200)
    vis = ev(pg, 'page_hidden', 'page_visible'); kinds = [x['type'] for x in vis]; start = rc['t'] - rc['decide_ms']
    expect = (s1 - max(h1, start)) + (s2 - h2) + (rc['t'] - h3)
    ck('C19a page_hidden and page_visible are logged in pairs on the session clock, once per real change (a repeated notification adds nothing): four hidden intervals, each page_visible later than its page_hidden and carrying the length of its interval',
       kinds == ['page_hidden', 'page_visible'] * 4 and all(vis[i]['t'] <= vis[i + 1]['t'] for i in range(7)) and all(abs(vis[i + 1]['interval_ms'] - (vis[i + 1]['t'] - vis[i]['t'])) <= 3 for i in range(0, 8, 2)) and [abs(vis[i]['t'] - v) <= 3 for i, v in enumerate([h0, s0, h1, s1, h2, s2, h3, s3])] == [True] * 8, [(x['type'], x['t'], x.get('interval_ms')) for x in vis])
    ck('C19b route_commit: hidden_ms is the hidden time INSIDE its decision window: the part of the interval that was already open when the board opened, the whole interval in the middle, and the one still open at the commit; the interval before the board opened is not in it; no interval is counted twice',
       rc['txn'] == 'd23:route_commit' and rc['spans_resume'] is False and abs(rc['hidden_ms'] - expect) <= 25 and h1 < start < s1 and rc['hidden_ms'] < (s0 - h0) + (s1 - h1) + (s2 - h2) + (rc['t'] - h3) - 50 and 0 <= rc['hidden_ms'] <= rc['decide_ms'], (rc['hidden_ms'], round(expect), rc['decide_ms'], round(start), [h0, s0, h1, s1, h2, s2, h3]))
    ck('C19c decide_ms keeps its meaning (the route board\'s opening to the commit, page open, hidden time included): it is longer than the hidden time and matches the events around it; the existing session_checkpoint marker with reason page_hidden is still written exactly as before, at every hidden notification (five: the four hidings and the one repeated notification), while page_hidden itself is logged four times',
       rc['decide_ms'] > rc['hidden_ms'] and h1 < rc['t'] - rc['decide_ms'] < s1 and len([x for x in ev(pg, 'session_checkpoint') if x['reason'] == 'page_hidden']) == 5 and raw(pg, 'voyage.session.' + S3) is not None, (rc['decide_ms'], rc['hidden_ms'], [x['reason'] for x in ev(pg, 'session_checkpoint')]))
    ck('C19d the visibility events committed nothing and published nothing by themselves: no transaction, no decision; the generation moved only with the game\'s own checkpoints (the route commit)', not any('txn' in x for x in vis) and status(pg)['generation'] >= g_before and all(x.get('saved_by') in ('auto', 'manual') for x in ev(pg, 'save_published')) and [t for t in [x['id'] for x in pg.evaluate("VoyageDays.ledger()")] if 'hidden' in t or 'visible' in t] == [], status(pg)['generation'] - g_before)
    EVIDENCE['5_same_session_decision_with_hidden_interval'] = {'visibility_events_SIMULATED': [brief(x, 'interval_ms') for x in vis], 'decision_window_start_t': round(start), 'event': brief(rc, 'txn', 'decide_ms', 'spans_resume', 'hidden_ms'), 'expected_overlap_ms': round(expect)}
    ck('B5 the 17:30 settlement event (outcome) carries d23:settle:end', out['txn'] == 'd23:settle:end' and out['phase'] == '17:30', brief(out, 'txn'))
    to_end_card(pg); pg.wait_for_timeout(900); se = ev(pg, 'slice_end')[0]; runs = pg.evaluate(RUNS_JS); run = json.loads(raw(pg, runs[0])) if runs else {}
    ck('B6 slice_end carries d23:end; the Day 23 run record itself (its own store) has exactly its earlier fields: no txn, written once', se['txn'] == 'd23:end' and len(runs) == 1 and 'txn' not in run and 'spans_resume' not in run and run.get('run_id') == S3 and run.get('voyage_id') == VID, (brief(se, 'txn'), sorted(run.keys())[:6]))
    e = all_ev(pg); mapping = {t: sorted(set(x.get('txn') for x in e if x['type'] == t)) for t in COMMIT}
    ck('B7 session 3, the whole mapping: each commit event has exactly its own existing ledger id, every such id is in the game\'s ledger, and no other event of the session carries a txn except the refusals and the save events that always did',
       mapping == {'run_turn': [], 'resolution': [], 'revision_decision': ['d23:revision:1410'], 'outcome': ['d23:settle:end'], 'route_commit': ['d23:route_commit'], 'slice_end': ['d23:end']} and set(x['type'] for x in e if 'txn' in x) <= set(COMMIT) | {'decision_context_snapshot', 'transaction_refused'} and {'d23:plan_commit', 'd23:settle:mid', 'd23:revision:1410', 'd23:settle:end', 'd23:route_commit', 'd23:end'} <= set(x['id'] for x in pg.evaluate("VoyageDays.ledger()")), mapping)
    ck('A5 session 3 after Continue: later decisions that began and ended in it are not flagged: every timed event has spans_resume false', all(x['spans_resume'] is False for x in e if 'spans_resume' in x) and len([x for x in e if 'spans_resume' in x]) >= 3, [(x['type'], x['spans_resume'], x['hidden_ms']) for x in e if 'spans_resume' in x])
    K_END = prod(pg); stored_now(pg); pg.close()

    # ══ restores that fail ═════════════════════════════════════════════════════════════════════════════════════
    pg = page(cx); OLD3 = final(pg, S3); pg.evaluate("() => { document.getElementById('cb-recap').remove(); }"); keys0 = skeys(pg)
    with pg.expect_navigation(timeout=30000): pg.click('[data-sv="continue"]')
    pg.wait_for_timeout(900); new = [k for k in skeys(pg) if k not in keys0]; lf = json.loads(raw(pg, new[0])) if new else {'events': []}; ty = [x['type'] for x in lf['events']]
    ck('A6 a restore that fails late (after its session began): that session\'s stored log says so: session_start (resumed), session_resume, then session_resume_failed with the reason; it is not left looking like a completed restoration; the page is back at the start card with no session',
       len(new) == 1 and ty[0] == 'session_start' and 'session_resume' in ty and ty.count('session_resume_failed') == 1 and [x for x in lf['events'] if x['type'] == 'session_resume_failed'][0]['reason'].startswith('SCENE_REFUSED') and lf['resumed'] is True and pg.evaluate("Voyage.log.session") is None and boot(pg)['reason'] == 'RESUME_REFUSED' and prod(pg) == K_END, (ty, boot(pg)['reason']))
    pg.close()
    def unledger(en): en['transactions'] = [t for t in en['transactions'] if t['id'] != 'd23:plan_commit']
    cx2 = br.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce'); cx2.add_init_script(FAULT); put(cx2, seal(K_1400, 'northlight.save.' + json.loads(K_1400[HEAD])['current'], unledger)); pg = page(cx2)
    with pg.expect_navigation(timeout=30000): pg.click('[data-sv="continue"]')
    pg.wait_for_timeout(700)
    ck('A7 a restore refused BEFORE a session begins (the record fails validation at Continue): no play session was created: no stored session record at all, no session id; the page reports the refused save', skeys(pg) == [] and pg.evaluate("Voyage.log.session") is None and boot(pg)['reason'] == 'RESUME_REFUSED', (skeys(pg), boot(pg)['reason']))
    cx2.close()
    cur = 'northlight.save.' + json.loads(K_1400[HEAD])['current']; oth = B_ if cur == A else A; e_old = env_of(K_1400, oth)
    cx2 = br.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce'); cx2.add_init_script(FAULT); put(cx2, {**K_1400, cur: K_1400[cur][:-40]}); pg = page(cx2); cont(pg, 1000); sr = ev(pg, 'session_resume')[0]
    ck('A8 the published generation is damaged and the earlier one is restored: session_resume names the generation ACTUALLY restored (the earlier one, not the head\'s), its checkpoint position and its save time, and recovered true',
       sr['generation'] == e_old['meta']['generation'] == G_1400 - 1 and json.loads(K_1400[HEAD])['generation'] == G_1400 and sr['recovered'] is True and sr['saved_at'] == e_old['meta']['saved_at'] and sr['active_play_ms'] == e_old['meta']['active_play_ms'] and sr['cursor']['scene'] == e_old['cursor']['scene'], brief(sr, 'generation', 'recovered', 'saved_at', 'cursor'))
    # the session log cannot be stored: play and the player's save go on
    cx2.close(); cx2 = br.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce'); cx2.add_init_script(FAULT); put(cx2, K_PLAN); pg = page(cx2); cont(pg, 900)
    pg.evaluate("() => { window.__fault.set['voyage.session.' + Voyage.log.session] = { mode: 'throw', n: -1 }; }"); to_bridge(pg); settle_rest(pg); g0 = status(pg)['generation']; take(pg, 'night_log'); settle_rest(pg); pg.wait_for_timeout(1900); s = status(pg)
    ck('E1 the session log cannot be written to its store: the telemetry module reports the failure, the game goes on, and the player\'s save is published as usual (a new generation, state SAVED); the log is still complete in memory for export',
       pg.evaluate("VoyageTelemetry.failed") is True and raw(pg, 'voyage.session.' + sess(pg)) is None and s['state'] == 'SAVED' and s['generation'] == g0 + 1 and st(pg)['hs'] > 0 and pg.evaluate("VoyageTelemetry.valid(VoyageTelemetry.record())") and not pg.errs, (s['state'], s['generation'], pg.errs))
    cx2.close()

    # ══ formal timed playtest · C11, C11b, C11c (telemetry parts) ══════════════════════════════════════════════
    pg = page(cx, q='?save=1&playtest=1&p=P31&start=d23_brief'); b = boot(pg); begin(pg); pg.wait_for_function("Voyage.state.started === true", timeout=30000); to_bridge(pg); pg.wait_for_function("!Voyage.state.busy && !Voyage.ambient.run", timeout=30000); pg.wait_for_timeout(300)
    pg.click('.hs[data-id="chart_table"]'); until(pg, lambda s: s['board'] == 'plan'); pg.wait_for_timeout(300); hf = hide(pg); pg.wait_for_timeout(380); sf = show(pg); pg.wait_for_timeout(200)
    for c_, tk in PLANS['A']: pg.click(f'.cb-crew[data-crew="{c_}"]'); pg.wait_for_timeout(60); pg.click(f'.cb-slot[data-task="{tk}"].can-drop:not(.is-filled) >> nth=0'); pg.wait_for_timeout(60)
    pg.click('[data-act="run"]'); pg.wait_for_timeout(250); pg.click('#cb-confirm [data-go]'); pg.wait_for_timeout(400)
    e = all_ev(pg); ss = e[0]; rt = [x for x in e if x['type'] == 'run_turn'][0]; r = rec(pg); ps = [x for x in e if x['type'] == 'participant_set']; iof = pg.evaluate("({ r: window.__io.r.filter(k => k.startsWith('northlight.save')), w: window.__io.w.filter(k => k.startsWith('northlight.save')), x: window.__io.x.filter(k => k.startsWith('northlight.save')) })")
    ck('C11a a formal timed playtest (the boot record says FORMAL_PLAYTEST; here together with a participant code and a facilitator shortcut): session_start has formal_playtest true and no voyage_id; the session record says formal_playtest true, voyage_id null (none is invented), participant P31',
       b['saving'] == {'enabled': False, 'reason': 'FORMAL_PLAYTEST'} and ss['type'] == 'session_start' and ss['formal_playtest'] is True and 'voyage_id' not in ss and r['formal_playtest'] is True and r['voyage_id'] is None and r['participant_id'] == 'P31' and r['resumed'] is False and len(ps) == 1 and ps[0]['via'] == 'before_start', (brief(ss, 'formal_playtest'), {k: r[k] for k in ('formal_playtest', 'voyage_id', 'participant_id')}))
    ck('C11a … the same research timing is collected there: page_hidden / page_visible, and run_turn with txn d23:plan_commit, spans_resume false and hidden_ms equal to the hidden stretch; and the player\'s slot is untouched: no read, write, probe or removal, the existing save byte-identical',
       [x['type'] for x in e if x['type'] in ('page_hidden', 'page_visible')] == ['page_hidden', 'page_visible'] and rt['txn'] == 'd23:plan_commit' and rt['spans_resume'] is False and abs(rt['hidden_ms'] - (sf - hf)) <= 5 and rt['planning_ms'] > rt['hidden_ms'] and iof == {'r': [], 'w': [], 'x': []} and prod(pg) == K_END, (brief(rt, 'txn', 'planning_ms', 'spans_resume', 'hidden_ms'), sf - hf, iof))
    EVIDENCE['3_formal_timed_playtest_session'] = {'record': {k: r[k] for k in ('session_id', 'participant_id', 'formal_playtest', 'voyage_id', 'resumed', 'started_via')}, 'events': [brief(x, 'formal_playtest', 'participant_id', 'via', 'interval_ms', 'txn', 'planning_ms', 'spans_resume', 'hidden_ms') for x in e if x['type'] in ('session_start', 'participant_set', 'page_hidden', 'page_visible', 'run_turn')]}
    FKEY = 'voyage.session.' + sess(pg); stored_now(pg); pg.close()
    pg = page(cx, q='?save=1&p=P31&start=d23_brief'); b = boot(pg); begin(pg); pg.wait_for_function("Voyage.state.started === true", timeout=30000); s1 = ev(pg, 'session_start')[0]
    # in the same session: a plan after which no 14:10 revision is offered
    to_bridge(pg); pg.wait_for_function("!Voyage.state.busy && !Voyage.ambient.run", timeout=30000); pg.wait_for_timeout(300); pg.click('.hs[data-id="chart_table"]'); until(pg, lambda s: s['board'] == 'plan'); pg.wait_for_timeout(400)
    for c_, tk in PLANS['TEAM']: pg.click(f'.cb-crew[data-crew="{c_}"]'); pg.wait_for_timeout(60); pg.click(f'.cb-slot[data-task="{tk}"].can-drop:not(.is-filled) >> nth=0'); pg.wait_for_timeout(60)
    pg.click('[data-act="run"]'); pg.wait_for_timeout(250)
    if st(pg)['sheet']: pg.click('#cb-confirm [data-go]')
    report_mid(pg); decide(pg, True); pg.wait_for_timeout(400); e = all_ev(pg); no = [x for x in e if x['type'] == 'revision_not_offered' or (x['type'] == 'decision_context_snapshot' and x.get('outcome') == 'not_offered')]
    ck('B8 a 14:10 revision that is NOT offered fabricates no commitment: revision_not_offered and its context snapshot carry no txn; they name the settlement that decided it (settlement_txn d23:settle:mid); there is no revision_decision and d23:revision:1410 is not in the ledger',
       [x['type'] for x in no] == ['revision_not_offered', 'decision_context_snapshot'] and not any('txn' in x for x in no) and all(x['settlement_txn'] == 'd23:settle:mid' for x in no) and not [x for x in e if x['type'] == 'revision_decision'] and 'd23:revision:1410' not in [x['id'] for x in pg.evaluate("VoyageDays.ledger()")] and not any('hidden_ms' in x or 'spans_resume' in x for x in no), [(x['type'], x.get('txn'), x.get('settlement_txn')) for x in no])
    pg.close()
    ck('C11 a facilitator shortcut with a participant code, formal mode off (and the same tab storage as the formal run before it, whose flag belonged to that tab): formal_playtest false: neither the code nor the shortcut makes a session formal', b['saving']['reason'] == 'FACILITATOR_START' and s1['formal_playtest'] is False, (b['saving'], s1['formal_playtest']))
    pg = page(cx, q=''); settings_open = pg.evaluate("() => { Voyage.settings.testMode = true; return Voyage.settings.testMode; }"); pg.evaluate("Voyage.state.onboarding['coach:off'] = true"); hide(pg); pg.evaluate("document.getElementById('btn-start').click()"); pg.wait_for_function("Voyage.state.started === true", timeout=30000); pg.wait_for_timeout(450); s2 = ev(pg, 'session_start')[0]; tv = show(pg); v = ev(pg, 'page_hidden', 'page_visible'); hide(pg); pg.wait_for_timeout(150); S5 = sess(pg); pg.close()
    ck('D1 a session that starts while the page is already hidden: page_hidden is logged at the start of the session (at_session_start), not carried from before it, and the interval runs from the session\'s own start: page_visible reports its length on the session clock',
       [x['type'] for x in v] == ['page_hidden', 'page_visible'] and v[0].get('at_session_start') is True and v[0]['seq'] > s2['seq'] and v[0]['t'] < 200 and abs(v[1]['interval_ms'] - tv) <= 3 and v[1]['t'] == tv, [(x['type'], x['t'], x.get('interval_ms'), x.get('at_session_start')) for x in v])
    pg = page(cx, q=''); closed = json.loads(final(pg, S5)); ty = [x['type'] for x in closed['events'] if x['type'] in ('page_hidden', 'page_visible')]; pg.evaluate("Voyage.state.onboarding['coach:off'] = true"); pg.click('#btn-start'); pg.wait_for_function("Voyage.state.started === true", timeout=30000); pg.wait_for_timeout(200); v6 = ev(pg, 'page_hidden', 'page_visible'); pg.close()
    ck('D2 a page closed while hidden: its stored session ends with an open page_hidden (no page_visible is invented); the next session starts with no hidden interval of its own: nothing is carried over and the time between the pages is neither hidden nor play time', ty == ['page_hidden', 'page_visible', 'page_hidden'] and v6 == [], (ty, v6))
    ck('C11 legacy test mode on, formal mode off: session_start has test_mode true and formal_playtest false', s2['test_mode'] is True and s2['formal_playtest'] is False and 'voyage_id' not in s2, brief(s2, 'test_mode', 'formal_playtest'))
    pg = page(cx, q='?save=1&p=P31'); b = boot(pg); c = pg.evaluate("[...document.querySelectorAll('.sv-actions button')].map(b => b.dataset.sv)")
    ck('C11b / C11c a participant code left in storage and formal mode off, in a tab opened normally after the formal one: Continue is offered (the code disables nothing) and the page is not formal', b['mode'] == 'resume' and b['saving']['enabled'] and c == ['continue', 'new'], (b['saving'], c))
    # ══ export ═════════════════════════════════════════════════════════════════════════════════════════════════
    cont(pg, 1200); allx = pg.evaluate("VoyageTelemetry.exportAll()"); by = {s_['session_id']: s_ for s_ in allx['sessions']}; leg = by.get('vg-legacy0-0001', {})
    ck('E2 Download all: the older record, the three sessions of the voyage, the formal session and the live one are all in one export, schema_version 2; every new record passes the existing validity check and has formal_playtest, voyage_id and resumed',
       allx['schema_version'] == 2 and {'vg-legacy0-0001', S1, S2, S3, FKEY[len('voyage.session.'):], sess(pg)} <= set(by) and all(pg.evaluate("r => VoyageTelemetry.valid(r)", by[k]) for k in (S1, S2, S3, sess(pg))) and [(by[k]['formal_playtest'], by[k]['voyage_id'] == VID, by[k]['resumed']) for k in (S1, S2, S3)] == [(False, True, False), (False, True, True), (False, True, True)] and by[FKEY[len('voyage.session.'):]]['formal_playtest'] is True, sorted(by))
    ck('E3 the older record is exported as it is and stays as it was stored: byte-identical in storage, and the fields it never had are still missing (unknown), not filled in as false or 0', raw(pg, LEGACY_KEY) == LEGACY and not any(k in leg for k in ('formal_playtest', 'voyage_id', 'resumed')) and 'hidden_ms' not in leg['events'][1] and 'txn' not in leg['events'][1] and leg['events'][1]['planning_ms'] == 800, sorted(leg.keys()))
    ck('E4 the stored records of the three earlier sessions are byte-identical after everything that followed (two more continuations, a failed restore, a formal session, an export)', raw(pg, 'voyage.session.' + S1) == OLD1 and raw(pg, 'voyage.session.' + S2) == OLD2 and raw(pg, 'voyage.session.' + S3) == OLD3, None)
    old_fields = {'schema_version', 'session_id', 'participant_id', 'build', 'started_at', 'saved_at', 'status', 'started_via', 'scene', 'phase', 'last_seq', 'event_count', 'settings', 'summary', 'world_for_analysis', 'events'}
    ck('E5 nothing was renamed or removed: a new record has every field an older one has, plus the three new ones; the existing duration fields are all still on their events', old_fields <= set(by[S3]) and set(by[S3]) - old_fields == {'formal_playtest', 'voyage_id', 'resumed'} and all(k in rc for k in ('decide_ms', 'selections', 'route_id')) and all(k in rt for k in ('planning_ms', 'assignments')), sorted(set(by[S3]) - old_fields))
    (EVID / 'evidence.json').write_text(json.dumps(EVIDENCE, indent=1, ensure_ascii=False), encoding='utf-8')
    br.close()

print(f'\n{sum(R)} passed, {len(R) - sum(R)} failed')
