// The third homepage block: what StaffingOS changes in recruitment, staffing and workforce planning.
// Each screen shows the usual way first, then the same work in StaffingOS. Names and figures on the cards are examples.
import { media, reel, call } from './reels.mjs';

const net = 'https://skillinventions.net';
const row = ([text, note = '', cls = ''], i) => `<li class="${cls}" style="--i:${i}"><span>${text}</span>${note ? `<b>${note}</b>` : ''}</li>`;
const sheet = (name, side, body, end = '', more = '') => `<div class="sheet"><p class="top"><b>${name}</b>${side ? `<span>${side}</span>` : ''}</p>${body}${end ? `<p class="end">${end}</p>` : ''}${more}</div>`;
const rows = (items, cls = '') => `<ul class="${cls}">${items.map(row).join('')}</ul>`;
const scene = (h, old, [a, pa, xa], [b, pb, xb], card, gone = 'No longer done by hand') => `<section class="cut scene-cut proof">${media(b, pb, xb, 'big after')}<figure class="before">${media(a, pa, xa)}<figcaption>Before</figcaption></figure>${card}<div class="col"><h2>${h}</h2><p class="does"><span class="w1">How it is usually done</span><span class="w2">${gone}</span></p><ul class="old">${old.map((x, i) => `<li style="--i:${i}"><span>${x}</span></li>`).join('')}</ul></div></section>`;
const person = (face, role, place, when, cls = '') => [`<img src="/media/face-${face}.jpg" alt=""><i>${role}<small>${place}</small></i>`, when, cls];

const candidates = [
  `<section class="cut wide">${media('v7148969', '50% 40%', 'Three business leaders talk as they walk through a modern office building', 'big')}<div class="col"><h2>Hiring still runs by hand</h2><p class="lead">Resumes are read one by one. Documents are checked one call at a time. StaffingOS takes on that work, from the first resume to the workforce plan. Your people make the decisions.</p></div></section>`,
  scene('Evaluate a resume in 30 seconds', ['Read line by line', 'Compared by eye', 'Scored by opinion'],
    ['5989941', '60% 60%', 'Two people go through a printed resume together'], ['5989935', '50% 40%', 'The same two people talk face to face in an interview'],
    sheet('Candidate 360', '30 seconds', `<div class="timed"><p class="who"><u></u><i>Senior Data Engineer<small>6 of 6 must-haves matched</small></i></p></div>${rows([['Experience', 'Validated'], ['Skills', 'With evidence'], ['Score', 'With reasons']])}`)),
  scene('Verify documents in 30 seconds', ['Calls to schools', 'Profile searches', 'ID checks by eye'],
    ['8428050', '50% 35%', 'A manager reads through a paper file'], ['8428058', '75% 35%', 'The same manager works from a laptop'],
    sheet('Document check', '30 seconds', rows([['Work authorization'], ['Photo ID'], ['LinkedIn against resume'], ['GitHub'], ['Certifications'], ['Degree']], 'timed done-list'))),
];
const delivery = [
  scene('Sourcing to client interview, automated', ['Posting and searching', 'Chasing signatures', 'Arranging the interview'],
    ['5439138', '30% 40%', 'A recruiter takes notes alone in a meeting room'], ['5439148', '100% 35%', 'The same recruiter meets a candidate'],
    sheet('One job order', '', rows([['Sourced'], ['Screened and scored'], ['Paperwork signed'], ['Submitted'], ['Client interview booked']], 'done-list path'), 'A recruiter decides who goes forward')),
  scene('One channel for every vendor', ['Mass emails', 'Lost replies', 'Duplicate candidates'],
    ['8636622', '65% 50%', 'A coordinator works through messages at a crowded desk'], ['8134185', '50% 38%', 'Two business partners go over a folder together'],
    sheet('Chrome extension', '<i></i><i></i><i></i>', rows([['New job order', 'Live'], ['Right vendors', 'Notified'], ['Candidate', 'Submitted'], ['Duplicate', 'Stopped', 'flag']]))),
];
const workforce = [
  scene('Know who is free before you hire', ['Asking around', 'Old spreadsheets', 'Hiring outside first'],
    ['8297846', '50% 60%', 'Rows of empty desks in an open office'], ['8554064', '50% 30%', 'Four colleagues talk on their way through the office'],
    sheet('BenchOS', 'Example', rows([person('technology', 'Cloud engineer', 'Canada', 'Free now'), person('procurement', 'Data analyst', 'India', 'Free now'), person('sales', 'Project lead', 'Brazil', 'In two weeks', 'later')], 'crew'))),
  scene('Find where performance slips', ['Is it the client?', 'Is it sales?', 'Is it delivery?'],
    ['5439440', '60% 35%', 'Two managers listen with concern in a meeting'], ['5716030', '50% 40%', 'A team looks at performance charts on a large screen'],
    sheet('Agency view', 'Example', `<table><tr><th scope="col">Area</th><th scope="col">Speed</th><th scope="col">Quality</th><th scope="col">Accuracy</th></tr>${[['Client', 1, 1, 1], ['New business', 1, 1, 1], ['Accounts', 1, 1, 1], ['Delivery', 0, 1, 1]].map(([n, ...v]) => `<tr><th scope="row">${n}</th>${v.map(x => `<td class="${x ? 'ok' : 'flag'}">${x ? 'OK' : 'Slow'}</td>`).join('')}</tr>`).join('')}</table>`, 'Delivery needs attention: speed'), 'No longer a guess'),
  scene('See capacity before you hire or cut', ['Hiring too soon', 'Sudden cuts', 'Separate plans'],
    ['5483236', '50% 50%', 'A dim, empty office floor'], ['39204838', '60% 40%', 'A leadership team plans together in a bright meeting room'],
    sheet('Workforce view', 'Example', `<ul class="bars">${[['Operations', 62, 'Has room'], ['Technology', 98, 'At capacity', 'flag'], ['Finance', 84, 'In balance'], ['Support', 70, 'Has room']].map(([n, w, t, c = ''], i) => `<li class="${c}" style="--i:${i};--w:${w}%"><span>${n}</span><b>${t}</b><u></u></li>`).join('')}</ul>`), 'No longer a surprise'),
];
const trust = [
  scene('Question identities that don’t add up', ['A face on a video call', 'A resume that reads well', 'A profile that looks real'],
    ['7643731', '55% 45%', 'A candidate appears on a laptop screen during a remote interview'], ['7643736', '35% 35%', 'Two interviewers compare notes'],
    sheet('Identity check', 'Example', rows([['Photo ID', 'Checked'], ['GitHub history', 'Checked'], ['LinkedIn and resume', 'Don’t match', 'flag']]), `Held for a person to decide`, `<p class="src">One US case: 68 stolen identities, 309 US companies defrauded. <a href="https://www.justice.gov/opa/pr/arizona-woman-sentenced-17m-information-technology-worker-fraud-scheme-generated-revenue">US Justice Department</a></p>`), 'No longer enough'),
  `<section class="cut team kin"><h2>StaffingOS: one system for your workforce</h2><div class="set">${[
    ['TalentOS', 'Recruiting, from job order to interview', 'talentos', '5439157', '65% 30%'],
    ['BenchOS', 'Your available people, matched to the right work', 'benchos', '8134192', '55% 30%'],
    ['TalentVMS', 'Your vendor network in one place', 'talentvms', '8101767', '60% 40%'],
  ].map(([n, t, to, i, pos]) => `<article>${media(i, pos, '')}<div><h3>${n}</h3><p>${t}</p><p class="go"><a href="${net}/${to}">See ${n}</a></p></div></article>`).join('')}</div>${call}</section>`,
];
export const proof = reel('proof', 'How StaffingOS changes recruitment and workforce planning', [['Candidates', candidates], ['Delivery', delivery], ['Workforce', workforce], ['Trust', trust]]);
