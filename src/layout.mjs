import { site } from './config.mjs';
import { capabilities, products } from './content.mjs';
import { solutions, icon } from './solutions.mjs';

export const logo = `<img class="logo" src="/logo.png" width="600" height="110" alt="Skill Inventions, We Deliver IT">`;

const caps = capabilities.map(c => `<a href="/capabilities/${c.slug}">${c.nav}</a>`).join('');
const menu = list => list.map(([href, name, text]) => `<a href="${href}"><b>${name}</b><span>${text}</span></a>`).join('');

const top = side => `<div class="top" role="navigation" aria-label="Choose business or individuals"><div class="wrap"><div class="sides"><a href="/"${side === 'business' ? ' aria-current="true"' : ''}>For business</a><a href="/individuals"${side === 'individuals' ? ' aria-current="true"' : ''}>For individuals</a></div><p><a href="/contact">Contact</a><a href="${site.app}${side === 'business' ? '/signin' : '/portal'}">Sign in</a></p></div></div>`;
const shell = (side, links) => `<div class="site" data-side="${side}">${top(side)}<header><div class="wrap bar"><a class="brand" href="/">${logo}</a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav-${side}">Menu</button>
<nav id="nav-${side}" aria-label="Main">${links}</nav></div></header></div>`;

const business = shell('business', `<details class="wide"><summary>Solutions</summary><div>${solutions.map(x => `<a class="ic" href="/solutions/${x.slug}">${icon(x.icon)}<b>${x.name}</b></a>`).join('')}</div></details><details><summary>Products</summary><div>${menu([['/staffingos', 'StaffingOS', 'The AI platform for staffing companies.'], ...products.map(p => [`/staffingos#${p.id}`, p.name, `StaffingOS: ${p.what.charAt(0).toLowerCase() + p.what.slice(1)}.`]), ['/platform-intelligence', 'Platform Intelligence', 'Checks on resumes and credentials.'], ['/platform-intelligence#documents', 'Document verification', 'Each document checked against your own rules.']])}</div></details><details><summary>Services</summary><div>${menu([...capabilities.map(c => [`/capabilities/${c.slug}`, c.nav, c.short]), ['/public-sector', 'Public sector', 'Agentic AI and talent for agencies and prime vendors.']])}</div></details><a href="/how-we-work">How we work</a><a href="/about">Company</a><a class="btn" href="${site.booking}">Book a call</a>`);
const individuals = shell('individuals', `<a href="${site.app}/careers">Open jobs</a><a href="${site.app}/alerts">Job alerts</a><a href="/individuals#represented">Get represented</a><a href="/individuals#tools">Career tools</a><a href="/about">About</a><a class="btn" href="${site.app}/careers#talent-network">Join the talent network</a>`);
export const header = side => `<a class="skip" href="#main">Skip to content</a>${side === 'both' ? business + individuals : side === 'individuals' ? individuals : business}`;

export const footer = `<footer class="band"><div class="wrap"><div class="foot"><div>${logo}<p>AI agents, engineering, and technology talent. In business since 2013.</p><p><a href="mailto:${site.email}">${site.email}</a><br><a href="tel:+1${site.phone.replace(/\D/g, '')}">${site.phone}</a></p></div>
<div><b>Solutions</b>${solutions.map(x => `<a href="/solutions/${x.slug}">${x.name}</a>`).join('')}</div>
<div><b>Services</b>${caps}</div>
<div><b>Company</b><a href="/about">About</a><a href="/how-we-work">How we work</a><a href="/public-sector">Public sector</a><a href="/contact">Contact</a><a href="${site.linkedin}">LinkedIn</a><a href="${site.youtube}">YouTube</a></div>
<div><b>Products</b><a href="/platform-intelligence">Platform Intelligence</a><a href="/platform-intelligence#documents">Document verification</a><a href="/staffingos">StaffingOS</a><a href="${site.app}/signin">Sign in</a><b class="gap">Individuals</b><a href="${site.app}/careers">Open jobs</a><a href="/individuals">Get represented</a></div></div>
<p class="legal">© ${new Date().getFullYear()} ${site.legal} <a href="${site.app}/privacy">Privacy policy</a> <a href="${site.app}/terms">Terms</a></p></div></footer>`;

export const page = p => {
  const url = site.url + (p.path === '/' ? '/' : p.path);
  const org = p.path === '/' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: site.legal, url: site.url, email: site.email, telephone: '+1' + site.phone.replace(/\D/g, ''), foundingDate: String(site.founded), logo: site.url + '/logo.png', sameAs: [site.linkedin, site.youtube] })}</script>` : '';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.title}</title><meta name="description" content="${p.desc}">
${p.hidden ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.desc}"><meta property="og:image" content="${site.url}/og.png"><meta name="twitter:card" content="summary_large_image">`}
<link rel="icon" href="/favicon.png" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="preload" href="/fonts/geologica.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/style.css">${(p.styles || []).map(f => `<link rel="stylesheet" href="${f}">`).join('')}${org}</head>
<body>${header(p.side)}<main id="main">${p.body}</main>${footer}<script src="/site.js" defer></script>${(p.scripts || []).map(f => `<script src="${f}" defer></script>`).join('')}</body></html>
`;
};
