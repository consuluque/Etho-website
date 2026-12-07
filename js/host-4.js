/* Host landing, version 4: the event list. The hero is pinned and the
   list of event names is driven by page scroll, so there is no scroll
   trap: scroll moves the list, the name nearest the centre lights up,
   and when the list ends the page carries on. */
(() => {
  const pin = document.querySelector('.h4-pin');
  const list = document.querySelector('.h4-list');
  if (!pin || !list) return;
  const items = Array.from(list.querySelectorAll('.h4-item'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('h4-live');
  const narrow = matchMedia('(max-width: 760px)');
  let ticking = false;

  const span = () => Math.max(1, pin.offsetHeight - innerHeight);
  const progress = () => Math.min(1, Math.max(0, -pin.getBoundingClientRect().top / span()));

  function paint() {
    ticking = false;
    const idx = progress() * (items.length - 1);
    const ih = items[0].offsetHeight;
    list.style.transform = 'translate3d(0,' + (-idx * ih).toFixed(1) + 'px,0)';
    items.forEach((el, i) => {
      const d = Math.abs(i - idx);
      el.style.opacity = d < 0.5 ? 1 : Math.max(0.14, 1 - d * 0.3).toFixed(2);
      if (narrow.matches && (i - idx > 2.6 || idx - i > 0.7)) el.style.opacity = 0;
      el.classList.toggle('is-on', d < 0.5);
    });
  }
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  items.forEach((el, i) => el.addEventListener('click', () => {
    const top = pin.getBoundingClientRect().top + scrollY + (i / (items.length - 1)) * span();
    scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  }));
  paint();
})();
