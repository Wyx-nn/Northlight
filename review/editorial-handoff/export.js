// Bilingual editorial handoff: every player-facing string of the Sherrard Sound route, the Outer Pelagic route and the
// Day 25 debrief draft, with stable ids, conditions, placeholders and sources. Read-only; run from the repository root:
//   node <this file> <debrief strings.json> <out dir>
const fs = require('fs'), path = require('path');
const [DEBRIEF, OUT] = process.argv.slice(2);
const load = (files) => { const w = { VOYAGE_I18N: {} }; files.forEach(f => new Function('window', fs.readFileSync(f, 'utf8'))(w)); return { en: w.VOYAGE_CONTENT, zh: w.VOYAGE_I18N.zh }; };
const holders = s => [...new Set(String(s || '').match(/\{\{\w+\}\}|\{\w+\}/g) || [])];
const rows = [];
function route(name, prefix, files, provisional) {
  const { en, zh } = load(files);
  const add = (o) => rows.push(Object.assign({ set: name, placeholders: holders(o.en).concat(holders(o.zh)).filter((x, i, a) => a.indexOf(x) === i) }, o));
  // dialogues: positional en/zh, choices and their `then` lines
  const walk = (dlg, E, Z, at) => (E || []).forEach((l, i) => { const z = (Z || [])[i] || {};
    if (l.choice) l.choice.forEach(c => { const zc = (z.choice || {})[c.id] || {};
      add({ id: `${dlg}#${at}${i}.${c.id}`, kind: 'choice', src: c.src || null, when: c.when || null, speaker: null, en: c.text, zh: zc.text || null, status: c.src ? 'catalogue' : 'provisional' });
      walk(dlg, c.then, zc.then, `${at}${i}.${c.id}.`); });
    else add({ id: `${dlg}#${at}${i}`, kind: 'line', src: l.src || null, when: l.if || null, speaker: l.who || null, en: l.text, zh: z.text || null, status: l.src ? 'catalogue' : 'provisional' }); });
  Object.keys(en.dialogues || {}).filter(k => k.startsWith(prefix) || k.startsWith('d24_' + prefix.slice(0, -1))).forEach(k => walk(k, en.dialogues[k], (zh.dialogues || {})[k], ''));
  Object.keys(en.prompts || {}).forEach(k => add({ id: k, kind: 'prompt', src: null, when: null, speaker: null, en: en.prompts[k], zh: (zh.prompts || {})[k] || null, status: provisional(k) }));
  Object.keys(en.notes || {}).forEach(k => ['title', 'heading', 'text'].forEach(f => add({ id: `${k}.${f}`, kind: 'record', src: en.notes[k].evidence || null, when: null, speaker: null, en: en.notes[k][f], zh: ((zh.notes || {})[k] || {})[f] || null, status: 'provisional' })));
  Object.keys(en.scenes || {}).forEach(k => { const s = en.scenes[k], z = (zh.scenes || {})[k] || {};
    ['place', 'time'].forEach(f => s[f] && add({ id: `${k}.${f}`, kind: 'scene', src: null, when: null, speaker: null, en: s[f], zh: z[f] || null, status: 'provisional' }));
    (s.hotspots || []).forEach(h => add({ id: `${k}.hotspot.${h.id}`, kind: 'hotspot', src: null, when: h.when || null, speaker: null, en: h.label, zh: (z.hotspots || {})[h.id] || null, status: 'provisional' }));
    if (s.back) add({ id: `${k}.back`, kind: 'hotspot', src: null, when: null, speaker: null, en: s.back.label, zh: z.back || null, status: 'provisional' });
    (s.onFirstEnter || []).forEach((a, i) => { if (a.title && (a.title.text || a.title.sub)) { const zt = (a.title.i18n ? null : z.title) || (a.title.i18n ? z[a.title.i18n[2]] : null) || {};
      ['kicker', 'text', 'sub'].forEach(f => a.title[f] && add({ id: `${k}.title${i}.${f}`, kind: 'title', src: null, when: a.if || null, speaker: null, en: a.title[f], zh: zt[f] || null, status: 'provisional' })); } }); });
}
// Inner: which prompt ids are catalogue text (card titles / bodies taken from string ids) and which are provisional
const INNER_CAT = /^inner_(card_|gull_obs_|gull_unk_|photo_inner_photo_ss_d25|board_confirm|res_h2_done$|res_h2_open$|res_sc_done$|wall_empty$|jr_task_)/;
route('Sherrard Sound (inner V1.4)', 'inner_', ['content/route-inner.js', 'content/route-inner.zh.js'], k => (INNER_CAT.test(k) ? 'catalogue or config' : 'provisional'));
route('Outer Pelagic (V3.3)', 'outer_', ['content/route-outer.js', 'content/route-outer.zh.js'], () => 'see tools/route-outer/README.md');
// Debrief draft (unchanged source; the localization authority for the debrief)
const D = JSON.parse(fs.readFileSync(DEBRIEF, 'utf8'));
Object.entries(D.strings).forEach(([k, v]) => rows.push({ set: 'Day 25 debrief (' + D.version + ')', id: k, kind: 'debrief', src: null, when: v.when || null, speaker: null, en: v.en, zh: v.zh,
  placeholders: holders(v.en).concat(holders(v.zh)).filter((x, i, a) => a.indexOf(x) === i), status: D.status }));
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'northlight_editorial_handoff.json'), JSON.stringify({ generated_from: { inner: 'content/route-inner*.js @ test/inner-v14-integration', outer: 'content/route-outer*.js @ test/inner-v14-integration', debrief: path.basename(DEBRIEF) },
  rules: ['Keep every id, src, when/if condition and placeholder exactly.', 'Revise en and zh together; a change to one is a change to both.', 'catalogue lines are approved package text: flag, do not rewrite, unless the owner asks.', 'provisional lines have no approved source yet: these are the main editorial targets.'],
  counts: rows.reduce((o, r) => { const k = r.set + ' · ' + r.status; o[k] = (o[k] || 0) + 1; return o; }, {}), strings: rows }, null, 1));
const md = ['# Northlight · bilingual editorial handoff', '', 'Generated from the repository content (read-only). Columns: id · kind · string id · condition · speaker · placeholders · EN · ZH · status.', ''];
let cur = null;
rows.forEach(r => { if (r.set !== cur) { cur = r.set; md.push('', '## ' + cur, '', '| id | kind | src | condition | who | {{ }} | EN | ZH | status |', '|---|---|---|---|---|---|---|---|---|'); }
  const c = x => String(x == null ? '' : Array.isArray(x) ? x.join(' & ') : x).replace(/\|/g, '\\|').replace(/\n/g, '<br>');
  md.push(`| ${c(r.id)} | ${r.kind} | ${c(r.src)} | ${c(r.when)} | ${c(r.speaker)} | ${c(r.placeholders)} | ${c(r.en)} | ${c(r.zh)} | ${c(r.status)} |`); });
fs.writeFileSync(path.join(OUT, 'northlight_editorial_handoff.md'), md.join('\n') + '\n');
const missingZh = rows.filter(r => r.en && !r.zh).map(r => r.set + ' ' + r.id);
console.log(JSON.stringify({ total: rows.length, counts: rows.reduce((o, r) => { o[r.set] = (o[r.set] || 0) + 1; return o; }, {}), missingZh: missingZh.slice(0, 20), missingZhCount: missingZh.length }, null, 1));
