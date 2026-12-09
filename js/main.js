/* =========================================================
   EDIT YOUR PROJECTS HERE
   gallery: pictures shown in the pop-up. A file that doesn't
   exist yet shows a placeholder until you add it.
   ========================================================= */
const PROJECTS = [
  {
    id: 'bakr',
    title: 'BAKR scholarship matching',
    date: 'December 2026',
    members: ['Rochelle Abella', 'ctrl-shift-karlu (add full name)'],
    built: 'PHP, MySQL, Gemini AI',
    desc: 'A scholarship matching and monitoring system for Davao del Norte State College. Students fill in one form, and BAKR shows which scholarships they are likely eligible for, what is missing and which documents to prepare. Scholarship providers can manage applicants, scholars and stipends.',
    link: 'https://github.com/MsAbella-27/BAKR_v3',
    isNew: true,
    gallery: ['projects/bakr-1.png', 'projects/bakr-2.png']
  },
  {
    id: 'enroll',
    title: 'Enrollment Management System',
    date: 'June 2026',
    members: ['Rochelle Abella'],
    built: 'Java, Swing, MySQL',
    desc: 'A desktop app for a school called Abbaropia University. It handles student registration, course enrollment and school records.',
    link: 'https://github.com/MsAbella-27/Enrollment-Management-System',
    gallery: ['projects/enroll-1.png', 'projects/enroll-2.png', 'projects/enroll-3.png', 'projects/enroll-4.png', 'projects/enroll-5.png', 'projects/enroll-6.png', 'projects/enroll-7.png', 'projects/enroll-8.png', 'projects/enroll-9.png']
  },
  {
    id: 'yogu',
    title: 'Yogu website',
    date: 'June 2026',
    members: ['Rochelle Abella'],
    built: 'HTML, CSS, Bootstrap',
    desc: 'A front-end website for a yogurt drink shop, with a home page, menu, about page and reviews.',
    link: 'https://github.com/MsAbella-27/Yogu-Website',
    gallery: ['Yogu.png', 'projects/yogu-2.png', 'projects/yogu-3.png']
  }
];

/* Papers: shown as a grid under the book. Same fields as projects. */
const PAPERS = [
  {
    id: 'lost',
    title: 'Once Lost, Now Found',
    date: 'June 2026',
    members: ['Rochelle D. Abella', 'Ashley D. Piamonte', 'Erika Leen M. Robles'],
    built: 'Java',
    desc: 'A retrieval and claim tracking system for misplaced items, made as a final project for the Institute of Computing. Students report lost items and track them until they are claimed.',
    link: 'https://github.com/MsAbella-27/Lost-And-Found-System',
    gallery: ['File.png', 'projects/lost-2.png', 'projects/lost-3.png']
  }
];

/* Bingo squares. game: opens that mini game from games.js */
const BINGO = [
  { ico: '☕', text: 'Coffee + chia seeds' },
  { ico: '\u{1F9E9}', text: 'Sudoku', game: 'sudoku' },
  { ico: '\u{1F431}', text: 'Cat lover' },
  { ico: '\u{1F4BB}', text: 'BSIT at DNSC' },
  { ico: '\u{1F3B2}', text: "Rubik's cube", game: 'rubik' },
  { ico: '\u{1F4CC}', text: 'Pinterest addict' },
  { ico: '♥', text: 'Free space', free: true },
  { ico: '\u{1F4F8}', text: 'Photobooth', game: 'photobooth' },
  { ico: '\u{1F3A8}', text: 'Canva girlie' },
  { ico: '♛', text: 'Chess', game: 'chess' },
  { ico: '\u{1F3AC}', text: 'Edits videos' },
  { ico: '\u{1F393}', text: 'Honor grad' },
  { ico: '\u{1F310}', text: 'Builds websites' },
  { ico: '☕', text: 'Java (the code kind)' },
  { ico: '\u{1F451}', text: 'Team leader' },
  { ico: '\u{1F5FC}', text: 'Tower of Hanoi', game: 'hanoi' }
];

/* ========================================================= */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- sound effects (made in the browser, no files) ---------- */
window.Sfx = (() => {
  let ctx = null, on = localStorage.getItem('sound') === 'on';
  const btn = $('.sound');
  function sync() {
    btn.setAttribute('aria-pressed', on);
    $('.sound-label', btn).textContent = on ? 'Sound on' : 'Sound off';
  }
  function tone(freq, start, dur, type = 'triangle', vol = .12) {
    if (!on) return;
    ctx = ctx || new AudioContext();
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + start;
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur);
  }
  btn.addEventListener('click', () => { on = !on; localStorage.setItem('sound', on ? 'on' : 'off'); sync(); api.chime(); });
  sync();
  const api = {
    click: () => { tone(1200, 0, .06); tone(1800, .03, .06); },
    stamp: () => { tone(300, 0, .12, 'square', .08); tone(900, .05, .15); },
    chime: () => [880, 1109, 1319, 1760].forEach((f, i) => tone(f, i * .08, .3)),
    snap: () => tone(2400, 0, .05, 'square', .06),
    note: f => tone(f, 0, .35, 'sine', .1),
    flip: () => { [500, 700, 950].forEach((f, i) => tone(f, i * .04, .08, 'triangle', .05)); },
    oops: () => { tone(300, 0, .12, 'sawtooth', .05); tone(220, .1, .18, 'sawtooth', .05); }
  };
  return api;
})();
document.addEventListener('click', e => {
  if (e.target.closest('.gem, .tile, .key, nav a, .card, .copy, .close, .peg, .sudoku button, .board button')) Sfx.click();
});

/* ---------- phone menu ---------- */
const header = $('header');
const menuBtn = $('.menu-btn');
function setMenu(open) {
  header.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('open')));
$$('#site-nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
document.addEventListener('click', e => { if (!header.contains(e.target)) setMenu(false); });

/* ---------- light / dark switch ---------- */
const themeBtn = $('.theme-btn');
function syncTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  $('.theme-icon', themeBtn).innerHTML = dark ? '&#9829;' : '&#9790;';
  $('.theme-label', themeBtn).textContent = dark ? 'Pink mode' : 'Night mode';
  themeBtn.setAttribute('aria-label', dark ? 'Switch to pink mode' : 'Switch to night mode');
}
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
  syncTheme(); Sfx.chime();
});
syncTheme();

/* ---------- title letters ---------- */
const h1 = $('h1');
const title = h1.textContent;
let n = 0;
h1.setAttribute('aria-label', title);
h1.innerHTML = title.split(' ').map(w =>
  '<span class="word" aria-hidden="true">' + [...w].map(c => `<span class="ch" style="--i:${n++}">${c}</span>`).join('') + '</span>'
).join(' ');

/* ---------- loading screen: once per browser session ---------- */
const loader = $('#loader');
function start() { document.body.classList.add('ready'); typeLoop(); }
if (calm || document.documentElement.classList.contains('booted')) {
  loader.remove(); start();
} else {
  const fill = $('.loader-fill'), msg = $('.loader-msg');
  const msgs = ['applying lip gloss...', 'compiling Java...', 'connecting to MySQL...', 'adding sparkles...', 'ready to slay!'];
  let p = 0, loaded = false;
  const t0 = performance.now();
  addEventListener('load', () => loaded = true);
  setTimeout(() => loaded = true, 6000);
  (function tick() {
    const goal = loaded && performance.now() - t0 > 1800 ? 100 : 90;
    p = Math.min(goal, p + (goal - p) * .06 + .3);
    fill.style.width = p + '%';
    msg.textContent = msgs[Math.min(msgs.length - 1, Math.floor(p / 21))];
    if (p < 100) return setTimeout(tick, 16);
    sessionStorage.setItem('booted', '1');
    // 1. cover swings open, 2. "Welcome" pops in, 3. everything zooms away into the site
    setTimeout(() => loader.classList.add('open'), 250);
    setTimeout(() => { loader.classList.add('done'); start(); setTimeout(() => loader.remove(), 800); }, 2300);
  })();
}

/* ---------- typing text ---------- */
function typeLoop() {
  const t = $('.typed');
  const words = t.dataset.words.split('|');
  if (calm) return;
  let w = 0, i = words[0].length, del = true;
  setTimeout(function step() {
    i += del ? -1 : 1;
    t.textContent = words[w].slice(0, i);
    let wait = del ? 45 : 90;
    if (!del && i === words[w].length) { del = true; wait = 1800; }
    else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
    setTimeout(step, wait);
  }, 2600);
}

/* ---------- confetti ---------- */
function confetti(count = 60) {
  if (calm) return;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'confetti';
    s.textContent = ['♥', '✦', '★'][i % 3];
    s.style.cssText = `left:${Math.random() * 100}vw;top:-20px;font-size:${14 + Math.random() * 18}px;color:${['#f10291', '#ff92c1', '#efd47a', '#c9a7ff'][i % 4]};--t:${1.6 + Math.random() * 1.6}s;--dx:${(Math.random() - .5) * 200}px;animation-delay:${Math.random() * .5}s`;
    (document.querySelector('dialog[open]') || document.body).append(s);
    s.addEventListener('animationend', () => s.remove());
  }
}

/* ---------- bingo ---------- */
const bingo = $('.bingo');
const saved = JSON.parse(localStorage.getItem('bingo') || '[]');
const tiles = BINGO.map((b, i) => {
  const t = document.createElement('button');
  t.type = 'button';
  t.className = 'tile' + (b.game ? ' game' : '');
  t.innerHTML = `<span class="ico" aria-hidden="true">${b.ico}</span><span>${b.text}</span>`;
  t.setAttribute('aria-pressed', b.free || saved.includes(i));
  t.setAttribute('aria-label', b.text + (b.game ? ', play mini game' : ''));
  t.addEventListener('click', () => b.game ? openGame(b.game, i) : mark(i, t.getAttribute('aria-pressed') !== 'true'));
  bingo.append(t);
  return t;
});
const LINES = [];
for (let r = 0; r < 4; r++) LINES.push([0, 1, 2, 3].map(c => r * 4 + c));
for (let c = 0; c < 4; c++) LINES.push([0, 1, 2, 3].map(r => r * 4 + c));
LINES.push([0, 5, 10, 15], [3, 6, 9, 12]);
let hadBingo = false;
function mark(i, on) {
  if (BINGO[i].free) return;
  tiles[i].setAttribute('aria-pressed', on);
  if (on) Sfx.stamp();
  checkBingo();
}
function checkBingo() {
  const marked = tiles.map(t => t.getAttribute('aria-pressed') === 'true');
  localStorage.setItem('bingo', JSON.stringify(marked.flatMap((m, i) => m && !BINGO[i].free ? [i] : [])));
  $('.bingo-count').textContent = `${marked.filter(Boolean).length} of 16 marked`;
  const wins = LINES.filter(l => l.every(i => marked[i]));
  tiles.forEach((t, i) => t.classList.toggle('win', wins.some(l => l.includes(i))));
  const winBox = $('.bingo-win');
  if (wins.length && !hadBingo) {
    winBox.textContent = 'BINGO!';
    confetti(); Sfx.chime();
    setTimeout(() => winBox.textContent = '', 2200);
  }
  hadBingo = wins.length > 0;
}
$('[data-bingo-reset]').addEventListener('click', () => { tiles.forEach((t, i) => !BINGO[i].free && t.setAttribute('aria-pressed', false)); checkBingo(); });
hadBingo = true; checkBingo(); hadBingo = LINES.some(l => l.every(i => tiles[i].getAttribute('aria-pressed') === 'true'));

/* ---------- mini game window ---------- */
const gm = $('#game-modal');
let cleanup = null;
function openGame(key, tileIndex) {
  const g = Games[key];
  $('#gm-title').textContent = g.title;
  $('.gm-help', gm).textContent = g.help;
  const body = $('.gm-body', gm), status = $('.gm-status', gm);
  body.replaceChildren(); status.textContent = '';
  let won = false;
  cleanup = g.mount(body, t => status.textContent = t, () => {
    if (won) return;
    won = true; confetti(40); Sfx.chime();
    mark(tileIndex, true);
  });
  gm.showModal();
}
gm.addEventListener('close', () => { if (cleanup) cleanup(); cleanup = null; });

/* ---------- projects ---------- */
/* The Code Book: each leaf has a front (right page) and a back (left page).
   Open spread = picture of a project on the left, its details on the right. */
const book = $('.book');
const pad2 = i => String(i + 1).padStart(2, '0');
const coverHTML = `
  <div class="cover-in">
    <span class="cover-tag">property of Rochelle Abella</span>
    <h3 class="cover-title">The Code Book</h3>
    <p class="hand">every project I've built<br>(and debugged at 2 a.m.)</p>
    <span class="cover-st s-a">&#9733;</span><span class="cover-st s-b">&#9829;</span><span class="cover-st s-c">&#10022;</span>
    <p class="open-hint">click to open &#9829;</p>
  </div>`;
const picHTML = (p, i) => `
  <p class="pg-label">project ${pad2(i)}</p>
  <button class="pic" type="button" aria-label="See pictures of ${p.title}">
    ${p.isNew ? '<span class="new">NEW!</span>' : ''}
    <img src="${p.gallery[0]}" alt="${p.title} screenshot" data-name="${p.title.split(' ')[0]}">
  </button>
  <p class="hand pic-cap">${p.title} &#9829;</p>
  <p class="pg-hint">click the picture for more</p>
  <span class="pg-num">${i * 2 + 2}</span>`;
const descHTML = (p, i) => `
  <p class="t-date">${p.date}</p>
  <h3>${p.title}</h3>
  <p class="pg-desc">${p.desc}</p>
  <p><span class="label">Team:</span> ${p.members.join(', ')}</p>
  <p class="label">Built with:</p>
  <p class="pills">${p.built.split(', ').map(t => `<span>${t}</span>`).join('')}</p>
  <span class="stamp" aria-hidden="true">${p.isNew ? 'brand new' : 'shipped'} &#9829;</span>
  <div class="pg-btns">
    <button class="gem small" type="button" data-more="${i}">More pictures</button>
    <a class="gem small" href="${p.link}" target="_blank" rel="noopener">View code</a>
  </div>
  <span class="pg-num">${i * 2 + 3}</span>`;
const endHTML = `
  <div class="end-in">
    <p class="hand">the end...</p>
    <h3 class="cover-title small-t">for now &#9829;</h3>
    <p>More projects are loading. Want to be in the next chapter?</p>
    <a class="gem small" href="#contact">Let's build something</a>
  </div>`;

const sheets = [[coverHTML, picHTML(PROJECTS[0], 0)]];
PROJECTS.forEach((p, i) => sheets.push([descHTML(p, i), i < PROJECTS.length - 1 ? picHTML(PROJECTS[i + 1], i + 1) : endHTML]));
const leaves = sheets.map(([front, back], i) => {
  const l = document.createElement('div');
  l.className = 'leaf';
  l.innerHTML = `<div class="face front${i === 0 ? ' cover' : ''}">${front}</div><div class="face back${i === sheets.length - 1 ? ' end' : ''}">${back}</div>`;
  book.append(l);
  return l;
});
$$('.pic img', book).forEach(img => img.onerror = () => {
  const ph = document.createElement('span');
  ph.className = 'pic-ph';
  ph.innerHTML = `${img.dataset.name}<small>add a screenshot in projects/</small>`;
  img.replaceWith(ph);
});
$$('.pic', book).forEach((b, i) => b.addEventListener('click', () => openProject(PROJECTS[i])));
$$('[data-more]', book).forEach(b => b.addEventListener('click', () => openProject(PROJECTS[+b.dataset.more])));

let page = 0;
const flat = matchMedia('(max-width: 1100px)');
function renderBook() {
  leaves.forEach((l, i) => {
    l.classList.toggle('flipped', i < page);
    if (!l.classList.contains('moving')) l.style.zIndex = i < page ? i + 1 : leaves.length - i;
    l.inert = !flat.matches && !(i === page || i === page - 1);
  });
  book.classList.toggle('closed', page === 0);
  book.classList.toggle('ended', page === leaves.length);
  $('.book-page').textContent = page === 0 ? 'Cover' : page === leaves.length ? 'The end' : `Project ${page} of ${PROJECTS.length}`;
  $('[data-flip="-1"]').disabled = page === 0;
  $('[data-flip="1"]').disabled = page === leaves.length;
}
function flip(d) {
  const next = page + d;
  if (next < 0 || next > leaves.length) return;
  const l = leaves[d > 0 ? page : page - 1];
  l.classList.add('moving');
  l.style.zIndex = 100;
  setTimeout(() => { l.classList.remove('moving'); renderBook(); }, 1000);
  page = next;
  Sfx.flip();
  renderBook();
}
leaves.forEach(l => l.addEventListener('click', e => {
  if (flat.matches || e.target.closest('a, button')) return;
  flip(l.classList.contains('flipped') ? -1 : 1);
}));
$$('[data-flip]').forEach(b => b.addEventListener('click', () => flip(+b.dataset.flip)));
flat.addEventListener('change', renderBook);
renderBook();

const pm = $('#project-modal');
const stage = $('.pm-stage', pm);
let current = null, pic = 0;
function openProject(p) {
  current = p; pic = 0;
  $('#pm-title').textContent = p.title;
  $('.pm-date', pm).textContent = p.date;
  $('.pm-desc', pm).textContent = p.desc;
  $('.pm-members', pm).textContent = p.members.join(', ');
  $('.pm-built', pm).textContent = p.built;
  $('.pm-link', pm).href = p.link;
  showPic(false);
  pm.showModal();
}
function showPic(animate = true) {
  const file = current.gallery[pic];
  const img = new Image();
  img.alt = `${current.title}, picture ${pic + 1} of ${current.gallery.length}`;
  img.onerror = () => {
    const ph = document.createElement('div');
    ph.className = 'ph';
    ph.textContent = `♥ add a screenshot here: ${file}`;
    img.replaceWith(ph);
  };
  img.src = file;
  stage.replaceChildren(img);
  $('.pm-dots', pm).innerHTML = current.gallery.map((_, i) => `<i class="${i === pic ? 'on' : ''}"></i>`).join('');
  if (animate) { stage.classList.remove('flip'); void stage.offsetWidth; stage.classList.add('flip'); }
}
function step(d) { pic = (pic + d + current.gallery.length) % current.gallery.length; showPic(); }
stage.addEventListener('click', () => step(1));
$$('[data-step]', pm).forEach(b => b.addEventListener('click', () => step(+b.dataset.step)));
pm.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
if (!calm) {
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    stage.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 20 + 'deg');
    stage.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -20 + 'deg');
  });
  stage.addEventListener('pointerleave', () => { stage.style.setProperty('--rx', '0deg'); stage.style.setProperty('--ry', '0deg'); });
}

/* close buttons and clicking outside a window */
$$('.modal').forEach(m => {
  $('[data-close]', m).addEventListener('click', () => m.close());
  m.addEventListener('click', e => { if (e.target === m) m.close(); });
});

/* ---------- contact phone ---------- */
const MY_EMAIL = 'abella.rochelle@dnsc.edu.ph';
$$('.copy').forEach(b => b.addEventListener('click', async () => {
  const label = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied!'; }
  catch { b.textContent = 'Copy failed'; }
  setTimeout(() => b.textContent = label, 1600);
}));
// The message form opens the visitor's email app (GitHub Pages can't send email by itself)
$('.msg').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = `${f.get('topic')} from ${f.get('name')}`;
  const body = `${f.get('message')}\n\n${f.get('name')}\n${f.get('email')}`;
  location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  Sfx.chime();
});
// Show "Download resume" only once resume.pdf is in the folder
fetch('resume.pdf', { method: 'HEAD' }).then(r => { if (r.ok) $('.resume').hidden = false; }).catch(() => {});

/* ---------- pop in on scroll ---------- */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

/* ---------- menu highlight ---------- */
const links = $$('nav a');
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.setAttribute('aria-current', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('section[id]').forEach(s => spy.observe(s));

/* ---------- scroll progress ---------- */
const bar = $('.progress');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.setProperty('--scroll', max > 0 ? scrollY / max : 0);
}, { passive: true });

/* ---------- hero widgets ---------- */
const player = $('.player');
const playBtn = $('.play', player);
let tuneTimer = null;
function playTune() {
  // a tiny music-box loop, only heard when sound is on
  const notes = [659, 784, 880, 784, 659, 587, 659, 523];
  notes.forEach((f, i) => setTimeout(() => player.classList.contains('playing') && Sfx.note(f), i * 300));
}
playBtn.addEventListener('click', () => {
  const on = !player.classList.contains('playing');
  player.classList.toggle('playing', on);
  playBtn.setAttribute('aria-pressed', on);
  playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
  playBtn.innerHTML = on ? '&#9208;' : '&#9654;';
  clearInterval(tuneTimer);
  if (on) { playTune(); tuneTimer = setInterval(playTune, 2600); }
});
$$('.player-btns button:not(.play)').forEach(b => b.addEventListener('click', () => {
  const t = $('.track i', player);
  t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
}));
$$('.todo input').forEach(c => c.addEventListener('change', () => c.checked ? Sfx.stamp() : Sfx.click()));

/* stickers drift a little with the mouse */
if (!calm && matchMedia('(pointer: fine)').matches) {
  const hero = $('.hero');
  const floaters = $$('.decor [data-depth]');
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    floaters.forEach(f => f.style.translate = `${x * f.dataset.depth}px ${y * f.dataset.depth}px`);
  });
}

/* ---------- dress-up polaroid ---------- */
const dressup = $('.dressup');
const dressBtns = $$('.dress[data-for]');
dressBtns.forEach(b => b.addEventListener('click', () => {
  const acc = $(`.acc[data-acc="${b.dataset.for}"]`, dressup);
  acc.hidden = !acc.hidden;
  b.setAttribute('aria-pressed', !acc.hidden);
  if (!acc.hidden) Sfx.stamp();
}));
$('.dress[data-reset]').addEventListener('click', () => {
  $$('.acc', dressup).forEach(a => { a.hidden = true; a.style.left = a.dataset.x || a.style.left; a.style.top = a.dataset.y || a.style.top; });
  dressBtns.forEach(b => b.setAttribute('aria-pressed', false));
});
$$('.acc', dressup).forEach(a => {
  a.dataset.x = a.style.left; a.dataset.y = a.style.top; // remember start spots for reset
  a.addEventListener('pointerdown', e => {
    e.preventDefault();
    a.setPointerCapture(e.pointerId);
    const move = ev => {
      const r = dressup.getBoundingClientRect();
      a.style.left = Math.max(0, Math.min(100, (ev.clientX - r.left) / r.width * 100)) + '%';
      a.style.top = Math.max(0, Math.min(100, (ev.clientY - r.top) / r.height * 100)) + '%';
    };
    a.addEventListener('pointermove', move);
    a.addEventListener('pointerup', () => a.removeEventListener('pointermove', move), { once: true });
  });
});

/* ---------- timeline fills as you scroll ---------- */
const timeline = $('.timeline');
const tItems = $$('.t-item');
function updateTimeline() {
  const r = timeline.getBoundingClientRect();
  const line = innerHeight * .6;
  timeline.style.setProperty('--tl', Math.max(0, Math.min(1, (line - r.top) / r.height)));
  tItems.forEach(t => t.classList.toggle('passed', $('.t-dot', t).getBoundingClientRect().top < line));
}
addEventListener('scroll', updateTimeline, { passive: true });
updateTimeline();

/* ---------- sparkle trail ---------- */
if (!calm && matchMedia('(pointer: fine)').matches) {
  let last = 0;
  addEventListener('pointermove', e => {
    const now = performance.now();
    if (now - last < 45) return;
    last = now;
    const s = document.createElement('span');
    s.className = 'trail';
    s.textContent = Math.random() < .5 ? '♥' : '✦';
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;font-size:${10 + Math.random() * 12}px;color:${['#f10291', '#ff92c1', '#efd47a'][Math.floor(Math.random() * 3)]}`;
    document.body.append(s);
    s.addEventListener('animationend', () => s.remove());
  });
}

// open the code book when it scrolls into view
if (window.IntersectionObserver) {
  let opened = false;
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (e.isIntersecting && !opened) { opened = true; o.disconnect(); setTimeout(() => { if (page === 0 && !flat.matches) flip(1); }, 600); }
  }), { threshold: 0.5 }).observe(book);
}

// papers grid
(function () {
  const grid = document.querySelector('.pp-grid');
  if (!grid) return;
  PAPERS.forEach(p => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pp-card';
    b.innerHTML = '<span class="pp-pic"><img src="' + p.gallery[0] + '" alt="" onerror="this.remove()"><span>add a picture:<br>' + p.gallery[0] + '</span></span>'
      + '<span class="pp-date">' + p.date + '</span><b>' + p.title + '</b><span class="pp-by">' + p.members.join(', ') + '</span><span class="pp-open">Read more</span>';
    b.addEventListener('click', () => { Sfx.click && Sfx.click(); openProject(p); });
    grid.appendChild(b);
  });
  const soon = document.createElement('div');
  soon.className = 'pp-card soon';
  soon.innerHTML = '<span class="pp-pic"><span>more papers<br>coming soon &#9829;</span></span>';
  grid.appendChild(soon);
})();
