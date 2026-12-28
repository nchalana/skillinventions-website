// The company mark, redrawn as two leaves so it stays sharp and can be built up in eight layers.
// Skill is the purple leaf, Inventions the navy one. Layer 0 is 2013, at the foot, layer 7 is 2026.
export const leaf = {
  skill: 'M125 6C150 110 240 170 300 232C378 314 384 420 352 520C340 560 324 600 308 640C304 560 262 500 214 430C160 352 92 300 84 196C80 130 104 70 125 6Z',
  inventions: 'M66 222C78 320 128 380 184 446C236 508 262 570 260 664C258 744 218 810 184 872C176 790 140 700 82 620C32 548 6 470 14 384C20 320 44 270 66 222Z',
};
const extent = { skill: [6, 640], inventions: [222, 872] };
const share = [1.75, 1.2, 1, 1, 1, 1, 1, 1.5], total = share.reduce((a, b) => a + b);
const layers = k => {
  const [top, foot] = extent[k];
  let y = foot + 30;
  return share.map(s => {
    const low = y, high = y -= (foot - top + 60) / total * s;
    const edge = (v, back) => back ? `L400 ${v - 34}Q190 ${v + 40} -20 ${v - 34}` : `M-20 ${v - 34}Q190 ${v + 40} 400 ${v - 34}`;
    return `${edge(high)}${edge(low - 7, true)}Z`;
  });
};
// Put once per page that uses the mark. Everything else refers to it.
export const markDefs = `<svg width="0" height="0" class="defs-svg" aria-hidden="true"><defs>
<linearGradient id="g-skill" gradientUnits="userSpaceOnUse" x1="80" x2="376" y1="0" y2="0"><stop stop-color="#8a0fa3"/><stop offset=".28" stop-color="#9c1fb6"/><stop offset=".37" stop-color="#c77ae2"/><stop offset=".62" stop-color="#b94dd6"/><stop offset="1" stop-color="#8d17a5"/></linearGradient>
<linearGradient id="g-inventions" gradientUnits="userSpaceOnUse" x1="10" x2="262" y1="0" y2="0"><stop stop-color="#0b0a45"/><stop offset=".24" stop-color="#14135a"/><stop offset=".35" stop-color="#6470a3"/><stop offset=".62" stop-color="#3a4682"/><stop offset="1" stop-color="#141b52"/></linearGradient>
${['skill', 'inventions'].map(k => layers(k).map((d, i) => `<clipPath id="c-${k}-${i}"><path d="${d}"/></clipPath><path id="l-${k}-${i}" d="${leaf[k]}" fill="url(#g-${k})" clip-path="url(#c-${k}-${i})"/>`).join('')).join('\n')}
</defs></svg>`;
export const half = (k, n = 8) => `<g class="half ${k}">${Array.from({ length: n }, (_, i) => `<use href="#l-${k}-${i}" data-l="${i}"/>`).join('')}</g>`;
export const mark = (n = 8, cls = '') => `<svg class="mark ${cls}" viewBox="0 0 380 880" aria-hidden="true">${half('skill', n)}${half('inventions', n)}</svg>`;
