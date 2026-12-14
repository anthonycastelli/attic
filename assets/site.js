// Attic site: scroll reveals, mobile menu, copy buttons, share-panel switches.
(() => {
  const root = document.documentElement;
  root.classList.add('js');

  // Reveal sections as they enter the viewport (IntersectionObserver, no scroll listeners)
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const sibs = [...e.target.parentElement.children].filter(c => c.classList.contains('reveal'));
        e.target.style.transitionDelay = `${Math.min(Math.max(0, sibs.indexOf(e.target)), 4) * 60}ms`;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    els.forEach(el => io.observe(el));
  }

  // Mobile menu
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  const setMenu = open => {
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', String(!open));
  };
  burger?.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Copy buttons: say "Copied" for a moment
  document.querySelectorAll('[data-copy]').forEach(btn => {
    const label = btn.querySelector('span');
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); } catch { return; }
      label.textContent = 'Copied';
      setTimeout(() => { label.textContent = 'Copy'; }, 1600);
    });
  });

  // Share-panel switches toggle, with switch semantics for assistive tech
  document.querySelectorAll('.sw').forEach(sw => {
    sw.setAttribute('role', 'switch');
    sw.setAttribute('tabindex', '0');
    sw.setAttribute('aria-checked', String(sw.classList.contains('on')));
    sw.setAttribute('aria-label', sw.previousElementSibling.textContent);
    const flip = () => sw.setAttribute('aria-checked', String(sw.classList.toggle('on')));
    sw.addEventListener('click', flip);
    sw.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
  });
})();
