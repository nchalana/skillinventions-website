// Homepage: tabs for the charters, readers, and store aisles, and the "follow one invoice" example.
{
  // Turns a [role=tablist] into working tabs: click, arrow keys, Home and End.
  const tabs = (list, change) => {
    const all = [...list.querySelectorAll('[role=tab]')], panel = t => document.getElementById(t.getAttribute('aria-controls'));
    const pick = (t, focus) => {
      all.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; panel(x).hidden = !on; });
      if (focus) t.focus();
      if (change) change(all.indexOf(t));
    };
    all.forEach(t => t.addEventListener('click', () => pick(t)));
    list.addEventListener('keydown', e => {
      const i = all.indexOf(document.activeElement), to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: all.length - 1 }[e.key];
      if (i < 0 || to === undefined) return;
      e.preventDefault(); pick(all[(to + all.length) % all.length], true);
    });
    list.hidden = false;
    all.forEach((x, i) => { x.setAttribute('aria-selected', !i); x.tabIndex = i ? -1 : 0; panel(x).hidden = !!i; });
    return (n, focus = true) => pick(all[n], focus);
  };
  for (const id of ['charters', 'readers']) { const list = document.getElementById(id); if (list) tabs(list); }

  // The invoice example. On a wide screen the section stays in place while scrolling moves through the steps.
  const work = document.getElementById('work');
  if (work) {
    const stage = work.querySelector('.stage'), pin = work.firstElementChild, end = document.getElementById('work-end'), STEP = .6;
    const wide = matchMedia('(min-width:960px) and (min-height:600px) and (prefers-reduced-motion:no-preference)');
    let now = 0, moving = 0;
    const paint = i => { now = i; stage.classList.toggle('person', i === 3); };
    const pick = tabs(document.getElementById('work-steps'), i => { paint(i); if (wide.matches && !moving) scrollTo({ top: work.offsetTop - 72 + (i + .3) * STEP * innerHeight, behavior: 'instant' }); });
    const follow = () => {
      if (!wide.matches) return;
      const i = Math.min(4, Math.max(0, Math.floor((72 - work.getBoundingClientRect().top) / (STEP * innerHeight))));
      if (i !== now) { moving = 1; pick(i, false); moving = 0; }
    };
    const set = () => { work.classList.toggle('pinned', wide.matches); work.style.height = wide.matches ? `calc(${pin.offsetHeight}px + ${STEP * 4.6 * 100}vh)` : ''; };
    set(); wide.addEventListener('change', set); addEventListener('resize', set); addEventListener('scroll', follow, { passive: true });
  document.querySelectorAll('[data-decision]').forEach(b => b.addEventListener('click', () => {
    end.dataset.end = b.dataset.decision;
    pick(4);
  }));
  document.querySelectorAll('[data-next]').forEach(b => b.addEventListener('click', () => pick(+b.dataset.next)));
  }
}
