/* Save/Load stage 4 · U0 static interface design: the mock game frame.
   NOT FUNCTIONAL. This script only picks one HARD-CODED mock state from the address (#state=…&lang=…) and lays out
   static markup for it. It loads no game script, never calls VoyageSave, and reads and writes no storage of any kind.
   The save shown is synthetic example data, not a player's save. Every control is inert. */
(function () {
  'use strict';
  const q = new URLSearchParams(location.hash.replace(/^#/, ''));
  const LANG = q.get('lang') === 'zh' ? 'zh' : 'en', ID = q.get('state') || '01';
  const S = window.SV_STRINGS, SH = window.SV_SHELL[LANG], I = LANG === 'zh' ? 1 : 0;
  const t = (k, v) => { let s = S[k][I]; Object.keys(v || {}).forEach(n => { s = s.replace('{' + n + '}', v[n]); }); return s; };
  // synthetic example save (two checkpoints of one voyage)
  const SAVE = { d: 23, t: '18:05', r: LANG === 'zh' ? 'Sherrard 海峡' : 'Sherrard Sound', date: LANG === 'zh' ? '2026年11月26日' : '26 Nov 2026', time: '13:05', when: LANG === 'zh' ? '今天 13:05' : 'today 13:05' };
  const EARLY = { d: 23, t: '14:10', r: null, date: SAVE.date, time: '12:48', when: LANG === 'zh' ? '今天 12:48' : 'today 12:48' };
  const PLAY = { d: 23, t: '08:30', r: null, date: SAVE.date, time: '13:05', when: SAVE.when };   // the play frames show the bridge at 08:30 ST
  const ICON = {
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8 12.3l2.8 2.8L16.2 9.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><path d="M12 7.6v.2" stroke-width="2.4"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.6"/><path d="M12 17.2v.2" stroke-width="2.4"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.2 12a7.8 7.8 0 1 0 2.5-5.7"/><path d="M3.5 4.2v4h4"/><path d="M12 8v4.3l2.8 1.8"/></svg>',
    off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M6 18L18 6"/></svg>',
    wait: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke-dasharray="3.2 3.4"/><path d="M12 7.8V12l2.6 1.7"/></svg>',
    tabs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="7.5" width="12" height="12" rx="1.5"/><path d="M8.5 7.5v-3h12v12h-5"/></svg>',
    bang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v8.5"/><path d="M12 18.6v.2"/></svg>',
    slash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 18L18 6"/></svg>'
  };
  const notice = (tone, icon, h, ps, act) => `<div class="sv-notice" data-tone="${tone}" role="status">${ICON[icon]}<div><h2>${h}</h2>${ps.map(p => Array.isArray(p) ? `<p class="sv-quiet">${p[0]}</p>` : `<p>${p}</p>`).join('')}${act ? `<div class="sv-notice-act">${act}</div>` : ''}</div></div>`;
  const voyage = s => `<div class="sv-voyage"><p class="start-h">${t('sum_kicker')}</p><p class="sv-voyage-line"><span>${t('sum_day', s)}</span><span>${t('sum_time', s)}</span>${s.r ? `<span>${t('sum_route', s)}</span>` : ''}</p><p class="sv-voyage-when">${t('sum_saved', s)}</p></div>`;
  const btnP = (k, cls) => `<button type="button" class="btn-primary ${cls || ''}">${t(k)}</button>`, btnG = k => `<button type="button" class="btn ghost">${t(k)}</button>`;
  const actions = h => `<div class="sv-actions">${h}</div>`;
  const BAD = k => notice('problem', 'warn', t('bad_h'), [t(k), t('bad_kept'), [t('bad_next')]]) + actions(btnG('btn_new'));
  const sheet = (title, ps, go) => `<div class="cb-sheet" role="dialog" aria-modal="true"><div class="cb-sheet-card sv-sheet-card"><h2>${title}</h2>${ps.map(p => Array.isArray(p) ? `<p class="sv-quiet">${p[0]}</p>` : `<p>${p}</p>`).join('')}<div class="cb-sheet-foot"><button type="button" class="cb-btn ghost sv-safe sv-focus">${t('ng_cancel')}</button><button type="button" class="sv-danger">${go}</button></div></div></div>`;
  // Settings: the Progress block. o: { tone, icon, head, lines[], disabled, act }
  const saveRow = o => `<div class="sv-save"><div class="p-row"><span class="p-label">${t('set_progress')}</span><button type="button" class="btn ghost"${o.disabled ? ' aria-disabled="true"' : ''}>${t('set_save')}</button></div>
    <p class="sv-state" data-tone="${o.tone || 'ok'}">${ICON[o.icon || 'ok']}<b>${o.head}</b>${(o.lines || []).map(l => `<span class="sv-line${l[1] ? ' sv-quiet' : ''}">${l[0]}</span>`).join('')}</p>${o.act ? `<div class="sv-notice-act">${o.act}</div>` : ''}<p class="p-help">${o.help === undefined ? t('set_auto') : o.help}</p></div>`;
  const savedLines = s => [[t('st_saved_at', s), true]];
  const unavailable = k => ({ disabled: true, tone: 'quiet', icon: 'wait', head: t(k), lines: (k === 'why_board' || k === 'why_endcard') ? savedLines(PLAY) : [[t('why_then')], [t('st_saved_at', PLAY), true]] });
  const gear = (tone, icon) => `<span class="sv-badge" data-tone="${tone}">${ICON[icon]}</span>`;
  const pill = (tone, icon, text, brief) => `<span class="sv-pill${brief ? ' is-brief' : ''}" data-tone="${tone}" role="status">${ICON[icon]}${text}</span>`;
  const ptSwitch = on => `<div class="sv-pt"><span>${t('pt_label')}</span><div class="seg" role="group"><button type="button" aria-pressed="${!on}">${t('pt_off')}</button><button type="button" aria-pressed="${!!on}">${t('pt_on')}</button></div></div>`;

  /* The mock states. view: 'start' (the start card over the Day 22 wheelhouse) or 'play' (Day 23 bridge).
     start: what replaces the Start button · sheet: a confirmation · panel: Settings open · badge / pill: HUD indicator */
  const failed = { tone: 'problem', icon: 'warn', head: t('st_failed'), lines: [[t('st_failed_full')], [t('st_failed_p')], [t('st_saved_at', PLAY), true]], act: btnG('st_retry') };
  const STATES = {
    '01':  { view: 'start', keep: true },
    '02':  { view: 'start', start: voyage(SAVE) + actions(btnP('btn_continue') + btnG('btn_new')) },
    '02b': { view: 'start', start: voyage(EARLY) + actions(btnP('btn_continue') + btnG('btn_new')) },
    '02x': { view: 'start', alt: true, start: voyage(SAVE) + actions(btnP('btn_continue') + btnG('btn_new')) },
    '03a': { view: 'start', start: voyage(SAVE) + actions(btnP('btn_continue') + btnG('btn_new')), sheet: sheet(t('ng_title'), [t('ng_body'), [t('ng_body_what', SAVE)]], t('ng_go')) },
    '03b': { view: 'start', start: BAD('bad_newer'), sheet: sheet(t('ng_title'), [t('ng_body_refused')], t('ng_go')) },
    '03c': { view: 'start', start: BAD('bad_damaged'), sheet: sheet(t('ng_title'), [t('ng_body_damaged')], t('ng_go')) },
    '03d': { view: 'start', start: notice('problem', 'warn', t('ng_kept_failed_h'), [t('ng_kept_failed'), [t('bad_newer')]]) + actions(btnG('btn_new')) },
    '03e': { view: 'start', start: notice('caution', 'tabs', t('ng_changed_h'), [t('ng_changed')]) + actions(btnG('btn_reload')) },
    '04':  { view: 'start', start: notice('caution', 'back', t('rec_h'), [t('rec_p')]) + voyage(EARLY) + actions(btnP('btn_continue') + btnG('btn_new')) },
    '05a': { view: 'start', start: BAD('bad_damaged') },
    '05b': { view: 'start', start: BAD('bad_head') },
    '05c': { view: 'start', start: BAD('bad_newer') },
    '05d': { view: 'start', start: BAD('bad_invalid') },
    '05e': { view: 'start', start: BAD('bad_content') },
    '05f': { view: 'start', start: BAD('bad_refused') },
    '06':  { view: 'start', keep: true, before: notice('info', 'off', t('nostore_h'), [t('nostore_p')]) },
    '07a': { view: 'play', panel: saveRow({ head: t('st_saved'), lines: savedLines(PLAY) }) },
    '07b': { view: 'play', panel: saveRow({ tone: 'quiet', icon: 'info', head: t('st_unsaved'), lines: [[t('st_unsaved_p')]] }) },
    '08a': { view: 'play', dialogue: true, panel: saveRow(unavailable('why_talk')) },
    '08b': { view: 'play', dialogue: true, panel: saveRow(unavailable('why_choice')) },
    '08c': { view: 'play', panel: saveRow(unavailable('why_scene')) },
    '08d': { view: 'play', panel: saveRow(unavailable('why_confirm')) },
    '08e': { view: 'play', panel: saveRow(unavailable('why_board')) },
    '08f': { view: 'play', panel: saveRow(unavailable('why_replay')) },
    '08g': { view: 'play', panel: saveRow(unavailable('why_settle')) },
    '08h': { view: 'play', panel: saveRow(unavailable('why_endcard')) },
    '08i': { view: 'play', panel: saveRow(unavailable('why_other')) },
    '09a': { view: 'play', pill: pill('ok', 'ok', t('ind_saved'), true) },
    '09b': { view: 'play', pill: pill('quiet', 'wait', t('st_saving'), true) },
    '09c': { view: 'play' },
    '09d': { view: 'play', dialogue: true },
    '09e': { view: 'play', badge: gear('problem', 'bang'), pill: pill('problem', 'warn', t('st_failed')) },
    '09f': { view: 'play', badge: gear('quiet', 'slash'), pill: pill('quiet', 'off', t('st_off')) },
    '09g': { view: 'play', badge: gear('problem', 'bang'), pill: pill('problem', 'tabs', t('st_stale')) },
    '09s': { view: 'play', badge: gear('problem', 'bang'), panel: saveRow(failed) },
    '09t': { view: 'play', badge: gear('quiet', 'slash'), panel: saveRow({ disabled: true, tone: 'quiet', icon: 'off', head: t('st_off'), lines: [[t('st_off_store')]], help: '' }) },
    '09u': { view: 'play', badge: gear('problem', 'bang'), panel: saveRow({ tone: 'problem', icon: 'warn', head: t('st_failed'), lines: [[t('st_failed_keep')], [t('st_saved_at', PLAY), true]], act: btnG('btn_reload'), disabled: true, help: '' }) },
    '10a': { view: 'play', badge: gear('problem', 'bang'), panel: saveRow({ disabled: true, tone: 'problem', icon: 'tabs', head: t('st_stale'), lines: [[t('stale_adv_p')], [t('stale_last', PLAY), true], [t('stale_reload_p'), true]], act: btnG('stale_reload'), help: '' }) },
    '10b': { view: 'play', badge: gear('problem', 'bang'), panel: saveRow({ disabled: true, tone: 'problem', icon: 'tabs', head: t('st_stale'), lines: [[t('stale_rep_p')], [t('stale_last', PLAY), true], [t('stale_reload_p'), true]], act: btnG('stale_reload'), help: '' }) },
    '11':  { view: 'start', start: notice('caution', 'wait', t('ngu_h'), [t('ngu_p'), t('ngu_p2')]) + actions(btnP('ngu_check')) },
    '11b': { view: 'start', start: notice('caution', 'wait', t('ngu_h'), [t('ngu_p'), t('ngu_p2'), [t('ngu_still')]]) + actions(btnP('ngu_check')) },
    '12a': { view: 'start', start: voyage(SAVE) + actions(btnP('btn_continue') + btnG('btn_new')), pt: false },
    '12b': { view: 'start', keep: true, pt: true },
    '12c': { view: 'play', panel: saveRow({ disabled: true, tone: 'quiet', icon: 'off', head: t('st_off'), lines: [[t('pt_set')]], help: '' }) },
    '13a': { view: 'start', start: voyage(SAVE) + actions(`<button type="button" class="btn-primary sv-busy" aria-disabled="true">${t('btn_continuing')}</button>`) },
    '13b': { view: 'play', dialogue: true, pill: pill('info', 'back', t('ind_continue', PLAY), true) },
    '14':  { view: 'play', panel: saveRow({ head: t('st_saved'), lines: savedLines(PLAY) }), fac: 'failed' },
    '14b': { view: 'play', panel: saveRow({ head: t('st_saved'), lines: savedLines(PLAY) }), fac: 'pending' }
  };
  const st = STATES[ID] || STATES['01'];
  document.documentElement.lang = LANG === 'zh' ? 'zh-Hans' : 'en';
  const play = st.view === 'play';
  const app = document.getElementById('app');
  app.innerHTML = (play ? SH.hud_d23 : SH.hud_d22) + `<main class="frame${st.dialogue ? ' has-dialogue' : ''}" id="frame"><div class="stage" id="stage"><div class="scene-motion"><div class="world"><img class="sv-still" alt="" src="assets/${play ? 'scene-d23-bridge' : 'scene-d22-wheelhouse'}.jpg"></div></div>${play ? '' : SH.start}</div>${st.dialogue ? SH.dialogue : ''}</main>` + (st.panel ? SH.panel : '');
  app.classList.add('sv-inert'); if (st.alt) app.classList.add('sv-alt');
  if (!play) {
    const card = app.querySelector('.start-card'), b = card.querySelector('#btn-start'), pt = card.querySelector('.start-pt');
    if (st.before) b.insertAdjacentHTML('beforebegin', st.before);
    if (!st.keep) { b.insertAdjacentHTML('beforebegin', st.start); b.remove(); }
    if (st.pt !== undefined && pt) { pt.insertAdjacentHTML('afterend', ptSwitch(st.pt) + (st.pt ? `<p class="sv-pt-note">${t('pt_note')}</p>` : '')); }
  }
  if (st.panel) {
    const body = app.querySelector('#panel-body'); body.insertAdjacentHTML('afterbegin', st.panel);
    const first = body.querySelector('.sv-save + .p-row'); if (first) first.style.borderTop = '1px solid var(--rule)';
    if (st.fac) { const d = body.querySelector('.p-details'); d.open = true; const k = st.fac === 'failed' ? `<b>${t('rr_failed')}</b> · RUN_RECORD_WRITE_FAILED` : `<b>${t('rr_pending')}</b> · NOT_PUBLISHED`;
      d.querySelector('summary').insertAdjacentHTML('afterend', `<div class="p-row"><span class="p-label">${t('rr_label')}</span><p class="sv-fac">${k}<br>${t('rr_note')}</p></div>`); }
  }
  if (st.badge) app.querySelector('#btn-settings').insertAdjacentHTML('beforeend', st.badge);
  if (st.pill) app.querySelector('#hud').insertAdjacentHTML('beforeend', st.pill);
  if (st.sheet) app.insertAdjacentHTML('beforeend', st.sheet);
  window.SV_STATE_IDS = Object.keys(STATES);
})();
