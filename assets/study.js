/* Shared by the case studies: theme, contents guide, reading progress, folded sections and printing. */
(() => {
  const root = document.documentElement, $ = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)];
  const b = $('.theme'), show = () => b.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  const flip = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {} show(); };
  b.addEventListener('click', flip); show();
  addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 't' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) flip(); });

  // The guide is built from the headings, so it can't go out of date.
  const heads = all('.sum h2, .prose > h2, .prose > details > summary').map((el, i) => {
    const h = el.matches('summary') ? el.querySelector('h2') || el : el, box = el.closest('.sum') || (el.matches('summary') ? el.parentElement : el);
    if (!box.id) box.id = `s${i + 1}`; return { box, name: h.dataset.short || h.textContent.trim() };
  });
  const guide = document.createElement('nav'); guide.className = 'guide'; guide.setAttribute('aria-label', 'Sections');
  guide.innerHTML = '<button type="button" class="now" aria-expanded="false"><span></span><small></small></button><ol></ol>';
  const now = guide.querySelector('.now'), links = heads.map((x) => { const li = document.createElement('li'), a = document.createElement('a'); a.href = `#${x.box.id}`; a.textContent = x.name; li.append(a); guide.lastElementChild.append(li); return a; });
  $('.deck').prepend(guide);
  const fold = (o) => { guide.classList.toggle('open', o); now.setAttribute('aria-expanded', o); };
  now.addEventListener('click', () => fold(!guide.classList.contains('open')));
  guide.addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; fold(false); const d = document.getElementById(a.hash.slice(1)); if (d.matches('details')) d.open = true; });
  guide.addEventListener('keydown', (e) => { if (e.key === 'Escape') { fold(false); now.focus(); } });

  const bar = document.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.prepend(bar);
  let due = false, at = -1;
  const read = () => {
    due = false; const max = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    let k = 0; heads.forEach((x, i) => { if (x.box.getBoundingClientRect().top < innerHeight * .34) k = i; }); if (max - scrollY < 4) k = heads.length - 1;
    if (k === at) return; at = k; links.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
    now.firstElementChild.textContent = heads[k].name; now.lastElementChild.textContent = `${k + 1} of ${heads.length}`;
  };
  addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(read); } }, { passive: true }); addEventListener('resize', read); read();

  const reach = () => { const t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))), d = t && t.closest('details'); if (d) { d.open = true; t.scrollIntoView(); } };
  reach(); addEventListener('hashchange', reach);
  let shut = []; addEventListener('beforeprint', () => { shut = all('details:not([open])'); shut.forEach((d) => { d.open = true; }); }); addEventListener('afterprint', () => shut.forEach((d) => { d.open = false; }));
  const f = $('.b2f'); if (f && 'IntersectionObserver' in window) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { f.classList.add('run'); o.disconnect(); } }, { threshold: .4 }).observe(f);
})();
