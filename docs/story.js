// Drives the pinned story on the homepage: the screen stands still and scrolling unfolds it, one step at a time.
{
  const box = document.getElementById('story'), pin = box.querySelector('.pin'), $ = s => pin.querySelector(s);
  const low = matchMedia('(max-height:559px) and (orientation:landscape)'), upright = matchMedia('(max-width:959px),(orientation:portrait)'), tiny = matchMedia('(max-height:459px) and (orientation:portrait),(max-height:299px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const big = $('.mark.big'), halves = { skill: big.querySelector('[data-k=skill]'), inventions: big.querySelector('[data-k=inventions]') };
  const stops = [...pin.querySelectorAll('.stop')], years = [...pin.querySelectorAll('.years li')];
  // Scene lengths in screens of scroll.
  // Each year unfolds in order: the shift, the skill, the invention, then room to take it in.
  const OPEN = .2, BACK = .8, STEP = .14, LAND = BACK + STEP * 8, SKILL = .3, INVENT = .72, EACH = 1.2, JOIN = LAND + EACH * 8, END = JOIN + 1.5;
  // Resting places: the opening, the two names, two for each year (skill, then invention beside it), and today.
  const TODAY = JOIN + .6, rests = [0, BACK, ...stops.flatMap((s, i) => [LAND + EACH * i + .5, LAND + EACH * i + .95]), TODAY];
  let on = false, tick = 0, bar = 72, tall = false;
  const clamp = x => Math.min(1, Math.max(0, x)), ease = x => x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2, part = (t, a, b) => ease(clamp((t - a) / (b - a))), mix = (a, b, k) => a + (b - a) * k;
  const show = (e, yes) => e.classList.toggle('on', yes);

  // Where the mark sits in each part of the story: [scale, x, y]. Each leaf is drawn in a 380 by 880 box.
  const inBox = 380 / 880, year = () => pin.querySelector('.stop.on .when');
  const spot = (size, cx, y) => [size / 880, cx - size * inBox / 2, y];
  const wideLayout = (W, H) => {
    const flat = low.matches, room = W * .95 - (flat ? W * .26 : Math.min(W * .23, 270)) - 16, size = Math.min(H * .8, (room - W * .6) * 2 / inBox);
    const s = H * (flat ? .52 : .62) / 880, y = H * (flat ? .33 : .23), base = flat ? 48 : 62, small = Math.max(flat ? 56 : 120, H - base - 10 - (year()?.offsetHeight || H * .3) - H * .07 - (flat ? 6 : 26));
    return { home: spot(size, Math.min(W * .625, room - size * inBox / 2), H * .47 - size / 2), small: spot(small, W / 2, H - base - small), end: spot(H * .78, W * .74, H * .06),
      apart: { skill: [s, W * .185 - 228 * s, y], inventions: [s, W * .815 - 137 * s, y - 216 * s] } };
  };
  // Upright phones and tablets: the words above, the mark below them.
  const upLayout = (W, H) => {
    const under = e => e.offsetTop + e.offsetHeight + 20, ladder = $('.ladder'), sayEnd = under($('.say')), room = H - sayEnd - 20, listed = room >= 208;
    ladder.style.top = sayEnd + 'px'; ladder.style.height = Math.min(room, 560) + 'px'; ladder.hidden = !listed;
    const size = Math.max(0, Math.min(room, W * .8, 560)), s = Math.min(H * .6, W * 1.3) / 880, y = H * .27, when = year()?.offsetHeight || 140;
    const doneTop = under($('.today')), done = Math.max(0, Math.min(H - doneTop - 20, W * 1.1)), small = Math.min(when - 6, W * .5);
    return { home: spot(size, listed ? W * .24 : W / 2, sayEnd + Math.max(0, (Math.min(room, 560) - size) / 2)), small: spot(small, W * .95 - small * inBox / 2 - 6, 62), end: spot(done, W / 2, doneTop),
      apart: { skill: [s, W * .25 - 228 * s, y], inventions: [s, W * .75 - 137 * s, y - 216 * s] } };
  };

  const draw = () => {
    tick = 0;
    if (!on) return;
    const W = pin.clientWidth, H = pin.clientHeight, t = clamp((bar - box.getBoundingClientRect().top) / (box.offsetHeight - H)) * END;
    const open = part(t, OPEN, .72), land = part(t, LAND - .02, LAND + .28), join = part(t, JOIN, JOIN + .45);
    const at = t < LAND ? 7 - Math.min(7, Math.max(0, Math.floor((t - BACK) / STEP))) : Math.min(7, Math.floor((t - LAND) / EACH)), into = t - LAND - EACH * at;
    big.classList.toggle('ghosts', t > .7 && t < JOIN + .3);
    const back = t >= .74 && t < LAND, story = t >= LAND && t < JOIN + .08;
    show($('.say'), t < .32); show($('.ladder'), t < .28); show($('.names'), t > .6 && t < LAND + .05); show($('.years'), t > .7); show($('.today'), t > JOIN + .3);
    stops.forEach((s, i) => { show(s, i === at && (back || story)); s.classList.toggle('peek', back); s.classList.toggle('has-skill', story && i === at && into >= SKILL); s.classList.toggle('has-invention', story && i === at && into >= INVENT); });
    years.forEach((y, i) => { const now = t > BACK - .1 && i === at; y.classList.toggle('now', now); y.classList.toggle('past', t >= LAND && i < at); });
    big.querySelectorAll('[data-l]').forEach(l => { l.style.opacity = +l.dataset.l <= at ? 1 : 0; });
    const want = t < .74 || t > JOIN + .2 ? [201, 122, 226] : eras[at];
    look = { t, open, land, join, era: look.era.map((c, i) => c + (want[i] - c) * .5) };
    pin.style.setProperty('--era', `var(--${t < .74 ? 'purple' : ['blue', 'blue', 'blue', 'teal', 'teal', 'gold', 'gold', 'gold'][at]})`);
    // The two leaves: together, apart on their own sides, then together again under the year.
    const p = (tall ? upLayout : wideLayout)(W, H);
    const place = k => {
      const [s0, homeX, homeY] = p.home, [apartS, apartX, apartY] = p.apart[k], [smallS, smallX, smallY] = p.small, [endS, endX, endY] = p.end;
      let x = mix(homeX, apartX, open), y = mix(homeY, apartY, open), s = mix(s0, apartS, open);
      x = mix(x, smallX, land); y = mix(y, smallY, land); s = mix(s, smallS, land);
      x = mix(x, endX, join); y = mix(y, endY, join); s = mix(s, endS, join);
      halves[k].setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})`);
    };
    big.setAttribute('viewBox', `0 0 ${W} ${H}`);
    place('skill'); place('inventions');
  };
  // Two ribbons of fine thread behind the story, purple for Skill and navy for Inventions. The accent follows the era.
  const silk = $('.silk'), pen = silk.getContext('2d'), eras = [[10, 132, 207], [10, 132, 207], [10, 132, 207], [0, 168, 152], [0, 168, 152], [226, 170, 40], [226, 170, 40], [226, 170, 40]];
  let look = { t: 0, open: 0, land: 0, join: 0, era: [201, 122, 226] }, near = true, clock = 0;
  const thread = (now) => {
    const w = silk.clientWidth, h = silk.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
    if (!w || !h) return;
    if (silk.width !== Math.round(w * dpr) || silk.height !== Math.round(h * dpr)) { silk.width = Math.round(w * dpr); silk.height = Math.round(h * dpr); }
    pen.setTransform(dpr, 0, 0, dpr, 0, 0); pen.clearRect(0, 0, w, h);
    const { t, open, land, join } = look, calmHero = 1 - open * (1 - join), T = now / 9000 + t * .55, N = w < 700 ? 20 : 34, S = w < 700 ? 30 : 48, e = look.era;
    [['145,25,168', 0], ['34,42,120', 1]].forEach(([rgb, k]) => {
      const cy = mix(mix(h * (on ? .52 : .78), h * (k ? .78 : .6), open), h * .7, land), amp = h * mix(on ? .2 : .1, .13, open), spread = h * mix(.34, .26, land);
      const g = pen.createLinearGradient(0, 0, w, 0), a = v => mix(v, 1, 1 - calmHero);
      g.addColorStop(0, `rgba(${rgb},${.55 * a(.04)})`); g.addColorStop(.38, `rgba(${rgb},${.55 * a(.22)})`); g.addColorStop(.66, `rgba(${e.map(Math.round)},.62)`); g.addColorStop(1, `rgba(${rgb},.5)`);
      pen.strokeStyle = g; pen.lineWidth = .8;
      const y = (u, x) => cy + amp * Math.sin(x * 4.2 + T + k * 2.4) + (u - .5) * spread * Math.sin(x * 2.7 - T * .6 + k * 1.7 + .5) + amp * .35 * Math.sin(x * 7 + u * 1.6 - T);
      const soft = pen.createLinearGradient(0, 0, w, 0); soft.addColorStop(0, `rgba(${rgb},${.02 + .05 * (1 - calmHero)})`); soft.addColorStop(.62, `rgba(${e.map(Math.round)},.13)`); soft.addColorStop(1, `rgba(${rgb},.09)`);
      pen.fillStyle = soft; pen.beginPath();
      for (let i = 0; i <= S; i++) pen.lineTo(i / S * w, y(0, i / S));
      for (let i = S; i >= 0; i--) pen.lineTo(i / S * w, y(1, i / S));
      pen.fill();
      for (let n = 0; n < N; n++) { pen.globalAlpha = .3 + .5 * Math.abs(n / (N - 1) - .5); pen.beginPath(); for (let i = 0; i <= S; i++) pen.lineTo(i / S * w, y(n / (N - 1), i / S)); pen.stroke(); }
      pen.globalAlpha = 1;
    });
  };
  const run = now => { clock = 0; thread(now); if (on && near) clock = requestAnimationFrame(run); };
  const start = () => { if (!clock) clock = requestAnimationFrame(run); };
  new IntersectionObserver(([x]) => { near = x.isIntersecting; if (near) start(); }).observe(box);
  addEventListener('resize', start);

  const startY = () => box.getBoundingClientRect().top + scrollY - bar, screen = () => (box.offsetHeight - pin.clientHeight) / END;
  let was = 0;
  const go = y => { scrollTo({ top: y, behavior: 'instant' }); was = scrollY; }, ticks = () => performance.now();
  let goal = 0, moving = 0, caught = false;
  const halt = () => { cancelAnimationFrame(moving); moving = 0; };
  // The nearest resting place ahead or behind, in pixels. Past the last one the page scrolls on as usual.
  const next = (y, down) => { const all = rests.map(t => startY() + t * screen()); return down ? all.find(v => v > y + 2) : all.filter(v => v < y - 2).pop(); };
  // One step: finish what a swipe or a key began. Longer stretches take longer.
  const step = to => {
    halt(); goal = to;
    const a = scrollY, began = ticks(), ms = Math.min(1500, 380 + 620 * Math.abs(to - a) / screen());
    const move = () => { const k = clamp((ticks() - began) / ms); go(mix(a, to, ease(k))); moving = k < 1 ? requestAnimationFrame(move) : 0; };
    moving = requestAnimationFrame(move);
  };
  const inside = (y, down) => { const top = startY(), end = top + TODAY * screen(); return on && (down ? y > top - 4 && y < end - 2 : y > top + 2 && y < end + 2); };

  // Mouse wheel and trackpad: the story follows the wheel one to one, up to the next resting place, and waits there.
  // A trackpad keeps sending ever smaller movements after the fingers lift. Those never start another step.
  const PAUSE = 900, GAP = 200;
  let from = 0, last = 0, held = 0, left = 0, before = 0;
  const follow = () => { const d = goal - scrollY; if (Math.abs(d) < 1) { go(goal); moving = 0; return; } go(scrollY + Math.sign(d) * Math.max(1, Math.abs(d) * .3)); moving = requestAnimationFrame(follow); };
  addEventListener('wheel', e => {
    if (ticks() - left > GAP) caught = false;
    left = ticks();
    if (e.ctrlKey || e.shiftKey || !e.deltaY || !e.cancelable || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.target.closest?.('header')) return;
    const down = e.deltaY > 0, y = moving ? goal : scrollY, now = e.timeStamp, fresh = now - last > GAP, size = Math.abs(e.deltaY), fading = size < before || size < 4;
    before = size; last = now;
    if (!inside(y, down)) { if (held && !fresh && (now < held || fading)) e.preventDefault(); else halt(); return; }
    e.preventDefault();
    if (held && !fresh && (now < held || fading)) return;
    if (fresh || held) { from = y; held = 0; }
    const edge = next(from, down), to = y + e.deltaY * [1, 40, pin.clientHeight][e.deltaMode];
    halt(); goal = down ? Math.min(edge, to) : Math.max(edge, to);
    if (goal === edge) held = now + PAUSE;
    follow();
  }, { passive: false });

  // Touch: the story follows the finger, and one swipe is one step, however hard it is.
  let finger = null;
  addEventListener('touchstart', e => {
    if (e.touches.length > 1 || e.target.closest?.('header')) { finger = null; return; }
    finger = { x: e.touches[0].clientX, y: e.touches[0].clientY, at: moving ? goal : scrollY, ours: null };
  }, { passive: true });
  addEventListener('touchmove', e => {
    if (!finger || e.touches.length > 1) { finger = null; return; }
    const dy = finger.y - e.touches[0].clientY, down = dy > 0;
    if (finger.ours === null) { if (!dy) return; finger.ours = Math.abs(dy) >= Math.abs(finger.x - e.touches[0].clientX) && inside(finger.at, down) && e.cancelable; }
    if (!finger.ours) return;
    e.preventDefault(); halt(); finger.dy = dy;
    const edge = dy ? next(finger.at, down) ?? finger.at : finger.at;
    go(down ? Math.min(edge, finger.at + dy) : Math.max(edge, finger.at + dy));
  }, { passive: false });
  const lift = () => {
    left = ticks();
    if (finger?.ours) step(Math.abs(finger.dy) > 24 ? next(finger.at, finger.dy > 0) ?? finger.at : finger.at);
    finger = null;
  };
  addEventListener('touchend', lift); addEventListener('touchcancel', lift);

  // Keys: space, page and arrow keys take one step.
  addEventListener('keydown', e => {
    const down = e.key === 'PageDown' || e.key === 'ArrowDown' || (e.key === ' ' && !e.shiftKey), up = e.key === 'PageUp' || e.key === 'ArrowUp' || (e.key === ' ' && e.shiftKey);
    if (!down && !up || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('header,input,select,textarea,summary') || (e.key === ' ' && e.target.closest?.('a,button'))) return;
    const y = moving ? goal : scrollY;
    if (!inside(y, down)) return;
    e.preventDefault();
    if (!e.repeat || !moving) step(next(y, down));
  });
  // Tabbing to a link that is not on screen brings its part of the story back.
  box.addEventListener('focusin', e => { if (!on || !e.target.matches(':focus-visible')) return; const t = e.target.closest('.say') ? 0 : e.target.closest('.today') ? TODAY : null; if (t !== null) { halt(); go(startY() + t * screen()); } });

  const ask = () => { tick ||= requestAnimationFrame(draw); };
  const set = () => {
    on = !calm.matches && !tiny.matches; tall = on && !low.matches && upright.matches;
    bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 72;
    box.classList.toggle('scene', on); box.classList.toggle('tall', tall); box.classList.toggle('low', on && low.matches);
    on || innerWidth > 699 ? pin.querySelector('.stops').removeAttribute('tabindex') : pin.querySelector('.stops').setAttribute('tabindex', '0');
    box.style.setProperty('--screens', END);
    if (!tall) { const l = $('.ladder'); l.hidden = false; l.style.top = l.style.height = ''; }
    if (!on) { big.setAttribute('viewBox', '0 0 380 880'); Object.values(halves).forEach(h => h.removeAttribute('transform')); big.querySelectorAll('[data-l]').forEach(l => l.style.opacity = ''); }
    draw(); start();
  };
  const open = year => { halt(); go(startY() + rests[2 + 2 * stops.findIndex(s => s.id === 'y' + year)] * screen()); };
  // The two ways out go straight there: scrolling past the years would only flash them by.
  box.addEventListener('click', e => {
    const a = e.target.closest('[href="#y2013"],[href="#work"]');
    if (!a || !on) return;
    if (a.hash === '#y2013' || a.getAttribute('href') === '#y2013') { e.preventDefault(); open(2013); return; }
    const root = document.documentElement;
    halt(); root.style.scrollBehavior = 'auto'; setTimeout(() => { root.style.scrollBehavior = ''; }, 100);
  });
  // Turning the device or resizing the window keeps the visitor at the same point of the story.
  let place = null, size = '';
  const keep = () => {
    const now = [innerWidth, pin.clientHeight, box.offsetHeight].join();
    if (on && size && now !== size && place !== null) { const t = place; halt(); go(startY() + t * screen()); }
    size = now; note();
  };
  const note = () => { const t = ((moving ? goal : scrollY) - startY()) / screen(); place = on && t > .02 && t < END ? t : null; };
  // A flick that comes back up from the page below stops at today instead of running through the years.
  was = scrollY;
  const free = () => { caught = false; left = 0; };
  addEventListener('touchstart', free, { passive: true }); addEventListener('mousedown', free); addEventListener('keydown', free);
  addEventListener('scroll', () => {
    const y = scrollY, end = startY() + TODAY * screen();
    if (on && !moving && !finger?.ours && y < end - 1 && (caught || (was > end + 2 && (finger || ticks() - left < 2500)))) { caught = true; go(end); held = ticks() + PAUSE; }
    was = scrollY;
  }, { passive: true });
  addEventListener('scroll', () => { if ([innerWidth, pin.clientHeight, box.offsetHeight].join() === size) note(); }, { passive: true });
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  [low, upright, tiny, calm].forEach(q => q.addEventListener('change', set));
  set(); keep();
  addEventListener('resize', () => requestAnimationFrame(keep));
  document.fonts?.ready.then(ask);
  requestAnimationFrame(() => box.classList.add('ready'));
  if (on && /^#y20\d\d$/.test(location.hash)) requestAnimationFrame(() => open(location.hash.slice(2)));
}
