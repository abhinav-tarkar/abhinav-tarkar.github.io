/* Shared by every case study: the theme switch, reading progress, and opening a folded section that a link points to. */
(() => {
  const root = document.documentElement, b = document.querySelector('.theme'), bar = document.createElement('div');
  if (b) {
    const show = () => b.setAttribute('aria-pressed', root.dataset.theme === 'dark');
    const flip = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {} show(); };
    b.addEventListener('click', flip); show();
    addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 't' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) flip(); });
  }
  bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.prepend(bar);
  let due = false; const read = () => { due = false; const max = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`; };
  addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(read); } }, { passive: true }); read();
  const reach = () => { const t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))), d = t && t.closest('details'); if (d) { d.open = true; t.scrollIntoView(); } };
  reach(); addEventListener('hashchange', reach);
})();
