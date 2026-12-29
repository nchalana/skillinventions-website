// The guided screens that follow the story. One swipe, one screen. See static/reels.js and static/reels.css.
// Photos and clips: Pexels, used under the Pexels license.
import { site } from './config.mjs';

export const media = (id, pos, alt, cls = '') => id[0] === 'v'
  ? `<video class="${cls}" style="object-position:${pos}" src="/media/${id.slice(1)}.mp4" data-poster="/media/${id.slice(1)}.jpg" muted loop playsinline preload="none"${alt ? ` aria-label="${alt}"` : ' aria-hidden="true"'}></video>`
  : `<img class="${cls}" style="object-position:${pos}" src="/media/${id}.jpg" alt="${alt}" loading="lazy">`;
export const call = `<p><a class="btn" href="${site.booking}">Book a call</a></p>`;
// One journey in four stages. The marker at the bottom shows how far along the visitor is.
export const reel = (id, label, stages, under = '') => {
  const cuts = stages.flatMap(([name, list], n) => list.map((c, i) => c.replace('<section class="cut', `<section data-stage="${n}" class="cut`).replace('>', i ? '>' : `><p class="stage">${name}</p>`)));
  return `<section class="reel" id="${id}" aria-label="${label}"><div class="frame"><div class="cuts">${under}${cuts.join('')}</div>
<div class="rail"><button class="prev" type="button">Back</button><ol aria-hidden="true">${stages.map(([name]) => `<li><b>${name}</b><i></i></li>`).join('')}</ol><button class="still" type="button" aria-label="Pause video" hidden><span>Pause video</span></button><button class="next" type="button">Next</button></div></div></section>`;
};

const scenes = [
  ['Operations', ['Status updates', 'Handovers between teams', 'Chasing what is late'], 'Fix what causes the delay.', 'v7581171', 'v7581174', '40% 50%', '70% 40%', 'An operations manager works through printed reports at a desk', 'The same manager and three colleagues work through a decision together'],
  ['Customer support', ['Sorting requests', 'Answering common questions', 'Writing up each case'], 'Stay with the hard cases until they are solved.', '8867474', '8867472', '70% 40%', '65% 40%', 'A support specialist reads through paper notes between calls', 'The same specialist and a colleague solve a case together'],
  ['Finance', ['Matching accounts', 'Checking expenses', 'Gathering month-end figures'], 'Plan ahead and advise the business.', '8428065', '8428054', '45% 35%', '60% 40%', 'A finance leader, tired, over a stack of papers', 'The same leader advises two colleagues'],
  ['HR and hiring', ['Booking interviews', 'Collecting new-hire paperwork', 'Answering policy questions'], 'Spend real time with candidates and new hires.', '7643734', '7643735', '45% 40%', '55% 40%', 'An HR manager leafs through forms in a high-rise office', 'The same manager in conversation with a candidate'],
  ['Procurement', ['Collecting quotes', 'Comparing terms', 'Tracking orders'], 'Meet suppliers and win better terms.', '8101755', '8101767', '40% 50%', '60% 40%', 'A buyer alone at a long desk of screens', 'The same buyer shakes hands with a supplier'],
];
const rows = [
  ['Winning new business', [
    ['Sales', 'Record updates and follow‑ups', 'More time with buyers', '7643748', '60% 30%'],
    ['Business development', 'Company research and first drafts', 'Building partnerships', '8134191', '55% 25%'],
    ['Marketing', 'Scheduling and reports', 'Shaping the message', '8101764', '70% 40%']]],
  ['Keeping everything running', [
    ['Technology support', 'Password resets and ticket routing', 'Preventing the next outage', '1181354', '50% 30%'],
    ['Vendor management', 'Document and expiry checks', 'Raising quality with key vendors', '6949494', '35% 40%']]],
];
const opening =   `<section class="cut wide">${media('v37493554', '50% 50%', 'High-rise offices in a city center, seen from the air', 'big')}<div class="col"><h2>Where do your people’s hours go?</h2><p class="lead">Much of the day goes into work that repeats. Here is how a company moves from doing it all by hand to running itself, with people in charge.</p></div></section>`;
const handed = [
  ...scenes.map(([n, t, p, a, b, pa, pb, xa, xb]) => `<section class="cut scene-cut">${media(b, pb, xb, 'big after')}<p class="gives"><span>Your people</span>${p}</p><figure class="before">${media(a, pa, xa)}<figcaption>Today</figcaption></figure><div class="col"><h2>${n}</h2><p class="does"><span class="w1">Repeats all day</span><span class="w2">Agents take this on</span></p><ul class="ticks">${t.map((x, i) => `<li style="--i:${i}">${x}</li>`).join('')}</ul></div></section>`),
  ...rows.map(([h, d]) => `<section class="cut team"><h2>${h}</h2><div class="set">${d.map(([n, a, p, i, pos]) => `<article>${media(i, pos, '')}<div><h3>${n}</h3><p class="a"><b>Agents</b> ${a}</p><p class="p"><b>Your people</b> ${p}</p></div></article>`).join('')}</div></section>`),
];
const turn = `<section class="cut wide">${media('7643730', '45% 30%', 'A business leader looks out over the city from a high-rise office', 'big')}<div class="col"><h2>Each department is lighter. Now connect them.</h2><p class="lead">Agents carry the repeat work in all ten. The bigger change comes when those agents work together.</p></div></section>`;

// The whole company from above. Ten departments stand in a ring over the city; data-links names the lines that light up on each screen, data-set what else the map shows.
const ring = [['hr', 'HR and hiring', 'Hire the team'], ['sales', 'Sales'], ['technology', 'Technology support', 'Set up accounts'], ['marketing', 'Marketing'], ['procurement', 'Procurement', 'Buy the equipment'], ['business', 'Business development'], ['finance', 'Finance', 'Plan the budget'], ['vendor', 'Vendor management'], ['support', 'Customer support', 'Get ready for customers'], ['operations', 'Operations']];
const map = `<div class="city" aria-hidden="true">${media('v13175366', '50% 50%', '')}<svg class="wires"></svg><p class="hub"><span class="h1">New office</span><span class="h2">Your company</span></p><p class="fake">Fake supplier request</p>${ring.map(([id, n, job], i) => { const a = i * Math.PI / 5; return `<p class="spot" data-n="${id}" style="--x:${(50 + 37 * Math.sin(a)).toFixed(2)}%;--y:${(46 - 34 * Math.cos(a)).toFixed(2)}%"><img src="/media/face-${id}.jpg" alt=""><span><b>${n}</b>${job ? `<i>${job}</i>` : ''}</span></p>`; }).join('')}</div>`;
const list = (kind, items) => `<ol class="${kind}">${items.map(([b, x], i) => `<li style="--i:${i}"><b>${b}</b> ${x}</li>`).join('')}</ol>`;
const above = (links, h, body, note = '', set = '') => `<section class="cut over" data-set="${set}" data-links="${links}"><div class="col"><h2>${h}</h2>${body}</div>${note}</section>`;
const into = (from, id, pos, alt, h, body, note = '', set = '') => `<section class="cut over" data-set="${set}" data-from="${from}">${media(id, pos, alt, 'big grow')}<div class="col"><h2>${h}</h2>${body}</div>${note}</section>`;
const says = (who, what, cls = '') => `<p class="gives ${cls}"><span>${who}</span>${what}</p>`;
const p = x => `<p class="lead">${x}</p>`;
// The same office opening twice: carried by hand first, then by connected agents.
const byHand = above('hr-technology procurement-finance technology-support', 'Opening an office, by hand', list('talk', [['HR', 'emails the start dates, then emails the changes.'], ['Finance', 'waits for Procurement to send the cost.'], ['Customer support', 'is the last to hear.']]), says('Another email', 'Who ordered the laptops?', 'plain'), 'manual');
const connected = [
  turn,
  above('each', 'Now see the whole company at once', p('From up here, ten departments are one business. Here is how agents help them work as one.'), '', 'whole'),
  above('hub-hr hub-technology hub-procurement hub-finance hub-support', 'One goal goes in', p('Open that office again. This time one agent breaks the goal into jobs, and each job goes to the agent that knows that work.'), '', 'goal'),
  above('hr-technology procurement-finance technology-support', 'Every department stays informed', list('talk', [['HR', 'tells Technology support who starts when.'], ['Procurement', 'tells Finance what it will cost.'], ['Technology support', 'tells Customer support when the lines are live.']])),
  into('finance', '6949495', '35% 60%', 'A finance leader reviews a budget with a pen in hand', 'People make the big decisions', p('Agents bring the budget, the options, and the risks. A person says yes, no, or not yet.'), says('Waiting for approval', 'Budget for the new office')),
  into('hub', '8134189', '55% 50%', 'A team of five walks through the lobby of a new office', 'The doors open', p('The team is hired, the accounts work, and support is ready for the first customer.'), says('The result', 'One goal, five departments, one opening day')),
];
const running = [
  above('hr-procurement', 'Agents spot what one team would miss', p('HR knows the new team starts on Monday. Procurement knows the laptops arrive on Thursday. Put together, the gap shows while there is still time to close it.'), says('Insight', 'Laptops arrive after the team does', 'gold')),
  into('technology', '1181316', '75% 40%', 'An engineer with a laptop beside a wall of servers', 'When something breaks, they recover', list('talk', [['Notice.', 'A supplier’s system stops answering.'], ['Try again.', 'The agent retries, then uses the approved backup.'], ['Ask.', 'If that fails too, it stops and calls a person.']])),
  into('operations', '1181346', '60% 40%', 'Two colleagues talk through a process on a whiteboard', 'Each job improves the next', p('Agents compare the plan with what really happened. Your people choose which lessons to keep, and the next office opens with them built in.')),
  above('fake-procurement', 'Attackers use AI too', p('A message that looks like your supplier asks to change its bank details. The agent sees that it doesn’t fit, holds it, and calls a person.'), says('Held', 'Waiting for a person to check')),
  into('technology', '1181341', '60% 40%', 'A technology leader checks a laptop in front of the servers', 'Your people hold the controls', list('rules', [['Access:', 'each agent has its own identity and reaches only what its job needs.'], ['Approval:', 'important actions wait for a yes.'], ['Record:', 'every action is logged.'], ['Warning:', 'unusual behavior is paused and checked.'], ['Stop:', 'a person can stop any agent at any moment.']]), '', 'rules'),
  above('all', 'One company, with people in charge', p('The same company you saw at the start, now connected. Agents carry the work. Your people steer it.') + call, '', 'finish'),
];
export const shift = reel('shift', 'From work done by hand to a company that runs itself', [['By hand', [opening, byHand]], ['Handed over', handed], ['Connected', connected], ['Self-running', running]], map);
// On the homepage StaffingOS follows, so the button waits for the very end.
export const journey = shift.replace(call, '');
