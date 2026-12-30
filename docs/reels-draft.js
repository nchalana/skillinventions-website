// Guided screens after the story: the screen stands still, and one swipe, key or wheel spin shows the next one.
{
  const $$ = (s, e = document) => [...e.querySelectorAll(s)], story = document.getElementById('story');
  const tiny = matchMedia('(max-height:459px) and (orientation:portrait),(max-height:299px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const reels = $$('.reel').map(box => ({ box, frame: box.querySelector('.frame'), cuts: $$('.cut', box), dots: $$('.rail li', box), stages: $$('.cut', box).map(c => +c.dataset.stage), at: -1, timer: 0 }));
  let live = false, bar = 72, moving = 0, goal = 0, paused = false, was = scrollY, stopAt = null, size = '';
  const now = () => performance.now(), put = y => { scrollTo({ top: y, behavior: 'instant' }); was = scrollY; };
  const topOf = e => e.getBoundingClientRect().top + scrollY - bar;
  // Resting places in pixels: the end of the story, then every screen of every reel.
  const rests = () => {
    const out = story?.classList.contains('scene') ? [Math.round(topOf(story) + story.offsetHeight - story.querySelector('.pin').offsetHeight)] : [];
    for (const r of reels) { const t = topOf(r.box), unit = (r.box.offsetHeight - r.frame.offsetHeight) / (r.cuts.length - 1); r.cuts.forEach((c, i) => out.push(Math.max(0, Math.round(t + unit * i)))); }
    return out;
  };

  // The ring: lines are drawn between the photos, in pixels, so they stay crisp at any size.
  const map = document.querySelector('.city'), svg = map?.querySelector('.wires'), view = map?.closest('.reel');
  const point = n => { const W = map.clientWidth, H = map.clientHeight, e = map.querySelector(n === 'hub' ? '.hub' : n === 'fake' ? '.fake' : `[data-n="${n}"]`); return [e.offsetLeft, e.offsetTop - (n === 'fake' ? e.offsetHeight / 2 : 0), W, H]; };
  const wire = () => {
    if (!map || !live) return;
    const W = map.clientWidth, H = map.clientHeight, names = $$('.spot', map).map(e => e.dataset.n), pairs = new Set(names.flatMap((n, i) => [`hub-${n}`, `${n}-${names[(i + 1) % names.length]}`]));
    const cuts = view.querySelectorAll('[data-links]'); cuts.forEach(c => c.dataset.links.split(' ').forEach(l => l && l.includes('-') && pairs.add(l)));
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = [...pairs].map(l => { const ends = l.split('-'), [a, b] = ends.map(point), hr = l === 'hub-hr' ? b : l === 'hr-procurement' ? a : null; if (hr) { const e = map.querySelector('[data-n=hr]'); hr[1] += e.offsetHeight / 2 + e.querySelector('span').offsetHeight * (l === 'hub-hr' ? 1 : .55) + 8; } const t = l.startsWith('fake') ? .62 : 1, cx = (a[0] + b[0]) / 2 * .62 + W / 2 * .38, cy = (a[1] + b[1]) / 2 * .62 + H * .46 * .38; const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; return t < 1 ? `<path data-l="${l}" class="bad" d="M${a[0]} ${a[1]}L${x} ${y}"/>` : `<path data-l="${l}" d="M${a[0]} ${a[1]}Q${cx} ${cy} ${x} ${y}"/>`; }).join('');
    $$('[data-from] .grow', view).forEach(g => { const [x, y] = point(g.closest('.cut').dataset.from); g.style.setProperty('--x', x + 'px'); g.style.setProperty('--y', y + 'px'); });
    light();
  };
  const light = () => {
    if (!map) return;
    const cut = view.querySelector('.cut.on'), on = (cut?.dataset.links || '').split(' ').filter(Boolean), all = on[0] === 'all', near = l => $$('.spot', map).some((e, i, s) => l === `${e.dataset.n}-${s[(i + 1) % s.length].dataset.n}`);
    $$('path', svg).forEach(p => { const i = on.indexOf(p.dataset.l), yes = all ? p.dataset.l.startsWith('hub-') || near(p.dataset.l) : i >= 0; p.classList.toggle('lit', yes); p.style.setProperty('--i', yes && !all ? i : 0); });
    $$('.spot', map).forEach(s => s.classList.toggle('lit', all || on[0] === 'each' || on.some(l => l.split('-').includes(s.dataset.n))));
    const fake = on.some(l => l.startsWith('fake')); map.querySelector('.fake').style.opacity = fake ? 1 : 0; $$('.spot', map).forEach(s => s.classList.toggle('held', fake));
  };

  // Pictures load in reading order, a few at a time, starting with the screen the visitor is on. The page itself comes first.
  const queue = reels.flatMap(r => r.cuts.flatMap(c => $$('img,video', c).map(e => ({ e, c, r })))); let busy = 0, begun = false;
  if (view) { const r = reels.find(r => r.box === view), c = view.querySelector('[data-links]'), i = queue.findIndex(q => q.c === c); queue.splice(i < 0 ? queue.length : i, 0, ...$$('video,img', map).map(e => ({ e, c, r }))); }
  const fetchNext = () => {
    while (begun && busy < 3 && queue.length) {
      const r = reels.find(r => { const q = r.frame.getBoundingClientRect(); return q.top < innerHeight && q.bottom > 0; }), at = r && r.cuts[Math.max(0, r.at)];
      const here = at ? queue.findIndex(q => q.r === r && r.cuts.indexOf(q.c) >= r.at) : -1, { e } = queue.splice(Math.max(0, here), 1)[0];
      const img = e.tagName === 'IMG' ? e : new Image(), done = () => { busy--; fetchNext(); };
      if (img === e) { if (e.complete && e.naturalWidth) continue; e.loading = 'eager'; } else { img.src = e.dataset.poster; e.poster = e.dataset.poster; }
      busy++; img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true });
    }
  };
  const begin = () => { if (!begun) { begun = true; fetchNext(); } };
  addEventListener('load', () => { if (!story || scrollY > 0) begin(); else { ['scroll', 'touchstart', 'wheel', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, begin, { once: true, passive: true })); setTimeout(begin, 2500); } });

  const play = () => reels.forEach(r => {
    const q = r.frame.getBoundingClientRect(), seen = live && !document.hidden && q.top < innerHeight * .6 && q.bottom > innerHeight * .4;
    $$('video', r.box).forEach(v => { const mine = v.closest('.city') ? r.cuts[r.at]?.dataset.links !== undefined : r.cuts[r.at]?.contains(v); if (seen && mine && !paused) v.play().catch(() => {}); else if (!v.paused) v.pause(); });
  });
  const show = (r, n) => {
    if (n === r.at) return;
    const ahead = n > r.at, cut = r.cuts[n]; r.at = n; r.box.dataset.at = n; r.box.dataset.set = cut.dataset.set || ''; clearTimeout(r.timer);
    r.cuts.forEach((c, i) => { c.classList.toggle('on', i === n); c.classList.remove('done'); });
    const stage = r.stages[n], first = r.stages.indexOf(stage), size = r.stages.filter(s => s === stage).length;
    r.dots.forEach((d, i) => { d.classList.toggle('now', i === stage); d.classList.toggle('past', i < stage); d.style.setProperty('--fill', i < stage ? 1 : i > stage ? 0 : (n - first + 1) / size); });
    // Going forward, the repeat work shows first. Going back, the finished picture shows at once.
    if (cut.classList.contains('scene-cut') && ahead) r.timer = setTimeout(() => cut.classList.add('done'), 2400); else requestAnimationFrame(() => requestAnimationFrame(() => r.cuts[r.at] === cut && cut.classList.add('done')));
    r.box.querySelector('.still').hidden = !(cut.querySelector('video') || cut.dataset.links !== undefined);
    const every = rests(), here = rests().length - reels.slice(reels.indexOf(r)).reduce((s, x) => s + x.cuts.length, 0) + n;
    r.box.querySelector('.prev').disabled = here < 1; r.box.querySelector('.next').disabled = here >= every.length - 1;
    if (r.box === view) light();
    play();
  };
  const draw = () => {
    if (!live) return;
    for (const r of reels) { const unit = (r.box.offsetHeight - r.frame.offsetHeight) / (r.cuts.length - 1); show(r, Math.min(r.cuts.length - 1, Math.max(0, Math.round((bar - r.box.getBoundingClientRect().top) / unit)))); }
    play();
  };

  const halt = () => { cancelAnimationFrame(moving); moving = 0; };
  // Between two screens of one reel nothing slides, so the step is short. From the story to the first screen the page moves up once.
  const step = to => {
    halt(); goal = to;
    const waited = now(), lo = rests()[0]; let a = null, began = 0, ms = 0;
    const move = () => {
      if (a === null) { if (story && to > lo && scrollY < lo - 1 && now() - waited < 900) { moving = requestAnimationFrame(move); return; } a = scrollY; began = now(); ms = Math.min(700, 180 + Math.abs(to - a) * .7); }
      const k = Math.min(1, (now() - began) / ms), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
      put(a + (to - a) * e); moving = k < 1 ? requestAnimationFrame(move) : 0;
    };
    moving = requestAnimationFrame(move);
  };
  const next = (y, down) => { const all = rests(); return down ? all.find(v => v > y + 3) : all.filter(v => v < y - 3).pop(); };
  // Where the visitor is going to be: a story step that is still finishing counts as finished.
  const place = () => { if (moving) return goal; const lo = rests()[0], y = scrollY; return story && live && y < lo && y > lo - story.querySelector('.pin').offsetHeight * .44 ? lo : y; };
  // A swipe up that starts just below the last screen goes back to that screen.
  const mine = (y, down, reach = 3) => { const all = rests(), lo = all[0], hi = all[all.length - 1]; return live && (moving || (down ? y > lo - 4 && y < hi - 3 : y > lo + 3 && y < hi + reach)); };

  const PAUSE = 900, GAP = 200; let settle = 0, last = 0, held = 0, before = 0, sum = 0, left = 0, caught = false;
  addEventListener('wheel', e => {
    if (now() - left > GAP) caught = false;
    left = now();
    if (!live || e.ctrlKey || e.shiftKey || !e.deltaY || !e.cancelable || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.target.closest?.('header')) return;
    const down = e.deltaY > 0, t = e.timeStamp, fresh = t - last > GAP, px = Math.abs(e.deltaY) * [1, 40, innerHeight][e.deltaMode], fading = px < before || px < 4, y = place(), lo = rests()[0];
    before = px; last = t; if (fresh) sum = held = 0;
    if (story && scrollY < lo - 1) { held = t + PAUSE; return; }
    const same = held && !fresh && (t < held || fading);
    if (!mine(y, down)) { if (same) { e.preventDefault(); e.stopImmediatePropagation(); } return; }
    e.preventDefault(); e.stopImmediatePropagation();
    if (same || moving) return;
    if (held) { held = 0; sum = 0; }
    sum += px * Math.sign(e.deltaY);
    if (Math.abs(sum) >= 40) { const to = next(y, sum > 0); sum = 0; held = t + PAUSE; if (to !== undefined) step(to); }
  }, { passive: false, capture: true });

  // Stops the page from gliding on after a flick.
  const freeze = () => { const e = document.documentElement; if (!matchMedia('(pointer:coarse)').matches || e.style.overflow) return; e.style.overflow = 'hidden'; setTimeout(() => { e.style.overflow = ''; }, 90); };
  let finger = null, bound = null;
  addEventListener('touchstart', e => { if (caught) { const all = rests(); put(all[all.length - 1]); } caught = false; left = 0; bound = null; finger = !live || e.touches.length > 1 || e.target.closest?.('header') ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY, at: place(), ours: null }; }, { passive: true, capture: true });
  addEventListener('touchmove', e => {
    if (!finger || e.touches.length > 1) { finger = null; return; }
    const dy = finger.y - e.touches[0].clientY;
    if (finger.ours === null) { if (!dy) return; finger.ours = Math.abs(dy) >= Math.abs(finger.x - e.touches[0].clientX) && mine(finger.at, dy > 0, innerHeight) && e.cancelable; if (!finger.ours && !e.cancelable && mine(finger.at, dy > 0)) { const to = next(finger.at, dy > 0); if (to !== undefined) bound = { to, down: dy > 0 }; } }
    if (!finger.ours) return;
    e.preventDefault(); e.stopImmediatePropagation(); finger.dy = dy;
  }, { passive: false, capture: true });
  const rest = () => { clearTimeout(settle); settle = setTimeout(() => {
      if (moving || finger || sig() !== size) return;
      if (bound) { const t = bound.to; bound = null; if (Math.abs(scrollY - t) > 2) step(t); return; }
      const to = rests(), at = scrollY, end = to[to.length - 1];
      if (caught) { if (at < end - 1) put(end); } else if (at > to[0] + 3 && at < end - 3) { const n = to.reduce((a, b) => Math.abs(b - at) < Math.abs(a - at) ? b : a); if (Math.abs(n - at) > 2) step(n); }
  }, 160); };
  const lift = () => { left = now(); rest(); if (finger?.ours && Math.abs(finger.dy) > 24) { const to = next(finger.at, finger.dy > 0); if (to !== undefined && mine(finger.at, finger.dy > 0, innerHeight)) step(to); } finger = null; };
  addEventListener('touchend', lift); addEventListener('touchcancel', lift);

  addEventListener('keydown', e => {
    caught = false; left = 0;
    const down = ['PageDown', 'ArrowDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey), up = ['PageUp', 'ArrowUp'].includes(e.key) || (e.key === ' ' && e.shiftKey);
    if (!live || (!down && !up) || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('header,input,select,textarea,summary') || (e.key === ' ' && e.target.closest?.('a,button'))) return;
    const y = place(); if (!mine(y, down)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const to = next(y, down); if (!e.repeat && to !== undefined) step(to);
  }, { capture: true });
  addEventListener('mousedown', () => { caught = false; left = 0; });

  reels.forEach(r => r.box.addEventListener('click', e => {
    const b = e.target.closest('.rail button'); if (!b) return;
    if (b.classList.contains('still')) { paused = !paused; $$('.still').forEach(s => { const t = paused ? 'Play video' : 'Pause video'; s.firstChild.textContent = t; s.setAttribute('aria-label', t); s.classList.toggle('off', paused); }); play(); return; }
    const to = next(place(), b.classList.contains('next')); if (to !== undefined) step(to);
  }));

  const sig = () => [innerWidth, reels[0].frame.offsetHeight, reels[0].box.offsetHeight].join();
  // Remember the screen, so turning the device or resizing the window keeps it.
  const note = () => { if (!live || sig() !== size) return; const y = moving ? goal : scrollY, i = rests().findIndex(v => Math.abs(v - y) < 4); stopAt = i > (story ? 0 : -1) ? i : null; };
  addEventListener('scroll', () => {
    if (!live || sig() !== size) return;
    const y = scrollY, all = rests(), hi = all[all.length - 1];
    // A flick that comes back up from the page below stops at the last screen.
    if (!moving && !finger?.ours && y < hi - 1 && (caught || (was > hi + 3 && (finger || now() - left < 2500)))) { if (!caught) freeze(); caught = true; put(hi); held = now() + PAUSE; }
    // A swipe the browser would not hand over still counts as one step.
    if (bound !== null && !moving && (bound.down ? y > bound.to : y < bound.to)) { freeze(); put(bound.to); }
    was = scrollY; note(); draw();
    // Whatever moved the page (momentum, the scrollbar), it comes to rest on a screen, never between two.
    rest();
  }, { passive: true });
  const keep = () => { bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 72; if (live && size && sig() !== size && stopAt !== null) { const i = stopAt; halt(); put(rests()[i]); } size = live ? sig() : ''; wire(); draw(); };
  const set = () => {
    live = !calm.matches && !tiny.matches; bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 72;
    reels.forEach(r => { r.box.classList.toggle('live', live); r.box.style.setProperty('--n', r.cuts.length); if (!live) { delete r.box.dataset.at; delete r.box.dataset.set; r.at = -1; $$('video', r.box).forEach(v => v.pause()); } });
    size = live ? sig() : ''; wire(); draw();
  };
  [tiny, calm].forEach(q => q.addEventListener('change', set)); document.addEventListener('visibilitychange', play);
  addEventListener('resize', () => requestAnimationFrame(() => requestAnimationFrame(keep)));
  set(); document.fonts?.ready.then(wire);
  addEventListener('load', () => { wire(); const y = scrollY, all = rests(); if (live && y > all[0] + 3 && y < all[all.length - 1] - 3) put(all.reduce((a, b) => Math.abs(b - y) < Math.abs(a - y) ? b : a)); note(); });
}
