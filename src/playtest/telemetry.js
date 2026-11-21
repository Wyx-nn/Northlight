/* telemetry */
/* [telemetry v2] Playtest data reliability. Instrumentation only: nothing here changes play.
   - Every event already carries t / type / scene / lang; the engine now adds seq, and this module supplies phase and
     ship_time through Voyage.log.ctx.
   - The complete session (all events) is checkpointed to localStorage under voyage.session.<session_id>, debounced, and
     flushed when the page is hidden or closed, when Day 23 ends, when the Day 24 preview ends and on export. One key per
     session, so a new participant never overwrites an earlier one. If storage fails the log stays in memory and the
     facilitator panel says so.
   - Facilitator panel (Settings → Facilitator → Playtest data): participant code, session id, status, event count, last
     checkpoint, Download this session, Download all sessions, Copy this session, New participant session.
   - No names, e-mail, IP or device details are collected. The world seed and hidden Hold 2 state are in the export for
     analysis only and are never shown to the player.
   New event types: session_checkpoint, session_export, participant_set, client_error, unhandled_rejection. */
(function () {
  'use strict';
  const V = window.Voyage; if (!V) return;
  const SCHEMA = 2, PFX = 'voyage.session.', PKEY = 'voyage.participant';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const zh = () => V.settings.lang !== 'en';
  const T = {
    en: { h: 'Playtest data', code: 'Participant code', set: 'Set', session: 'Session', status: 'Status', events: 'Events', saved: 'Last checkpoint', never: 'not yet', fail: 'STORAGE FAILED: download or copy this session before closing the page',
      dl: 'Download this session (JSON)', dla: 'Download all saved sessions (JSON)', cp: 'Copy this session', fresh: 'New participant session', done: 'Exported {id} · {n} events', all: 'Exported {k} sessions · {n} events', copied: 'Copied {id} · {n} events',
      blocked: 'This page cannot start a download here. Use Copy this session, or open the game as a local file.', stored: '{k} saved session(s) on this device', hint: 'Anonymous code only (P01, P02 …). No names.' },
    zh: { h: '试玩数据', code: '玩家编号', set: '设定', session: '会话', status: '状态', events: '事件数', saved: '上次存档', never: '尚未存档', fail: '存储失败：关闭页面前请先下载或复制这次会话',
      dl: '下载这次会话（JSON）', dla: '下载全部已存会话（JSON）', cp: '复制这次会话', fresh: '开始新玩家的会话', done: '已导出 {id} · {n} 个事件', all: '已导出 {k} 个会话 · {n} 个事件', copied: '已复制 {id} · {n} 个事件',
      blocked: '这个页面在这里无法发起下载。请用「复制这次会话」，或把游戏作为本地文件打开。', stored: '这台设备上已存 {k} 个会话', hint: '只填匿名编号（P01、P02…），不要填姓名。' }
  };
  const tx = (k, v) => { let s = (zh() && T.zh[k]) || T.en[k] || ''; if (v) Object.keys(v).forEach(n => { s = s.replace('{' + n + '}', v[n]); }); return s; };

  /* ── phase and ship time for every event ───────────────────────────── */
  function phase() {
    const id = V.state.scene || '', sc = V.content.scenes[id] || {}, b = document.getElementById('cb'), mode = b && !b.hidden ? b.dataset.mode : null;
    if (!V.state.started) return 'start_screen';
    if (/^d24_/.test(id)) return 'day24_preview';
    const db = document.getElementById('cb-debrief');   // Work Debrief: the report_end result shown as a sheet
    if (db && !db.hidden) return sc.dayKey === 'prologue' ? 'tutorial_report' : 'day_report';
    if (mode === 'route') return 'route_decision';
    if (mode === 'revise') return 'revision';
    if (mode === 'report_mid') return 'work_report';
    if (mode === 'report_end') return sc.dayKey === 'prologue' ? 'tutorial_report' : 'day_report';
    if (mode === 'plan') return sc.dayKey === 'prologue' ? 'tutorial_replay' : 'planning';
    if (sc.dayKey === 'prologue') return sc.period === 'memory' ? 'prologue_memory' : 'prologue';
    if (id === 'd23_brief') return 'briefing';
    if (id === 'd23_chart') return 'work';
    if (id === 'd23_1400') return 'work_report';
    if (id === 'd23_1730') return 'day_report';
    if (id === 'd23_1800') return V.state.ended ? 'day23_end' : 'route_decision';
    return 'exploration';
  }
  V.log.ctx = () => { const o = { phase: phase() }; const st = V.shipTime(); if (st) o.ship_time = st; return o; };

  /* ── session record ────────────────────────────────────────────────── */
  let participant = ''; try { participant = localStorage.getItem(PKEY) || ''; } catch (_) { /* no storage */ }
  // [revision 11-17b] The code can be set BEFORE the game starts: type it on the opening card, or open the file with ?p=P01.
  try { const qp = new URLSearchParams(location.search).get('p'); if (qp) { participant = qp.trim().replace(/[^A-Za-z0-9_-]/g, '').slice(0, 12); localStorage.setItem(PKEY, participant); } } catch (_) { /* ignore */ }
  (function startField() {
    const card = document.querySelector('#start .start-card'), go = document.getElementById('btn-start'); if (!card || !go) return;
    const zh = () => V.settings.lang !== 'en';
    const row = document.createElement('div'); row.className = 'start-pt';
    row.innerHTML = '<label for="start-pt-in"></label><input id="start-pt-in" type="text" maxlength="12" placeholder="P01" autocomplete="off" spellcheck="false"><span class="start-pt-ok" aria-live="polite"></span>';
    card.appendChild(row);
    const inp = row.querySelector('input'), lab = row.querySelector('label'), ok = row.querySelector('.start-pt-ok');
    const paint = () => { lab.textContent = zh() ? '主持人填写 · 参与者编号' : 'Facilitator · participant code'; ok.textContent = participant ? (zh() ? '日志将记在 ' + participant + ' 名下' : 'This session will be logged as ' + participant) : (zh() ? '可不填（记为 anon）' : 'optional (logged as anon)'); };
    inp.value = participant; paint();
    inp.addEventListener('input', () => { participant = inp.value.trim().replace(/[^A-Za-z0-9_-]/g, '').slice(0, 12); if (inp.value !== participant) inp.value = participant; try { if (participant) localStorage.setItem(PKEY, participant); else localStorage.removeItem(PKEY); } catch (_) { /* ignore */ } paint(); });
    ['keydown', 'keyup', 'keypress', 'click', 'pointerdown', 'mousedown'].forEach(ty => inp.addEventListener(ty, e => e.stopPropagation()));
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go.focus(); } });
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    // First entry of the session log: who this session belongs to (only when a code was set before starting).
    go.addEventListener('click', () => setTimeout(() => { if (participant) { V.log.log('participant_set', { participant_id: participant, via: 'before_start' }); } }, 0));
  })();
  let status = 'in_progress', lastSave = null, failed = false, dirty = false, timer = 0, saving = false;
  const startedVia = (() => { let q = null; try { q = new URLSearchParams(location.search).get('start'); } catch (_) { /* ignore */ } return q && V.content.scenes[q] ? 'shortcut:' + q : (V.settings.testMode && V.settings.chapter ? 'test_mode' : 'normal'); })();
  function record() {
    const ex = V.log.export(), ev = ex.events, w = window.VoyageWorld || null;
    return { schema_version: SCHEMA, session_id: ex.session, participant_id: participant || null, build: ex.build, started_at: ex.started_at, saved_at: new Date().toISOString(),
      status, started_via: startedVia, scene: V.state.scene, phase: phase(), last_seq: ev.length ? ev[ev.length - 1].seq : 0, event_count: ev.length,
      settings: ex.settings, summary: ex.summary,
      world_for_analysis: w ? { seed: w.seed, hold2: w.hold2, source: w.source } : null,
      events: ev };
  }
  function save(reason) {
    if (!V.log.session || saving) return false;
    saving = true; clearTimeout(timer); timer = 0;
    try { localStorage.setItem(PFX + V.log.session, JSON.stringify(record())); lastSave = { at: new Date(), n: V.log.events.length, reason }; failed = false; dirty = false; }
    catch (_) { failed = true; }
    saving = false; return !failed;
  }
  function flush(reason) {   // a flush leaves a marker in the log, then saves once more so the marker is in the stored copy too
    if (!V.log.session) return;
    V.log.log('session_checkpoint', { session_id: V.log.session, event_count: V.log.events.length + 1, last_event_seq: V.log.seq + 1, reason, ok: !failed });
    save(reason);
  }
  const OWN = { session_checkpoint: 1, session_export: 1 };
  V.onEvent(e => {
    if (e.type === 'slice_end') { status = 'day23_complete'; return void setTimeout(() => flush('day23_complete'), 0); }
    if (e.type === 'linger_end' && /^d24_/.test(e.scene || '')) { status = 'preview_complete'; return void setTimeout(() => flush('preview_complete'), 0); }
    if (OWN[e.type]) return;
    dirty = true; if (!timer) timer = setTimeout(() => save('debounce'), 1500);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && V.log.session) flush('page_hidden'); });
  window.addEventListener('pagehide', () => { if (V.log.session) save('pagehide'); });
  window.addEventListener('error', e => { try { V.log.log('client_error', { message: String(e.message || 'error').slice(0, 200), line: e.lineno || null, col: e.colno || null }); } catch (_) { /* never throw from here */ } });
  window.addEventListener('unhandledrejection', e => { try { V.log.log('unhandled_rejection', { message: String((e.reason && e.reason.message) || e.reason || 'rejection').slice(0, 200) }); } catch (_) { /* ignore */ } });

  /* ── stored sessions and export ────────────────────────────────────── */
  function stored() { const out = []; try { Object.keys(localStorage).filter(k => k.indexOf(PFX) === 0).forEach(k => { try { out.push(JSON.parse(localStorage.getItem(k))); } catch (_) { /* skip a broken entry */ } }); } catch (_) { /* no storage */ } return out.sort((a, b) => String(a.started_at).localeCompare(String(b.started_at))); }
  function valid(rec) { return !!rec && Array.isArray(rec.events) && rec.event_count === rec.events.length && (!rec.events.length || rec.events[rec.events.length - 1].seq === rec.last_seq); }
  function download(name, obj) {
    const text = JSON.stringify(obj, null, 1);
    try { JSON.parse(text); } catch (_) { return false; }
    try { const a = document.createElement('a'), url = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); return true; }
    catch (_) { return false; }
  }
  const stamp = () => new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  function exportThis(type) {
    V.log.log('session_export', { session_id: V.log.session, event_count: V.log.events.length + 1, export_type: type });
    save('export'); return record();
  }
  function exportAll() {
    exportThis('all_sessions');
    let list = stored(); const cur = record();
    if (!list.some(r => r.session_id === cur.session_id)) list.push(cur);   // storage failed: the live session still goes out
    else list = list.map(r => (r.session_id === cur.session_id ? cur : r));
    return { schema_version: SCHEMA, exported_at: new Date().toISOString(), build: cur.build, session_count: list.length, sessions: list };
  }

  /* ── facilitator panel ─────────────────────────────────────────────── */
  function panelHtml() {
    const n = V.log.events.length, k = stored().length;
    return `<div class="pt-box" data-pt><h4>${esc(tx('h'))}</h4>
      <div class="p-row"><label class="p-label" for="pt-code">${esc(tx('code'))}</label><div class="pt-code"><input id="pt-code" type="text" maxlength="12" value="${esc(participant)}" placeholder="P01" autocomplete="off" spellcheck="false"><button type="button" class="btn ghost" data-pt="set">${esc(tx('set'))}</button></div></div>
      <p class="p-help">${esc(tx('hint'))}</p>
      <p class="p-help pt-kv"><b>${esc(tx('session'))}</b> <span data-ptv="id">${esc(V.log.session || '—')}</span> · <b>${esc(tx('status'))}</b> <span data-ptv="status">${esc(status)}</span> · <b>${esc(tx('events'))}</b> <span data-ptv="n">${n}</span><br>
        <b>${esc(tx('saved'))}</b> <span data-ptv="saved" class="${failed ? 'pt-fail' : ''}">${esc(failed ? tx('fail') : lastSave ? lastSave.at.toLocaleTimeString() + ' · ' + lastSave.n : tx('never'))}</span> · ${esc(tx('stored', { k }))}</p>
      <div class="p-actions"><button type="button" class="btn" data-pt="dl">${esc(tx('dl'))}</button><button type="button" class="btn ghost" data-pt="dla">${esc(tx('dla'))}</button><button type="button" class="btn ghost" data-pt="cp">${esc(tx('cp'))}</button><button type="button" class="btn ghost" data-pt="fresh">${esc(tx('fresh'))}</button></div>
      <p class="p-help pt-msg" data-ptv="msg" role="status"></p></div>`;
  }
  function mount(body) {
    const box = body.querySelector('[data-pt]'); if (!box) return;
    const msg = box.querySelector('[data-ptv="msg"]'), say = s => { msg.textContent = s; };
    const refresh = () => { box.querySelector('[data-ptv="n"]').textContent = V.log.events.length; const sv = box.querySelector('[data-ptv="saved"]'); sv.textContent = failed ? tx('fail') : lastSave ? lastSave.at.toLocaleTimeString() + ' · ' + lastSave.n : tx('never'); sv.className = failed ? 'pt-fail' : ''; box.querySelector('[data-ptv="status"]').textContent = status; };
    ['keydown', 'keyup', 'keypress'].forEach(ty => box.querySelector('#pt-code').addEventListener(ty, e => e.stopPropagation()));
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-pt]'); if (!b || b === box) return;
      const act = b.dataset.pt, pid = participant || 'anon';
      if (act === 'set') { participant = box.querySelector('#pt-code').value.trim().replace(/[^A-Za-z0-9_-]/g, '').slice(0, 12); box.querySelector('#pt-code').value = participant; try { localStorage.setItem(PKEY, participant); } catch (_) { /* ignore */ }
        V.log.log('participant_set', { participant_id: participant || null }); save('participant'); refresh(); return say(participant || '—'); }
      if (act === 'dl') { const r = exportThis('download_session'); const ok = valid(r) && download(`northlight_${pid}_${r.session_id}_${stamp()}.json`, r); refresh(); return say(ok ? tx('done', { id: r.session_id, n: r.event_count }) : tx('blocked')); }
      if (act === 'dla') { const all = exportAll(); const n = all.sessions.reduce((s, r) => s + (r.event_count || 0), 0); const ok = download(`northlight_all-sessions_${stamp()}.json`, all); refresh(); return say(ok ? tx('all', { k: all.session_count, n }) : tx('blocked')); }
      if (act === 'cp') { const r = exportThis('copy_session'), text = JSON.stringify(r, null, 1); const fb = () => { say(''); const ta = document.createElement('textarea'); ta.className = 'events'; ta.rows = 6; ta.readOnly = true; ta.value = text; msg.after(ta); ta.focus(); ta.select(); };
        try { navigator.clipboard.writeText(text).then(() => say(tx('copied', { id: r.session_id, n: r.event_count })), fb); } catch (_) { fb(); } return refresh(); }
      if (act === 'fresh') { flush('new_participant'); try { localStorage.removeItem(PKEY); } catch (_) { /* ignore */ } location.reload(); }
    });
  }
  window.VoyageTelemetry = { panelHtml, mount, record, stored, save, flush, valid, exportAll, get status() { return status; }, get failed() { return failed; }, get participant() { return participant; }, schema: SCHEMA };
})();
