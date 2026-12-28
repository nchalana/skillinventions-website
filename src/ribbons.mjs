// Fine-thread ribbons used as soft backgrounds. Run by build.mjs, written to public/img.
const ribbon = (rgbs, seed) => {
  const W = 1600, H = 700, N = 26, S = 56;
  const y = (u, x) => H * .55 + H * .2 * Math.sin(x * 4.3 + seed) + (u - .5) * H * .42 * Math.sin(x * 2.6 + seed * 1.7 + .6) + H * .05 * Math.sin(x * 7 + u * 1.6 - seed);
  const path = u => [...Array(S + 1)].map((_, i) => `${i ? 'L' : 'M'}${(i / S * W).toFixed(0)} ${y(u, i / S).toFixed(1)}`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" x2="${W}" y1="0" y2="0">${rgbs.map((c, i) => `<stop offset="${i / (rgbs.length - 1)}" stop-color="${c}" stop-opacity="${i ? .5 : .06}"/>`).join('')}</linearGradient></defs><g fill="none" stroke="url(#g)" stroke-width="1">${[...Array(N)].map((_, i) => `<path d="${path(i / (N - 1))}"/>`).join('')}</g></svg>`;
};
export const ribbons = { 'ribbon-skill.svg': ribbon(['#9119a8', '#c97ae2', '#e2aa28'], .9), 'ribbon-inventions.svg': ribbon(['#222a78', '#0a84cf', '#00a898'], 3.4) };
