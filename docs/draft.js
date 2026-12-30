// The draft homepage: one step per swipe on the first and last screens, a marker of where you are, and jumps into the guided blocks.
{
  const $ = s => document.querySelector(s), first = $('#answer'), story = $('#story'), end = $('#start'), reel = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), now = () => performance.now();
  const bar = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 72, topOf = e => Math.round(e.getBoundingClientRect().top + scrollY - bar());
  const put = y => scrollTo({ top: y, behavior: 'instant' });
  // The marker under the menu. It shows the place and is not a set of links.
  const parts = [['What we do', first], ['Our story', story], ['Agents at work', reel('shift')], ['StaffingOS', reel('proof')], ['Where to start', end]];
  const mark = document.createElement('div'); mark.className = 'dx-mark';
  mark.innerHTML = `<ol>${parts.map(([n]) => `<li><i></i><span>${n}</span></li>`).join('')}</ol>`;
  $('.site header').append(mark);
  const items = [...mark.querySelectorAll('li')]; let at = -1;
  const tell = () => {
    const y = scrollY + bar() + innerHeight * .4; let n = 0;
    parts.forEach(([, e], i) => { if (e.getBoundingClientRect().top + scrollY <= y) n = i; });
    if (n === at) return; at = n;
    items.forEach((l, i) => { l.className = i === n ? 'here' : i < n ? 'seen' : ''; if (i === n) l.setAttribute('aria-current', 'step'); else l.removeAttribute('aria-current'); });
  };

  // While the guide is open the page behind it must not react to swipes or keys.
  const inGuide = e => e.target.closest?.('dialog[open]');
  for (const t of ['wheel', 'touchstart', 'touchmove', 'touchend', 'touchcancel', 'keydown']) addEventListener(t, e => { if (inGuide(e)) e.stopImmediatePropagation(); }, { capture: true, passive: true });

  // Four resting places: this screen, the start of the story, the last screen of StaffingOS, the closing screen.
  const live = () => !calm.matches && story.classList.contains('scene') && reel('proof').classList.contains('live');
  const last = () => { const p = reel('proof'); return Math.round(topOf(p) + p.offsetHeight - p.querySelector('.frame').offsetHeight); };
  const fits = e => e.offsetHeight <= innerHeight - bar() + 3;
  // Where one swipe leads from here, or null when the page itself or an approved block handles it.
  const target = (y, down) => {
    if (!live()) return null;
    const s = topOf(story);
    if (y < s + 3 && fits(first)) { if (down) return y < s - 3 ? s : null; return y > 3 ? 0 : null; }
    const hi = last(), c = topOf(end);
    if (down) return y > hi - 4 && y < c - 3 ? c : null;
    if (y > c + 3 && y < c + innerHeight * .9) return c;
    return y > hi + 3 && y <= c + 3 ? hi : null;
  };
  let moving = 0, goal = 0;
  const halt = () => { cancelAnimationFrame(moving); moving = 0; };
  const step = to => {
    halt(); goal = to; const a = scrollY, began = now(), ms = 620;
    const move = () => { const k = Math.min(1, (now() - began) / ms), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; put(a + (to - a) * e); moving = k < 1 ? requestAnimationFrame(move) : 0; };
    moving = requestAnimationFrame(move);
  };
  const stop = e => { if (e.cancelable) e.preventDefault(); e.stopImmediatePropagation(); };
  const PAUSE = 900, GAP = 200; let lastTurn = 0, held = 0, own = false, before = 0, input = 0;
  addEventListener('wheel', e => {
    if (e.ctrlKey || e.shiftKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.target.closest?.('header')) return;
    const t = e.timeStamp, px = Math.abs(e.deltaY), fresh = t - lastTurn > GAP, fading = px < before || px < 4;
    lastTurn = t; before = px; input = now(); if (fresh) held = 0, own = false;
    if (moving) { stop(e); return; }
    const same = held && !fresh && (t < held || fading);
    // The rest of a spin that took a step here takes no other.
    if (own && same) { stop(e); return; }
    // A spin that began in the story or in StaffingOS ends there: only a new one, or a long steady one, moves on.
    const to = target(scrollY, e.deltaY > 0);
    if (to === null) { held = t + PAUSE; own = false; return; }
    stop(e); if (same) return;
    held = t + PAUSE; own = true; step(to);
  }, { capture: true, passive: false });
  let finger = null;
  addEventListener('touchstart', e => { input = now(); finger = e.touches.length > 1 || e.target.closest?.('header') ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY, at: moving ? goal : scrollY }; }, { capture: true, passive: true });
  addEventListener('touchmove', e => {
    if (!finger) return;
    const dy = finger.y - e.touches[0].clientY;
    if (finger.to === undefined) {
      if (!dy) return;
      finger.to = Math.abs(dy) >= Math.abs(finger.x - e.touches[0].clientX) && e.cancelable ? target(finger.at, dy > 0) : null;
    }
    if (finger.to === null) return;
    stop(e); finger.dy = dy;
  }, { capture: true, passive: false });
  const lift = e => { input = now(); if (finger && finger.to != null) { if (Math.abs(finger.dy) > 24 && Math.sign(finger.dy) === Math.sign(finger.to - finger.at)) step(finger.to); } finger = null; settle(); };
  addEventListener('touchend', lift, true); addEventListener('touchcancel', lift, true);
  addEventListener('keydown', e => {
    const down = ['PageDown', 'ArrowDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey), up = ['PageUp', 'ArrowUp'].includes(e.key) || (e.key === ' ' && e.shiftKey);
    if ((!down && !up) || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('header,input,select,textarea,summary') || (e.key === ' ' && e.target.closest?.('a,button'))) return;
    const to = target(moving ? goal : scrollY, down); if (to === null) return;
    stop(e); if (!e.repeat) step(to);
  }, true);

  // The page never rests between two of these screens, however it was moved. Turning the device keeps the screen.
  let timer = 0, spot = 'first', size = '', was = scrollY;
  const sig = () => [innerWidth, innerHeight, story.offsetHeight].join();
  const settle = () => { clearTimeout(timer); timer = setTimeout(() => {
    if (moving || finger || !live() || sig() !== size) return;
    const y = scrollY, s = topOf(story), hi = last(), c = topOf(end), near = (a, b) => Math.abs(y - a) < Math.abs(y - b) ? a : b;
    if (y > 2 && y < s - 2 && fits(first)) step(near(0, s)); else if (y > hi + 3 && y < c - 3) step(near(hi, c));
  }, 170); };
  addEventListener('scroll', () => {
    const y = scrollY;
    if (sig() === size) {
      const s = topOf(story), c = topOf(end);
      // A flick up from the footer stops at the closing screen.
      if (live() && !moving && was > c + 3 && y < c - 1 && now() - input < 2500) { const r = document.documentElement; if (matchMedia('(pointer:coarse)').matches) { r.style.overflow = 'hidden'; setTimeout(() => { r.style.overflow = ''; }, 90); } put(c); held = now() + PAUSE; }
      spot = Math.abs(scrollY) < 4 ? 'first' : Math.abs(scrollY - s) < 4 ? 'story' : Math.abs(scrollY - c) < 4 ? 'end' : null;
      settle();
    }
    was = scrollY; tell();
  }, { passive: true });
  const keep = () => { if (size && sig() !== size && spot && spot !== 'first') put(topOf(spot === 'story' ? story : end)); size = sig(); tell(); };
  addEventListener('resize', () => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(keep))));
  addEventListener('load', () => { size = sig(); tell(); settle(); });
  requestAnimationFrame(() => { size = sig(); tell(); });

  // Straight to one screen of an approved block, or to the start of the story.
  const jump = (id, n = 0) => {
    // A jump is not a flick: the approved blocks forget the last touch on a mouse press.
    halt(); finger = null; input = -1e4; dispatchEvent(new Event('mousedown')); const e = reel(id);
    if (e.classList.contains('live')) { const f = e.querySelector('.frame'), all = e.querySelectorAll('.cut').length; put(Math.round(topOf(e) + (e.offsetHeight - f.offsetHeight) / (all - 1) * n)); }
    else if (e.querySelector('.cut')) e.querySelectorAll('.cut')[n].scrollIntoView(); else put(topOf(e));
  };
  window.siJump = jump;
  document.addEventListener('click', e => { const a = e.target.closest('[data-jump]'); if (!a) return; e.preventDefault(); const [id, n] = a.dataset.jump.split(':'); jump(id, +n || 0); });
}
