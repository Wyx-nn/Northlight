/* cards.js */
/* cards.js */
/*
 * Voyage Game — card lifecycle and the "stamped into the Journal" animation (shared by every day)
 *
 * The game has exactly three card types [CONFIRMED]: Crew Cards (chart.js), Evidence Cards and
 * Memory Cards. This file keeps the record for Evidence and Memory Cards:
 *   availableAt    when the player could first have found it (its hotspot first appeared; task
 *                  results become available when the task produces them)
 *   obtainedAt     when it went into the Journal (always automatic)
 *   firstViewedAt  when the player first opened it in the Journal or on the board (null until then)
 * Times are ms from session start, plus ship time. Logged as card_available, card_obtained and
 * card_first_viewed. A new card plays a short stamp (about 1 s) and never opens the Journal;
 * viewing an old card again never replays it.
 *
 * API (window.VoyageCards): obtain(id, { type, day, via, title }) → Promise · viewed(id, where)
 *   available(id, data) · snapshot() · unseen() · seenAll() · onChange(fn)
 */
(function () {
  'use strict';
  const V = window.Voyage, C = window.VOYAGE_CONTENT;
  if (!V) return;

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const UI = { card_MEMORY: 'Memory card', card_EVIDENCE: 'Evidence card', card_recorded: 'In the Journal',
    card_new: 'New evidence', card_added: 'Added to Captain’s Journal', card_close: 'Close', card_enlarge: 'Enlarge card', card_noart: 'No card artwork supplied' };
  const UI_ZH = { card_new: '新证据', card_added: '已收进船长手记', card_close: '关闭', card_enlarge: '放大卡片', card_noart: '这张证据暂无卡面图' };
  const ui = k => { const z = V.settings.lang !== 'en' && V.i18n[V.settings.lang]; return (z && z.ui && z.ui[k]) || (V.settings.lang !== 'en' && UI_ZH[k]) || UI[k]; };

  /* [Evidence Card artwork] Team-supplied card faces, mapped by what each card shows to the evidence it belongs to.
     Evidence with no entry has no artwork and shows a plain paper card instead (never another card's art).
     - hold2_support_gap draws a measured gap, so it is used only for the four results that found movement; the four
       "nothing moving" results have their own "No loose movement" cards.
     - radio_northern_star (replaced 11-17 by the team's corrected card, "Contact time: 13:10") fits both versions of the
       13:10 contact, Claire's and the Captain's. */
  const ARTMAP = {
    EV_P_CRATE04: 'crate04_humidity', EV_P_OPTIONS: 'two_options', EV_P_CHECKS: 'crate04_checks',
    EV_P_LOG_1130: 'terskel_log', EV_BRIEFING: 'briefing_note',
    // four "no loose movement" cards, one per version of the nothing-moving Hold 2 result (which picture goes with which
    // version was not specified by the team; the one showing a single inspector is Sam's solo check)
    EV_HOLD2_OK: 'hold2_ok_b', EV_HOLD2_OK_CAPT: 'hold2_ok_c', EV_HOLD2_OK_TEAM: 'hold2_ok_a', EV_HOLD2_OK_MAREK: 'hold2_ok_d',
    EV_NIGHT_LOG: 'night_log', EV_HOLD2_TAG: 'hold2_record', EV_OLD_FAX: 'weather_fax',
    EV_WX_CLAIRE: 'pressure_log', EV_WX_CAPTAIN: 'pressure_log', EV_WX_SAM: 'pressure_log',
    EV_RADIO_CLAIRE: 'radio_northern_star', EV_RADIO_CAPTAIN: 'radio_northern_star', EV_RADIO_SAM: 'radio_coast',
    EV_HOLD2_FOUND: 'hold2_support_gap', EV_HOLD2_FOUND_CAPT: 'hold2_support_gap', EV_HOLD2_MAREK: 'hold2_support_gap', EV_HOLD2_TEAM: 'hold2_support_gap'
  };
  const ARTS = window.VOYAGE_CARD_ART || {};
  const art = id => { const k = ARTMAP[id], a = k && ARTS[k]; return a ? { key: k, src: a.src, w: a.w, h: a.h, previewBox: a.previewBox } : null; };

  const cards = {}, order = [], listeners = [];
  let seenUpTo = 0;
  const rec = id => cards[id] || (cards[id] = { id, type: null, day: null, via: null,
    availableAt: null, availableShip: null, obtainedAt: null, obtainedShip: null, obtainedScene: null, obtainedPeriod: null,
    firstViewedAt: null, firstViewedWhere: null, views: 0, stampPlayed: false });
  // Where the player was when it happened. In a memory scene the ship time is the remembered day's time, not the present.
  const here = () => { const id = V.state.scene, sc = (id && C.scenes[id]) || {}; return { scene: id || null, period: sc.period || 'present' }; };
  const notify = () => listeners.forEach(fn => { try { fn(); } catch (_) { /* never stop the game */ } });

  // [v0.9.1] 'card:ID' conditions in content (engine.js test): true once the card is in the Journal.
  if (V.conditions) V.conditions.card = id => !!(cards[id] && cards[id].obtainedAt != null);

  function available(id, data) {
    const r = rec(id);
    if (r.availableAt != null) return;
    r.availableAt = V.log.now(); r.availableShip = V.shipTime();
    V.log.log('card_available', Object.assign({ card_id: id, ship_time: r.availableShip, period: here().period }, data || {}));
  }

  function obtain(id, o) {
    o = o || {};
    const r = rec(id);
    if (r.obtainedAt != null) return Promise.resolve(false);
    r.type = o.type || 'EVIDENCE'; r.day = o.day || null; r.via = o.via || null;
    if (r.availableAt == null) { r.availableAt = V.log.now(); r.availableShip = V.shipTime(); }
    r.obtainedAt = V.log.now(); r.obtainedShip = V.shipTime();
    const h = here(); r.obtainedScene = h.scene; r.obtainedPeriod = h.period;
    order.push(id);
    V.log.log('card_obtained', { card_id: id, card_type: r.type, day: r.day, via: r.via, auto_recorded: true, ship_time: r.obtainedShip, period: h.period, available_ms: r.availableAt });
    notify();
    const title = typeof o.title === 'function' ? o.title() : (o.title || id);
    return stamp(r, title);
  }

  function viewed(id, where) {
    const r = cards[id]; if (!r || r.obtainedAt == null) return;
    r.views++;
    if (r.firstViewedAt != null) return;
    r.firstViewedAt = V.log.now(); r.firstViewedWhere = where;
    V.log.log('card_first_viewed', { card_id: id, card_type: r.type, where, after_obtained_ms: r.firstViewedAt - r.obtainedAt });
    notify();
  }

  // Cards obtained since the player last opened the Journal (drives the small count on the Journal button).
  const unseen = () => Math.max(0, order.length - seenUpTo);
  function seenAll() { if (seenUpTo !== order.length) { seenUpTo = order.length; notify(); } }

  const snapshot = () => order.concat(Object.keys(cards).filter(id => !order.includes(id))).map(id => {
    const r = cards[id];
    return { id, type: r.type, day: r.day, via: r.via, available_ms: r.availableAt, available_ship: r.availableShip,
      obtained_ms: r.obtainedAt, obtained_ship: r.obtainedShip, obtained_scene: r.obtainedScene, obtained_period: r.obtainedPeriod, first_viewed_ms: r.firstViewedAt, first_viewed_where: r.firstViewedWhere, views: r.views };
  });

  /* ── The stamp: a small card drops in by the Journal button, gets stamped, and is filed ── */
  const host = document.createElement('div');
  host.className = 'stamp-host'; host.setAttribute('aria-live', 'polite');
  document.body.appendChild(host);
  let queue = Promise.resolve();
  function stamp(r, title) {
    const p = queue.then(() => play(r, title));
    queue = p.catch(() => {});
    return p;
  }
  async function play(r, title) {
    r.stampPlayed = true;
    const a = r.type === 'EVIDENCE' ? art(r.id) : null, ev = r.type === 'EVIDENCE';
    const n = document.createElement('div');
    n.className = 'stamp is-' + r.type.toLowerCase() + (ev ? ' is-new' : '') + (a ? ' has-art' : '');
    n.setAttribute('role', 'status'); n.dataset.card = r.id;
    // Evidence: "NEW EVIDENCE" + the card face (when artwork exists) + "Added to Captain's Journal". Memory cards keep
    // their own plain slip, so the two families never look alike.
    n.innerHTML = ev
      ? `<span class="stamp-kind">${esc(ui('card_new'))}</span>${a ? `<span class="stamp-art"><img src="${a.src}" width="${a.w}" height="${a.h}" alt=""></span>` : ''}<b class="stamp-title">${esc(title)}</b><span class="stamp-added">${esc(ui('card_added'))}</span><span class="stamp-mark" aria-hidden="true">${esc(ui('card_recorded'))}</span>`
      : `<span class="stamp-kind">${esc(ui('card_' + r.type))}</span><b class="stamp-title">${esc(title)}</b><span class="stamp-mark" aria-hidden="true">${esc(ui('card_recorded'))}</span>`;
    // Drop in just under the Journal button, so the card visibly goes "into" it.
    const jb = document.getElementById('btn-journal'), w = Math.min(280, innerWidth - 32);
    const rr = jb ? jb.getBoundingClientRect() : { left: innerWidth - w - 16, width: w, bottom: 48 };
    host.style.top = Math.round(rr.bottom + 8) + 'px';
    host.style.left = Math.round(Math.max(16, Math.min(innerWidth - w - 16, rr.left + rr.width / 2 - w / 2))) + 'px';
    host.appendChild(n);
    if (window.VoyageSfx) window.VoyageSfx.play('stamp');
    V.log.log('card_reveal_shown', { card_id: r.id, card_type: r.type, artwork: a ? a.key : null });
    // The game carries on after ~1 s as before; an evidence card stays on screen a little longer, then files itself.
    const stay = ev ? (a ? 3000 : 2200) : 0;
    const file = () => { n.remove(); if (V.guideRefresh) V.guideRefresh(); const b = document.getElementById('btn-journal');
      if (b && !reduce) { b.classList.remove('is-bump'); void b.offsetWidth; b.classList.add('is-bump'); } };
    await sleep(reduce ? 900 : 1050);
    if (stay) setTimeout(() => { n.classList.add('is-out'); setTimeout(file, reduce ? 0 : 320); }, stay - 1050); else file();
    return true;
  }

  /* Enlarged card: the card face (or a plain paper card when no artwork was supplied) with the record's own title and
     source line. Opened only by the player from the Journal; closing returns to exactly where they were. */
  const zoomBox = document.createElement('div');
  zoomBox.id = 'card-zoom'; zoomBox.hidden = true; zoomBox.setAttribute('role', 'dialog'); zoomBox.setAttribute('aria-modal', 'true');
  document.body.appendChild(zoomBox);
  let zoomBack = null, zoomId = null, zoomAt = 0;
  function zoom(id, o) {
    o = o || {};
    const a = art(id); zoomBack = document.activeElement; zoomId = id; zoomAt = V.log.now();
    zoomBox.innerHTML = `<div class="cz-inner"><button type="button" class="cz-x" data-czx>${esc(ui('card_close'))} ✕</button>
      ${a ? `<img class="cz-img" src="${a.src}" width="${a.w}" height="${a.h}" alt="${esc(o.title || '')}">` : `<div class="cz-plain"><span>${esc(ui('card_EVIDENCE'))}</span><b>${esc(o.title || id)}</b><i>${esc(ui('card_noart'))}</i></div>`}
      <p class="cz-cap"><b>${esc(o.title || '')}</b>${o.source ? `<span>${esc(o.source)}</span>` : ''}</p></div>`;
    zoomBox.setAttribute('aria-label', o.title || ui('card_EVIDENCE'));
    zoomBox.hidden = false;
    zoomBox.querySelector('[data-czx]').focus({ preventScroll: true });
    V.log.log('card_zoom_open', { card_id: id, artwork: a ? a.key : null, via: o.via || 'journal' });
  }
  function unzoom(how) {
    if (zoomBox.hidden) return;
    zoomBox.hidden = true; zoomBox.innerHTML = '';
    V.log.log('card_zoom_close', { card_id: zoomId, how: how || 'button', open_ms: V.log.now() - zoomAt });
    if (zoomBack && zoomBack.isConnected && zoomBack.focus) zoomBack.focus({ preventScroll: true });
    zoomBack = null; zoomId = null;
  }
  zoomBox.addEventListener('click', e => { e.stopPropagation(); if (e.target === zoomBox || e.target.closest('[data-czx]')) unzoom(e.target === zoomBox ? 'backdrop' : 'button'); });
  // Escape closes only the enlarged card, not the Journal underneath it.
  window.addEventListener('keydown', e => { if (!zoomBox.hidden && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); unzoom('escape'); } }, true);
  ['pointerdown', 'mousedown', 'keyup'].forEach(ty => zoomBox.addEventListener(ty, e => e.stopPropagation()));

  // A card becomes "available" the first time a hotspot that grants it is on screen.
  V.onEvent(e => {
    if (e.type !== 'hotspot_available') return;
    const sc = C.scenes[e.scene]; if (!sc) return;
    (sc.hotspots || []).filter(h => h.id === e.id).forEach(h => (h.onClick || []).forEach(a => {
      const id = a.evidence || a.memory;
      if (id && !(a.evidence && a.via === 'task')) available(id, { hotspot: h.id });
    }));
  });

  window.VoyageCards = { art, zoom, unzoom, get zoomOpen() { return !zoomBox.hidden; }, artMap: ARTMAP, label: ui, obtain, viewed, available, snapshot, unseen, seenAll, onChange: fn => listeners.push(fn), get: id => cards[id] || null };
})();
