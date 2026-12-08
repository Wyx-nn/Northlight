import subprocess, socket, sys, time, json
from playwright.sync_api import sync_playwright
with socket.socket() as s: s.bind(('127.0.0.1', 0)); PORT = s.getsockname()[1]
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd='/data/Northlight', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
J = """() => { const C = window.VOYAGE_CONTENT, Z = window.VOYAGE_I18N.zh;
  const opt = (D, id) => (D.outer_d24_10_photo[0].choice || []).find ? D.outer_d24_10_photo[0].choice.find(c => c.id === id) : D.outer_d24_10_photo[0].choice[id];
  return { photo_skip_en: C.dialogues.outer_d24_10_photo[0].choice.find(c => c.id === 'skip').text, photo_skip_zh: Z.dialogues.outer_d24_10_photo[0].choice.skip.text,
    sam_none_en: C.dialogues.outer_d24_10_sam.find(l => l.src === 'NL_D24_10_010').text,
    recap_en: C.days.d23.text.recap_note, recap_zh: Z.days.d23.text.recap_note, d22_h_zh: Z.days.d23.ui.d22_h, card_recorded_zh: (Z.ui || {}).card_recorded,
    outer_end_zh: Z.scenes.outer_d25_log.end, cargo_note_zh: Z.notes.outer_d24_sam_cargo_note.text.split('\\n').filter(x => /^[^\\s]{2,4}$/.test(x)),
    inner_place_en: C.scenes.inner_d24_gull.place, inner_place_zh: Z.scenes.inner_d24_gull.place }; }"""
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{PORT}/index.html#en'); pg.wait_for_function('window.Voyage && window.VOYAGE_CONTENT'); pg.wait_for_timeout(500)
    print(json.dumps(pg.evaluate(J), ensure_ascii=False, indent=1)); print('errors', errs)
    br.close()
srv.terminate()
