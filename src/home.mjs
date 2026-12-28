// The scrolling story at the top of the homepage. One set of markup: a pinned scene on every
// screen size, and a plain list with reduced motion or without scripts. See static/story.js and static/home.css.
import { site } from './config.mjs';
import { story } from './story.mjs';
import { scenes, team } from './iso.mjs';
import { half, leaf, mark, markDefs } from './mark.mjs';

const ghost = k => `<path class="ghost" d="${leaf[k]}"/>`;
const trail = (k, at) => `<ul class="trail" aria-hidden="true">${story.map((s, i) => `<li${i === at ? ' class="new"' : ''}${i > at ? ' hidden' : ''}>${s[k]}</li>`).join('')}</ul>`;
const stop = ([year, shift, change, skill, invention], i) => `<li class="stop" data-i="${i}" id="y${year}"><div class="when"><b>${year}</b><h2>${shift}</h2><p>${change}</p></div>${mark(i + 1, 'small')}
<div class="gain skill"><p class="kind">The skill</p><p class="what">${skill}</p>${team(i)}${trail(5, i)}</div>
<div class="gain inventions"><p class="kind">The invention</p><p class="what">${invention}</p>${scenes[i]}</div></li>`;

export const opening = `${markDefs}<section id="story" aria-label="Skill Inventions since 2013"><div class="pin"><canvas class="silk" aria-hidden="true"></canvas>
<div class="say"><h1>Every invention starts as a skill.</h1><p class="lead">Ours started with mobile apps in 2013. Today we build AI agents that take on daily work in finance, sales, HR, and six other parts of a business.</p>
<p class="actions"><a class="btn" href="${site.booking}">Book a call</a><a class="btn line" href="#y2013" data-year="2013">Start at 2013</a><a class="textlink" href="#work">See what we do today</a></p></div>
<svg class="mark big" viewBox="0 0 380 880" aria-hidden="true"><g data-k="skill">${ghost('skill')}${half('skill')}</g><g data-k="inventions">${ghost('inventions')}${half('inventions')}</g></svg>
<ol class="ladder" aria-label="Eight shifts">${[...story].reverse().map(([y, n]) => `<li><a href="#y${y}" data-year="${y}"><b>${y}</b> ${n}</a></li>`).join('')}</ol>
<div class="names"><div class="skill"><h2>Skill</h2><p>What we learned</p></div><div class="inventions"><h2>Inventions</h2><p>What we built with it</p></div></div>
<ol class="stops">${story.map(stop).join('')}</ol>
<div class="today"><h2>Thirteen years of skill, in agents you can put to work now.</h2><p class="actions"><a class="btn" href="#work">Watch an agent work</a><a class="btn line" href="#store">Find your first agent</a></p></div>
<div class="years" role="navigation" aria-label="Years">${story.map(([y]) => `<a href="#y${y}" data-year="${y}">${y}</a>`).join('')}<a href="#work" class="skip-story"><span>Go to </span>today</a></div>
</div></section><script src="/story.js"></script>`;
