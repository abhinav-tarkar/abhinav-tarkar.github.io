// Shared behaviour for the product sites: copy buttons, gallery arrows, footer links, active nav.
{
  // Copy buttons on every code block
  for (const cb of document.querySelectorAll('.cb')) {
    const pre = cb.querySelector('pre');
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = 'Copy';
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(pre.innerText.replace(/\n$/, '')); b.textContent = 'Copied'; }
      catch (e) { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected'; }
      setTimeout(() => { b.textContent = 'Copy'; }, 1800);
    });
    cb.appendChild(b);
  }

  // Gallery previous / next and arrow keys
  for (const g of document.querySelectorAll('[data-gal]')) {
    const track = g.querySelector('.gal');
    const step = dir => {
      const items = [...track.children];
      const x = track.scrollLeft;
      let i = items.findIndex(el => el.offsetLeft - track.offsetLeft >= x - 4);
      if (i < 0) i = 0;
      const t = items[Math.max(0, Math.min(items.length - 1, i + dir))];
      track.scrollTo({ left: t.offsetLeft - track.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    g.querySelector('[data-prev]')?.addEventListener('click', () => step(-1));
    g.querySelector('[data-next]')?.addEventListener('click', () => step(1));
    track.tabIndex = 0;
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }

  // Footer: links to the other product sites
  const P = [
    ['expert-copilot', 'Expert Copilot', 'Guided GST, rental and insurance checks'],
    ['openpay', 'OpenPay', 'Open-source payment gateway on simulated rails'],
    ['openflow', 'OpenFlow', 'Self-hosted voice typing for any app'],
    ['openpage-studio', 'OpenPage Studio', 'Free website builder, no account'],
    ['munshi-crm', 'Munshi CRM', 'Free sales CRM for website leads'],
    ['buy-me-a-tofu', 'Buy Me a Tofu', 'Creator support by UPI, no platform fee']
  ];
  const here = document.body.dataset.product;
  const box = document.getElementById('others');
  if (box) {
    for (const [id, name, line] of P) {
      const a = document.createElement('a');
      a.href = '../' + id + '/';
      if (id === here) a.setAttribute('aria-current', 'page');
      const b = document.createElement('b'); b.textContent = name;
      const s = document.createElement('span'); s.textContent = line;
      a.append(b, s); box.appendChild(a);
    }
  }

  // Phone menu
  const top = document.querySelector('.top');
  const nav = top?.querySelector('nav');
  if (top && nav) {
    const m = document.createElement('button');
    m.type = 'button'; m.className = 'menu'; m.textContent = 'Menu';
    m.setAttribute('aria-expanded', 'false');
    m.addEventListener('click', () => { const o = top.classList.toggle('open'); m.setAttribute('aria-expanded', String(o)); m.textContent = o ? 'Close' : 'Menu'; });
    nav.addEventListener('click', e => { if (e.target.closest('a')) { top.classList.remove('open'); m.setAttribute('aria-expanded', 'false'); m.textContent = 'Menu'; } });
    nav.before(m);
  }

  // Highlight the section in view
  const links = [...document.querySelectorAll('.top nav a[href^="#"]')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const navObs = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) {
      links.forEach(a => a.removeAttribute('aria-current'));
      map.get(e.target.id)?.setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  for (const id of map.keys()) { const el = document.getElementById(id); if (el) navObs.observe(el); }

  // Tabs
  for (const t of document.querySelectorAll('[data-tabs]')) {
    const tabs = [...t.querySelectorAll('[role=tab]')];
    const pick = (b, focus) => {
      tabs.forEach(x => { const on = x === b; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
      if (focus) b.focus();
    };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => pick(b));
      b.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); pick(tabs[(i + 1) % tabs.length], true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); pick(tabs[(i - 1 + tabs.length) % tabs.length], true); }
      });
    });
  }

  // Guided tour
  const dlg = document.getElementById('tour');
  const dataEl = document.getElementById('tour-data');
  if (dlg && dataEl) {
    let steps = [];
    try { steps = JSON.parse(dataEl.textContent); } catch (e) {}
    let i = 0, toured = false;
    const img = dlg.querySelector('img'), n = dlg.querySelector('.tour-n'), h = dlg.querySelector('h3'), p = dlg.querySelector('.tx');
    const dots = dlg.querySelector('.tour-dots'), prev = dlg.querySelector('[data-prev-step]'), next = dlg.querySelector('[data-next-step]');
    dots.innerHTML = steps.map(() => '<i></i>').join('');
    const show = k => {
      i = Math.max(0, Math.min(steps.length - 1, k));
      const st = steps[i];
      img.src = st.img; img.alt = st.alt || '';
      n.textContent = 'Step ' + (i + 1) + ' of ' + steps.length;
      h.textContent = st.t; p.textContent = st.d;
      [...dots.children].forEach((d, j) => d.classList.toggle('on', j === i));
      prev.disabled = i === 0;
      next.textContent = i === steps.length - 1 ? (st.end || 'Done') : 'Next';
    };
    const open = () => { toured = true; show(0); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); try { localStorage.setItem('tour-' + here, '1'); } catch (e) {} hideToast(); };
    const close = () => { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); };
    prev.addEventListener('click', () => show(i - 1));
    next.addEventListener('click', () => {
      if (i < steps.length - 1) return show(i + 1);
      const st = steps[i]; close(); if (st.url) location.href = st.url; else if (st.href) location.hash = st.href;
    });
    dlg.querySelector('.tour-x').addEventListener('click', close);
    dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
    dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
    document.querySelectorAll('[data-tour]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(); }));

    // First-visit prompt
    const toast = document.getElementById('toast');
    function hideToast() { toast?.classList.remove('show'); }
    let seen = false;
    try { seen = localStorage.getItem('tour-' + here) === '1'; } catch (e) { seen = true; }
    if (toast && !seen) {
      setTimeout(() => { if (!dlg.open && !toured) toast.classList.add('show'); }, 2500);
      toast.querySelector('.go').addEventListener('click', open);
      toast.querySelector('.no').addEventListener('click', () => { hideToast(); try { localStorage.setItem('tour-' + here, '1'); } catch (e) {} });
    }
  }

  // Back to top + reading progress
  const tt = document.querySelector('.totop'), bar = document.querySelector('.progress');
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    tt?.classList.toggle('show', y > 1200);
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  tt?.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
}
