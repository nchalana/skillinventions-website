// Writes the finished site to public/. No packages needed: node build.mjs
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { pages } from './src/pages.mjs';
import { page } from './src/layout.mjs';
import { site } from './src/config.mjs';
import { ribbons } from './src/ribbons.mjs';

rmSync('public', { recursive: true, force: true });
cpSync('static', 'public', { recursive: true });
mkdirSync('public/img', { recursive: true });
for (const [name, svg] of Object.entries(ribbons)) writeFileSync(`public/img/${name}`, svg);
for (const p of pages) {
  const file = `public${p.path === '/' ? '/index' : p.path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(p));
}
const listed = pages.filter(p => !p.hidden);
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${listed.map(p => `<url><loc>${site.url}${p.path}</loc></url>`).join('')}</urlset>\n`);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
if (existsSync('.firebaserc')) {
  const projectId = JSON.parse(readFileSync('.firebaserc')).projects?.default;
  if (projectId) writeFileSync('public/site-config.json', JSON.stringify({ projectId }));
}
console.log(`Built ${pages.length} pages into public/`);
