// Tabs for the charters and the reader questions.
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
}
