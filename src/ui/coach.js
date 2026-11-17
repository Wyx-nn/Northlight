/* coach */
/* [V2.3 onboarding · integrated] Guidance lives in the interface itself, not on top of it.
   - Day 22: one small help ribbon directly under the top bar. No button to acknowledge: it leaves when the player closes
     it (×), first uses the room or the top bar, or moves on from the wheelhouse.
   - Day 11, the work report and the Journal teach through their own text (instruction line, crew line, subtitles) and the
     board's existing highlight on Marek and the empty place; those live in the content and chart files.
   - No coach cards, numbered badges, outlines, legends or "Got it" anywhere. Zero tutorial acknowledgements in normal play.
   - State: Voyage.state.onboarding "coach:hud" (UI only, in memory). Reset from Settings shows the ribbon again.
   - Telemetry: coach_shown { seq }, coach_done { seq, how: 'dismiss' | 'moved_on' }, coach_reset. */
(function () {
  'use strict';
  const V = window.Voyage; if (!V) return;
  const $ = id => document.getElementById(id);
  const shown = n => !!(n && !n.hidden && n.getClientRects().length);
  const ob = () => V.state.onboarding;
  const zh = () => V.settings.lang !== 'en';
  const T = {
    en: { hud: 'Look Around reveals what you can explore. Journal holds your work and records. Map shows your route.', x: 'Hide this hint', tips: 'Show tutorial tips again', tips_done: 'Tips will show again' },
    zh: { hud: '「查看周围」可发现互动对象；「船长手记」记录任务与线索；「航海图」用于查看航线。', x: '收起提示', tips: '重新显示教程提示', tips_done: '提示会重新出现' }
  };
  const tx = k => (zh() && T.zh[k]) || T.en[k] || '';

  const bar = document.createElement('div'); bar.id = 'hud-hint'; bar.hidden = true; bar.setAttribute('role', 'note');
  bar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 10.6v6.2M12 7.2v.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span class="hh-t"></span><button type="button" class="hh-x">×</button>';
  document.body.appendChild(bar);
  const elT = bar.querySelector('.hh-t'), elX = bar.querySelector('.hh-x');
  let home = null, logged = false;

  const blocked = () => ['cb', 'cb-journal', 'navmap', 'panel', 'docinsp', 'cb-galley', 'start', 'hud-voyage', 'title'].some(id => shown($(id))) || [...document.querySelectorAll('.cb-sheet')].some(shown);
  function hide() { bar.hidden = true; document.documentElement.classList.remove('coach-on'); }
  function end(how) { ob()['coach:hud'] = 'done'; home = null; hide(); V.log.log('coach_done', { seq: 'hud', how }); }
  function tick() {
    if (!V.state.started || V.state.ended || ob()['coach:hud'] !== 'pending') return hide();
    if (!home) { if (V.state.busy || blocked() || !document.querySelector('#hotspots [data-id]')) return hide(); home = V.state.scene; logged = false; }
    if (V.state.scene !== home) return end('moved_on');
    if (blocked()) return hide();
    const h = $('hud'); bar.style.top = (h ? Math.round(h.getBoundingClientRect().bottom + 6) : 84) + 'px';
    elT.textContent = tx('hud'); elX.setAttribute('aria-label', tx('x')); elX.title = tx('x');
    bar.hidden = false; document.documentElement.classList.add('coach-on');
    if (!logged) { logged = true; V.log.log('coach_shown', { seq: 'hud' }); }
  }
  elX.addEventListener('click', e => { e.stopPropagation(); end('dismiss'); });
  // The player's first real use of the room or the top bar also retires it (they have found their way).
  V.onEvent(e => { if (!bar.hidden && /^(hotspot_click|look_around|journal_open|map_open|hud_panel)$/.test(e.type)) end('moved_on'); });
  ['pointerdown', 'mousedown', 'keydown'].forEach(ty => bar.addEventListener(ty, e => e.stopPropagation()));
  setInterval(tick, 200);
  ['click', 'keyup', 'resize'].forEach(ty => window.addEventListener(ty, () => setTimeout(tick, 0), true));
  new MutationObserver(tick).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  // { coach: { seq: 'hud', then: [actions] } }: the ribbon is asked for and the scene carries straight on (nothing waits for it).
  V.registerAction('coach', o => {
    o = o || {};
    if (o.seq === 'hud' && ob()['coach:hud'] !== 'done') ob()['coach:hud'] = 'pending';
    if (o.then) return V.run(o.then, {});
  });
  window.VoyageCoach = {
    label: k => tx(k),
    reset() { Object.keys(ob()).filter(k => k.indexOf('coach:') === 0).forEach(k => delete ob()[k]); ob()['coach:hud'] = 'pending'; home = null; V.log.log('coach_reset', {}); },
    get active() { return bar.hidden ? null : { seq: 'hud', visible: true }; }
  };
})();
