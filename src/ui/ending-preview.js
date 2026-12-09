/* src/ui/ending-preview.js — Day 28 ending previews: a hub after the Day 25 end and three ILLUSTRATIVE endings.
 *
 * What it is: the closing presentation of this build. After the Day 25 end card of either route (outer_d25_log,
 * inner_d25_log) a Continue button leads, through the Day 25 Debrief, to the Ending Preview Hub; the hub opens three
 * fixed design mockups of a Day 28 arrival (Smooth Arrival, Arrival at a Cost, A Troubled Arrival), each with the three
 * evaluation dimensions (Schedule, Crew Morale, Cargo Safety) and a short Captain's Log. The player can open them in any
 * order, as often as they like, and come back to the hub each time.
 *
 * Strict separation from the voyage (approved task, 2026-12-08, §8). The endings are predefined examples:
 *   - nothing here reads the Campaign State, the day log, morale, cargo or the photographs, and nothing chooses an
 *     ending from them; every classification below is a constant;
 *   - nothing here writes anything: no Campaign State, ledger, task record, flag, Voyage.persistent, save, storage
 *     or event-log entry (the only log line that can follow from this page is the engine's own `language_changed`
 *     when the player switches language with the hub's language buttons, as anywhere else in the game);
 *   - the HUD is covered: no ship time, crew, morale or cargo status is shown with an illustrative ending.
 *
 * Debrief seam. The Day 25 Debrief is not part of the game yet (its mockup is a standalone review page). When it is
 * integrated it registers `window.VoyageDebrief = { open({ onComplete }) }`; the end card's Continue then opens the
 * Debrief and the hub follows its completion. Until then Continue opens the hub directly. Any other completion
 * interface can call `VoyageEndingPreview.open()`.
 *
 * Main menu = the start screen, reached by loading the page again (as the engine's own Restart and the save interface
 * do). Before that a confirmation says whether a saved voyage stays on this device (VoyageSave.status(), read only); a
 * reload never deletes or replaces a save, and New Game keeps its own confirmation on the start screen.
 *
 * Text: content/meta.js `ui` keys ep_* (English) and the Chinese `ui` block (same keys), read through Voyage.ui().
 * Art: the shared sea view (VOYAGE_ART.scenes.seaview) with a sketched station on the horizon and the ending's light;
 * a labelled placeholder until the Day 28 illustrations exist. Styles: styles/ending-preview.css. */
(function () {
  'use strict';
  const V = window.Voyage, ART = window.VOYAGE_ART;
  if (!V) return;
  const ui = k => V.ui(k), esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const END_SCENES = ['outer_d25_log', 'inner_d25_log'];
  const CROP = '0 190 1600 540';   // the part of the 1600 × 1000 sea view the ending's scene band shows

  // The three illustrative endings. Constants: an ending is never derived from the voyage.
  const ENDINGS = {
    a: { mood: 'clear', cls: { schedule: 'ep_cls_on_time', morale: 'morale_cohesive', cargo: 'ep_cls_intact' }, lit: 9 },
    b: { mood: 'overcast', cls: { schedule: 'ep_cls_on_time', morale: 'morale_strained', cargo: 'ep_cls_core' }, lit: 4 },
    c: { mood: 'dim', cls: { schedule: 'ep_cls_delayed', morale: 'morale_divided', cargo: 'ep_cls_severe' }, lit: 2 }
  };
  const DIMS = ['schedule', 'morale', 'cargo'];
  // The same three icons as the start screen's "What's at stake" (index.html), so the dimensions read as the ones
  // the player was told about on Day 22.
  const ICON = {
    schedule: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    morale: '<svg viewBox="0 0 36 28" fill="currentColor" aria-hidden="true"><circle cx="18" cy="8" r="5"/><path d="M8 27c0-7 4.5-11 10-11s10 4 10 11z"/><circle cx="6.5" cy="11" r="3.6" opacity=".75"/><path d="M0 26c0-5 2.6-8 6.5-8 1 0 1.9.2 2.7.6C7 20.8 6 23.5 5.8 26z" opacity=".75"/><circle cx="29.5" cy="11" r="3.6" opacity=".75"/><path d="M36 26c0-5-2.6-8-6.5-8-1 0-1.9.2-2.7.6 2.2 2.2 3.2 4.9 3.4 7.4z" opacity=".75"/></svg>',
    cargo: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M16 3l12 6v14l-12 6-12-6V9z"/><path d="M4 9l12 6 12-6M16 15v14"/></svg>'
  };

  const S = { open: false, view: 'hub', confirm: false, back: null };
  let root = null;

  /* ── the scene: the shared sea view, a sketched station on the horizon, the ending's light ─────────────────────── */
  function station(e) {
    // Same 1600 × 1000 space as the sea view (horizon at y 400). A low headland, three station buildings, a radio mast
    // and a pier. `lit` windows: how many are lit (a welcome in the morning, few lights late in the evening).
    let s = '<path d="M820,402 C900,360 980,352 1060,366 C1150,340 1260,338 1350,356 C1440,344 1540,352 1600,360 L1600,404 L820,404 Z" fill="#3c4c52"/>';
    s += '<path d="M760,404 L1600,404 L1600,410 L760,410 Z" fill="#2c3a40"/>';
    const B = [[1060, 346, 120, 30], [1196, 332, 150, 44], [1362, 340, 96, 36]];
    B.forEach(([x, y, w, h]) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2a363b"/><path d="M${x - 6},${y} L${x + w / 2},${y - 16} L${x + w + 6},${y} Z" fill="#33434a"/>`; });
    let n = 0; B.forEach(([x, y, w, h]) => { for (let i = 0; i < Math.floor(w / 26); i++) { const on = n++ < e.lit; s += `<rect x="${x + 10 + i * 26}" y="${y + h / 2 - 5}" width="9" height="9" fill="${on ? '#f2d08f' : '#1d272b'}" opacity="${on ? 0.95 : 0.9}"/>`; } });
    s += '<line x1="1300" y1="332" x2="1300" y2="262" stroke="#2a363b" stroke-width="3"/><path d="M1286,282 L1314,282 M1290,300 L1310,300" stroke="#2a363b" stroke-width="2"/>';
    s += `<circle cx="1300" cy="260" r="3.5" fill="${e.mood === 'clear' ? '#f2d08f' : '#c4574a'}" opacity=".9"/>`;
    s += '<path d="M940,404 L1130,404 L1130,412 L940,412 Z" fill="#1f2a2e"/>';
    for (let x = 950; x <= 1120; x += 34) s += `<line x1="${x}" y1="410" x2="${x}" y2="426" stroke="#1f2a2e" stroke-width="3"/>`;
    return `<svg class="ep-station" viewBox="${CROP}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${s}</svg>`;
  }
  function sceneArt(e) {
    let sea = '';
    try { sea = ART && ART.scenes && ART.scenes.seaview ? ART.scenes.seaview({ route: 'outer' }) : ''; } catch (_) { sea = ''; }
    // the same wide window on both layers: the horizon band with the station, the sky above it (the rail stays below the crop)
    sea = sea.replace(/viewBox="[^"]*" preserveAspectRatio="[^"]*"/, `viewBox="${CROP}" preserveAspectRatio="xMidYMin slice"`);
    return `<div class="ep-art" aria-hidden="true">${sea}</div>${station(e)}<div class="ep-light" aria-hidden="true"></div>`;
  }

  /* ── views ─────────────────────────────────────────────────────────────────────────────────────── */
  function langButtons() {
    const L = V.settings.lang;
    return `<div class="ep-lang" role="group" aria-label="Language / 语言"><button type="button" data-ep-lang="en" aria-pressed="${L === 'en'}">EN</button><button type="button" data-ep-lang="zh" aria-pressed="${L !== 'en'}">中文</button></div>`;
  }
  function hub() {
    return `<div class="ep-page ep-hub">${langButtons()}<div class="ep-col">
      <p class="ep-eyebrow">${esc(ui('ep_hub_eyebrow'))}</p>
      <h1 class="ep-title" tabindex="-1">${esc(ui('ep_hub_title'))}</h1>
      <p class="ep-body">${esc(ui('ep_hub_body1'))}</p><p class="ep-body">${esc(ui('ep_hub_body2'))}</p>
      <div class="ep-choices">${['a', 'b', 'c'].map(k => `<button type="button" class="btn-primary ep-choice" data-ep-open="${k}">${esc(ui('ep_choice_' + k))}</button>`).join('')}</div>
      <p class="ep-foot">${esc(ui('ep_hub_foot'))}</p></div></div>`;
  }
  function ending(k) {
    const e = ENDINGS[k];
    const cards = DIMS.map(d => `<article class="ep-card"><h3 class="ep-dim"><span class="ep-icon">${ICON[d]}</span>${esc(ui('ep_dim_' + d))}</h3>
        <p class="ep-cls">${esc(ui(e.cls[d]))}</p><p class="ep-res">${esc(ui(`ep_${k}_${d}`))}</p><p class="ep-cons">${esc(ui(`ep_${k}_${d}_c`))}</p></article>`).join('');
    return `<div class="ep-page ep-ending" data-mood="${e.mood}">
      <header class="ep-scene">${sceneArt(e)}
        <div class="ep-scene-text"><p class="ep-label">${esc(ui('ep_label'))}</p><h1 class="ep-title" tabindex="-1">${esc(ui('ep_choice_' + k))}</h1>
          <p class="ep-disclaimer">${esc(ui('ep_disclaimer'))}</p></div>
        <p class="ep-ph" title="${esc(ui('ep_art_note'))}">${esc(ui('ep_tag'))}</p>${langButtons()}</header>
      <div class="ep-main"><div class="ep-wrap">
        <h2 class="ep-h">${esc(ui('ep_outcome_h'))}</h2><div class="ep-cards">${cards}</div>
        <section class="ep-log"><h2 class="ep-log-h">${esc(ui('ep_log_h'))}</h2><p>${esc(ui(`ep_${k}_log`))}</p></section>
        <p class="ep-foot">${esc(ui('ep_hub_foot'))}</p></div></div>
      <nav class="ep-nav"><div class="ep-wrap"><button type="button" class="ep-btn" data-ep-go="hub">← ${esc(ui('ep_back'))}</button>
        <button type="button" class="ep-btn" data-ep-menu>${esc(ui('ep_menu'))}</button></div></nav></div>`;
  }
  function confirmBox() {
    let saved = false;
    try { const st = window.VoyageSave && window.VoyageSave.status(); saved = !!(st && st.enabled && st.saved); } catch (_) { saved = false; }
    return `<div class="ep-confirm" role="alertdialog" aria-modal="true" aria-labelledby="ep-confirm-h"><div class="ep-confirm-card">
      <h2 id="ep-confirm-h">${esc(ui('ep_menu_h'))}</h2><p>${esc(ui(saved ? 'ep_menu_saved' : 'ep_menu_unsaved'))}</p>
      <div class="ep-confirm-actions"><button type="button" class="ep-btn" data-ep-stay>${esc(ui('ep_menu_stay'))}</button><button type="button" class="btn-primary" data-ep-menu-go>${esc(ui('ep_menu'))}</button></div></div></div>`;
  }
  function render(focus) {
    if (!root) return;
    root.innerHTML = (S.view === 'hub' ? hub() : ending(S.view)) + (S.confirm ? confirmBox() : '');
    if (focus) { const t = root.querySelector(S.confirm ? '[data-ep-stay]' : '.ep-title'); if (t) t.focus({ preventScroll: true }); }
  }

  /* ── open / close ─────────────────────────────────────────────────────────────────────────────────── */
  function ensureRoot() {
    if (root) return root;
    root = document.createElement('div'); root.id = 'ending-preview'; root.className = 'ending-preview'; root.hidden = true;
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Northlight');
    document.body.appendChild(root);
    root.addEventListener('click', onClick);
    // The game's own keys (Space / Enter / digits advance dialogue, etc.) must not act behind this page.
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && S.confirm) { S.confirm = false; render(true); } e.stopPropagation(); });
    return root;
  }
  function open(view) {
    ensureRoot(); S.open = true; S.view = view && ENDINGS[view] ? view : 'hub'; S.confirm = false;
    S.back = [...document.body.children].filter(n => n !== root && !n.inert);
    S.back.forEach(n => { n.inert = true; });
    document.documentElement.classList.add('ep-open'); root.hidden = false; render(true);
  }
  function onClick(ev) {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.epOpen) { S.view = b.dataset.epOpen; render(true); root.scrollTop = 0; return; }
    if (b.dataset.epGo === 'hub') { const from = S.view; S.view = 'hub'; render(true); const r = root.querySelector(`[data-ep-open="${from}"]`); if (r) r.focus({ preventScroll: true }); return; }
    if (b.dataset.epLang) { V.setLanguage(b.dataset.epLang, 'ending_preview'); render(false); const r = root.querySelector(`[data-ep-lang="${b.dataset.epLang}"]`); if (r) r.focus({ preventScroll: true }); return; }
    if (b.hasAttribute('data-ep-menu')) { S.confirm = true; render(true); return; }
    if (b.hasAttribute('data-ep-stay')) { S.confirm = false; render(false); const r = root.querySelector('[data-ep-menu]'); if (r) r.focus({ preventScroll: true }); return; }
    if (b.hasAttribute('data-ep-menu-go')) toMenu();
  }
  // The start screen: the page loaded again (a scene jump or QA fixture in the address is left out; the language and
  // the save or playtest mode the page was opened with stay). Nothing is written before it.
  function toMenu() {
    let u = null; try { u = new URL(location.href); u.searchParams.delete('start'); u.searchParams.delete('scenario'); } catch (_) { u = null; }
    try { if (u && u.href !== location.href) location.replace(u.href); else location.reload(); } catch (_) { /* stays on the page */ }
  }

  /* ── after Day 25: the end card's Continue → the Debrief (when there is one) → the hub ───────────────────────── */
  function afterDay25() {
    const D = window.VoyageDebrief;
    if (D && typeof D.open === 'function') { try { D.open({ onComplete: () => open('hub') }); return; } catch (_) { /* no Debrief after all: the hub */ } }
    open('hub');
  }
  function decorateEndCard() {
    const t = V.title && V.title.cur;
    if (!t || !t.persist || !END_SCENES.includes(V.state.scene) || !(Array.isArray(t.i18n) && t.i18n[2] === 'end') || t.extra) return;
    t.extra = () => `<button type="button" class="t-btn" data-ending-continue>${esc(ui('ep_continue'))}</button>`;
    V.title.draw();
  }
  V.onEvent(e => {
    if (!e) return;
    if (e.type === 'title_shown') decorateEndCard();
    if (e.type === 'language_changed' && S.open) render(false);
  });
  document.addEventListener('click', ev => { if (ev.target.closest && ev.target.closest('[data-ending-continue]')) afterDay25(); });

  window.VoyageEndingPreview = Object.freeze({ open: () => open('hub'), isOpen: () => S.open, view: () => S.view, endings: Object.freeze(Object.keys(ENDINGS)) });
})();
