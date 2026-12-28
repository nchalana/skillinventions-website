// Drawings made in code, so they stay sharp.
import { capabilities } from './content.mjs';
import { land, now, next, height, places } from './map-data.mjs';

export const worldMap = `<svg class="map" viewBox="0 0 1240 ${height}" role="img" aria-label="World map. Present today: United States, Canada, Mexico, Brazil, India. Expanding to: Dubai, Qatar, Germany, Finland, South Africa, Australia."><defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#eee9f6"/><path d="M0 0V7" stroke="#181858" stroke-width="3.500"/></pattern></defs>
<path d="${land}" fill="#dfe0ea"/><path d="${now}" fill="#9219a8" stroke="#fff"/><path d="${next}" fill="url(#hatch)" stroke="#181858" stroke-width="1.500"/>
${places.map(([n, x, y, on]) => {
  const [dx, dy, anchor] = { Mexico: [-46, 30, 'end'], 'South Africa': [48, 34, 'start'], Qatar: [-34, 34, 'end'], Dubai: [30, 40, 'start'], Germany: [-54, -34, 'end'], Finland: [44, -14, 'start'] }[n] || [0, 0, 'middle'];
  const line = dx ? `<path d="M${x} ${y}L${x + dx} ${y + dy}" stroke="#181858" stroke-width="1.500"/><circle cx="${x}" cy="${y}" r="4.500" fill="#181858" stroke="#fff" stroke-width="1.500"/>` : '';
  return `${line}<text x="${x + dx + Math.sign(dx) * 6}" y="${y + dy + 6}" text-anchor="${anchor}" class="${on && !dx ? 'on' : ''}">${n}</text>`;
}).join('')}</svg>`;

const bar = n => `<i><i style="width:${n}%"></i></i>`;
export const shortlistArt = `<figure class="panel"><header><b>Senior data engineer</b><span>New York, contract</span></header>
${[['A', 'Data engineer', 'Python, SQL, Snowflake', 'Ready now', 94], ['B', 'Analytics engineer', 'dbt, Power BI, Azure', 'In one week', 89], ['C', 'Cloud data engineer', 'AWS, Spark, Airflow', 'In two weeks', 86]].map(([a, t, k, w, n]) => `<div class="who"><span class="av">${a}</span><p><b>${t}</b>${k}</p><p><b>${n}% match</b>${w}</p></div>`).join('')}
<figcaption>Sample shortlist for illustration</figcaption></figure>`;

export const reportArt = `<figure class="panel"><header><b>Resume check</b><span class="tag">Review required</span></header>
${[['Timeline', 58], ['Career velocity', 82], ['AI language', 74], ['Visual forensics', 96], ['Coherence', 88]].map(([t, n]) => `<div class="check-row${n < 70 ? ' low' : ''}"><span>${t}</span>${bar(n)}<b>${n}</b></div>`).join('')}
<p class="note">Two jobs overlap by five months. Ask the candidate before the interview.</p>
<figcaption>Sample report for illustration</figcaption></figure>`;

// The services behind the agents. The page you are on is highlighted, the others are links.
const order = ['security-trust', 'data-ai-delivery', 'technology-ecosystem', 'cloud-platform-engineering', 'ai-talent-solutions'];
const role = { 'security-trust': 'Limits what agents can reach', 'data-ai-delivery': 'Gets the facts straight', 'technology-ecosystem': 'Connects agents to your systems', 'cloud-platform-engineering': 'Keeps everything running', 'ai-talent-solutions': 'The people who build and run it' };
export const layersArt = slug => `<div class="deck" role="navigation" aria-label="Services behind the agents"><a href="/solutions"><b>Agentic AI solutions</b><span>For nine business functions</span></a>${order.map(s => {
  const inner = `<b>${capabilities.find(c => c.slug === s).nav}</b><span>${role[s]}</span>`;
  return s === slug ? `<a class="here" href="/capabilities/${s}" aria-current="page">${inner}</a>` : `<a href="/capabilities/${s}">${inner}</a>`;
}).join("")}</div>`;

export const deck = rows => `<div class="deck">${rows.map(([t, d]) => `<div><b>${t}</b><span>${d}</span></div>`).join('')}</div>`;
export const facts = rows => `<dl class="deck facts">${rows.map(([n, d]) => `<div><dt>${n}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
