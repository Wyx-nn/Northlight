/* Save/Load stage 4 · U0 static interface design, revision 2: the mock game frame.
   NOT FUNCTIONAL. This script only picks one HARD-CODED mock state from the address (#state=…&lang=…) and lays out
   static markup for it. It loads no game script, never calls VoyageSave, and reads and writes no storage of any kind.
   The save shown is synthetic example data, not a player's save. Every control is inert. */
(function () {
  'use strict';
  const q = new URLSearchParams(location.hash.replace(/^#/, ''));
  const LANG = q.get('lang') === 'zh' ? 'zh' : 'en', ID = q.get('state') || '01';
  const S = window.SV_STRINGS, SH = window.SV_SHELL[LANG], I = LANG === 'zh' ? 1 : 0, ZH = LANG === 'zh';
  const t = (k, v) => { let s = S[k][I]; Object.keys(v || {}).forEach(n => { s = s.replace('{' + n + '}', v[n]); }); return s; };
  // synthetic example saves (not a player's data)
  const DATE = ZH ? '2026年11月26日' : '26 Nov 2026';
  const SAVE = { d: 23, t: '18:05', r: ZH ? 'Sherrard 海峡' : 'Sherrard Sound', date: DATE, time: '13:05' };
  const EARLY = { d: 23, t: '14:10', r: null, date: DATE, time: '12:48' };
  const PLAY = { d: 23, t: '08:30', when: ZH ? '今天 13:05' : 'Today, 13:05' };            // the play frames show the bridge at 08:30 ST
  const DUSK = { d: 23, t: '17:30', when: ZH ? '今天 14:52' : 'Today, 14:52' };            // the end-card frames: the last save that succeeded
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
  const para = ps => ps.map(p => Array.isArray(p) ? `<p class="sv-quiet">${p[0]}</p>` : `<p>${p}</p>`).join('');
  const notice = (tone, icon, h, ps) => `<div class="sv-notice" data-tone="${tone}" role="status">${ICON[icon]}<div><h2>${h}</h2>${para(ps)}</div></div>`;
  const voyage = s => `<div class="sv-voyage"><p class="start-h">${t('sum_kicker')}</p><p class="sv-voyage-line"><span>${t('sum_day', s)}</span><span>${t('sum_time', s)}</span>${s.r ? `<span>${t('sum_route', s)}</span>` : ''}</p><p class="sv-voyage-when">${t('sum_saved', s)}</p></div>`;
  const btnP = (k, cls) => `<button type="button" class="btn-primary ${cls || ''}">${t(k)}</button>`, btnG = k => `<button type="button" class="btn ghost">${t(k)}</button>`;
  const actions = (h, note) => `<div class="sv-actions">${h}</div>` + (note ? `<p class="sv-choice">${note}</p>` : '');
  const CONT = actions(btnP('btn_continue') + btnG('btn_new'));
  // a save that cannot be restored: two distinct ways on, neither of them Continue
  const TWO = actions(btnG('btn_new') + btnG('btn_nosave'), t('bad_choice_new') + '<br>' + t('bad_choice_keep'));
  const BAD = k => notice('problem', 'warn', t('bad_h'), [t(k), [t('bad_kept')]]) + TWO;
  const sheet = (ps) => `<div class="cb-sheet" role="dialog" aria-modal="true"><div class="cb-sheet-card sv-sheet-card"><h2>${t('ng_title')}</h2>${para(ps)}<div class="cb-sheet-foot"><button type="button" class="cb-btn ghost sv-safe sv-focus">${t('ng_cancel')}</button><button type="button" class="sv-danger">${t('ng_go')}</button></div></div></div>`;
  /* Settings: the Progress block. Whether Save Game can be used NOW (why) and what IS saved (the status) are two
     separate lines: a checkpoint being unavailable says nothing about the save, and the reverse.
     o: { why, tone, icon, head, lines[[text, quiet]], act, help } */
  const line = (icon, tone, head, lines) => `<p class="sv-state" data-tone="${tone}">${ICON[icon]}<b>${head}</b>${(lines || []).map(l => `<span class="sv-line${l[1] ? ' sv-quiet' : ''}">${l[0]}</span>`).join('')}</p>`;
  const saveRow = o => `<div class="sv-save"><div class="p-row"><span class="p-label">${t('set_progress')}</span><button type="button" class="btn ghost"${o.why || o.disabled ? ' aria-disabled="true"' : ''}>${t('set_save')}</button></div>`
    + (o.why ? `<p class="sv-why">${ICON.wait}<span>${t(o.why)}</span></p>` : '') + line(o.icon || 'ok', o.tone || 'ok', o.head, o.lines) + (o.act ? `<div class="sv-notice-act">${o.act}</div>` : '') + (o.help === false ? '' : `<p class="p-help">${t('set_auto')}</p>`) + `</div>`;
  const last = s => [t('st_last', s), true];
  const SAVED = { head: t('st_saved'), lines: [last(PLAY)] };
  const CHANGED = why => ({ why, tone: 'quiet', icon: 'info', head: t('st_changed'), lines: [last(PLAY)] });
  const gear = (tone, icon) => `<span class="sv-badge" data-tone="${tone}">${ICON[icon]}</span>`;
  const pill = (tone, icon, text, brief) => `<span class="sv-pill${brief ? ' is-brief' : ''}" data-tone="${tone}" role="status">${ICON[icon]}${text}</span>`;
  const BANG = gear('problem', 'bang'), SLASH = gear('quiet', 'slash');

  /* The mock states.
     view: 'start' (start card over the opening scene, quiet top bar) · 'play' (Day 23 bridge) · 'end' (Day 23 end card)
     start: what stands in place of the Start button (the card then uses the returning-player order)
     keep: the Start button stays (first-time order) · before: a notice above it
     sheet · panel (Settings open; true = no Progress block) · badge / pill (indicator) · fac · note */
  const STATES = {
    '01':  { view: 'start', keep: true },
    '02':  { view: 'start', start: voyage(SAVE) + CONT },
    '02b': { view: 'start', start: voyage(EARLY) + CONT },
    '03a': { view: 'start', start: voyage(SAVE) + CONT, sheet: sheet([t('ng_body'), [t('ng_body_what', SAVE)]]) },
    '03b': { view: 'start', start: BAD('bad_newer'), sheet: sheet([t('ng_body_cannot'), [t('ng_body_kept')]]) },
    '03c': { view: 'start', start: BAD('bad_damaged'), sheet: sheet([t('ng_body_cannot')]) },
    '03d': { view: 'start', start: notice('problem', 'warn', t('ng_kept_failed_h'), [t('ng_kept_failed'), [t('bad_newer')]]) + TWO },
    '03e': { view: 'start', start: notice('caution', 'tabs', t('ng_changed_h'), [t('ng_changed')]) + actions(btnG('btn_reload')) },
    '04':  { view: 'start', start: notice('caution', 'back', t('rec_h'), [t('rec_p')]) + voyage(EARLY) + CONT },
    '05a': { view: 'start', start: BAD('bad_damaged') },
    '05b': { view: 'start', start: BAD('bad_head') },
    '05c': { view: 'start', start: BAD('bad_newer') },
    '05d': { view: 'start', start: BAD('bad_invalid') },
    '05e': { view: 'start', start: BAD('bad_content') },
    '05f': { view: 'start', start: BAD('bad_refused') },
    '05p': { view: 'play', badge: SLASH, pill: pill('quiet', 'off', t('st_off')) },
    '05q': { view: 'play', badge: SLASH, panel: saveRow({ disabled: true, tone: 'quiet', icon: 'off', head: t('st_off'), lines: [[t('st_off_refused')]], help: false }) },
    '06':  { view: 'start', keep: true, before: notice('info', 'off', t('nostore_h'), [t('nostore_p')]) },
    '07a': { view: 'play', panel: saveRow(SAVED) },
    '07b': { view: 'play', panel: saveRow({ tone: 'quiet', icon: 'info', head: t('st_unsaved') }) },
    '08a': { view: 'play', panel: saveRow(CHANGED('why_busy')) },
    '08b': { view: 'play', dialogue: true, panel: saveRow(CHANGED('why_talk')) },
    '08c': { view: 'play', panel: saveRow(CHANGED('why_sheet')) },
    '08d': { view: 'play', panel: saveRow(CHANGED('why_board')) },
    '08e': { view: 'play', panel: saveRow(CHANGED('why_replay')) },
    '08f': { view: 'play', panel: saveRow(CHANGED('why_other')) },
    '08g': { view: 'end', badge: BANG, panel: saveRow({ why: 'why_endcard', tone: 'problem', icon: 'warn', head: t('st_failed'), lines: [[t('st_failed_p')], last(DUSK)] }) },
    '08h': { view: 'end', badge: BANG, pill: pill('problem', 'warn', t('st_failed')) },
    '08i': { view: 'end', panel: saveRow({ why: 'why_endcard', head: t('st_saved'), lines: [[t('st_last', { d: 23, t: '18:00', when: ZH ? '今天 15:20' : 'Today, 15:20' }), true]] }) },
    '09a': { view: 'play', pill: pill('ok', 'ok', t('ind_saved'), true) },
    '09b': { view: 'play', pill: pill('ok', 'ok', t('ind_saved_manual'), true) },
    '09c': { view: 'play' },
    '09d': { view: 'play', dialogue: true, pill: pill('quiet', 'wait', t('ind_pending'), true) },
    '09e': { view: 'play', badge: BANG, pill: pill('problem', 'warn', t('st_failed')) },
    '09f': { view: 'play', badge: SLASH, pill: pill('quiet', 'off', t('st_off')) },
    '09g': { view: 'play', badge: BANG, pill: pill('problem', 'tabs', t('st_stale')) },
    '09s': { view: 'play', badge: BANG, panel: saveRow({ tone: 'problem', icon: 'warn', head: t('st_failed'), lines: [[t('st_failed_full')], [t('st_failed_p')], last(PLAY)], act: btnG('st_retry') }) },
    '09t': { view: 'play', badge: SLASH, panel: saveRow({ disabled: true, tone: 'quiet', icon: 'off', head: t('st_off'), lines: [[t('st_off_store')]], help: false }) },
    '09u': { view: 'play', badge: BANG, panel: saveRow({ disabled: true, tone: 'problem', icon: 'warn', head: t('st_failed'), lines: [[t('st_failed_keep')], last(PLAY)], act: btnG('btn_reload'), help: false }) },
    '10a': { view: 'play', badge: BANG, panel: saveRow({ disabled: true, tone: 'problem', icon: 'tabs', head: t('st_stale'), lines: [[t('stale_p')], [t('stale_reload_p')], last(PLAY)], act: btnG('stale_reload'), help: false }) },
    '11':  { view: 'start', start: notice('caution', 'wait', t('ngu_h'), [t('ngu_p'), t('ngu_p2')]) + actions(btnP('ngu_check')) },
    '11b': { view: 'start', start: notice('caution', 'wait', t('ngu_h'), [t('ngu_p'), t('ngu_p2'), [t('ngu_still')]]) + actions(btnP('ngu_check')) },
    '12a': { view: 'start', start: voyage(SAVE) + CONT, panel: true },
    '12b': { view: 'start', start: voyage(SAVE) + CONT, panel: true, fac: 'pt-off' },
    '12c': { view: 'start', keep: true, note: true },
    '12d': { view: 'start', keep: true, note: true, panel: true, fac: 'pt-on' },
    '12e': { view: 'play', panel: saveRow({ disabled: true, tone: 'quiet', icon: 'off', head: t('st_off'), lines: [[t('pt_set')]], help: false }) },
    '13a': { view: 'start', start: voyage(SAVE) + actions(`<button type="button" class="btn-primary sv-busy" aria-disabled="true">${t('btn_continuing')}</button>`) },
    '13b': { view: 'play', dialogue: true, pill: pill('info', 'back', t('ind_continue', PLAY), true) },
    '14':  { view: 'play', panel: saveRow(SAVED), fac: 'rr-failed' },
    '14b': { view: 'play', panel: saveRow(SAVED), fac: 'rr-pending' }
  };
  const st = STATES[ID] || STATES['01'];
  document.documentElement.lang = ZH ? 'zh-Hans' : 'en';
  const v = st.view, app = document.getElementById('app');
  const still = v === 'play' ? 'scene-d23-bridge.jpg' : v === 'end' ? 'endcard-d23.' + LANG + '.jpg' : 'scene-d22-wheelhouse.jpg';
  app.innerHTML = (v === 'play' ? SH.hud_d23 : v === 'end' ? SH.hud_end : SH.hud_d22) + `<main class="frame${st.dialogue ? ' has-dialogue' : ''}" id="frame"><div class="stage" id="stage"><div class="scene-motion"><div class="world"><img class="sv-still" alt="" src="assets/${still}"></div></div>${v === 'start' ? SH.start : ''}</div>${st.dialogue ? SH.dialogue : ''}</main>` + (st.panel ? SH.panel : '');
  app.classList.add('sv-inert');
  if (v === 'start') {
    /* While the start card is up, the top bar shows no voyage state: the name of the game and the ship, Sound, Settings. */
    app.classList.add('sv-starthud');
    const card = app.querySelector('.start-card'), b = card.querySelector('#btn-start'), pt = card.querySelector('.start-pt');
    card.querySelector('.start-when').textContent = t('start_when');
    const mission = card.querySelector('.start-brief .start-p'); if (mission) mission.textContent = t('start_mission');
    if (st.before) b.insertAdjacentHTML('beforebegin', st.before);
    if (!st.keep) { card.classList.add('sv-returning'); b.insertAdjacentHTML('beforebegin', st.start); b.remove(); }
    if (st.note && pt) pt.insertAdjacentHTML('afterend', `<p class="sv-pt-note">${t('pt_note')}</p>`);
  }
  if (st.panel) {
    const body = app.querySelector('#panel-body'), d = body.querySelector('.p-details');
    if (st.panel !== true) { body.insertAdjacentHTML('afterbegin', st.panel); const first = body.querySelector('.sv-save + .p-row'); if (first) first.style.borderTop = '1px solid var(--rule)'; }
    if (st.fac) { d.open = true; let row;
      if (st.fac === 'pt-off' || st.fac === 'pt-on') { const on = st.fac === 'pt-on';
        row = `<div class="p-row sv-pt-row"><span class="p-label">${t('pt_label')}</span><span class="sv-pt-ctl"><span class="sv-fac"><b>${t(on ? 'pt_state_on' : 'pt_state_off')}</b></span><button type="button" class="btn ghost">${t(on ? 'pt_turn_off' : 'pt_turn_on')}</button></span></div><p class="p-help">${t('pt_help')}</p>`; }
      else { const k = st.fac === 'rr-failed' ? `<b>${t('rr_failed')}</b> · RUN_RECORD_WRITE_FAILED` : `<b>${t('rr_pending')}</b> · NOT_PUBLISHED`;
        row = `<div class="p-row"><span class="p-label">${t('rr_label')}</span><p class="sv-fac">${k}<br>${t('rr_note')}</p></div>`; }
      d.querySelector('summary').insertAdjacentHTML('afterend', row); }
  }
  if (st.badge) app.querySelector('#btn-settings').insertAdjacentHTML('beforeend', st.badge);
  if (st.pill) app.querySelector('#hud').insertAdjacentHTML('beforeend', st.pill);
  if (st.sheet) app.insertAdjacentHTML('beforeend', st.sheet);
  window.SV_STATE_IDS = Object.keys(STATES);
})();
