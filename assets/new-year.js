/* Winter and New Year scene for the home page. index.html loads this file only from 31 Dec to 7 Jan.
   No libraries. Everything is drawn: a tree line and drifts, snow that lands on the card, and fireworks.
   Visitors who ask for less motion get the same scene, still. */
(() => {
  const $ = (s) => document.querySelector(s), root = document.documentElement;
  const hero = $('.hero'), panel = $('.panel'), plastic = $('.plastic'), card = $('.flip'), stop = $('.fxbtn');
  const far = $('.snow'), near = $('.near'), land = $('.land'), cap = $('.cap');
  const moves = root.classList.contains('anim'), weak = root.classList.contains('calm'), mouse = matchMedia('(hover: hover) and (pointer: fine)').matches && !weak;
  const rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[Math.floor(Math.random() * l.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
  const seeded = (n) => () => { n = (n + 0x6d2b79f5) | 0; let t = Math.imul(n ^ (n >>> 15), 1 | n); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  /* Smooth 1-D noise, 0 to 1 */
  const noise = (seed) => { const r = seeded(seed), v = Array.from({ length: 512 }, r); return (x) => { const i = Math.floor(x), f = x - i, k = f * f * (3 - 2 * f); return mix(v[i & 511], v[(i + 1) & 511], k); }; };
  const nA = noise(11), nB = noise(29), nC = noise(47), nW = noise(83);
  const fit = (c, w, h, d) => { c.width = Math.round(w * d); c.height = Math.round(h * d); const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return g; };
  const dpr = () => Math.min(devicePixelRatio || 1, weak ? 1 : 1.75), isDark = () => root.dataset.theme === 'dark';

  let W = 0, H = 0, small = false, P = { x: 0, y: 0, w: 0, h: 0 };

  /* ---------- the tree line and the drifts: drawn once per size and theme ---------- */
  const tree = (g, r, x, base, h, colour, snow) => {
    const levels = Math.max(6, Math.round(h / 6)), wide = h * mix(.17, .24, r()), lean = (r() - .5) * h * .03;
    g.fillStyle = colour; g.fillRect(x - h * .012, base - h * .2, h * .024, h * .22);
    const caps = [];
    for (let i = 0; i < levels; i++) {
      const k = i / (levels - 1), y = base - h + h * .9 * k ** .92, half = wide * (.06 + .94 * k ** .85), cx = x + lean * (1 - k), thick = h * .9 / levels * 1.9;
      for (const side of [-1, 1]) {
        const reach = half * mix(.68, 1.14, r()), droop = thick * mix(.55, .95, r());
        g.beginPath(); g.moveTo(cx, y - thick * .35); g.quadraticCurveTo(cx + side * reach * .5, y + droop * .25, cx + side * reach, y + droop); g.quadraticCurveTo(cx + side * reach * .55, y + droop * .78, cx + side * reach * .4, y + droop * 1.12); g.lineTo(cx, y + thick * .7); g.fill();
        if (snow && r() > .22) caps.push([cx + side * reach * mix(.1, .3, r()), y + droop * .16, cx + side * reach * mix(.72, .95, r()), y + droop * .86, side]);
      }
    }
    if (snow) { g.strokeStyle = snow; g.lineCap = 'round'; caps.forEach(([a, b, c, d]) => { g.lineWidth = clamp(h * .017, .6, 1.7); g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, (b + d) / 2 - h * .012, c, d); g.stroke(); }); }
  };
  const drawLand = () => {
    const w = land.clientWidth, h = land.clientHeight; if (!w || !h) return;
    const g = fit(land, w, h, dpr()), dark = isDark(), edge = small ? w + 1 : P.x, night = (x) => dark || x > edge, r = seeded(2027);
    const ground = h * (small ? .44 : .3), hill = (x, a, b) => h - ground * (a + b * nA(x / (small ? 130 : 260) + a * 9) + b * .35 * nB(x / 90 + b * 7));
    const rows = small ? [[.42, .62, 11, .3]] : [[.36, .56, 13, .32], [.5, .86, 25, .22]];
    rows.forEach(([lo, hi, gap, sink], row) => {
      for (let x = -10; x < w + 10; x += gap * mix(.45, 1.5, r())) {
        const group = nC(x / (small ? 60 : 105) + row * 40), dark2 = night(x); if (group < (row ? .5 : .3)) continue;
        const size = h * mix(lo, hi, r() * group) * (dark2 && !small && x > edge ? .72 : 1), front = row === rows.length - 1;
        tree(g, r, x, h - ground * sink - ground * .32, size, dark2 ? (front ? '#0d1d2f' : '#1b3149') : (front ? '#5b7c86' : '#a3bcc9'), front ? (dark2 ? 'rgba(178,203,226,.5)' : 'rgba(255,255,255,.9)') : 0);
      }
      const mist = g.createLinearGradient(0, h * .35, 0, h); mist.addColorStop(0, dark ? 'rgba(24,42,64,0)' : 'rgba(226,236,243,0)'); mist.addColorStop(1, dark ? 'rgba(24,42,64,.5)' : 'rgba(226,236,243,.55)'); g.fillStyle = mist; if (!row) g.fillRect(0, 0, edge, h);
    });
    /* two drifts: blue in the hollows, bright along the crest, cooler where it is night */
    [[.5, .5, .55], [.16, .62, 1]].forEach(([a, b, light], n) => {
      g.save(); g.beginPath(); g.moveTo(0, h + 1); for (let x = 0; x <= w; x += 4) g.lineTo(x, hill(x + n * 900, a, b)); g.lineTo(w, h + 1); g.closePath(); g.clip();
      const across = g.createLinearGradient(0, 0, w, 0), day = n ? '#f8fbfd' : '#d3e1eb', dusk = n ? '#b4c9dd' : '#7f9ab6', k = clamp(edge / w, 0, 1);
      if (dark) { across.addColorStop(0, dusk); across.addColorStop(1, dusk); } else { across.addColorStop(0, day); across.addColorStop(Math.max(0, k - .1), day); across.addColorStop(Math.min(1, k + .1), small ? day : dusk); across.addColorStop(1, small ? day : dusk); }
      g.fillStyle = across; g.fillRect(0, 0, w, h);
      for (let x = 0; x <= w; x += 4) { const y = hill(x + n * 900, a, b), slope = hill(x + 12 + n * 900, a, b) - y; g.fillStyle = `rgba(70,108,146,${clamp(.05 + slope * .035, 0, .2)})`; g.fillRect(x, y + 2, 4.5, h); }
      g.lineWidth = 3; g.strokeStyle = `rgba(255,255,255,${.75 * light})`; g.beginPath(); for (let x = 0; x <= w; x += 4) g.lineTo(x, hill(x + n * 900, a, b) + 1); g.stroke();
      for (let i = 0; i < w * .5; i++) { const x = r() * w, y = mix(hill(x + n * 900, a, b), h, r()); g.fillStyle = r() > .5 ? 'rgba(255,255,255,.8)' : 'rgba(92,128,164,.22)'; g.fillRect(x, y, 1, 1); }
      g.restore();
    });
  };

  /* ---------- the snow on the card: a row of depths that grows as flakes land and slides off when the card turns ---------- */
  const STEP = 2, TOP = 34, SIDE = 6; let depth = [], want = [], cardW = 0, capG = null, dirty = true, holdSnow = 0;
  const edgeY = (x) => { const r = 20, d = x < r ? r - x : x > cardW - r ? x - (cardW - r) : 0; return d <= 0 ? 0 : r - Math.sqrt(Math.max(0, r * r - d * d)); };
  const sizeCap = () => {
    cardW = card.offsetWidth; capG = fit(cap, cardW + SIDE * 2, 74, Math.min(2, (devicePixelRatio || 1) * 1.25)); const n = Math.ceil(cardW / STEP) + 1, old = depth;
    want = Array.from({ length: n }, (_, i) => { const x = i * STEP, e = Math.min(x, cardW - x), round = clamp(e / 46, 0, 1); return (4 + 11 * nA(x / 96 + 3) + 5 * nB(x / 34) + 1.5 * nC(x / 11)) * Math.sin(round * Math.PI / 2) ** .8 * (small ? .8 : 1); });
    depth = want.map((v, i) => moves ? old[i] || 0 : v); dirty = true;
  };
  const speck = Array.from({ length: 900 }, () => [Math.random(), Math.random(), Math.random()]);
  const drawCap = () => {
    const g = capG; if (!g) return; g.clearRect(0, 0, cardW + SIDE * 2, 74); g.save(); g.translate(SIDE, TOP);
    const foot = (x, d) => edgeY(x) + Math.min(1, d / 5) * (1.2 + 3.4 * nB(x / 19 + 50) + 1.4 * nC(x / 5 + 9));
    const shape = () => { g.beginPath(); depth.forEach((d, i) => { const x = i * STEP; g.lineTo(x, edgeY(x) - d - (d > 1 ? .8 * nC(x / 2.3) : 0)); }); for (let i = depth.length - 1; i >= 0; i--) g.lineTo(i * STEP, foot(i * STEP, depth[i])); g.closePath(); };
    g.save(); g.shadowColor = 'rgba(4,18,16,.55)'; g.shadowBlur = 7; g.shadowOffsetY = 5; shape(); g.fillStyle = '#dbe7f0'; g.fill(); g.restore();
    g.save(); shape(); g.clip();
    depth.forEach((d, i) => { // each column is lit from the upper right and falls into blue shade at its foot
      const x = i * STEP, y0 = edgeY(x) - d - 1, y1 = foot(x, d) + 1, slope = (depth[Math.min(depth.length - 1, i + 4)] - depth[Math.max(0, i - 4)]) / 8, lit = clamp(.62 - slope * .9, .25, 1), s = g.createLinearGradient(0, y0, 0, y1), c = (a, b) => `rgb(${Math.round(mix(a[0], b[0], lit))},${Math.round(mix(a[1], b[1], lit))},${Math.round(mix(a[2], b[2], lit))})`;
      s.addColorStop(0, c([226, 236, 245], [255, 255, 255])); s.addColorStop(.5, c([204, 220, 234], [242, 247, 251])); s.addColorStop(1, c([150, 176, 200], [186, 206, 222])); g.fillStyle = s; g.fillRect(x - .5, y0, STEP + 1, y1 - y0);
    });
    speck.forEach(([a, b, c]) => { const x = a * cardW, d = depth[Math.round(x / STEP)] || 0; g.fillStyle = c > .45 ? 'rgba(255,255,255,.85)' : 'rgba(112,146,178,.3)'; g.fillRect(x, edgeY(x) - d + b * (d + 5), 1, 1); });
    g.restore();
    /* loose powder: a few grains above the crest and a thin dusting on the card below it */
    speck.forEach(([a, b, c], i) => { const x = a * cardW, d = depth[Math.round(x / STEP)] || 0; if (d < 2) return; const above = i % 6 === 0, y = above ? edgeY(x) - d - b * 2.2 : foot(x, d) + b * b * b * 22; g.globalAlpha = (above ? .8 : .7 * (1 - b)) * Math.min(1, d / 7); g.fillStyle = '#f4f9fd'; g.beginPath(); g.arc(x, y, .35 + c * .75, 0, 6.3); g.fill(); });
    g.restore(); dirty = false;
  };
  const settle = (x, much) => { const at = Math.round(x / STEP); for (let k = -5; k <= 5; k++) if (depth[at + k] !== undefined && depth[at + k] < want[at + k] * 1.25) depth[at + k] += much * Math.exp(-k * k / 9) * Math.min(1, want[at + k] / 6); dirty = true; };

  const measure = () => {
    W = hero.offsetWidth; H = hero.offsetHeight; small = innerWidth <= 940;
    P = small ? { x: 0, y: plastic.offsetTop, w: W, h: plastic.offsetHeight + 1 } : { x: W - panel.offsetWidth, y: 0, w: panel.offsetWidth, h: panel.offsetHeight };
    drawLand(); sizeCap(); drawCap();
  };
  new MutationObserver(drawLand).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  if (!moves) { measure(); new ResizeObserver(measure).observe(hero); return; }

  /* ---------- from here on, things that move ---------- */
  root.classList.add('fx');
  let g, n, F, f, flakes = [], close = [], loose = [], rockets = [], sparks = [], glows = [], stars = [], wind = 0, stir = 0, clock = 0, next = 30, quiet = 0, fade = 0, last = 0, raf = 0, seen = true, paused = false;
  const dot = (soft) => { const c = document.createElement('canvas'), k = fit(c, 32, 32, 1), m = k.createRadialGradient(16, 16, 0, 16, 16, 16); m.addColorStop(0, 'rgba(255,255,255,1)'); m.addColorStop(soft, 'rgba(255,255,255,.75)'); m.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = m; k.fillRect(0, 0, 32, 32); return c; };
  const crisp = dot(.5), blur = dot(.12);
  const flake = (y) => { const z = Math.random() ** 1.7; return { x: rnd(-20, W + 20), y, z, r: .9 + z * 2.7, v: .38 + z * 1.05, p: rnd(0, 6.3), q: rnd(.008, .022), a: .45 + z * .5 }; };
  const resize = () => {
    measure(); const d = dpr(); g = fit(far, W, H, d); n = fit(near, W, H, Math.min(d, 1.5)); F = document.createElement('canvas'); f = fit(F, P.w, P.h, Math.min(d, 1.5));
    flakes = Array.from({ length: Math.round(Math.min(weak ? 70 : 280, W * H / 3700)) }, () => flake(rnd(0, H)));
    close = weak ? [] : Array.from({ length: small ? 5 : 11 }, () => ({ x: rnd(P.x, W), y: rnd(P.y, P.y + P.h), r: rnd(5, 11), v: rnd(1.5, 2.5), p: rnd(0, 6.3) }));
    stars = Array.from({ length: small ? 30 : 60 }, () => ({ x: P.x + rnd(0, P.w), y: P.y + rnd(0, P.h * .62), r: rnd(.4, 1.1), p: rnd(0, 6.3) }));
  };

  /* fireworks: sparks leave on a sphere, slow in the air, fall, and cool from white to their colour. A fading buffer keeps their trails. */
  const GOLD = [255, 205, 120], COLOURS = [GOLD, [255, 150, 120], [130, 225, 190], [140, 185, 255], [255, 140, 175], [205, 170, 255]];
  const launch = (x, y) => {
    if (x === undefined) { const high = Math.random() < (small ? .4 : .62); x = P.w * (high ? rnd(.1, .92) : rnd(.78, .97)); y = P.h * (high ? rnd(.04, .11) : rnd(.13, .32)); } else { x -= P.x; y -= P.y; }
    const up = Math.max(60, P.h - y); rockets.push({ x: x + rnd(-40, 40), y: P.h, sx: 0, tx: x, ty: y, up, t: 0, p: rnd(0, 6) }); rockets[rockets.length - 1].sx = rockets[rockets.length - 1].x;
  };
  const spark = (x, y, vx, vy, life, c, o = {}) => sparks.push({ x, y, vx, vy, t: 0, life, c, drag: .957, fall: .036, w: 1.7, ...o });
  const burst = (x, y) => {
    const kind = pick(['peony', 'peony', 'double', 'willow', 'ring', 'palm', 'split']), c = pick(COLOURS), c2 = pick(COLOURS), big = small ? .78 : 1, count = weak ? .4 : 1;
    glows.push({ x, y, c, t: 0 });
    const ball = (many, power, colour, o) => { for (let i = 0; i < many * count; i++) { const u = rnd(-1, 1), a = rnd(0, 6.283), s = Math.sqrt(1 - u * u), v = power * big * rnd(.9, 1.06); spark(x, y, Math.cos(a) * s * v, Math.sin(a) * s * v, rnd(48, 82), colour, o); } };
    if (kind === 'peony') ball(120, rnd(4.6, 6), c, { crackle: Math.random() < .4 });
    if (kind === 'double') { ball(90, 5.8, c); ball(50, 2.9, c2); }
    if (kind === 'willow') ball(95, 4.9, GOLD, { life: 150, drag: .962, fall: .03, w: 1.4, crackle: true });
    if (kind === 'palm') for (let i = 0; i < 13; i++) { const a = i / 13 * 6.283 + rnd(-.12, .12), v = 6 * big * rnd(.8, 1.05); for (let k = 0; k < 5 * count; k++) spark(x, y, Math.cos(a) * v * (1 - k * .05), Math.sin(a) * v * (1 - k * .05), 95, GOLD, { w: 2.4, fall: .05 }); }
    if (kind === 'ring') { const flat = rnd(.3, .9), turn = rnd(0, 3); for (let i = 0; i < 64 * count; i++) { const a = i / (64 * count) * 6.283, p = Math.cos(a) * 5.4 * big, q = Math.sin(a) * 5.4 * big * flat; spark(x, y, p * Math.cos(turn) - q * Math.sin(turn), p * Math.sin(turn) + q * Math.cos(turn), rnd(60, 74), c); } ball(34, 2, c2); }
    if (kind === 'split') for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; spark(x, y, Math.cos(a) * 5 * big, Math.sin(a) * 5 * big, 34, c, { w: 2.2, split: c2 }); }
  };
  const fireworks = (dt) => {
    fade += dt; if (fade >= 2) { f.globalCompositeOperation = 'destination-out'; f.globalAlpha = 1 - .845 ** fade; f.fillStyle = '#000'; f.fillRect(0, 0, P.w, P.h); fade = 0; } // in steps of two frames, or the faintest trails never clear
    f.globalCompositeOperation = 'lighter'; f.lineCap = 'round';
    rockets = rockets.filter((o) => {
      const px = o.x, py = o.y; o.t += dt / (34 + o.up * .045); const e = 1 - (1 - Math.min(1, o.t)) ** 2.2; o.y = P.h - o.up * e; o.x = mix(o.sx, o.tx, e) + Math.sin(o.t * 9 + o.p) * 1.6;
      f.globalAlpha = .85; f.strokeStyle = '#ffdf9e'; f.lineWidth = 1.8; f.beginPath(); f.moveTo(px, py); f.lineTo(o.x, o.y); f.stroke();
      if (Math.random() < .7) spark(o.x, o.y, rnd(-.35, .35), rnd(.2, 1), rnd(10, 22), GOLD, { w: .9 }); if (o.t >= 1) burst(o.x, o.y); return o.t < 1;
    });
    const born = [];
    sparks = sparks.filter((o) => {
      const px = o.x, py = o.y; o.t += dt; const k = o.t / o.life, slow = o.drag ** dt;
      if (k >= 1) { if (o.split) for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .4; born.push([o.x, o.y, Math.cos(a) * 2.5, Math.sin(a) * 2.5, rnd(28, 40), o.split]); } return false; }
      o.vx *= slow; o.vy = o.vy * slow + o.fall * dt; o.x += o.vx * dt; o.y += o.vy * dt;
      const hot = clamp(1 - k * 4, 0, 1), dim = k < .6 ? 1 : (1 - k) / .4; f.globalAlpha = dim * (o.crackle && k > .55 ? (Math.random() < .35 ? 1 : .12) : .9);
      f.strokeStyle = `rgb(${o.c.map((v) => Math.round(mix(v, 255, hot * .85))).join()})`; f.lineWidth = o.w * (1 - k * .55); f.beginPath(); f.moveTo(px, py); f.lineTo(o.x + .01, o.y); f.stroke(); return true;
    });
    born.forEach((a) => spark(...a)); quiet = sparks.length || rockets.length ? 0 : quiet + dt; if (quiet > 40) { f.globalAlpha = 1; f.clearRect(0, 0, P.w, P.h); quiet = 0; }
  };

  const frame = (now) => {
    const dt = clamp((now - last) / 16.7, .2, 2.6); last = now; clock += dt; stir *= .95 ** dt; wind = (nW(clock / 260) - .5) * 1.5 + (nW(clock / 70 + 200) - .5) * .5 + stir;
    if ((next -= dt) <= 0 && rockets.length < 4) { launch(); if (!small && Math.random() < .4) setTimeout(() => raf && launch(), rnd(120, 420)); next = weak ? rnd(150, 230) : rnd(46, 105); }
    fireworks(dt);
    g.clearRect(0, 0, W, H); n.clearRect(0, 0, W, H); g.globalAlpha = 1;
    if (small) { g.fillStyle = getComputedStyle(root).getPropertyValue('--panel'); g.fillRect(P.x, P.y, P.w, P.h); }
    g.fillStyle = '#dbe8f7'; stars.forEach((s) => { g.globalAlpha = .28 + .3 * Math.sin(clock * .035 + s.p); g.beginPath(); g.arc(s.x, s.y, s.r, 0, 6.3); g.fill(); });
    glows = glows.filter((o) => (o.t += dt) < 46);
    glows.forEach((o) => { // the sky lights up, and the snow on the ground and on the card picks up the colour
      const k = 1 - o.t / 46, tint = (a) => `rgba(${o.c.join()},${a})`, light = (k2, x, y, rx, ry, a) => { const m = k2.createRadialGradient(0, 0, 0, 0, 0, rx); m.addColorStop(0, tint(a)); m.addColorStop(1, tint(0)); k2.save(); k2.beginPath(); k2.rect(P.x, P.y, P.w, P.h); k2.clip(); k2.translate(x, y); k2.scale(1, ry / rx); k2.fillStyle = m; k2.fillRect(-rx, -rx, rx * 2, rx * 2); k2.restore(); };
      g.globalAlpha = 1; light(g, P.x + o.x, P.y + o.y, 210, 210, .3 * k * k); n.globalAlpha = 1; if (!small) light(n, P.x + o.x, P.h, 280, 46, .4 * k * k);
    });
    g.globalAlpha = 1; g.drawImage(F, P.x, P.y, P.w, P.h);

    /* falling snow. The card's top edge catches some of it. */
    let cx = card.offsetLeft, cy = card.offsetTop; for (let e = card.offsetParent; e && e !== hero; e = e.offsetParent) { cx += e.offsetLeft; cy += e.offsetTop; }
    flakes.forEach((o, i) => {
      const before = o.y; o.y += o.v * dt; o.x += (Math.sin(clock * o.q + o.p) * .5 + wind * (.35 + o.z)) * dt;
      if (o.x > W + 24) o.x = -20; else if (o.x < -24) o.x = W + 20;
      if (o.x > cx + 8 && o.x < cx + cardW - 8 && holdSnow <= 0) { const top = cy - (depth[Math.round((o.x - cx) / STEP)] || 0); if (before <= top && o.y > top) { settle(o.x - cx, .5 + o.z * 1.1); flakes[i] = flake(-10); return; } }
      if (o.y > H + 10) { flakes[i] = flake(-10); return; }
      g.globalAlpha = o.a; const r = o.r * 1.5; g.drawImage(o.z > .55 ? crisp : blur, o.x - r, o.y - r, r * 2, r * 2);
    });
    /* big soft flakes close to the eye, on the night side only, so they never cross the headline */
    close.forEach((o) => { o.y += o.v * dt; o.x += (wind * 1.9 + Math.sin(clock * .012 + o.p) * .6) * dt; if (o.y > P.y + P.h + 14) { o.y = P.y - 14; o.x = rnd(P.x, W); } if (o.x > W + 14) o.x = P.x; if (o.x < P.x - 6) o.x = W + 10; const away = clamp((o.x - P.x) / 40, 0, 1) * clamp((o.y - P.y) / 30, 0, 1); n.globalAlpha = .17 * away; n.drawImage(blur, o.x - o.r, o.y - o.r, o.r * 2, o.r * 2); });
    loose = loose.filter((o) => { if (o.wait > 0) { o.wait -= dt; n.globalAlpha = o.a; n.drawImage(o.lump ? crisp : blur, o.x - o.r, o.y - o.r, o.r * 2, o.r * 2); return true; } o.t += dt; o.r += o.grow * dt; o.vx = (o.vx + (o.lump ? 0 : wind * .03 * dt)) * o.drag ** dt; o.vy = o.vy * o.drag ** dt + o.fall * dt; o.x += o.vx * dt; o.y += o.vy * dt; const a = o.a * clamp(1 - o.t / o.life, 0, 1); n.globalAlpha = a; n.drawImage(o.lump ? crisp : blur, o.x - o.r, o.y - o.r, o.r * 2, o.r * 2); return a > .01 && o.y < H + 10; });

    if (holdSnow > 0) holdSnow -= dt; else { let grew = false; depth.forEach((v, i) => { if (v < want[i] * .96) { depth[i] = v + (want[i] - v) * .0045 * dt; grew = true; } }); dirty = dirty || grew; }
    if (dirty && Math.floor(clock / 4) !== Math.floor((clock - dt) / 4)) drawCap();
    raf = requestAnimationFrame(frame);
  };
  const run = () => { const go = seen && !paused && !document.hidden; if (go && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } else if (!go && raf) { cancelAnimationFrame(raf); raf = 0; } };

  /* Turning the card tips its snow off: lumps drop, powder hangs in the air, and new snow starts to settle. */
  card.addEventListener('click', () => {
    if (paused) return; const r = card.getBoundingClientRect(), h = hero.getBoundingClientRect(), x0 = r.left - h.left, y0 = r.top - h.top;
    depth.forEach((d, i) => { if (d < .6) return; const x = x0 + i * STEP;
      const slab = nB(i / 9 + clock), wait = slab * 13, push = (nA(i / 14 + clock) - .5) * 1.6; // neighbouring snow breaks away together
      for (let k = d * (weak ? .2 : .75); k > 0; k--) if (Math.random() < k) loose.push({ x: x + rnd(-3, 3), y: y0 - rnd(0, d), vx: push + rnd(-.7, .7), vy: rnd(-1.1, .9), r: rnd(.8, 2.2), a: rnd(.5, .95), drag: rnd(.955, .985), fall: rnd(.05, .13), grow: 0, wait, t: 0, life: rnd(50, 130) });
      if (Math.random() < d * (weak ? .015 : .05)) loose.push({ x: x + rnd(-4, 4), y: y0 - d * .4, vx: push * .8 + rnd(-.3, .3), vy: rnd(-.5, .5), r: rnd(7, 15), a: rnd(.1, .24), drag: .955, fall: .035, grow: .16, wait, t: 0, life: rnd(60, 130) }); // hanging powder
      if (slab > .5 && Math.random() < d * .03) for (let k = 0; k < 7; k++) loose.push({ x: x + rnd(-6, 6), y: y0 - rnd(0, d), vx: push + rnd(-.25, .25), vy: rnd(-.3, .5), r: rnd(1.4, 3.6), a: 1, drag: .996, fall: .17, grow: 0, wait, t: 0, life: 210, lump: true }); depth[i] = 0; }); // small broken lumps
    holdSnow = 70; drawCap();
  });
  hero.addEventListener('click', (e) => { if (paused || e.target.closest('button,a')) return; const h = hero.getBoundingClientRect(), x = e.clientX - h.left, y = e.clientY - h.top; if (x > P.x && x < P.x + P.w && y > P.y && y < P.y + P.h) launch(x, y); });
  if (mouse) hero.addEventListener('pointermove', (e) => { stir = clamp(stir + e.movementX * .01, -2.4, 2.4); });
  stop.addEventListener('click', () => { paused = !paused; root.classList.toggle('still', paused); stop.textContent = paused ? 'Play snow and fireworks' : 'Pause snow and fireworks'; run(); });
  addEventListener('newyear', () => { if (paused) stop.click(); for (let i = 0; i < 12; i++) setTimeout(() => launch(), i * 190); });
  holdSnow = 110; resize(); new ResizeObserver(resize).observe(hero); new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(hero); document.addEventListener('visibilitychange', run); run();
})();
