/* Small SVG charts for the case studies. No library. Each figure holds its data as JSON and keeps the same numbers in a table.
   Point, drag or use the arrow keys to read a value; the line under the chart says it in words. */
window.Charts = (() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`), narrow = (el) => el.clientWidth < 520;
  const inr = (n) => `${n < 0 ? '−' : ''}₹${Math.round(Math.abs(n)).toLocaleString('en-IN')}`;
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;
  const T = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}">${esc(s)}</text>`;
  /* one reader for every chart: pointer, touch and arrow keys */
  const reader = (plot, n, pick, say, start = n - 1) => {
    let i = start; const go = (k) => { i = Math.max(0, Math.min(n - 1, k)); say(i); };
    plot.tabIndex = 0; plot.setAttribute('role', 'group'); plot.setAttribute('aria-label', 'Chart. Use the left and right arrow keys to read each value.');
    const at = (e) => { const r = plot.getBoundingClientRect(); go(pick((e.clientX - r.left) / r.width)); };
    plot.onpointermove = (e) => { if (e.pointerType === 'mouse' || e.buttons) at(e); }; plot.onpointerdown = at;
    plot.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); go(i + d); } };
    go(Math.min(i, n - 1)); return () => i;
  };
  const types = {
    /* columns with a switch between measures */
    columns(fig, d) {
      const plot = fig.querySelector('.plot'), out = fig.querySelector('.say'); let m = 0;
      const bar = document.createElement('div'); bar.className = 'pickbar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Measure');
      d.sets.forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s.name; b.onclick = () => { m = i; draw(); }; bar.append(b); }); if (d.sets.length > 1) plot.before(bar);
      const draw = () => {
        const s = d.sets[m], W = Math.max(300, plot.clientWidth), H = narrow(plot) ? 250 : 320, max = Math.max(...s.v) * 1.16, step = W / d.x.length, bw = Math.min(150, step * .62), y = (v) => H - 34 - v / max * (H - 60);
        [...bar.children].forEach((b, i) => b.setAttribute('aria-pressed', i === m));
        plot.innerHTML = svg(W, H, `${s.name}: ${d.x.map((x, i) => `${x} ${s.label[i]}`).join(', ')}`, `<path class="z" d="M0 ${H - 34}H${W}"/>` + s.v.map((v, i) => `<rect class="bar" style="--i:${i}" data-i="${i}" x="${step * i + (step - bw) / 2}" y="${y(v)}" width="${bw}" height="${H - 34 - y(v)}"/>${T(step * (i + .5), y(v) - 10, s.label[i], 'k')}${T(step * (i + .5), H - 10, d.x[i], 'm')}`).join(''));
        const rects = [...plot.querySelectorAll('rect')]; reader(plot, d.x.length, (p) => Math.floor(p * d.x.length), (i) => { rects.forEach((r, k) => r.setAttribute('class', `bar ${k === i ? 'hot' : 'cool'}`)); out.textContent = s.say[i]; });
      }; return draw;
    },
    /* two points in time, one line for each side */
    slope(fig, d) {
      const plot = fig.querySelector('.plot'), out = fig.querySelector('.say');
      return () => {
        const W = Math.max(300, plot.clientWidth), H = 330, L = narrow(plot) ? 62 : 130, R = W - L, half = (H - 60) / 2;
        const y = (s, v) => { const mid = (s.v[0] + s.v[1]) / 2, k = d.sets.indexOf(s); return 40 + half * k + half / 2 - (v - mid) * d.px; };
        plot.innerHTML = svg(W, H, d.sets.map((s) => `${s.name} from ${s.v[0]}% to ${s.v[1]}%`).join('; '), `<path class="g" d="M${L} 34V${H - 24}M${R} 34V${H - 24}"/>${T(L, 20, d.x[0], 'm')}${T(R, 20, d.x[1], 'm')}` + d.sets.map((s, k) => `<path class="${k ? 'ln' : 'ln2'}" pathLength="1" d="M${L} ${y(s, s.v[0])}L${R} ${y(s, s.v[1])}"/><circle class="pt" cx="${L}" cy="${y(s, s.v[0])}" r="6"/><circle class="pt" cx="${R}" cy="${y(s, s.v[1])}" r="6"/>${T(L - 14, y(s, s.v[0]) + 5, `${s.v[0]}%`, 'k', 'end')}${T(R + 14, y(s, s.v[1]) + 5, `${s.v[1]}%`, 'k', 'start')}${T(W / 2, Math.min(y(s, s.v[0]), y(s, s.v[1])) - 12, s.name, 'k')}`).join(''));
        reader(plot, d.sets.length, () => d.sets.length - 1, (i) => { out.textContent = d.sets[i].say; }, d.sets.length - 1);
        plot.onpointermove = plot.onpointerdown = (e) => { const r = plot.getBoundingClientRect(); out.textContent = d.sets[(e.clientY - r.top) / r.height > .5 ? 1 : 0].say; };
      };
    },
    /* horizontal shares or steps */
    rows(fig, d) {
      const plot = fig.querySelector('.plot'), out = fig.querySelector('.say'), max = d.max || Math.max(...d.v);
      return () => {
        const W = Math.max(300, plot.clientWidth), h = 74, H = d.v.length * h;
        plot.innerHTML = svg(W, H, d.x.map((x, i) => `${x}: ${d.label[i]}`).join('; '), d.v.map((v, i) => `${T(0, i * h + 20, d.x[i], '', 'start')}${T(W, i * h + 20, d.label[i], 'k', 'end')}<rect x="0" y="${i * h + 32}" width="${W}" height="22" fill="var(--line)"/><rect class="bar" x="0" y="${i * h + 32}" width="${Math.max(3, v / max * W)}" height="22"/>`).join(''));
        const b = [...plot.querySelectorAll('.bar')]; reader(plot, d.v.length, () => 0, (i) => { b.forEach((r, k) => r.setAttribute('class', `bar ${k === i ? 'hot' : 'cool'}`)); out.textContent = d.say[i]; }, d.start || 0);
        const say = (e) => { const r = plot.getBoundingClientRect(), i = Math.max(0, Math.min(d.v.length - 1, Math.floor((e.clientY - r.top) / r.height * d.v.length))); b.forEach((x, k) => x.setAttribute('class', `bar ${k === i ? 'hot' : 'cool'}`)); out.textContent = d.say[i]; }; plot.onpointermove = plot.onpointerdown = say;
      };
    }
  };
  /* money in, money out, what is left */
  const waterfall = (plot, out, rows, total) => {
    const W = Math.max(300, plot.clientWidth), h = 46, H = (rows.length + 1) * h, L = narrow(plot) ? 0 : 250, vals = [...rows, ['Profit per active user', total, 'total']]; let run = 0;
    const spans = vals.map(([, v, t]) => { const a = t ? 0 : run, z = t ? v : run + v; if (!t) run = z; return [a, z]; }), lo = Math.min(0, ...spans.flat()), hi = Math.max(1, ...spans.flat()), x = (v) => L + 4 + (v - lo) / (hi - lo) * (W - L - 100), n = narrow(plot), hh = n ? 58 : h;
    plot.innerHTML = svg(W, (vals.length) * hh, vals.map(([a, v]) => `${a} ${inr(v)}`).join('; '), `<path class="z" d="M${x(0)} 0V${vals.length * hh}"/>` + vals.map(([name, v, t], i) => { const [a, z] = spans[i], l = x(Math.min(a, z)), w = Math.max(2, Math.abs(x(z) - x(a))), y = i * hh + (n ? 26 : 8); return `${T(0, n ? i * hh + 17 : y + 20, name, t ? 'k' : '', 'start')}<rect class="${t ? 'hot' : v < 0 ? 'neg' : 'cool'}" x="${l}" y="${y}" width="${w}" height="${n ? 22 : 28}"/>${T(Math.max(l + w, x(0)) + 8, y + (n ? 17 : 20), inr(v), t ? 'k' : 'm', 'start')}`; }).join(''));
  };
  /* profit as losses rise, with the break-even point marked */
  const breakeven = (plot, out, f, zero, now) => {
    const W = Math.max(300, plot.clientWidth), H = 300, n = 41, X = Array.from({ length: n }, (_, i) => i * .25), Y = X.map(f), lo = Math.min(...Y, 0), hi = Math.max(...Y, 1), L = 74, x = (v) => L + v / 10 * (W - L - 16), y = (v) => 20 + (hi - v) / (hi - lo) * (H - 66), near = Math.max(0, Math.min(n - 1, Math.round(now / .25)));
    plot.innerHTML = svg(W, H, `Year 1 profit per user falls from ${inr(Y[0])} with no losses to ${inr(Y[n - 1])} at 10 percent. It reaches zero at ${zero.toFixed(1)} percent.`, `<path class="z" d="M${L} ${y(0)}H${W - 16}"/>${T(L - 10, y(0) + 5, '₹0', 'm', 'end')}${T(L - 10, y(hi) + 5, inr(hi), 'm', 'end')}${T(L - 10, y(lo) + 5, inr(lo), 'm', 'end')}${[0, 2, 4, 6, 8, 10].map((v) => T(x(v), H - 16, `${v}%`, 'm')).join('')}<path class="ln" pathLength="1" d="${X.map((v, i) => `${i ? 'L' : 'M'}${x(v)} ${y(Y[i])}`).join('')}"/>${zero > 0 && zero < 10 ? `<path class="g" stroke-dasharray="4 5" d="M${x(zero)} 20V${H - 40}"/>${T(x(zero) + 10, 34, `Breaks even at ${zero.toFixed(1)}%`, 'k', x(zero) > W * .6 ? 'end' : 'start')}` : ''}<circle class="pt" r="7"/>`);
    const c = plot.querySelector('circle'); reader(plot, n, (p) => Math.round((p * W - L) / (W - L - 16) * (n - 1)), (i) => { c.setAttribute('cx', x(X[i])); c.setAttribute('cy', y(Y[i])); out.textContent = `If losses are ${X[i]}% of the balance, year 1 ${Y[i] < 0 ? 'loses' : 'makes'} ${inr(Math.abs(Y[i]))} per user.`; }, near);
  };
  const draws = [...document.querySelectorAll('[data-chart]')].map((fig) => { const d = types[fig.dataset.chart](fig, JSON.parse(fig.querySelector('script').textContent)); return [fig, d]; });
  const seen = 'IntersectionObserver' in window && new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('draw'); o.unobserve(e.target); setTimeout(() => e.target.classList.remove('draw'), 1600); } }), { threshold: .3 });
  const size = new ResizeObserver((es) => es.forEach((e) => { const x = draws.find(([f]) => f === e.target), w = Math.round(e.contentRect.width); if (x && w && x[2] !== w) { x[2] = w; x[1](); } }));
  draws.forEach(([f]) => { size.observe(f); if (seen) seen.observe(f); });
  return { waterfall, breakeven, inr };
})();
