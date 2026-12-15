(() => {
  // Smooth inertial scrolling for mouse wheels & anchor links; respects reduced motion and modals.
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  const root = document.documentElement;
  let current = window.scrollY;
  let target = current;
  let lastScrolledY = current;
  let raf = 0;
  let last = 0;

  const maxY = () => Math.max(0, root.scrollHeight - window.innerHeight);
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  // Disable CSS smooth-scroll while JS drives the frame loop so frames never double-ease.
  root.style.scrollBehavior = 'auto';

  function hasOpenModal() {
    return !!document.querySelector('dialog[open]');
  }

  function scrollableParent(el) {
    while (el && el !== document.body && el !== root) {
      const style = getComputedStyle(el);
      if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 1) {
        return el;
      }
      el = el.parentElement;
    }
    return null;
  }

  function applyScroll(y) {
    window.scrollTo(0, y);
    lastScrolledY = window.scrollY;
  }

  function tick(now) {
    if (!last) last = now;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    if (reduced.matches) {
      raf = 0;
      last = 0;
      return;
    }

    target = clamp(target, 0, maxY());
    const diff = target - current;

    if (Math.abs(diff) < 0.35) {
      current = target;
      applyScroll(Math.round(current));
      raf = 0;
      last = 0;
      return;
    }

    current += diff * (1 - Math.exp(-9.5 * dt));
    applyScroll(current);
    raf = requestAnimationFrame(tick);
  }

  function kick() {
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  }

  function syncFromWindow() {
    // Ignore async 'scroll' events queued by our own applyScroll() call.
    if (raf && Math.abs(window.scrollY - lastScrolledY) <= 2) return;
    current = target = lastScrolledY = window.scrollY;
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    }
  }

  window.addEventListener('wheel', (e) => {
    if (reduced.matches || e.defaultPrevented || e.ctrlKey || e.shiftKey) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (hasOpenModal() || scrollableParent(e.target)) return;

    // Normalize wheel ticks (pixel, line, page) so stepped mouse wheels glide smoothly.
    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 18;
    else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

    e.preventDefault();
    if (!raf) current = window.scrollY;
    target = clamp(target + delta, 0, maxY());
    kick();
  }, { passive: false });

  window.addEventListener('scroll', syncFromWindow, { passive: true });
  window.addEventListener('resize', () => {
    target = clamp(target, 0, maxY());
    current = lastScrolledY = window.scrollY;
  }, { passive: true });

  document.addEventListener('click', (e) => {
    if (reduced.matches || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute('href');
    if (!hash || hash === '#' || hash.startsWith('#project/')) return;
    const dest = document.getElementById(hash.slice(1));
    if (!dest) return;

    e.preventDefault();
    // Run after any synchronous click handlers (e.g. closing a modal or expanding a detail row).
    requestAnimationFrame(() => {
      if (hasOpenModal()) return;
      const pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const margin = parseFloat(getComputedStyle(dest).scrollMarginTop) || 0;
      const y = dest.getBoundingClientRect().top + window.scrollY - (pad + margin);
      current = lastScrolledY = window.scrollY;
      target = clamp(y, 0, maxY());
      if (history.pushState && location.hash !== hash) {
        history.pushState(null, '', hash);
      }
      kick();
    });
  });

  reduced.addEventListener?.('change', () => {
    if (reduced.matches) {
      root.style.scrollBehavior = '';
      syncFromWindow();
    } else {
      root.style.scrollBehavior = 'auto';
    }
  });
})();
