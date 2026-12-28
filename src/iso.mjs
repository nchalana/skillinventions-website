// Isometric artwork for the story, drawn from simple solids so every scene shares one light and one palette.
const X = Math.cos(Math.PI / 6), f = n => +n.toFixed(1);
const P = (x, y, z = 0) => [f((x - y) * X), f((x + y) / 2 - z)];
const poly = (pts, fill, more = '') => `<path d="M${pts.map(p => p.join(' ')).join('L')}Z" fill="${fill}" stroke="${fill}" stroke-width="1.6" stroke-linejoin="round" ${more}/>`;
const line = (pts, stroke, w = 2, more = '') => `<path d="M${pts.map(p => P(...p).join(' ')).join('L')}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
// Each colour: top, left face, right face.
const C = {
  pale: ['#f4f3ff', '#c3c8f2', '#99a1e0'], mid: ['#aab4f4', '#7683d6', '#525eb6'], deep: ['#5662bb', '#3b468f', '#2b3474'], floor: ['#363f86', '#272f6c', '#1f2659'],
  pink: ['#fbd3ff', '#dd86f2', '#b24fcc'], blue: ['#b6e4ff', '#4bb3f0', '#1b86c9'], teal: ['#b4f5ea', '#3cc9b6', '#139a89'], gold: ['#ffeab0', '#f6c544', '#d29a20'],
  rose: ['#c56fdb', '#a23fba', '#6f1482'],
};
const box = (x, y, z, w, d, h, c = 'pale') => {
  const [t, l, r] = C[c];
  return poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], l) + poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], r) + poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], t);
};
const front = (x, y, z, w, h, c) => poly([P(x, y, z), P(x + w, y, z), P(x + w, y, z + h), P(x, y, z + h)], c);   // panel on a left-facing side
const side = (x, y, z, d, h, c) => poly([P(x, y, z), P(x, y + d, z), P(x, y + d, z + h), P(x, y, z + h)], c);    // panel on a right-facing side
const flat = (x, y, z, w, d, c, more) => poly([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], c, more);
const wire = (x, y, z, w, d, h) => line([[x, y + d, z], [x + w, y + d, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h], [x, y + d, z + h], [x, y + d, z]], '#6a76c8', 1.4, 'stroke-dasharray="3 4"') + line([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y, z + h]], '#6a76c8', 1.4, 'stroke-dasharray="3 4"') + line([[x + w, y + d, z], [x + w, y + d, z + h]], '#6a76c8', 1.4, 'stroke-dasharray="3 4"');
const person = (x, y, z, c, s = 1) => {
  const [px, py] = P(x, y, z), [t, l, r] = C[c], id = 'p' + c;
  return `<g transform="translate(${px} ${py}) scale(${s})"><ellipse cx="2" cy="1" rx="13" ry="6.500" fill="#1a0a3a" opacity=".28"/><path d="M-10.500 -2C-10.500 -22 -8 -33 0 -33S10.500 -22 10.500 -2C10.500 2 5.500 4.500 0 4.500S-10.500 2 -10.500 -2Z" fill="${l}"/><path d="M1 -33C8.500 -32 10.500 -21 10.500 -2C10.500 2 5.500 4.500 1 4.500C6 -6 6 -22 1 -33Z" fill="${r}"/><circle cy="-41" r="8.800" fill="${t}"/><path d="M2.500 -49.400A8.800 8.800 0 0 1 2.500 -32.600A12 12 0 0 0 2.500 -49.400Z" fill="${l}"/></g>`;
};
const art = (view, inner) => `<svg class="draw" viewBox="${view}" aria-hidden="true">${inner}</svg>`;

// One scene per shift: what was built.
const apps = art('-122 -126 244 210',
  box(-78, -70, -8, 150, 150, 8, 'floor')
  + box(-62, -44, 0, 96, 7, 70, 'mid') + front(-57, -36.5, 6, 86, 58, '#fff') + front(-57, -36.4, 54, 86, 10, '#4bb3f0') + front(-50, -36.3, 34, 40, 12, '#dfe3ff') + front(-50, -36.3, 24, 72, 4, '#c3c8f2') + front(-50, -36.3, 15, 56, 4, '#c3c8f2') + front(-4, -36.3, 34, 26, 12, '#b6e4ff')
  + box(-40, 6, 0, 52, 7, 74, 'pale') + front(-36, 13.5, 6, 44, 62, '#1f2659') + front(-31, 13.6, 42, 34, 20, '#4bb3f0') + front(-31, 13.6, 32, 34, 4, '#7683d6') + front(-31, 13.6, 24, 24, 4, '#7683d6') + front(-31, 13.6, 11, 34, 8, '#dd86f2')
  + box(30, 28, 0, 32, 6, 62, 'pink') + front(33, 34.5, 5, 26, 52, '#fff') + front(36, 34.6, 40, 9, 11, '#4bb3f0') + front(47, 34.6, 40, 9, 11, '#dd86f2') + front(36, 34.6, 26, 9, 11, '#f6c544') + front(47, 34.6, 26, 9, 11, '#3cc9b6') + front(36, 34.6, 10, 20, 8, '#7683d6'));
const rack = (x, y, z, c) => box(x, y, z, 26, 34, 54, c) + [10, 24, 38].map((h, i) => side(x + 26.5, y + 5, z + h, 24, 7, '#1f2659') + side(x + 26.6, y + 8, z + h + 2.5, 6 + i * 4, 2.5, i % 2 ? '#dd86f2' : '#7fe6ff')).join('');
const cloud = art('-132 -164 264 250',
  box(-66, -62, -6, 132, 132, 6, 'floor') + wire(-50, -20, 0, 26, 34, 40) + wire(-8, -20, 0, 26, 34, 40) + wire(32, -20, 0, 26, 34, 40)
  + [[-37, 10], [5, 10], [45, 10]].map(([x, y]) => line([[x, y, 4], [x, y, 52]], '#7fe6ff', 2, 'stroke-dasharray="2 7"')).join('')
  + box(-70, -48, 56, 140, 88, 8, 'blue') + rack(-52, -26, 64, 'pale') + rack(-10, -26, 64, 'pale') + rack(32, -26, 64, 'pale'));
const saas = art('-140 -84 280 184',
  box(-88, -84, -6, 176, 176, 6, 'floor')
  + [[[-60, 0, 0], [60, 0, 0]], [[0, -60, 0], [0, 60, 0]]].map(p => line(p, '#7fe6ff', 5) + line(p, '#fff', 1.4)).join('')
  + box(-15, -76, 0, 30, 30, 22, 'teal') + box(-76, -15, 0, 30, 30, 34, 'pink') + box(-26, -26, 0, 52, 52, 40, 'pale') + flat(-17, -17, 40.4, 34, 34, '#4bb3f0') + line([[-9, 0, 41], [-1, 8, 41], [11, -8, 41]], '#fff', 4) + front(-18, 26.5, 22, 36, 5, '#7683d6') + front(-18, 26.5, 12, 24, 5, '#7683d6')
  + box(46, -15, 0, 30, 30, 26, 'gold') + box(-15, 46, 0, 30, 30, 18, 'blue'));
const bars = [[24, 36, 30, 52], [34, 52, 60, 84], [18, 30, 46, 66]];
const data = art('-128 -108 256 200',
  box(-80, -68, -6, 160, 144, 6, 'floor') + [-40, 0, 40].map(x => line([[x, -66, 0], [x, 74, 0]], '#4a55a6', 1)).join('')
  + bars.map((row, j) => row.map((h, i) => box(-70 + i * 38, -54 + j * 42, 0, 24, 24, h, ['deep', 'mid', 'teal'][j])).join('')).join('')
  + line([[-58, 42, 40], [-20, 42, 54], [18, 42, 74], [56, 42, 98]], '#ffd35c', 3.5) + [[-58, 40], [-20, 54], [18, 74], [56, 98]].map(([x, z]) => { const [a, b] = P(x, 42, z); return `<circle cx="${a}" cy="${b}" r="5" fill="#fff" stroke="#f6c544" stroke-width="3"/>`; }).join(''));
const desk = (x, y, c, who) => box(x, y, -8, 56, 56, 8, 'floor') + box(x + 8, y + 14, 0, 40, 24, 10, c) + box(x + 18, y + 18, 10, 20, 2.500, 15, 'pale') + front(x + 20, y + 20.8, 12, 16, 11, '#1f2659') + person(x + 32, y + 50, 0, who, .62);
const arc = (a, b, h, c) => { const [x1, y1] = P(...a), [x2, y2] = P(...b); return `<path d="M${x1} ${y1}Q${f((x1 + x2) / 2)} ${f((y1 + y2) / 2 - h)} ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="2.200" stroke-dasharray="1 6" stroke-linecap="round"/>`; };
const remote = art('-138 -112 276 200', desk(-84, -84, 'teal', 'gold') + desk(24, -84, 'blue', 'pink') + desk(-84, 24, 'pink', 'blue') + arc([-56, -60, 24], [52, -60, 24], 46, '#fff') + arc([-56, -60, 24], [-56, 48, 24], 46, '#fff') + arc([52, -60, 24], [52, 48, 24], 40, '#7fe6ff') + arc([-56, 48, 24], [52, 48, 24], 40, '#7fe6ff') + desk(24, 24, 'gold', 'teal'));
const secure = art('-136 -112 272 190',
  box(-96, -26, -6, 192, 52, 6, 'floor') + line([[-94, 0, 1], [94, 0, 1]], '#4a55a6', 3)
  + [-86, -58, -30].map(x => box(x, -8, 0, 16, 16, 16, 'deep')).join('')
  + box(-6, -44, 0, 16, 16, 78, 'pale') + poly([P(2, -28, 0), P(2, 30, 0), P(2, 30, 70), P(2, -28, 70)], '#7fe6ff', 'opacity=".42"') + [14, 28, 42, 56].map(z => line([[2, -28, z], [2, 30, z]], '#fff', 1, 'opacity=".7"')).join('') + box(-6, 30, 0, 16, 16, 78, 'pale') + box(-6, -44, 78, 16, 90, 12, 'gold')
  + [26, 54, 80].map(x => box(x, -8, 0, 16, 16, 16, 'gold') + line([[x + 3.5, 0, 16.5], [x + 7, 4, 16.5], [x + 13, -4, 16.5]], '#7a5200', 2.4)).join(''));
const sheet = (z, c, rows) => box(-46, -58, z, 92, 116, 3, c) + rows.map((w, i) => flat(-36, -46 + i * 18, z + 3.4, w, 6, i === 1 ? '#dd86f2' : '#aab4f4')).join('');
const intel = art('-120 -134 240 216',
  box(-62, -74, -6, 124, 148, 6, 'floor') + sheet(4, 'mid', []) + sheet(28, 'mid', []) + sheet(54, 'pale', [70, 48, 72, 60, 40, 66])
  + poly([P(-60, 4, 14), P(60, 4, 14), P(60, 4, 104), P(-60, 4, 104)], '#ffd35c', 'opacity=".34"') + line([[-60, 4, 14], [60, 4, 14], [60, 4, 104], [-60, 4, 104], [-60, 4, 14]], '#ffd35c', 2.500) + line([[-60, 4, 57.500], [60, 4, 57.500]], '#fff', 2.500));
const agent = art('-140 -112 280 190',
  box(-100, -30, -6, 200, 60, 6, 'floor') + line([[-96, 0, 1], [96, 0, 1]], '#7fe6ff', 4) + line([[-96, 0, 1], [96, 0, 1]], '#fff', 1.2)
  + box(-92, -14, 0, 26, 28, 5, 'pale') + flat(-88, -9, 5.4, 18, 4, '#dd86f2') + flat(-88, -1, 5.4, 14, 4, '#aab4f4') + flat(-88, 6, 5.4, 18, 4, '#aab4f4')
  + box(-44, -18, 0, 36, 36, 26, 'mid') + box(-47, -21, 30, 42, 42, 32, 'pale') + front(-41, 21.5, 36, 30, 20, '#1f2659') + front(-35, 21.6, 43, 6, 7, '#7fe6ff') + front(-23, 21.6, 43, 6, 7, '#7fe6ff') + side(-4.500, -14, 38, 28, 16, '#7683d6') + line([[-26, 0, 62], [-26, 0, 78]], '#c3c8f2', 3) + (([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#dd86f2"/>`)(P(-26, 0, 80))
  + box(16, -18, 0, 36, 36, 8, 'pink') + person(34, 2, 8, 'gold', 1)
  + box(66, -14, 0, 28, 28, 22, 'teal') + line([[72, 0, 22.500], [78, 7, 22.500], [89, -6, 22.500]], '#fff', 4));
export const scenes = [apps, cloud, saas, data, remote, secure, intel, agent];

// The team behind them: one more person for every shift.
const spots = [[-34, 34], [2, 34], [38, 34], [-34, -2], [2, -2], [38, -2], [-34, -38], [2, -38]];
const hue = i => ['blue', 'pale', 'blue', 'teal', 'pale', 'gold', 'pale', 'pink'][i];
export const team = n => art('-122 -118 244 196', `<g>${(([t, l, r]) => box(-66, -66, -10, 132, 132, 10, 'rose'))(C.rose)}${[...Array(4)].map((_, i) => line([[-66 + i * 44, -66, .4], [-66 + i * 44, 66, .4]], '#dba0ec', 1)).join('')}</g>`
  + spots.map((s, i) => [s, i]).filter(([, i]) => i <= n).sort(([a], [b]) => a[0] + a[1] - b[0] - b[1]).map(([[x, y], i]) => `<g${i === n ? ' class="joins"' : ''}>${person(x - 2, y + 2, 0, hue(i), 1.12)}</g>`).join(''));
