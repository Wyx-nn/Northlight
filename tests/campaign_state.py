import pathlib, json
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
exec(open(HERE / '_helpers.py').read())
R = []
# Canonical Campaign State, Phase 1: the Day 23 adapter restates what Day 23 settled and changes nothing.
# Each scenario plays Day 23 through the real board, then compares the source state with the normalized snapshot
# at 14:00 and at 17:30.

SRC = """(() => { const D = VoyageDays.S.d23; return JSON.parse(JSON.stringify({ cargo: D.cargo, status: D.status, assign: D.assign, dispatched: D.dispatched, results: D.results,
  commitments: D.commitments, hidden: D.hidden, knowledge: D.knowledge, rev: D.revisionDecision, planned: (D.plan.snapshot || {}).assignments || null,
  reassignment_used: !!Voyage.persistent.reassignment_used, cards: VoyageCards.snapshot().filter(c => c.obtained_ms != null).map(c => c.id).sort() })); })()"""
SNAP = "VoyageCampaign.serialize(VoyageCampaign.snapshotNow())"
# Calling the adapter must leave the game exactly as it was: state, persistent values, log, storage, page.
PURE = """(() => { const fp = () => JSON.stringify([VoyageDays.S.d23, Voyage.persistent, Voyage.state.flags, Voyage.log.events.length, Object.keys(localStorage).sort().map(k => [k, localStorage.getItem(k).length]), document.body.innerHTML.length]);
  const a = fp(); const s1 = VoyageCampaign.snapshotNow(), s2 = VoyageCampaign.snapshotNow(); const b = fp();
  const ser = VoyageCampaign.serialize(s1), round = JSON.parse(JSON.stringify(ser)); const v = VoyageCampaign.validate(round);
  // the same source with the hidden world swapped: everything outside `world` must be identical
  const D2 = JSON.parse(JSON.stringify(VoyageDays.S.d23)); D2.hidden.hold2 = D2.hidden.hold2 === 'LATENT_SLACK' ? 'NOMINAL_TENSION' : 'LATENT_SLACK';
  const swapped = VoyageCampaign.fromDay23({ day: D2, def: VoyageDays.DAYS.d23, persistent: Voyage.persistent, meta: VOYAGE_CONTENT.meta });
  const strip = o => { const c = JSON.parse(JSON.stringify(o)); delete c.world; return JSON.stringify(c); };
  return { untouched: a === b, same: JSON.stringify(s1) === JSON.stringify(s2), ok: v.ok, errors: v.errors, hiddenFree: strip(s1) === strip(swapped), worldCopied: s1.world.hidden.hold2 === VoyageDays.S.d23.hidden.hold2,
    leak: strip(s1).includes('LATENT_SLACK') || strip(s1).includes('NOMINAL_TENSION'), safe: /safe/i.test(strip(s1)) }; })()"""

def play(br, plan, world, accept=None, lang='en'):
    cx = br.new_context(viewport={'width': 1440, 'height': 900}); pg = cx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script("try { localStorage.setItem('voyage.d23.world', JSON.stringify({ mode: 'fixed', seed: '12345', hold2: '%s' })); } catch (e) {}" % world)
    pg.goto(URL + '?start=d23_brief#' + lang); pg.wait_for_timeout(400); pg.evaluate("Voyage.state.onboarding['coach:off'] = true"); pg.click('#start button')
    until(pg, lambda s: s['scene'] == 'd23_bridge' and not s['busy'] and s['hs'] and not s['dlg'])
    pg.click('.hs[data-id="chart_table"]'); until(pg, lambda s: s['board'] == 'plan'); pg.wait_for_timeout(500)
    o = {'plan0': pg.evaluate(SNAP)}
    for c, tk in plan:
        pg.click(f'.cb-crew[data-crew="{c}"]'); pg.wait_for_timeout(60); pg.click(f'.cb-slot[data-task="{tk}"].can-drop:not(.is-filled) >> nth=0'); pg.wait_for_timeout(60)
    o['draft'] = pg.evaluate(SNAP)
    pg.click('[data-act="run"]'); pg.wait_for_timeout(200)
    if st(pg)['sheet']: pg.click('#cb-confirm [data-go]'); pg.wait_for_timeout(300)
    until(pg, lambda s: s['board'] == 'report_mid'); pg.wait_for_timeout(700)
    o['mid_src'] = pg.evaluate(SRC); o['mid'] = pg.evaluate(SNAP); o['mid_pure'] = pg.evaluate(PURE)
    pg.click('[data-act="continue"]'); pg.wait_for_timeout(300)
    s = until(pg, lambda s: s['board'] in ('revise', 'report_end'))
    o['offered'] = s['board'] == 'revise'
    if o['offered']:
        pg.wait_for_timeout(500)
        if accept:
            pg.click('.cb-crew[data-crew="MAREK"]'); pg.wait_for_timeout(120); pg.click('.cb-slot[data-task="HOLD2"].can-drop >> nth=0'); pg.wait_for_timeout(200); pg.click('[data-act="confirm"]')
        else: pg.click('[data-act="keep"]')
        pg.wait_for_timeout(300)
    until(pg, lambda s: s['board'] == 'report_end'); pg.wait_for_timeout(600)
    o['src'] = pg.evaluate(SRC); o['end'] = pg.evaluate(SNAP); o['pure'] = pg.evaluate(PURE); o['errs'] = errs
    o['commit_text'] = pg.evaluate("VOYAGE_CONTENT.days.d23.text.commit_radio")
    o['tamper'] = pg.evaluate("""(() => { const base = () => VoyageCampaign.snapshotNow(), bad = fn => { const s = base(); fn(s); return VoyageCampaign.validate(s).ok; };
      return { resolvedWithWork: bad(s => { s.cores.SEA_CHEST.resolved = true; s.cores.SEA_CHEST.stages[1].state = 'NOT_DONE'; s.cores.SEA_CHEST.remaining = ['CHECK_COOLING_FLOW']; }),
        hiddenInKnowledge: bad(s => { s.knowledge.hold2.note = s.world.hidden.hold2; }), knockingSolved: bad(s => { s.knowledge.knocking.source = 'HOLD2'; }),
        overCapacity: bad(s => { Object.values(s.crew).forEach(c => { c.days['23'].current_task = 'SEA_CHEST'; c.days['23'].qualified_for.push('SEA_CHEST'); }); }),
        unqualified: bad(s => { s.crew.CLAIRE.days['23'].current_task = 'SEA_CHEST'; }), jonas: bad(s => { s.crew.JONAS.days['23'].primary_used = true; }),
        creditedNotDone: bad(s => { const g = s.cores.HOLD2.stages.find(x => x.state !== 'DONE'); if (g) g.by = ['SAM']; else s.cores.WX_LOG.stages[0].by = ['SAM'], s.cores.WX_LOG.stages[0].state = 'NOT_DONE', s.cores.WX_LOG.remaining = ['LOG_READINGS']; }),
        declaresSafe: bad(s => { s.knowledge.hold2.cargo_safe = true; }), wrongVersion: bad(s => { s.version = 99; }), empty: VoyageCampaign.validate(null).ok }; })()""")
    cx.close(); return o

stage = lambda snap, core: {s['id']: s['state'] for s in snap['cores'][core]['stages']}
def common(tag, o):
    for ph, key in (('14:00', 'mid_pure'), ('17:30', 'pure')):
        p = o[key]
        ck(f'{tag} [{ph}] the adapter does not touch Day 23, persistent values, the log, storage or the page', p['untouched'], p)
        ck(f'{tag} [{ph}] the same snapshot twice is identical; it serializes, reloads and validates', p['same'] and p['ok'], p['errors'])
        ck(f'{tag} [{ph}] hidden world: copied into `world` only; swapping it changes nothing else; no hidden value or "safe" outside it', p['worldCopied'] and p['hiddenFree'] and not p['leak'] and not p['safe'], p)
    e, src = o['end'], o['src']
    ck(f'{tag} every reported stage keeps its task id and the board status word', all(e['cores'][t]['assignment_status'] == src['status'][t] for t in ('HOLD2', 'SEA_CHEST', 'MF_RADIO', 'WX_LOG')) and sorted(e['cores']) == ['HOLD2', 'MF_RADIO', 'SEA_CHEST', 'WX_LOG'])
    used = sorted(c for c in e['crew'] if e['crew'][c]['days']['23']['primary_used'])
    ck(f'{tag} no extra primary assignments: used today equals the game’s own list', used == sorted(src['dispatched']) and not e['crew']['JONAS']['days']['23']['primary_used'], [used, src['dispatched']])
    cur = {t: sorted(c for c in e['crew'] if e['crew'][c]['days']['23']['current_task'] == t) for t in e['cores']}
    ck(f'{tag} current assignments equal the board’s', cur == {t: sorted(src['assign'][t]) for t in cur}, [cur, src['assign']])
    ck(f'{tag} knocking report: reported, source UNKNOWN whatever Hold 2 showed', e['knowledge']['knocking'] == {'reported': True, 'source': 'UNKNOWN'} and 'KNOCKING_SOURCE' in e['knowledge']['unobserved'], e['knowledge']['knocking'])
    ck(f'{tag} reassignment allowance mirrors the game', e['shared']['reassignment']['used'] == src['reassignment_used'] and e['shared']['reassignment']['allowance'] == 1)
    ck(f'{tag} evidence provenance: every card the player holds, with where it came from', sorted(x['id'] for x in e['knowledge']['evidence']) == sorted(set(src['cards']) & set(x['id'] for x in e['knowledge']['evidence'])) and all('origin' in x for x in e['knowledge']['evidence']) and len(e['knowledge']['evidence']) > 0)
    t = o['tamper']
    ck(f'{tag} validate refuses broken states (resolved with work left, hidden value in knowledge, solved knocking, over capacity, unqualified, Jonas, credit without work, "safe", wrong version, nothing)', not any(t.values()), t)
    ck(f'{tag} no JavaScript errors', not o['errs'], o['errs'])

def hold2(tag, o, cargo, insp, loose, temp, struct, crates, resolved, basis, stages, outstanding):
    e = o['end']; h = e['knowledge']['hold2']; c = e['cores']['HOLD2']
    ck(f'{tag} source: Day 23 reports cargo state {cargo}', o['src']['cargo'] == cargo, o['src']['cargo'])
    ck(f'{tag} Hold 2 observations: inspected={insp}, looseness={loose}, temporary={temp}, structural={struct}, crates examined={crates}', [h['inspected'], h['looseness_observed'], h['temporary_securing'], h['structural_securing'], h['crates_examined']] == [insp, loose, temp, struct, crates], h)
    ck(f'{tag} Hold 2 stages {stages}', stage(e, 'HOLD2') == stages and c['remaining'] == [k for k, v in stages.items() if v == 'NOT_DONE'], stage(e, 'HOLD2'))
    ck(f'{tag} Hold 2 resolved={resolved} ({basis}); outstanding {outstanding}', c['resolved'] is resolved and c['resolution_basis'] == basis and c['outstanding'] == outstanding, [c['resolved'], c['resolution_basis'], c['outstanding']])

def seachest(tag, o, status, s1, s2, resolved, basis):
    e = o['end']; c = e['cores']['SEA_CHEST']
    ck(f'{tag} sea-chest: status {status}; filter {s1}, cooling flow {s2}; resolved={resolved}', o['src']['status']['SEA_CHEST'] == status and stage(e, 'SEA_CHEST') == {'CLEAN_FILTER': s1, 'CHECK_COOLING_FLOW': s2} and c['resolved'] is resolved and c['resolution_basis'] == basis, [o['src']['status']['SEA_CHEST'], stage(e, 'SEA_CHEST'), c['resolved'], c['resolution_basis']])

with sync_playwright() as p:
    br = p.chromium.launch()
    S, N = 'LATENT_SLACK', 'NOMINAL_TENSION'
    INS, SEC, CR = 'INSPECT_SUPPORTS', 'SECURE_SUPPORTS', 'EXAMINE_CRATES'

    # 1 · Hold 2 never inspected (and a committed check-in: Claire on the radio)
    o = play(br, [('CLAIRE', 'MF_RADIO'), ('MAREK', 'SEA_CHEST')], S); t = '1 never inspected ·'; common(t, o)
    hold2(t, o, 'UNCHANGED', False, None, 'NONE', None, None, False, 'NOT_INSPECTED', {INS: 'NOT_DONE', SEC: 'NOT_DONE', CR: 'NOT_DONE'}, ['INSPECTION'])
    ck(t + ' nothing is inferred about Hold 2 from the hidden world or from the knocking', o['src']['hidden']['hold2'] == S and o['end']['cores']['HOLD2']['observed'] == [] and {'HOLD2_SUPPORTS', 'HOLD2_CRATES'} <= set(o['end']['knowledge']['unobserved']), o['end']['cores']['HOLD2']['observed'])
    seachest(t, o, 'COMPLETED', 'DONE', 'DONE', True, 'BOTH_STAGES_DONE')
    c = o['end']['commitments']
    ck('12a Claire on the radio: one commitment, Day 24 06:30 check-in with the Northern Star, as the content words it', o['src']['commitments'] == ['commit_radio'] and len(c) == 1 and (c[0]['id'], c[0]['day'], c[0]['time'], c[0]['status'], c[0]['with']) == ('commit_radio', 24, '06:30', 'SCHEDULED', 'F/V Northern Star') and 'Day 24, 06:30 ST' in o['commit_text'] and 'Northern Star' in o['commit_text'], c)
    ck('   planning phase: nothing reported yet, nobody has used the day, draft placements are drafts', o['plan0']['source']['phase'] == 'PLANNING' and not any(x['days']['23']['primary_used'] for x in o['plan0']['crew'].values()) and o['draft']['crew']['MAREK']['days']['23']['draft_task'] == 'SEA_CHEST' and o['draft']['crew']['MAREK']['days']['23']['current_task'] is None and stage(o['draft'], 'SEA_CHEST')['CLEAN_FILTER'] == 'NOT_DONE')
    m = o['mid']
    ck('   at 14:00 the sea-chest has stage 1 only and is not yet called resolved or unresolved', stage(m, 'SEA_CHEST') == {'CLEAN_FILTER': 'DONE', 'CHECK_COOLING_FLOW': 'NOT_DONE'} and m['cores']['SEA_CHEST']['resolved'] is None and m['source']['phase'] == 'MID_14_00', m['cores']['SEA_CHEST'])

    # 2 · Sam alone, real looseness, plan kept (and no check-in: the Captain made the call)
    o = play(br, [('SAM', 'HOLD2'), ('MAREK', 'SEA_CHEST'), ('CAPTAIN', 'MF_RADIO')], S, accept=False); t = '2 Sam alone, loose, plan kept ·'; common(t, o)
    hold2(t, o, 'HAND_TIGHTENED', True, True, 'HAND_TIGHTENED', False, True, False, 'RECORD_SAYS_NOT_FULLY_SECURED', {INS: 'DONE', SEC: 'NOT_DONE', CR: 'DONE'}, ['STRUCTURAL_SECURING'])
    ck(t + ' the board says HOLD2 COMPLETED, the Core is not resolved (assignment done is not Core resolved)', o['src']['status']['HOLD2'] == 'COMPLETED' and o['end']['cores']['HOLD2']['resolved'] is False and o['end']['cores']['HOLD2']['assignment_status'] == 'COMPLETED')
    seachest('9 both stages ·', o, 'COMPLETED', 'DONE', 'DONE', True, 'BOTH_STAGES_DONE')
    ck('12b Captain on the radio: the Northern Star was reached, no appointment exists', o['src']['commitments'] == [] and o['end']['commitments'] == [] and 'REACHED_NORTHERN_STAR' in o['end']['cores']['MF_RADIO']['observed'], o['end']['commitments'])
    ck(t + ' offered and declined: allowance unused, nobody interrupted', o['offered'] and not o['end']['shared']['reassignment']['used'] and not any(x['days']['23']['interrupted_from'] or x['days']['23']['late_assignment'] for x in o['end']['crew'].values()))

    # 2b · the same, Marek moved at 14:10: interruption, allowance used, sea-chest stops after stage 1
    o = play(br, [('SAM', 'HOLD2'), ('MAREK', 'SEA_CHEST'), ('CAPTAIN', 'MF_RADIO')], S, accept=True); t = '11 reassignment (Marek moved) ·'; common(t, o)
    hold2(t, o, 'RESECURED', True, True, 'NONE', True, True, None, 'UNDETERMINED_G1', {INS: 'DONE', SEC: 'DONE', CR: 'DONE'}, [])
    ck(t + ' the earlier hand-tightening is kept as history, not lost', o['end']['knowledge']['hold2'].get('earlier') == {'at': '14:00', 'cargo_state': 'HAND_TIGHTENED', 'temporary_securing': 'HAND_TIGHTENED'} and 'EARLIER_TEMPORARY_HAND_TIGHTENED' in o['end']['cores']['HOLD2']['observed'], o['end']['knowledge']['hold2'])
    seachest('8 interrupted after stage 1 ·', o, 'INTERRUPTED', 'DONE', 'NOT_DONE', False, 'STAGES_OUTSTANDING')
    ck('8 the cleaned filter is kept; only the cooling-flow check remains', o['end']['cores']['SEA_CHEST']['remaining'] == ['CHECK_COOLING_FLOW'] and 'INTERRUPTED_AFTER_STAGE_1' in o['end']['cores']['SEA_CHEST']['observed'] and o['end']['cores']['SEA_CHEST']['stages'][0]['by'] == ['MAREK'])
    mk = o['end']['crew']['MAREK']['days']['23']
    ck(t + ' uses the cross-day allowance; Marek: confirmed SEA_CHEST, now HOLD2, interrupted from SEA_CHEST, not a late assignment', o['src']['reassignment_used'] and o['end']['shared']['reassignment']['used'] and o['end']['shared']['reassignment']['used_on_day'] == 23 and (mk['confirmed_task'], mk['current_task'], mk['interrupted_from'], mk['late_assignment']) == ('SEA_CHEST', 'HOLD2', 'SEA_CHEST', False), mk)
    ck(t + ' morale events are reported as the game applied them (Phase 3 will revisit them)', o['end']['shared']['morale']['events_applied'] == ['D23_MAREK_INTERRUPTED'], o['end']['shared']['morale'])

    # 3 · Sam + Captain, real looseness, plan kept
    o = play(br, PLANS['B'], S, accept=False); t = '3 Sam + Captain, loose ·'; common(t, o)
    hold2(t, o, 'HAND_TIGHTENED_LASHED', True, True, 'HAND_TIGHTENED_AND_LASHED', False, True, False, 'RECORD_SAYS_NOT_FULLY_SECURED', {INS: 'DONE', SEC: 'NOT_DONE', CR: 'DONE'}, ['STRUCTURAL_SECURING'])
    ck(t + ' the lashing is temporary work, not structural securing', o['end']['cores']['HOLD2']['stages'][1]['by'] == [] and 'TEMPORARY_HAND_TIGHTENED_AND_LASHED' in o['end']['cores']['HOLD2']['observed'] and sorted(o['end']['cores']['HOLD2']['stages'][0]['by']) == ['CAPTAIN', 'SAM'])

    # 4 · Marek alone: structural work done, crates not examined
    o = play(br, [('MAREK', 'HOLD2'), ('CLAIRE', 'MF_RADIO')], S); t = '4 Marek alone, loose ·'; common(t, o)
    hold2(t, o, 'FITTINGS_RESECURED', True, True, 'NONE', True, False, None, 'UNDETERMINED_G1', {INS: 'DONE', SEC: 'DONE', CR: 'NOT_DONE'}, ['CRATES_NOT_EXAMINED'])
    ck(t + ' the crates stay unexamined and unobserved; nothing says they are fine', o['end']['cores']['HOLD2']['remaining'] == [CR] and 'HOLD2_CRATES' in o['end']['knowledge']['unobserved'] and 'CRATES_NOT_EXAMINED' in o['end']['cores']['HOLD2']['observed'])
    seachest('7 never started ·', o, 'PENDING', 'NOT_DONE', 'NOT_DONE', False, 'STAGES_OUTSTANDING')
    ck('7 no sea-chest work is credited to anyone', all(s['by'] == [] for s in o['end']['cores']['SEA_CHEST']['stages']) and o['end']['cores']['SEA_CHEST']['outstanding'] == ['FILTER_NOT_CLEANED', 'COOLING_FLOW_NOT_CHECKED'])
    o = play(br, [('MAREK', 'HOLD2'), ('CLAIRE', 'MF_RADIO')], N); t = '4n Marek alone, nothing loose ·'; common(t, o)
    hold2(t, o, 'CHECKED_FITTINGS', True, False, 'NONE', None, False, None, 'UNDETERMINED_G1', {INS: 'DONE', SEC: 'NOT_APPLICABLE', CR: 'NOT_DONE'}, ['CRATES_NOT_EXAMINED'])

    # 5 · Sam + Marek together
    o = play(br, PLANS['TEAM'], S); t = '5 Sam + Marek, loose ·'; common(t, o)
    hold2(t, o, 'RESECURED', True, True, 'NONE', True, True, None, 'UNDETERMINED_G1', {INS: 'DONE', SEC: 'DONE', CR: 'DONE'}, [])
    ck(t + ' secured is recorded as work done; the Core is not declared resolved and the cargo is not declared safe', o['end']['cores']['HOLD2']['resolved'] is None and 'HOLD2_INSTRUMENT_CONDITION' in o['end']['knowledge']['unobserved'] and 'earlier' not in o['end']['knowledge']['hold2'])

    # 6 · nominal world, Sam alone
    o = play(br, [('SAM', 'HOLD2'), ('MAREK', 'SEA_CHEST'), ('CLAIRE', 'MF_RADIO')], N); t = '6 nominal world, Sam alone ·'; common(t, o)
    hold2(t, o, 'CHECKED', True, False, 'NONE', None, True, None, 'UNDETERMINED_G1', {INS: 'DONE', SEC: 'NOT_APPLICABLE', CR: 'DONE'}, [])
    ck(t + ' no looseness observed is not turned into "no problem" or into damage; no revision was offered', not o['offered'] and o['end']['cores']['HOLD2']['observed'] == ['NO_LOOSENESS_OBSERVED', 'CRATES_EXAMINED'] and o['src']['hidden']['hold2'] == N)

    # 10 · late assignment: Marek had no task, sent to Hold 2 at 14:10; the allowance is not used
    o = play(br, PLANS['C'], S, accept=True); t = '10 late assignment ·'; common(t, o)
    mk = o['end']['crew']['MAREK']['days']['23']
    ck(t + ' Marek: no confirmed task, now HOLD2, late assignment, nothing interrupted; allowance still unused', o['offered'] and (mk['confirmed_task'], mk['current_task'], mk['interrupted_from'], mk['late_assignment'], mk['primary_used']) == (None, 'HOLD2', None, True, True) and not o['src']['reassignment_used'] and not o['end']['shared']['reassignment']['used'] and o['end']['shared']['reassignment']['used_on_day'] is None, mk)
    hold2(t, o, 'RESECURED', True, True, 'NONE', True, True, None, 'UNDETERMINED_G1', {INS: 'DONE', SEC: 'DONE', CR: 'DONE'}, [])
    seachest(t, o, 'PENDING', 'NOT_DONE', 'NOT_DONE', False, 'STAGES_OUTSTANDING')

    # 11b · Marek had no task but takes the Captain's place: the Captain leaves confirmed work, so the allowance is used
    o = play(br, PLANS['D'], S, accept=True); t = '11b late assignment that displaces the Captain ·'; common(t, o)
    cp = o['end']['crew']['CAPTAIN']['days']['23']
    ck(t + ' allowance used; the Captain keeps today’s primary assignment as used and is on no task now', o['src']['reassignment_used'] and o['end']['shared']['reassignment']['used'] and (cp['confirmed_task'], cp['current_task'], cp['interrupted_from'], cp['primary_used']) == ('HOLD2', None, 'HOLD2', True), cp)
    br.close()
print(f'\n{sum(R)}/{len(R)} passed')
