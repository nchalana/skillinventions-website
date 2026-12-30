// A separate draft of the homepage: a plain answer first, a marker of where you are, and the guided start (Block 4).
// The approved blocks are reused as they are. Not linked from anywhere.
import { site } from './config.mjs';
import { opening } from './home.mjs';
import { call } from './reels.mjs';

const net = site.app;
const line = 'AI agents that run your company’s daily work, with your people in charge.';
// [key, name, short line, link when scripts are off, picture, crop]
const visitors = [
  ['company', 'Company', 'Take repeat work off your teams', '#shift', '8134189', '55% 50%'],
  ['agency', 'Staffing agency', 'Fill jobs faster, see what slips', '#proof', '5439148', '100% 35%'],
  ['public', 'Public agency', 'Or a prime vendor', '/public-sector', '1181346', '60% 40%'],
  ['vendor', 'Supplying talent', 'Send candidates to open jobs', net + '/vendor', '8134185', '50% 38%'],
  ['job', 'Finding work', 'Open jobs and representation', net + '/careers', '7643735', '55% 40%'],
  ['look', 'Just looking', 'Three things worth seeing', '#story', '7643730', '45% 30%'],
];
const tiles = pics => `<ul class="dx-tiles${pics ? ' pics' : ''}">${visitors.map(([k, n, t, to, i, pos]) => `<li><a href="${to}" data-guide="${k}">${pics ? `<img src="/media/${i}.jpg" alt="" loading="lazy" style="object-position:${pos}">` : ''}<b>${n}</b><span>${t}</span></a></li>`).join('')}</ul>`;

const answer = `<section id="answer" class="dx" aria-labelledby="dx-h"><div class="dx-say"><h1 id="dx-h">${line}</h1>
<p class="lead">Skill Inventions builds them for ten departments, in any industry. StaffingOS, our own platform, shows how it works in hiring.</p>
<p class="actions"><a class="btn" href="${site.booking}">Book a call</a><a class="textlink" href="#story" data-jump="story">Start with our story</a></p></div>
<figure class="dx-pic"><img src="/media/8554064.jpg" alt="Four colleagues talk on their way through the office" fetchpriority="high"><figcaption><ul>
<li><b>2013</b> in business since</li><li><b>30 seconds</b> to check a candidate’s documents</li><li><b>13,000+ jobs</b> collected by BenchOS in 14 days, as of 29 December 2026</li></ul></figcaption></figure>
<div class="dx-ask"><h2>What brings you here?</h2>${tiles(false)}</div></section>`;

const start = `<section id="start" class="dx dx-end" aria-labelledby="dx-s"><div class="dx-top"><h2 id="dx-s">${line}</h2><p class="actions"><a class="btn" href="${site.booking}">Book a call</a></p></div>
<div class="dx-ask"><h3>Where should we start with you?</h3>${tiles(true)}</div></section>`;

export const draft = answer + opening
  .replace('<h1>Every', '<h1 role="heading" aria-level="2">Every')
  .replace('and six other parts of a business', 'and seven other parts of a business')
  .replace(`<div class="ways">${call}`, '<div class="ways">')
  .replace('<script src="/story.js">', `${start}<script src="/draft.js"></script><script src="/story.js">`)
  // reels.js with one fix: the header height is read again after the device is turned. Goes into reels.js with the next homepage update.
  .replace('<script src="/reels.js">', '<script src="/reels-draft.js">');
