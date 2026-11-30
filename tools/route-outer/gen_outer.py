#!/usr/bin/env python3
"""Builds content/route-outer.js and .zh.js from the V3.3 string catalogue. Usage: gen_outer.py <catalogue.json> <repo>"""
import json, re, sys
cat = {s['id']: s for s in json.load(open(sys.argv[1], encoding='utf-8'))['strings']}
REPO = sys.argv[2]
WHO = {'Jonas': 'jonas', 'Claire': 'claire', 'Sam': 'sam', 'Marek': 'marek', 'Captain': 'captain', 'You': 'captain'}
# NL_D24_04_004: the last sentence of the catalogue text names a developer stage id and "the Core" (an eligibility note
# for developers); the player-facing card ends before it.
CUT = {'NL_D24_04_004': (' If current records still allow', '若当前记录还允许')}
OVR = {'NL_D24_03_016': ('Half a pot of strong early-morning coffee sits in the drip machine’s glass carafe, mugs hanging on their hooks while the grey-blue horizon lifts and falls outside the porthole.',
                         '滴滤咖啡机的玻璃壶里还剩半壶早起煮的浓咖啡，杯子稳稳挂在挂钩上，窗外灰蓝海平线正缓缓起伏。')}
def who_of(sid):
    sp = cat[sid]['speaker'].split('(')[0].strip()
    return WHO.get(sp)
def strip_common(t):
    t = t.strip()
    t = re.sub(r'^\*?[（(][^）)]*[）)]\*?\s*', '', t)            # leading stage direction
    t = re.sub(r'\s*\*[（(][^）)]*[）)]\*\s*', ' ', t)            # inline stage direction in emphasis
    t = t.replace('*', '')
    t = re.sub(r'\s*[（(]\s*`[^`]*`\s*[）)]', '', t)               # (`C23-H2`)
    t = re.sub(r'`[^`]*`\s*·\s*', '', t)                           # `D24-SWELL` · Today Only  ->  Today Only
    t = t.replace('`', '')
    return t.strip()
def en(sid, sub=None):
    if sid in OVR: return OVR[sid][0]
    s = cat[sid]; t = strip_common(s['en'])
    if sid in CUT: t = t.split(CUT[sid][0])[0].strip()
    if len(t) > 1 and t[0] == '"' and t[-1] == '"': t = t[1:-1]
    t = t.replace('"', '”') if t.count('"') == 0 else re.sub(r'"([^"]*)"', r'“\1”', t)
    t = t.replace("'", '’').replace('gray', 'grey').replace('Gray', 'Grey')
    t = re.sub(r'(?<=\s)’(?=\w)', '‘', t)
    if s['speaker'].startswith('Narrator'):
        t = t.replace('bridge intercom', 'wheelhouse intercom').replace('lower bridge glass', 'lower wheelhouse windows').replace('bridge glass', 'wheelhouse windows')
        t = re.sub(r'\bonto the bridge\b', 'into the wheelhouse', t); t = re.sub(r'\bbridge\b', 'wheelhouse', t); t = re.sub(r'\bBridge view\b', 'Wheelhouse view', t)
    if sub: t = t.replace(sub[0], sub[1])
    assert '{{' not in t, (sid, t)
    return t
def zh(sid, sub=None):
    if sid in OVR: return OVR[sid][1]
    t = strip_common(cat[sid]['zh'])
    if sid in CUT: t = t.split(CUT[sid][1])[0].strip()
    if len(t) > 1 and t[0] == '“' and t[-1] == '”' and t.count('“') == 1: t = t[1:-1]
    for a, b in (('Cormorant（鸬鹚号）', 'Cormorant 号'), ('鸬鹚号', 'Cormorant 号'), ('Point Meridian', 'Meridian 岬'), ('北光研究站', 'Northlight 研究站'), ('北光站', 'Northlight 研究站'),
                 ('二号货舱', '2 号货舱'), ('Hold 2', '2 号货舱'), ('海底阀箱', '海底门')):
        t = t.replace(a, b)
    t = re.sub(r'(?<=[\u4e00-\u9fff（]) ?Captain ?(?=[\u4e00-\u9fff）])', '船长', t); t = t.replace('Captain', '船长')
    t = re.sub(r'Day\s*(\d+)', r'第 \1 天', t)
    t = re.sub(r'(?<=[一-鿿，。；：])第 (\d+) 天', r'第 \1 天', t)
    if sub: t = t.replace(sub[0], sub[2])
    t = re.sub(r'(?<=[\u4e00-\u9fff])Northlight 研究站', ' Northlight 研究站', t)
    t = t.replace('2 号货舱（2 号货舱）', '2 号货舱').replace('（Sea-chest）', '')
    t = re.sub(r'(?<=[\u4e00-\u9fff])2 号货舱', ' 2 号货舱', t); t = re.sub(r'号货舱 (?=[\u4e00-\u9fff])', '号货舱', t); t = re.sub(r'(第 \d+ 天) (?=[\u4e00-\u9fff])', r'\1', t)
    assert '{{' not in t, (sid, t)
    return t
q = lambda s: "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"
S = lambda *c: ['state:' + x if not x.startswith('!') else '!state:' + x[1:] for x in c]

# ── dialogues: id -> [(string id, [conditions], extra js, substitution)] ──
A = S('sc=RESOLVED', 'on.MAREK=HOLD2'); B = S('h2=TOOL_SECURED_RESOLVED', 'on.MAREK=SEA_CHEST'); Cc = S('!h2=TOOL_SECURED_RESOLVED', 'sc=OPEN', 'on.MAREK=HOLD2')
D1 = S('!h2=TOOL_SECURED_RESOLVED', 'on.MAREK=SEA_CHEST'); D2 = S('on.MAREK=RESERVE')
X1 = S('res.HOLD2=RESOLVED', 'h2sam'); X2 = S('res.HOLD2=RESOLVED', '!h2sam'); I1 = S('res.HOLD2=OPEN', 'did.HOLD2.INSPECT_SUPPORTS'); O1 = S('res.HOLD2=OPEN', '!did.HOLD2.INSPECT_SUPPORTS')
SB = S('res.SEA_CHEST=RESOLVED', 'h2e=TOOL_SECURED_RESOLVED')
L = lambda sid, cond=None, extra=None, sub=None: (sid, cond or [], extra, sub)
JONAS_OUT = "do: [{ actor: { id: 'jonas', hide: true, exit: 'down' } }]"
DLG = [
 ('D24-00 · 06:15', 'outer_d24_00_open', [L('NL_D24_00_001')]),
 ('D24-02 · 07:45 · Jonas hands over', 'outer_d24_02_jonas', [L('NL_D24_02_001'), L('NL_D24_02_002', extra=JONAS_OUT)]),
 ('D24-02 · the crew, by what Day 23 left open (Hold 2 three-state × sea-chest). DEC-05 is not approved: no Northern Star report exists, so Claire’s "quiet channel" line is always said', 'outer_d24_02_crew', [
   L('NL_D24_02_003'),
   L('NL_D24_02_004', S('h2=NOT_INSPECTED', 'sc=RESOLVED')), L('NL_D24_02_005', S('h2=NOT_INSPECTED', 'sc=RESOLVED')),
   L('NL_D24_02_006', S('h2=INSPECTED_UNRESOLVED', 'sc=RESOLVED')), L('NL_D24_02_007', S('h2=INSPECTED_UNRESOLVED', 'sc=RESOLVED')),
   L('NL_D24_02_008', S('h2=TOOL_SECURED_RESOLVED', 'sc=OPEN', 'sc1')), L('NL_D24_02_009', S('h2=TOOL_SECURED_RESOLVED', 'sc=OPEN', '!sc1')), L('NL_D24_02_010', S('h2=TOOL_SECURED_RESOLVED', 'sc=OPEN', '!reassign')),
   L('NL_D24_02_011', S('h2=NOT_INSPECTED', 'sc=OPEN')), L('NL_D24_02_012', S('h2=NOT_INSPECTED', 'sc=OPEN')), L('NL_D24_02_013', S('h2=NOT_INSPECTED', 'sc=OPEN')),
   L('NL_D24_02_015', S('h2=INSPECTED_UNRESOLVED', 'sc=OPEN')), L('NL_D24_02_016', S('h2=INSPECTED_UNRESOLVED', 'sc=OPEN')), L('NL_D24_02_017', S('h2=INSPECTED_UNRESOLVED', 'sc=OPEN')),
   L('NL_D24_02_014', S('!h2=TOOL_SECURED_RESOLVED', 'sc=OPEN')),
   L('NL_D24_02_018')]),
 ('D24-03 · hotspot B', 'outer_d24_03_sketchbook', [L('NL_D24_03_008'), L('NL_D24_03_009'), L('NL_D24_03_010'), L('NL_D24_03_011')]),
 ('D24-03 · hotspot C: held ready, shown by no scene (no engine-room scenery yet)', 'outer_d24_03_cassette', [L('NL_D24_03_012'), L('NL_D24_03_013'), L('NL_D24_03_014')]),
 ('D24-03 · hotspot D, coffee corner', 'outer_d24_03_coffee', [L('NL_D24_03_016')]),
 ('D24-06 · 12:00 · noon, by the confirmed dispatch. Branch 1A-A, 1A-B, 1C, 1D. Branch 1B (Sam’s 10:30 report) is not reachable: see the header', 'outer_d24_06_noon', [
   L('NL_D24_06_001', A), L('NL_D24_06_003', A), L('NL_D24_06_004', A), L('NL_D24_06_005', A + S('h2e=INSPECTED_UNRESOLVED')), L('NL_D24_06_006', A + S('h2e=NOT_INSPECTED')), L('NL_D24_06_007', A), L('NL_D24_06_008', A), L('NL_D24_06_009', A),
   L('NL_D24_06_010', B), L('NL_D24_06_011', B), L('NL_D24_06_012', B + S('sc1e')), L('NL_D24_06_013', B + S('!sc1e')), L('NL_D24_06_014', B), L('NL_D24_06_015', B),
   L('NL_D24_06_032', Cc), L('NL_D24_06_033', Cc), L('NL_D24_06_034', Cc),
   L('NL_D24_06_035', D1), L('NL_D24_06_036', D1), L('NL_D24_06_037', D1 + S('on.SAM=HOLD2')), L('NL_D24_06_038', D1 + S('!on.SAM=HOLD2')),
   L('NL_D24_06_035', D2), L('NL_D24_06_036', D2), L('NL_D24_06_039', D2)]),
 ('D24-08 · 15:45 · what the settled work reports, each result on its own (never by the dispatch alone)', 'outer_d24_08_results', [
   L('NL_D24_08_001', X1), L('NL_D24_08_002', X1), L('NL_D24_08_003', X1), L('NL_D24_08_004', X1), L('NL_D24_08_005', X1), L('NL_D24_08_006', X1),
   L('NL_D24_08_007', X2), L('NL_D24_08_008', X2 + S('team.HOLD2=CAPTAIN+MAREK')), L('NL_D24_08_009', X2 + S('team.HOLD2=MAREK')),
   L('NL_D24_08_010', I1 + S('team.HOLD2=SAM')), L('NL_D24_08_011', I1 + S('team.HOLD2=SAM')), L('NL_D24_08_012', I1 + S('team.HOLD2=SAM')),
   L('NL_D24_08_013', I1 + S('team.HOLD2=CAPTAIN+SAM')), L('NL_D24_08_014', I1 + S('team.HOLD2=CAPTAIN+SAM')), L('NL_D24_08_015', I1 + S('team.HOLD2=CAPTAIN+SAM')),
   L('NL_D24_08_016', O1), L('NL_D24_08_017', O1 + S('team.HOLD2=CAPTAIN+SAM')),
   L('NL_D24_08_018', SB), L('NL_D24_08_019', SB + S('sc1e')), L('NL_D24_08_020', SB + S('sc1e')), L('NL_D24_08_021', SB + S('sc1e')),
   L('NL_D24_08_022', SB + S('!sc1e')), L('NL_D24_08_023', SB + S('!sc1e')), L('NL_D24_08_024', SB + S('!sc1e')),
   L('NL_D24_08_025', S('res.SEA_CHEST=RESOLVED', '!h2e=TOOL_SECURED_RESOLVED')),
   L('NL_D24_08_032', S('by.D24-SWELL=CLAIRE')), L('NL_D24_08_033', S('by.D24-SWELL=CAPTAIN')), L('NL_D24_08_034', S('by.D24-SWELL=SAM'))]),
 ('D24-09 · 17:45 · Claire, maintenance × arrival estimate. "Reconciled" needs an approved window (DEC-02): not reachable yet', 'outer_d24_09_summary', [
   L('NL_D24_09_001', S('maint=CLEARED', 'eta=RECONCILED')), L('NL_D24_09_002', S('maint=CLEARED', '!eta=RECONCILED')),
   L('NL_D24_09_003', S('maint=BACKLOG', 'eta=RECONCILED')), L('NL_D24_09_004', S('maint=BACKLOG', '!eta=RECONCILED'))]),
 ('D24-10 · dusk, on the Foredeck: the mandatory opening', 'outer_d24_10_sunset', [L('NL_D24_10_001'), L('NL_D24_10_002'), L('NL_D24_10_003')]),
 ('D24-11 · Jonas takes the wheel', 'outer_d24_11_jonas', [L('NL_D24_11_001'), L('NL_D24_11_002', S('maint=BACKLOG')), L('NL_D24_11_003', S('maint=CLEARED'))]),
 ('D25-01 · 07:30', 'outer_d25_01_open', [L('NL_D25_01_001'), L('NL_D25_01_002', extra=JONAS_OUT)]),
 ('D25-01 · Marek and Claire, by the Day 25 lock and the arrival estimate. {{overdueSingleCoreName}} is bound to the one Core that is due', 'outer_d25_01_state', [
   L('NL_D25_01_003', S('lock=FREE')),
   L('NL_D25_01_004', S('lock=LOCKED_SINGLE', 'lockdue.HOLD2', 'h2=NOT_INSPECTED')),
   L('NL_D25_01_005', S('lock=LOCKED_SINGLE', 'lockdue.HOLD2', 'h2=INSPECTED_UNRESOLVED'), sub=('{{overdueSingleCoreName}}', 'Hold 2', '2 号货舱')),
   L('NL_D25_01_005', S('lock=LOCKED_SINGLE', 'lockdue.SEA_CHEST'), sub=('{{overdueSingleCoreName}}', 'The sea-chest', '海底门')),
   L('NL_D25_01_006', S('lock=LOCKED_DUAL_CHOOSE')),
   L('NL_D25_01_007', S('eta=RECONCILED')), L('NL_D25_01_008', S('eta=OPEN'))]),
 ('D25-01 · always said', 'outer_d25_01_radio_window', [L('NL_D25_01_009')]),
 ('D25-07 · hotspot C · always said (not connected yet)', 'outer_d25_07_jonas', [L('NL_D25_07_010'), L('NL_D25_07_011')]),
]
# ── prompts: texts the shared board and result page show for this route (id -> string id or (en, zh)) ──
PROMPTS = [
 ('outer_d24_board_when', ('Day 24 · 09:00 ST', '第 24 天 · 船时 09:00')),
 ('outer_d24_board_confirm', 'NL_D24_04_012'),
 ('outer_d24_card_h2_inspect_t', 'NL_D24_04_001'), ('outer_d24_card_h2_inspect_b', 'NL_D24_04_002'),
 ('outer_d24_card_h2_secure_t', 'NL_D24_04_003'), ('outer_d24_card_h2_secure_b', 'NL_D24_04_004'),
 ('outer_d24_card_sc_t', 'NL_D24_04_005'), ('outer_d24_card_sc_half_b', 'NL_D24_04_006'), ('outer_d24_card_sc_full_b', 'NL_D24_04_007'),
 ('outer_d24_card_eta_t', 'NL_D24_04_008'), ('outer_d24_card_eta_b', 'NL_D24_04_009'),
 ('outer_d24_card_swell_t', 'NL_D24_04_010'), ('outer_d24_card_swell_b', 'NL_D24_04_011'),
 ('outer_d24_results_when', ('Day 24 · 15:30–16:15 ST', '第 24 天 · 船时 15:30–16:15')),
 ('outer_d24_res_h2_done', 'NL_D24_UI_CORE_001'), ('outer_d24_res_h2_open', 'NL_D24_UI_CORE_002'), ('outer_d24_res_sc_done', 'NL_D24_UI_CORE_003'),
 # PLACEHOLDER WORDING (not in the catalogue): NL_D24_08_035 says "Reconciled — ready for tomorrow's radio window" and needs an approved arrival window (DEC-02).
 ('outer_d24_res_eta_logged', ('Run and remaining track are reconciled in the log. No arrival window is entered: none has been approved yet.', '已把航程和剩余航线对进日志。没有填预计到达时间窗：还没有获批的数值。')),
 ('outer_d24_res_swell_done', ('Own-ship roll and swell observations are filed with their time and place.', '本船的横摇和涌浪观察已连同时间、地点归档。')),
 ('outer_d24_results_go', ('Continue', '继续')),
 ('outer_d25_board_when', ('Day 25 · 09:00 ST', '第 25 天 · 船时 09:00')),
 ('outer_d25_board_confirm', 'NL_D25_03_009'),
 ('outer_d25_lock_single', 'NL_D25_03_001'), ('outer_d25_lock_dual', 'NL_D25_03_002'), ('outer_d25_choose_h2', 'NL_D25_03_003'), ('outer_d25_choose_sc', 'NL_D25_03_004'),
 ('outer_d25_card_recv_t', 'NL_D25_03_005'), ('outer_d25_card_recv_b', 'NL_D25_03_006'),
 ('outer_d25_card_eta_t', 'NL_D25_03_007'), ('outer_d25_card_eta_b', 'NL_D25_03_008'),
]
def line_js(sid, cond, extra, sub):
    w = who_of(sid); parts = [f"src: '{sid}'"]
    if cond: parts.append('if: [' + ', '.join(q(c) for c in cond) + ']')
    if w: parts.append(f"who: '{w}'")
    parts.append('text: ' + q(en(sid, sub)))
    if extra: parts.append(extra)
    return '      { ' + ', '.join(parts) + ' }'
dlg_en = ',\n'.join(f"    /* {c} */\n    {i}: [\n" + ',\n'.join(line_js(*l) for l in ls) + '\n    ]' for c, i, ls in DLG)
dlg_zh = ',\n'.join(f"    {i}: [\n" + ',\n'.join('      { text: ' + q(zh(l[0], l[3])) + ' }' for l in ls) + '\n    ]' for c, i, ls in DLG)
pr = lambda v, k: (v[k] if isinstance(v, tuple) else (en(v) if k == 0 else zh(v)))
pr_en = ',\n'.join(f"    {i}: {q(pr(v, 0))}" for i, v in PROMPTS)
pr_zh = ',\n'.join(f"    {i}: {q(pr(v, 1))}" for i, v in PROMPTS)
for name, body in (('route-outer.js', open(sys.argv[3], encoding='utf-8').read().replace('/*DIALOGUES*/', dlg_en).replace('/*PROMPTS*/', pr_en)),
                   ('route-outer.zh.js', open(sys.argv[4], encoding='utf-8').read().replace('/*DIALOGUES*/', dlg_zh).replace('/*PROMPTS*/', pr_zh))):
    open(f'{REPO}/content/{name}', 'w', encoding='utf-8').write(body)
print('lines', sum(len(ls) for _, _, ls in DLG), 'prompts', len(PROMPTS))
