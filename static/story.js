// Drives the pinned story on the homepage: scroll position picks the scene, years and keys jump to it.
{
  const box = document.getElementById('story'), pin = box.querySelector('.pin'), $ = s => pin.querySelector(s);
  const wide = matchMedia('(min-width:960px) and (min-height:560px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const big = $('.mark.big'), halves = { skill: big.querySelector('[data-k=skill]'), inventions: big.querySelector('[data-k=inventions]') };
  const stops = [...pin.querySelectorAll('.stop')], years = [...pin.querySelectorAll('.years [data-year]')];
  // Scene lengths in screens of scroll.
  const OPEN = .2, BACK = .8, STEP = .075, LAND = BACK + STEP * 8, SKILL = LAND + .3, INVENT = SKILL + .32, NEXT = INVENT + .5, EACH = .55, JOIN = NEXT + EACH * 7 + .1, END = JOIN + .95;
  let on = false, tick = 0;
  const clamp = x => Math.min(1, Math.max(0, x)), ease = x => x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2, part = (t, a, b) => ease(clamp((t - a) / (b - a))), mix = (a, b, k) => a + (b - a) * k;
  const show = (e, yes) => e.classList.toggle('on', yes);

  const draw = () => {
    tick = 0;
    if (!on) return;
    const W = pin.clientWidth, H = pin.clientHeight, t = clamp((72 - box.getBoundingClientRect().top) / (box.offsetHeight - H)) * END;
    const open = part(t, OPEN, .72), land = part(t, LAND - .02, LAND + .28), join = part(t, JOIN, JOIN + .45);
    const at = t < LAND ? 7 - Math.min(7, Math.max(0, Math.floor((t - BACK) / STEP))) : t < NEXT ? 0 : Math.min(7, 1 + Math.floor((t - NEXT) / EACH));
    big.classList.toggle('ghosts', t > .7 && t < JOIN + .3);
    const back = t >= .74 && t < LAND, story = t >= LAND && t < JOIN + .08;
    show($('.say'), t < .32); show($('.ladder'), t < .28); show($('.names'), t > .6 && t < LAND + .05); show($('.years'), t > .7); show($('.today'), t > JOIN + .3);
    stops.forEach((s, i) => { show(s, i === at && (back || story)); s.classList.toggle('peek', back); s.classList.toggle('has-skill', story && i === at && (i > 0 || t >= SKILL)); s.classList.toggle('has-invention', story && i === at && (i > 0 || t >= INVENT)); });
    years.forEach((y, i) => { const now = t > BACK - .1 && i === at; now ? y.setAttribute('aria-current', 'step') : y.removeAttribute('aria-current'); y.classList.toggle('past', t >= LAND && i < at); });
    big.querySelectorAll('[data-l]').forEach(l => { l.style.opacity = +l.dataset.l <= at ? 1 : 0; });
    const want = t < .74 || t > JOIN + .2 ? [201, 122, 226] : eras[at];
    look = { t, open, land, join, era: look.era.map((c, i) => c + (want[i] - c) * .5) };
    pin.style.setProperty('--era', `var(--${t < .74 ? 'purple' : ['blue', 'blue', 'blue', 'teal', 'teal', 'gold', 'gold', 'gold'][at]})`);
    // The two leaves: together, apart on their own sides, then together again under the year.
    const inBox = 380 / 880, tall = H * .8, small = Math.max(120, H - 72 - pin.querySelector('.stop.on .when')?.offsetHeight - H * .07 - 26 || H * .4);
    const place = (k, cx, dy) => {
      const s0 = tall / 880, homeX = W * .625 - tall * inBox / 2, homeY = H * .07;
      const apartS = H * .62 / 880, apartX = (k === 'skill' ? W * .185 - 228 * apartS : W * .815 - 137 * apartS), apartY = (k === 'skill' ? H * .23 : H * .23 - 216 * apartS);
      const smallS = small / 880, smallX = W / 2 - 190 * smallS, smallY = H - 62 - small;
      const endS = H * .78 / 880, endX = W * .74 - 190 * endS, endY = H * .06;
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
    const { t, open, land, join } = look, calmHero = 1 - open * (1 - join), T = now / 9000 + t * .55, N = 34, S = 48, e = look.era;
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

  const ask = () => { tick ||= requestAnimationFrame(draw); };
  const set = () => {
    on = wide.matches && !calm.matches;
    box.classList.toggle('scene', on);
    on || innerWidth > 699 ? pin.querySelector('.stops').removeAttribute('tabindex') : pin.querySelector('.stops').setAttribute('tabindex', '0');
    box.style.height = on ? `calc(100vh - 72px + ${END * 100}vh)` : '';
    if (!on) { big.setAttribute('viewBox', '0 0 380 880'); Object.values(halves).forEach(h => h.removeAttribute('transform')); big.querySelectorAll('[data-l]').forEach(l => l.style.opacity = ''); }
    draw(); start();
  };
  // In the scene a year is a scroll position, not an element, so its links are handled here.
  const jump = year => {
    const i = stops.findIndex(s => s.id === 'y' + year), t = i ? NEXT + EACH * (i - .5) : INVENT + .25;
    scrollTo({ top: box.getBoundingClientRect().top + scrollY - 72 + t / END * (box.offsetHeight - pin.clientHeight), behavior: 'smooth' });
  };
  box.addEventListener('click', e => { const a = e.target.closest('[data-year]'); if (a && on) { e.preventDefault(); jump(a.dataset.year); } });
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  wide.addEventListener('change', set); calm.addEventListener('change', set);
  set();
  requestAnimationFrame(() => box.classList.add('ready'));
  if (on && /^#y20\d\d$/.test(location.hash)) requestAnimationFrame(() => jump(location.hash.slice(2)));
}
