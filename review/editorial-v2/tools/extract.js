// Northlight bilingual editorial catalogue: every player-facing EN / ZH string of the repository content and UI code,
// plus the Day 25 debrief draft. Read-only. Run from the repository root:
//   node extract.js <debrief_strings.json> <out.json>
const fs = require('fs'), cp = require('child_process');
const [DEBRIEF, OUT] = process.argv.slice(2);
const read = f => fs.readFileSync(f, 'utf8');
const commit = f => cp.execSync(`git log -1 --format=%h -- ${f}`).toString().trim();
const BRANCH = cp.execSync('git rev-parse --abbrev-ref HEAD').toString().trim(), HEAD = cp.execSync('git rev-parse HEAD').toString().trim();

// ── load the content the way the page does ───────────────────────────────────────────────────────────────────────
const W = { VOYAGE_I18N: {} };
const FILES = ['content/pack.js', 'content/prologue.js', 'content/prologue.zh.js', 'content/day23.js', 'content/day23.zh.js', 'content/galley.js', 'content/galley.zh.js',
  'content/route-outer.js', 'content/route-outer.zh.js', 'content/route-inner.js', 'content/route-inner.zh.js', 'content/meta.js'];
const origin = {};       // which content file defined each top-level id (for module and source)
FILES.forEach(f => { const before = JSON.stringify(Object.fromEntries(Object.entries(W.VOYAGE_CONTENT || {}).map(([k, v]) => [k, v && typeof v === 'object' ? Object.keys(v) : null])));
  new Function('window', 'VoyagePack', read(f))(W, W.VoyagePack);
  const C = W.VOYAGE_CONTENT || {};
  if (!f.endsWith('.zh.js')) Object.entries(C).forEach(([g, v]) => { if (v && typeof v === 'object' && !Array.isArray(v)) Object.keys(v).forEach(k => { const key = g + '.' + k; if (!origin[key]) origin[key] = f; }); }); });
const C = W.VOYAGE_CONTENT, Z = W.VOYAGE_I18N.zh;

// ── what a string is: text keys are walked, rule / id keys are not ───────────────────────────────────────────────
const DENY = new Set(['memory', 'briefingNotes', 'doc', 'talk', 'needsOneOf', 'fixed', 'code', 'replaySteps', 'hand', 'logs', 'note_id', 'id', 'src', 'who', 'if', 'when', 'goto', 'transition', 'art', 'artState', 'audio', 'actors', 'rect', 'voice', 'kind', 'checkpoint', 'scene', 'period',
  'set', 'actor', 'prop', 'exit', 'color', 'route', 'style', 'evidence', 'origin', 'step', 'mode', 'i18n', 'lkey', 'opportunity', 'dayBoard', 'statusKey', 'riskOf',
  'resolveMid', 'resolveEnd', 'h2model', 'knockIndependentOfHold2', 'slackChance', 'rules', 'cards', 'titles', 'records', 'lock', 'arrangements', 'config', 'build', 'id_', 'spot', 'day_', 'photo', 'image', 'img', 'icon', 'tag', 'clock', 'ms', 'auto', 'pass', 'size', 'persist', 'prompt', 'fade', 'gentle', 'note_', 'face', 'x', 'y', 'w', 'h', 'bottom', 'hide']);
const TEXTY = s => typeof s === 'string' && /[A-Za-z一-鿿]/.test(s) && !/^[a-z0-9_.:-]+$/.test(s) && !/^[A-Z0-9_]+$/.test(s) && !/^(state:|!state:)/.test(s) && !/^#[0-9a-f]{3,8}$/i.test(s);
const rows = [];
const add = r => rows.push(r);

function walk(en, zh, path, ctx) {
  // shapes that differ between the two files: an EN object { text, … } or a [label, value] pair whose ZH is one string
  if (en && typeof en === 'object' && !Array.isArray(en) && typeof en.text === 'string' && typeof zh === 'string') { walk(en.text, zh, path + '.text', ctx); return; }
  if (Array.isArray(en) && en.length === 2 && typeof en[1] === 'string' && typeof zh === 'string') { walk(en[1], zh, path + '[1]', ctx); return; }
  if (typeof en === 'string') { if (TEXTY(en)) add(Object.assign({ path, en, zh: typeof zh === 'string' ? zh : null }, ctx)); return; }
  if (Array.isArray(en)) {
    en.forEach((item, i) => {
      let zi = Array.isArray(zh) ? zh[i] : (zh && typeof zh === 'object' && item && item.id != null ? zh[item.id] : undefined);
      walk(item, zi, path + '[' + (item && item.id != null && !Array.isArray(zh) ? item.id : i) + ']', ctx);
    }); return; }
  if (en && typeof en === 'object') Object.keys(en).forEach(k => { if (DENY.has(k) || typeof en[k] === 'function') return; walk(en[k], zh && typeof zh === 'object' ? zh[k] : undefined, path + '.' + k, ctx); });
}

// module of a content id
const MOD = id => (/^(outer_|d24_outer)/.test(id) ? 'OUTER' : /^(inner_|d24_inner)/.test(id) ? 'INNER' : 'SHARED');
const NAME = { captain: 'Captain / 船长', sam: 'Sam', marek: 'Marek', claire: 'Claire', jonas: 'Jonas', northlight_ops: 'Northlight Ops' };

// ── dialogues: lines, choices and their consequences, with condition, speaker and neighbouring lines ─────────────
Object.keys(C.dialogues).forEach(d => {
  const seq = [];
  const go = (E, Zs, at, inherited) => (E || []).forEach((l, i) => { const z = (Zs || [])[i] || {};
    if (l.choice) l.choice.forEach(c => { const zc = (z.choice || {})[c.id] || {};
      seq.push({ id: `${d}#${at}${i}.${c.id}`, kind: 'choice', src: c.src || null, cond: [].concat(inherited, c.when || []), speaker: 'Captain (player choice) / 船长（玩家选项）', en: c.text, zh: zc.text || null, does: c.do ? JSON.stringify(c.do) : null });
      go(c.then, zc.then, `${at}${i}.${c.id}.`, [].concat(inherited, ['after choosing "' + c.id + '"'])); });
    else seq.push({ id: `${d}#${at}${i}`, kind: l.who ? 'dialogue' : 'narration', src: l.src || null, cond: [].concat(inherited, l.if || []), speaker: l.who ? (NAME[l.who] || l.who) + (z.as ? ' (zh: ' + z.as + ')' : '') : 'Narration / 旁白', en: l.text, zh: z.text || null, does: l.do ? JSON.stringify(l.do) : null, voice: l.voice || null }); });
  go(C.dialogues[d], (Z.dialogues || {})[d], '', []);
  seq.forEach((r, i) => add(Object.assign(r, { module: MOD(d), source: origin['dialogues.' + d], node: d, prev: i ? seq[i - 1].en : null, next: i < seq.length - 1 ? seq[i + 1].en : null })));
});
// ── scenes (place, time, titles, captions, hotspot labels, end cards), notes, inspects, prompts, photos captions ─
Object.keys(C.scenes).forEach(s => { const S = C.scenes[s], z = (Z.scenes || {})[s] || {}, ctx = { module: MOD(s), source: origin['scenes.' + s], node: s, kind: 'scene' };
  ['day', 'place', 'time'].forEach(f => walk(S[f], z[f], `scenes.${s}.${f}`, ctx));
  (S.hotspots || []).forEach(h => walk(h.label, (z.hotspots || {})[h.lkey || h.id], `scenes.${s}.hotspots.${h.id}`, Object.assign({}, ctx, { cond: h.when ? [h.when] : [] })));
  if (S.back) walk(S.back.label, z.back, `scenes.${s}.back`, ctx);
  let titles = 0;
  ['onFirstEnter', 'onEnter'].forEach(list => (S[list] || []).forEach(a => {
    const one = (o, zo, label) => ['kicker', 'text', 'sub', 'caption', 'button'].forEach(f => o && o[f] && walk(o[f], zo ? zo[f] : undefined, `scenes.${s}.${label}.${f}`, Object.assign({}, ctx, { cond: a.if ? [].concat(a.if) : [] })));
    if (a.title) { const zo = a.title.i18n ? a.title.i18n.slice(2).reduce((o, k) => (o || {})[k], z) : (titles === 0 ? z.title : z['title' + titles]); one(a.title, zo, a.title.i18n ? a.title.i18n[2] : 'title' + (titles || '')); titles++; }
    if (a.linger) one(a.linger, a.linger.i18n ? a.linger.i18n.slice(2).reduce((o, k) => (o || {})[k], z) : z.linger, 'linger');
  }));
  Object.keys(z).filter(k => !['day', 'place', 'time', 'hotspots', 'back', 'title', 'linger', 'end'].includes(k) && !/^title\d/.test(k)).forEach(k => walk(S[k], z[k], `scenes.${s}.${k}`, ctx));
});
['notes', 'inspects', 'prompts'].forEach(g => Object.keys(C[g]).forEach(k => walk(C[g][k], (Z[g] || {})[k], g + '.' + k, { module: MOD(k), source: origin[g + '.' + k], node: k, kind: g === 'notes' ? 'record' : g === 'inspects' ? 'inspect' : 'prompt' })));
walk(C.characters, Z.characters, 'characters', { module: 'SHARED', source: 'content/prologue.js', node: 'characters', kind: 'name' });
walk(C.galley, Z.galley, 'galley', { module: 'SHARED', source: 'content/galley.js', node: 'galley', kind: 'ui' });
{ const D = C.days.d23, ZD = (Z.days || {}).d23 || {}, ctx = { module: 'SHARED', source: 'content/day23.js', node: 'days.d23 briefing', kind: 'ui' }, key = it => it.doc || it.talk || it.id || Object.keys(it).find(k => k !== 'label' && k !== 'note');
  (D.concerns || []).forEach(c => { walk(c.label, (ZD.concerns || {})[c.id], `days.d23.concerns.${c.id}`, ctx);
    (c.items || []).forEach(it => { walk(it.label, (ZD.items || {})[key(it)], `days.d23.concerns.${c.id}.items.${key(it)}`, ctx); if (it.note) walk(it.note, (ZD.itemNotes || {})[key(it)], `days.d23.concerns.${c.id}.items.${key(it)}.note`, ctx); }); });
  (D.atmosphere || []).forEach(it => walk(it.label, (ZD.items || {})[key(it)], `days.d23.atmosphere.${key(it)}`, ctx));
  C.days.d23 = Object.assign({}, D); delete C.days.d23.concerns; delete C.days.d23.atmosphere; }
walk(C.days, Z.days, 'days', { module: 'SHARED', source: 'content/day23.js', node: 'days', kind: 'day-config text' });
walk(C.meta.start, (Z.ui || {}), 'meta.start', { module: 'SYSTEMS', source: 'content/meta.js', node: 'start', kind: 'ui' });

// ── UI tables in code ───────────────────────────────────────────────────────────────────────────────────────────
const objAfter = (file, marker) => { const s = read(file), i = s.indexOf(marker); if (i < 0) throw new Error(marker + ' not in ' + file);
  let j = s.indexOf('{', i), d = 0, k = j; for (; k < s.length; k++) { if (s[k] === '{') d++; else if (s[k] === '}') { d--; if (!d) break; } } return new Function('return ' + s.slice(j, k + 1))(); };
const zhUI = Object.assign({}, Z.ui || {}), zhD23 = Object.assign({}, ((Z.days || {}).d23 || {}).ui || {}, (Z.day23 || {}).ui || {});
const UI_EN = objAfter('src/core/engine.js', 'const UI_EN =');
Object.keys(UI_EN).forEach(k => { const en = (C.meta.ui || {})[k] != null ? C.meta.ui[k] : UI_EN[k]; if (TEXTY(en)) add({ path: 'ui.' + k, module: 'SYSTEMS', source: (C.meta.ui || {})[k] != null ? 'content/meta.js (ui override)' : 'src/core/engine.js (UI_EN)', node: k.split('_')[0], kind: 'ui', en, zh: zhUI[k] != null ? zhUI[k] : null }); });
Object.keys(C.meta.ui || {}).filter(k => !(k in UI_EN)).forEach(k => add({ path: 'ui.' + k, module: 'SYSTEMS', source: 'content/meta.js (ui)', node: k.split('_')[0], kind: 'ui', en: C.meta.ui[k], zh: zhUI[k] != null ? zhUI[k] : null }));
const CH = (() => { const w = {}; new Function('window', read('src/gameplay/chart.text.js'))(w); return w.VOYAGE_CHART_TEXT; })(), D23UI = ((C.days || {}).d23 || {}).ui || {};
Object.keys(CH).forEach(k => { const en = D23UI[k] != null ? D23UI[k] : CH[k]; if (TEXTY(en)) add({ path: 'board.' + k, module: 'SYSTEMS', source: D23UI[k] != null ? 'content/day23.js (days.d23.ui)' : 'src/gameplay/chart.text.js', node: 'board/journal', kind: 'ui', en, zh: zhD23[k] != null ? zhD23[k] : (zhUI[k] != null ? zhUI[k] : null) }); });
Object.keys(D23UI).filter(k => !(k in CH)).forEach(k => TEXTY(D23UI[k]) && add({ path: 'board.' + k, module: 'SYSTEMS', source: 'content/day23.js (days.d23.ui)', node: 'board/journal', kind: 'ui', en: D23UI[k], zh: zhD23[k] != null ? zhD23[k] : null }));
[['src/gameplay/dayflow.js', 'const TXT =', 'dayflow', 'Day 24–25 board, results, Journal, photo wall'], ['src/ui/map.js', 'const T =', 'map', 'navigation chart'], ['src/ui/coach.js', 'const T =', 'hints', 'first-use hints'],
 ['src/playtest/telemetry.js', 'const T =', 'facilitator', 'facilitator playtest panel (not player-facing in a normal game)']].forEach(([f, m, node, what]) => {
  const T = objAfter(f, m); Object.keys(T.en).forEach(k => TEXTY(T.en[k]) && add({ path: node + '.' + k, module: 'SYSTEMS', source: f, node, kind: 'ui', en: T.en[k], zh: (T.zh || {})[k] != null ? T.zh[k] : null, note: what })); });
// Chinese UI keys that have no English entry anywhere above (reported, never dropped)
const haveUI = new Set(rows.filter(r => /^(ui|board)\./.test(r.path)).map(r => r.path.split('.').slice(1).join('.')));
Object.keys(zhUI).filter(k => !haveUI.has(k)).forEach(k => TEXTY(zhUI[k]) && add({ path: 'ui.' + k, module: 'SYSTEMS', source: 'content/*.zh.js (ui)', node: k.split('_')[0], kind: 'ui', en: null, zh: zhUI[k] }));
Object.keys(zhD23).filter(k => !haveUI.has(k)).forEach(k => TEXTY(zhD23[k]) && add({ path: 'board.' + k, module: 'SYSTEMS', source: 'content/day23.zh.js (days.d23.ui)', node: 'board/journal', kind: 'ui', en: null, zh: zhD23[k] }));

// ── the debrief draft (source JSON, unchanged) ───────────────────────────────────────────────────────────────────
const DB = JSON.parse(read(DEBRIEF));
Object.entries(DB.strings).forEach(([k, v]) => add({ path: k, module: 'DEBRIEF', source: 'origin/Northlight_Debrief:Northlight_Debrief_V0/debrief_strings_v0.json', node: k.split('.')[1], kind: 'debrief', en: v.en, zh: v.zh, cond: v.when && v.when !== 'Always' ? [v.when] : [] }));

// ── per-string metadata ──────────────────────────────────────────────────────────────────────────────────────────
const holders = s => [...new Set(String(s || '').match(/\{\{\w+\}\}|\{\w+\}/g) || [])];
const facts = s => [...new Set(String(s || '').replace(/\{\{\w+\}\}|\{\w+\}/g, '').match(/\b\d+(?:[.:]\d+)*(?:\s?(?:mm|L|h|min|ST|hPa|m|km|nm|kn|%|°))?|\bH2-\d+\b|\b[A-Z]{1,3}\d{1,3}(?:-[A-Z0-9]+)?\b/g) || [])];
const PROV_OUTER = /^(prompts\.outer_d24_res_swell_done|prompts\.outer_d24_arr_sam_passage|prompts\.outer_d24_arr_sam_passage_note|prompts\.outer_d24_rec_sam_note|prompts\.outer_d25_rec_delayed|prompts\.outer_d2[45]_results_when|notes\.outer_)/;
const INNER_CAT = /^prompts\.inner_(card_|gull_obs_|gull_unk_|photo_inner_photo_ss_d25|board_confirm|res_h2_done|res_h2_open$|res_sc_done$|wall_empty$|jr_task_)/;
const fileLines = {}; const provisionalNear = (file, key) => { if (!file || !/^content\/[a-z0-9-]+(\.zh)?\.js/.test(file)) return false; const lines = fileLines[file] = fileLines[file] || read(file.split(' ')[0]).split('\n');
  const i = lines.findIndex(l => l.includes(key + ':') || l.includes("'" + key + "'")); if (i < 0) return false; return lines.slice(Math.max(0, i - 4), i + 1).some(l => /PROVISIONAL|placeholder wording|not in the catalogue/i.test(l)); };
// provisional wording listed in docs/outstanding-assets.md and tools/route-outer/README.md (by text or id)
const DOC_PROV_TEXT = [/About your camera/, /How much film is left/, /of the ten sheets left, Captain/, /^Sam’s instant camera$/, /Photograph · The Morning Watch/, /Sam on the shared camera/, /^Photo wall$/];
const DOC_PROV_PATH = [/^dayflow\./, /^prompts\.outer_photo_outer_photo_/, /^prompts\.outer_d24_res_swell_done/, /^prompts\.outer_d24_arr_sam_passage/, /^prompts\.outer_d2[45]_results_when/, /^prompts\.outer_d24_rec_sam_note/, /^prompts\.outer_d25_rec_delayed/, /^notes\.outer_/, /^scenes\.outer_d25_log\.end/, /NOTE_CAMERA/, /EV_D23_H2_CRATE_REFERENCE/];
function status(r) {
  if (DOC_PROV_PATH.some(x => x.test(r.path)) || DOC_PROV_TEXT.some(x => x.test(r.en || ''))) return 'PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md)';
  if (r.src === 'NL_D24_06_021') return 'catalogue line; EN changed by amendment 12-01 (provisional EN, ZH unchanged)';
  if (r.module === 'DEBRIEF') return 'draft 0.1 (awaiting Gemini / owner review)';
  if (r.module === 'OUTER') return r.src ? (/^XH_/.test(r.src) ? 'approved line (Xi Hu, 2026-11-30)' : 'V3.3 catalogue (approved package text, corrections of 2026-11-24)') : (PROV_OUTER.test(r.path) ? 'PROVISIONAL (tools/route-outer/README.md)' : 'not from the catalogue; review status not recorded');
  if (r.module === 'INNER') return r.src ? (/^NL_SS_/.test(r.src) ? 'V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07)' : 'reused V3.3 catalogue line') : (INNER_CAT.test(r.path) ? 'package / config text (card, check or caption)' : 'PROVISIONAL (tools/route-inner/README.md)');
  if (provisionalNear(r.source, String(r.node || '').replace(/^.*\./, ''))) return 'PROVISIONAL (marked in the source file)';
  return 'review status not recorded in the repository';
}
const SHORT = new Set(['ui', 'name', 'choice', 'scene', 'prompt']);
rows.forEach((r, i) => {
  r.id = r.id || r.path; r.cond = r.cond || []; r.placeholders = holders(r.en).concat(holders(r.zh)).filter((x, j, a) => a.indexOf(x) === j); r.locked = facts(r.en);
  r.status = status(r); r.provisional = /PROVISIONAL|not from the catalogue|not recorded|draft/.test(r.status);
  r.length = { en: (r.en || '').length, zh: (r.zh || '').length, limit: SHORT.has(r.kind) && (r.en || '').length < 60 ? 'short UI label: keep close to the current length (no pixel limit is defined in the repository)' : null };
  r.source_commit = r.module === 'DEBRIEF' ? cp.execSync('git rev-parse --short origin/Northlight_Debrief').toString().trim() : commit((r.source || '').split(' ')[0]);
});
// ── file / module assignment for the Markdown ───────────────────────────────────────────────────────────────────
rows.forEach(r => { r.file = r.module === 'OUTER' ? 'OUTER_PELAGIC_COPY.md' : r.module === 'INNER' ? 'SHERRARD_SOUND_COPY.md' : r.module === 'DEBRIEF' ? 'DEBRIEF_COPY.md' : r.module === 'SYSTEMS' ? 'SYSTEMS_UI_COPY.md' : 'SHARED_COPY.md';
  if (r.module === 'SYSTEMS' && /^(ui\.sv_|ui\.save)/.test(r.path)) r.group = 'Save / Load'; else if (r.module === 'SYSTEMS' && /photo|wall|film|camera/i.test(r.path)) r.group = 'Photography'; else if (r.module === 'SYSTEMS' && /recap|review/i.test(r.path)) r.group = 'Day recap / review'; else r.group = r.group || r.node; });
const ids = rows.map(r => r.id), dup = ids.filter((x, i) => ids.indexOf(x) !== i);
fs.writeFileSync(OUT, JSON.stringify({ generated: new Date().toISOString().slice(0, 10), repository: 'Wyx-nn/Northlight', branch: BRANCH, commit: HEAD, debrief_source: 'origin/Northlight_Debrief ' + cp.execSync('git rev-parse origin/Northlight_Debrief').toString().trim(), duplicates: [...new Set(dup)], strings: rows }, null, 1));
console.log(JSON.stringify({ total: rows.length, byFile: rows.reduce((o, r) => (o[r.file] = (o[r.file] || 0) + 1, o), {}), dup: [...new Set(dup)].length, noZh: rows.filter(r => r.en && !r.zh).length, noEn: rows.filter(r => !r.en && r.zh).length }, null, 1));
