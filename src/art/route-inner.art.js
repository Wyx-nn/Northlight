/* src/art/route-inner.art.js */
/*
 * Northlight — art that belongs to the Sherrard Sound (inner passage) route only.
 *
 * Edit this file for Sherrard Sound (inner passage) scenery; the other route has its own file and neither touches src/art/art.js.
 *   - `registerRouteView('inner', draw)`: what is seen beyond the rail in the Day 24 sea view (art: 'seaview',
 *     artState: { route: 'inner' }). The rail and the ship in the foreground are shared and drawn by art.js.
 *   - `registerScene('inner_<name>', draw)`: a new scene of this route. The name must start with `inner_`;
 *     use it in this route's content file as `art: 'inner_<name>'`. draw(st, kit) returns a complete SVG (kit.svg(...)).
 *   kit = { svg, rng, skyAndSea, STENCIL }: the drawing helpers of art.js. Canvas 1600 x 1000; H is the horizon line.
 * Atmosphere only. Stylized shapes: no chart geometry, no named features, no storm, no fog bank, no event state.
 */
(function () {
  'use strict';
  const A = window.VOYAGE_ART;
  if (!A || typeof A.registerRouteView !== 'function') return;

  A.registerRouteView('inner', function (H, kit) {
    const r = kit.rng(91);
    let s = kit.skyAndSea({ id: 'sv', H, seed: 91, sky: ['#a9b8bf', '#cfd8d8', '#e6e8e2'], sea: ['#a9b8b2', '#7b918b', '#4f6964'], cloud: ['#b9c5c9', '#e6eae6'], sun: null, swell: [0.9, 0.6, 0.12], line: '#c4d1cc', lineOp: '.3', caps: 0 });
    // Land in three depths (paler = farther), closing gently on the passage ahead; a little haze at the waterline
    const land = (pts, c, op) => `<polygon points="${pts}" fill="${c}" opacity="${op || 1}"/>`;
    s += land(`0,${H} 0,318 120,300 260,312 380,292 520,318 640,336 720,362 760,${H}`, '#b3c0c2') + land(`1600,${H} 1600,300 1480,286 1340,304 1220,296 1080,322 960,344 890,368 860,${H}`, '#b7c3c4');
    s += `<g class="mv-land-mid">` + land(`0,${H} 0,268 90,240 200,256 300,228 410,270 500,300 570,340 610,${H}`, '#8fa1a1') + land(`1600,${H} 1600,250 1500,226 1390,252 1290,238 1180,280 1100,318 1050,356 1020,${H}`, '#93a4a4') + `</g>`;
    s += `<g class="mv-land-near">` + land(`-40,${H + 2} -40,196 60,160 150,188 230,150 300,214 350,280 390,350 410,${H + 2}`, '#5f7672') + land(`1640,${H + 2} 1640,176 1560,150 1470,190 1400,170 1330,236 1280,306 1250,362 1236,${H + 2}`, '#637a76');
    // tree line texture on the near slopes, kept very plain
    for (let i = 0; i < 22; i++) { const x = r() * 330, y = 250 + r() * 120; s += `<path d="M${x.toFixed(0)},${y.toFixed(0)} l6,-14 l6,14" fill="#516761" opacity=".6"/>`; const x2 = 1290 + r() * 300, y2 = 240 + r() * 130; s += `<path d="M${x2.toFixed(0)},${y2.toFixed(0)} l6,-14 l6,14" fill="#556b65" opacity=".6"/>`; }
    s += `</g>`;
    s += `<rect x="0" y="${H - 22}" width="1600" height="30" fill="#e9eeec" opacity=".28"/><rect x="0" y="${H - 8}" width="1600" height="14" fill="#eef2f0" opacity=".3"/>`;
    // reflections of the shores and small ripples on sheltered water
    s += `<polygon points="-40,${H} 410,${H} 330,470 180,520 -40,560" fill="#4f6661" opacity=".28"/><polygon points="1640,${H} 1236,${H} 1310,470 1460,520 1640,560" fill="#4f6661" opacity=".26"/>`;
    s += `<polygon points="760,${H} 860,${H} 1060,1000 560,1000" fill="#dfe8e4" opacity=".08"/>`;
    s += `<g class="mv-ripple">`;
    for (let i = 0; i < 90; i++) { const t = r(), y = H + 16 + t * t * 430, x = r() * 1600, w = 8 + t * 34; s += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x + w).toFixed(0)}" y2="${y.toFixed(0)}" stroke="#dbe5e1" stroke-width="${(1 + t * 1.6).toFixed(1)}" opacity=".35" stroke-linecap="round"/>`; }
    s += `</g><path d="M700,170 l12,7 l12,-7 M748,196 l10,6 l10,-6 M980,150 l10,6 l10,-6" stroke="#4a5659" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return s;
  });
})();
