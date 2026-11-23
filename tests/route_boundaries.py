import pathlib, json, os, re, subprocess
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
exec(open(HERE / '_helpers.py').read())
R = []
ROOT = HERE.parent
# Route boundaries: Outer Pelagic and Sherrard Sound each have their own files, and a change to one route stays in them.
#
#   outer   content/route-outer.js, content/route-outer.zh.js, src/art/route-outer.art.js, src/audio/route-outer.recordings.js,
#           files under assets/audio/route-outer/ and assets/images/route-outer/
#   inner   the same with route-inner
#
# 1. What the files contain (checked on every branch): ids carry the route, Chinese mirrors English, nothing is defined
#    twice, a route file names nothing of the other route, shared files define nothing of a route.
# 2. Which files a branch changes: on a branch named `route-outer/...` or `route-inner/...` every changed file (compared
#    with origin/main, plus uncommitted work) must be one of that route's files. On any other branch the rule is not applied.
ROUTES = {'outer': 'Outer Pelagic', 'inner': 'Sherrard Sound'}
CORE_CONTENT = ['prologue', 'day23', 'galley']        # meta.js registers through VoyagePack.meta and defines no scene; its text is checked below
ID_GROUPS = ['scenes', 'dialogues', 'notes', 'inspects', 'prompts']
ALLOWED_TOP = set(ID_GROUPS)                      # a route file may not set characters, days, galley, chapters, ui, art ...
ALLOWED_TOP_ZH = set(ID_GROUPS)

def allowed(route, path):
    r = 'route-' + route
    return bool(re.fullmatch(rf'content/{r}(\.zh)?\.js|src/art/{r}\.art\.js|src/audio/{r}\.recordings\.js|assets/(audio|images)/{r}/.+', path))
def route_of_branch(name):
    m = re.match(r'route-(outer|inner)/.+', name or '')
    return m.group(1) if m else None
def outside(route, files): return sorted(f for f in files if not allowed(route, f))
def git(*a):
    r = subprocess.run(['git'] + list(a), cwd=ROOT, capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else None
def changed():
    names = set()
    for cmd in (['diff', '--name-only', 'origin/main...HEAD'], ['diff', '--name-only', 'HEAD'], ['ls-files', '--others', '--exclude-standard']):
        out = git(*cmd)
        if out: names.update(x for x in out.splitlines() if x)
    return sorted(names)

# Reads a content file the way the page does, into a throwaway object: { en: VOYAGE_CONTENT, zh: VOYAGE_I18N.zh }
READ = """src => { const w = { VOYAGE_I18N: {} }; new Function('window', src)(w); const keys = o => (o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).map(k => [k, o[k] && typeof o[k] === 'object' && !Array.isArray(o[k]) ? Object.keys(o[k]) : null])) : null);
  return { en: keys(w.VOYAGE_CONTENT), zh: keys((w.VOYAGE_I18N || {}).zh) }; }"""
src = lambda p: (ROOT / p).read_text(encoding='utf-8')
code = lambda s: re.sub(r'/\*.*?\*/', '', s, flags=re.S)          # the file without its block comments

with sync_playwright() as p:
    br = p.chromium.launch(); cx = br.new_context(); pg = cx.new_page(); pg.goto('about:blank')
    read = lambda path: pg.evaluate(READ, src(path))
    core = {n: read(f'content/{n}.js')['en'] or {} for n in CORE_CONTENT}
    core_zh = {n: (read(f'content/{n}.zh.js')['zh'] if (ROOT / f'content/{n}.zh.js').exists() else read(f'content/{n}.js')['zh']) or {} for n in CORE_CONTENT}
    core_ids = {g: set(i for n in CORE_CONTENT for i in (core[n].get(g) or [])) | set(i for n in CORE_CONTENT for i in (core_zh[n].get(g) or [])) for g in ID_GROUPS}
    ids = {}
    for r, name in ROUTES.items():
        other = 'inner' if r == 'outer' else 'outer'; pre = re.compile(rf'^(d24_{r}|{r}_[a-z0-9_]+)$')
        files = [f'content/route-{r}.js', f'content/route-{r}.zh.js', f'src/art/route-{r}.art.js', f'src/audio/route-{r}.recordings.js']
        ck(f'{name}: its four files exist', all((ROOT / f).exists() for f in files), [f for f in files if not (ROOT / f).exists()])
        en = read(files[0])['en'] or {}; zh = read(files[1])['zh'] or {}
        ids[r] = {g: set(en.get(g) or []) for g in ID_GROUPS}
        ck(f'{name}: the content file sets only scenes, dialogues, notes, inspects and prompts (no characters, days, rules, interface text or anything shared)', set(en) <= ALLOWED_TOP and set(zh) <= ALLOWED_TOP_ZH and read(files[0])['zh'] is None and read(files[1])['en'] is None, [sorted(en), sorted(zh)])
        wrong = [i for g in ID_GROUPS for i in list(en.get(g) or []) + list(zh.get(g) or []) if not pre.match(i)]
        ck(f'{name}: every id starts with d24_{r} or {r}_', not wrong and any(ids[r].values()), wrong)
        ck(f'{name}: English and Chinese hold the same ids', all(set(en.get(g) or []) == set(zh.get(g) or []) for g in ID_GROUPS), {g: sorted(set(en.get(g) or []) ^ set(zh.get(g) or [])) for g in ID_GROUPS if set(en.get(g) or []) != set(zh.get(g) or [])})
        ck(f'{name}: none of its ids is also defined in a shared content file', not any(ids[r][g] & core_ids[g] for g in ID_GROUPS), {g: sorted(ids[r][g] & core_ids[g]) for g in ID_GROUPS})
        text = ' '.join(code(src(f)) for f in files)
        ck(f'{name}: its files name nothing of the other route (no d24_{other}, {other}_ id, route-{other} file or "{other}" view)', not re.search(rf"d24_{other}|\b{other}_[a-z0-9_]+|route-{other}|['\"]{other}['\"]|NL-{other.upper()}-", text), re.findall(rf"d24_{other}|\b{other}_[a-z0-9_]+|route-{other}|['\"]{other}['\"]", text)[:5])
        art = code(src(files[2])); reg = re.findall(r"register(RouteView|Scene)\(\s*['\"]([^'\"]+)['\"]", art)
        ck(f'{name}: its art file registers only its own view and scenes, and assigns nothing else to the shared art', bool(reg) and all((k == 'RouteView' and n == r) or (k == 'Scene' and re.fullmatch(rf'{r}_[a-z0-9_]+', n)) for k, n in reg) and not re.search(r'\.scenes\s*[\[.=]|A\.(fg|inspect|actor|hotspotOutlines)\b|VOYAGE_ART\s*=', art), reg)
        rec = code(src(files[3])); rid = re.findall(r'^\s*"([^"]+)"\s*:\s*"([^"]+)"', rec, re.M)
        ck(f'{name}: its recordings carry the route in their id and live under assets/audio/route-{r}/; none replaces a shared recording', all(re.match(rf'(NL-{r.upper()}-|amb_{r}_|sfx_{r}_|bgm_{r}_)', i) and pth.startswith(f'assets/audio/route-{r}/') for i, pth in rid) and 'VOYAGE_AUDIO_FILES =' not in rec.replace('window.VOYAGE_AUDIO_FILES = window.VOYAGE_AUDIO_FILES ||', ''), rid)
    ck('the two routes share no id', not any(ids['outer'][g] & ids['inner'][g] for g in ID_GROUPS))
    shared = {f: code(src(f)) for f in ['content/day23.js', 'content/day23.zh.js', 'content/prologue.js', 'content/prologue.zh.js', 'content/galley.js', 'content/galley.zh.js', 'content/meta.js']}
    ck('shared content files define no route scene, dialogue or note (no d24_outer / d24_inner / outer_ / inner_ id as a key)', not any(re.search(r"^\s*(d24_(outer|inner)|(outer|inner)_[a-z0-9_]+)\s*:", t, re.M) for t in shared.values()), [f for f, t in shared.items() if re.search(r"^\s*(d24_(outer|inner)|(outer|inner)_[a-z0-9_]+)\s*:", t, re.M)])
    art = code(src('src/art/art.js')); sv = art[art.index('function seaview(st)'):]; sv = sv[:sv.index('return svg(s);')]
    ck('the shared art file draws nothing route-specific in the sea view: it asks the registered route view and adds the shared rail', 'routeViews[route]' in sv and 'skyAndSea(' not in sv and 'polygon points="0,${H}' not in sv and 'registerRouteView' in art and 'registerScene' in art)
    shared_rec = set(re.findall(r'^\s*"([^"]+)"\s*:', src('src/audio/recordings.js'), re.M))
    ck('the shared recordings list holds no route recording', not any(re.match(r'(NL-(OUTER|INNER)-|(amb|sfx|bgm)_(outer|inner)_)', i) for i in shared_rec) and len(shared_rec) > 20)
    html = src('index.html'); order = [m for m in re.findall(r'<script src="([^"]+)"', html)]
    pos = lambda f: order.index(f)
    ck('index.html loads every route file once, in the right place: route content after the shared content and before meta.js; route art after art.js; route recordings after recordings.js and before audio.js',
       all(order.count(f) == 1 for r in ROUTES for f in (f'content/route-{r}.js', f'content/route-{r}.zh.js', f'src/art/route-{r}.art.js', f'src/audio/route-{r}.recordings.js'))
       and all(pos('content/day23.zh.js') < pos(f'content/route-{r}.js') < pos(f'content/route-{r}.zh.js') < pos('content/meta.js') and pos('src/art/art.js') < pos(f'src/art/route-{r}.art.js') < pos('src/core/engine.js') and pos('src/audio/recordings.js') < pos(f'src/audio/route-{r}.recordings.js') < pos('src/audio/audio.js') for r in ROUTES), order)

    # In the running game: both scenes are there in both languages, the art answers per route, pack.js reports no double id
    cx2 = br.new_context(viewport={'width': 1440, 'height': 900}); pg2 = cx2.new_page(); warns = []
    pg2.on('console', lambda m: warns.append(m.text) if m.type == 'warning' else None)
    pg2.goto(URL + '#en'); pg2.wait_for_timeout(500)
    g = pg2.evaluate("""(() => { const C = VOYAGE_CONTENT, Z = VOYAGE_I18N.zh, A = VOYAGE_ART;
      return { scenes: ['d24_outer', 'd24_inner'].map(id => [id, !!C.scenes[id], C.scenes[id] && C.scenes[id].art, C.scenes[id] && C.scenes[id].artState.route, !!(Z.scenes[id] && Z.scenes[id].linger && Z.scenes[id].end)]),
        art: [A.scenes.seaview({ route: 'outer' }).length, A.scenes.seaview({ route: 'inner' }).length, A.scenes.seaview({ route: 'outer' }) !== A.scenes.seaview({ route: 'inner' }), A.scenes.seaview({ route: 'inner' }).includes('mv-land-near'), A.scenes.seaview({ route: 'outer' }).includes('mv-land-near'), A.scenes.seaview({}).includes('mv-ship')],
        refuse: [A.registerScene('wheelhouse', () => 'x'), A.registerScene('seaview', () => 'x'), A.registerScene('middle_x', () => 'x'), A.registerScene('outer_', () => 'x'), A.registerScene('outer_test_only', 'x'), typeof A.scenes.wheelhouse({}) === 'string' && A.scenes.wheelhouse({}).length > 1000],
        accept: (() => { const ok = A.registerScene('outer_test_only', (st, kit) => kit.svg('<rect/>')), again = A.registerScene('outer_test_only', () => 'y'), out = A.scenes.outer_test_only({}); delete A.scenes.outer_test_only; return [ok, again, out.startsWith('<svg') && out.includes('<rect/>')]; })(),
        routeAudio: window.VOYAGE_ROUTE_AUDIO, files: Object.keys(window.VOYAGE_AUDIO_FILES).length }; })()""")
    ck('in the game both Day 24 scenes are present with their Chinese text and ask the shared sea view for their own route', g['scenes'] == [['d24_outer', True, 'seaview', 'outer', True], ['d24_inner', True, 'seaview', 'inner', True]], g['scenes'])
    ck('the sea view is drawn per route by the route files: open water for outer, land on both sides for inner, the same ship and rail on both', g['art'][0] > 5000 and g['art'][1] > 5000 and g['art'][2:] == [True, True, False, True], g['art'])
    ck('a route can add scenes of its own (outer_… / inner_…) but can never replace a shared scene or use a name without its route', g['refuse'] == [False, False, False, False, False, True] and g['accept'] == [True, False, True], [g['refuse'], g['accept']])
    ck('route recordings are registered apart (none yet) and the shared list is intact; pack.js reports no id defined twice', g['routeAudio'] == {'outer': [], 'inner': []} and g['files'] == len(shared_rec) and not any('[pack]' in w or '[audio] route' in w for w in warns), [g['routeAudio'], g['files'], len(shared_rec), [w for w in warns if '[pack]' in w]])
    cx2.close(); cx.close(); br.close()

# ── 2 · the branch rule ────────────────────────────────────────────────────────────────────────────────────────────
OWN = lambda r: [f'content/route-{r}.js', f'content/route-{r}.zh.js', f'src/art/route-{r}.art.js', f'src/audio/route-{r}.recordings.js', f'assets/audio/route-{r}/voice/claire/NL-{r.upper()}-CLAIRE-001.mp3', f'assets/images/route-{r}/card.webp']
ck('rule: a route\'s own files are inside its boundary; nothing else is', all(not outside(r, OWN(r)) for r in ROUTES) and outside('outer', OWN('inner')) == sorted(OWN('inner')) and outside('inner', OWN('outer')) == sorted(OWN('outer')))
SHARED = ['src/core/engine.js', 'src/gameplay/chart.js', 'src/gameplay/campaign-state.js', 'src/gameplay/task-lifecycle.js', 'src/gameplay/morale.js', 'src/art/art.js', 'src/audio/recordings.js', 'src/audio/audio.js', 'content/day23.js', 'content/day23.zh.js', 'content/meta.js', 'content/pack.js', 'index.html',
          'styles/style.css', 'tests/run.py', 'tests/route_boundaries.py', 'tests/baseline/day23_settlement.json', 'README.md', 'CLAUDE.md', 'content/route-outer.js.bak', 'content/route-outerX.js', 'assets/audio/voice/claire/NL-CLAIRE-099.mp3', 'assets/audio/route-outer', 'xcontent/route-outer.js']
ck(f'rule: all {len(SHARED)} shared or look-alike paths are outside both routes (engine, board, campaign state, shared art and audio, shared content, page, styles, tests, baseline, docs)', all(outside(r, SHARED) == sorted(SHARED) for r in ROUTES))
ck('rule: which branches it applies to: route-outer/<anything> and route-inner/<anything>; not main, not feature branches, not a bare "route-outer"', [route_of_branch(b) for b in ('route-outer/day24-morning', 'route-inner/x', 'main', 'feature/canonical-campaign-state', 'route-content-split', 'route-outer', 'route-middle/x', 'my/route-outer/x', None)] == ['outer', 'inner', None, None, None, None, None, None, None])
branch = os.environ.get('NORTHLIGHT_ROUTE_BRANCH') or git('rev-parse', '--abbrev-ref', 'HEAD'); route = route_of_branch(branch)
if route:
    files = changed(); bad = outside(route, files)
    ck(f'BRANCH {branch}: every changed file belongs to the {ROUTES[route]} route ({len(files)} changed). Anything else is shared work and goes on its own branch', not bad, bad)
else:
    ck(f'branch "{branch}" is not a route branch (route-outer/… or route-inner/…): the changed-files rule is not applied here', True)
print(f'\n{sum(R)} passed, {len(R) - sum(R)} failed')
