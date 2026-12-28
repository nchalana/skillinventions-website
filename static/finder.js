// Homepage guide: three questions, one recommended solution, then a call.
{
  const root = document.getElementById('finder'), data = JSON.parse(document.getElementById('finder-data').textContent);
  const $ = id => document.getElementById(id), panes = [...root.querySelectorAll('[data-step]')], rail = [...root.querySelectorAll('.guide li')];
  const back = $('finder-back');
  let step = 0, pick = null, pain = 0, stage = 0, overview = '';
  const el = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };

  const show = (n, focus = true) => {
    step = n;
    panes.forEach((p, i) => { p.hidden = i !== n; });
    rail.forEach((li, i) => { li.className = i < n ? 'done' : i === n ? 'now' : ''; i === n ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current'); });
    back.hidden = n === 0;
    if (focus) {
      panes[n].querySelector('h3').focus({ preventScroll: true });
      if (root.getBoundingClientRect().top < 0 || innerWidth < 860) root.scrollIntoView({ block: 'start' });
    }
  };
  const choices = (box, list, done) => box.replaceChildren(...list.map(([title, note], i) => {
    const b = el('button', '', 'choice'); b.type = 'button';
    b.append(el('b', title)); if (note) b.append(el('span', note));
    b.addEventListener('click', () => done(i));
    return b;
  }));

  root.querySelectorAll('.tile').forEach((a, i) => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); e.stopPropagation();
    pick = data.solutions[i]; overview = a.getAttribute('href');
    $('finder-q2').textContent = `Where does ${pick.label} get stuck?`;
    choices($('finder-pains'), [...pick.pains.map(p => [p[0]]), ['Something else']], n => { pain = n; show(2); });
    show(1);
  }));
  choices($('finder-stages'), [...data.stages, ['I am not sure']], n => { stage = n; result(); show(3); });

  // The last choice in each question is "not sure", so pain or stage can be one past the end of the list.
  const result = () => {
    const known = pain < pick.pains.length, rest = pick.pains.filter((_, i) => i !== pain);
    const [, name, what] = known ? pick.pains[pain] : ['', 'A conversation', 'Describe a normal week, and we will point to the queue worth tackling first.'];
    $('finder-name').textContent = `${pick.name}: ${pick.title}`;
    $('finder-first').replaceChildren(el('span', 'Start with'), el('b', name), el('p', what));
    $('finder-more-title').textContent = known ? 'Agents to add next' : 'Agents to choose from';
    $('finder-more').replaceChildren(...rest.map(p => el('li', p[1])));
    $('finder-people').replaceChildren(...pick.people.map(t => el('li', t)));
    $('finder-path').textContent = stage > 3 ? 'If you are not sure who does what, that is a useful first finding.' : stage < 3 ? `You are at the ${data.stages[stage][0].toLowerCase()} level. A sensible next move is ${data.stages[stage + 1][0].toLowerCase()} work for this one process.` : 'You are ahead of most. The next gain is usually in the team that feeds this one.';
    $('finder-overview').setAttribute('href', overview);
  };
  $('finder-send').addEventListener('click', () => {
    const text = `We are interested in ${pick.name}.\nWhere it gets stuck: ${pick.pains[pain]?.[0] || 'Not sure yet'}.\nCurrent level: ${data.stages[stage]?.[0] || 'Not sure yet'}.`;
    try { sessionStorage.setItem('si-brief', text); } catch { /* storage is off: the form just starts empty */ }
    dispatchEvent(new CustomEvent('si-brief', { detail: text }));
  });
  back.addEventListener('click', () => show(step - 1));
  $('finder-restart').addEventListener('click', () => show(0));
  show(0, false);
}
