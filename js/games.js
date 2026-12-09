/* =========================================================
   Mini games for the bingo hobby squares.
   Each game: { title, help, mount(body, say, win) } and mount may
   return a cleanup function that runs when the window closes.
   say(text) shows a status line, win() stamps the bingo square.
   ========================================================= */
window.Games = {};

function el(tag, attrs = {}, text) {
  const e = document.createElement(tag);
  for (const k in attrs) {
    if (k === 'class') e.className = attrs[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), attrs[k]);
    else e.setAttribute(k, attrs[k]);
  }
  if (text !== undefined) e.textContent = text;
  return e;
}

/* ---------------- Sudoku (4 x 4) ---------------- */
Games.sudoku = {
  title: 'Mini sudoku',
  help: 'Fill the grid so every row, column and 2 x 2 box has 1, 2, 3 and 4. Click a square to change its number.',
  mount(body, say, win) {
    const start = [1,0,0,4, 0,4,1,0, 0,1,4,0, 4,0,0,1];
    const cells = start.slice();
    const grid = el('div', { class: 'sudoku', role: 'grid', 'aria-label': 'Sudoku grid' });
    const btns = cells.map((v, i) => {
      const b = el('button', { type: 'button', class: v ? 'given' : '', 'aria-label': `Row ${Math.floor(i / 4) + 1}, column ${i % 4 + 1}` }, v || '');
      if (!v) b.addEventListener('click', () => { cells[i] = (cells[i] + 1) % 5; check(); });
      else b.disabled = true;
      grid.append(b);
      return b;
    });
    const groups = [];
    for (let r = 0; r < 4; r++) groups.push([0,1,2,3].map(c => r * 4 + c));
    for (let c = 0; c < 4; c++) groups.push([0,1,2,3].map(r => r * 4 + c));
    for (const [r, c] of [[0,0],[0,2],[2,0],[2,2]]) groups.push([r*4+c, r*4+c+1, (r+1)*4+c, (r+1)*4+c+1]);
    function check() {
      const bad = new Set();
      for (const g of groups) for (const a of g) for (const b of g)
        if (a !== b && cells[a] && cells[a] === cells[b]) bad.add(a);
      btns.forEach((b, i) => { if (!start[i]) b.textContent = cells[i] || ''; b.classList.toggle('bad', bad.has(i) && !start[i]); });
      if (!bad.size && cells.every(Boolean)) { say('Solved! Big brain energy.'); win(); }
      else say(bad.size ? 'Oops, a number repeats.' : '');
    }
    body.append(grid);
  }
};

/* ---------------- Rubik's cube ---------------- */
Games.rubik = {
  title: "Rubik's cube",
  help: 'Drag the cube to look around. Press Scramble, then turn the sides with the letter buttons until every side is one color again.',
  mount(body, say, win) {
    const colors = { px: '#f10291', nx: '#ffffff', py: '#efd47a', ny: '#c9a7ff', pz: '#ff92c1', nz: '#89235b' };
    let stickers = [];
    function reset() {
      stickers = [];
      for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
        const p = [x, y, z];
        [0, 1, 2].forEach(ax => {
          if (p[ax] === 0) return;
          const n = [0, 0, 0]; n[ax] = p[ax];
          stickers.push({ p: p.slice(), n, color: colors[(p[ax] > 0 ? 'p' : 'n') + 'xyz'[ax]] });
        });
      }
    }
    const rot = { // 90 degree turns around each axis
      0: v => [v[0], -v[2], v[1]],
      1: v => [v[2], v[1], -v[0]],
      2: v => [-v[1], v[0], v[2]]
    };
    function turn(axis, layer, times) {
      for (let t = 0; t < times; t++) stickers.forEach(s => {
        if (s.p[axis] === layer) { s.p = rot[axis](s.p); s.n = rot[axis](s.n); }
      });
    }
    const faces = {
      front:  { n: [0,0,1],  cell: p => [1 - p[1], p[0] + 1] },
      back:   { n: [0,0,-1], cell: p => [1 - p[1], 1 - p[0]] },
      right:  { n: [1,0,0],  cell: p => [1 - p[1], 1 - p[2]] },
      left:   { n: [-1,0,0], cell: p => [1 - p[1], p[2] + 1] },
      top:    { n: [0,1,0],  cell: p => [p[2] + 1, p[0] + 1] },
      bottom: { n: [0,-1,0], cell: p => [1 - p[2], p[0] + 1] }
    };
    const scene = el('div', { class: 'cube-scene', 'aria-label': "Rubik's cube, drag to rotate", role: 'img' });
    const cube = el('div', { class: 'cube' });
    const faceEls = {};
    for (const f in faces) {
      const fe = el('div', { class: 'cface f-' + f });
      faceEls[f] = [...Array(9)].map(() => fe.appendChild(el('i')));
      cube.append(fe);
    }
    scene.append(cube);
    function draw() {
      for (const f in faces) {
        const { n, cell } = faces[f];
        stickers.filter(s => s.n.every((v, i) => v === n[i])).forEach(s => {
          const [r, c] = cell(s.p);
          faceEls[f][r * 3 + c].style.backgroundColor = s.color;
        });
      }
    }
    function solved() {
      return Object.values(faces).every(({ n }) => new Set(stickers.filter(s => s.n.every((v, i) => v === n[i])).map(s => s.color)).size === 1);
    }
    let scrambled = false;
    const moves = { U: [1, 1], D: [1, -1], R: [0, 1], L: [0, -1], F: [2, 1], B: [2, -1] };
    const pad = el('div', { class: 'moves' });
    for (const m in moves) pad.append(el('button', { type: 'button', class: 'gem small', 'aria-label': 'Turn ' + m, onclick: () => {
      turn(moves[m][0], moves[m][1], 3); draw();
      if (scrambled && solved()) { scrambled = false; say('Solved! You are a cube queen.'); win(); } else say('');
    } }, m));
    const row = el('div', { class: 'row-btns' });
    row.append(
      el('button', { type: 'button', class: 'gem', onclick: () => {
        const keys = Object.keys(moves);
        for (let i = 0; i < 6; i++) { const m = moves[keys[Math.floor(Math.random() * 6)]]; turn(m[0], m[1], 1 + Math.floor(Math.random() * 3)); }
        scrambled = !solved(); draw(); say('Scrambled! Now fix it.');
      } }, 'Scramble'),
      el('button', { type: 'button', class: 'gem', onclick: () => { reset(); scrambled = false; draw(); say(''); } }, 'Reset')
    );
    // drag to rotate the view
    let cx = -25, cy = -35, drag = null;
    scene.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, cx, cy]; scene.setPointerCapture(e.pointerId); });
    scene.addEventListener('pointermove', e => {
      if (!drag) return;
      cy = drag[3] + (e.clientX - drag[0]) * .5;
      cx = Math.max(-80, Math.min(80, drag[2] - (e.clientY - drag[1]) * .5));
      cube.style.setProperty('--cx', cx + 'deg'); cube.style.setProperty('--cy', cy + 'deg');
    });
    scene.addEventListener('pointerup', () => drag = null);
    reset(); draw();
    body.append(scene, pad, row);
  }
};

/* ---------------- Photobooth ---------------- */
Games.photobooth = {
  title: 'Photobooth',
  help: 'Start your camera, strike three poses and get a pink photo strip to download. Photos stay on your device.',
  mount(body, say, win) {
    const booth = el('div', { class: 'booth' });
    const video = el('video', { autoplay: '', playsinline: '', muted: '' });
    video.muted = true;
    const count = el('div', { class: 'count' });
    const flash = el('div', { class: 'flash' });
    const frame = el('div', { class: 'frame', 'aria-hidden': 'true' });
    frame.innerHTML = '<span style="top:6px;left:10px">&#10022;</span><span style="top:6px;right:10px">&#9829;</span><span style="bottom:6px;left:10px">&#9829;</span><span style="bottom:6px;right:10px">&#10022;</span>';
    const msg = el('p', {}, 'Camera is off');
    booth.append(msg, video, frame, count, flash);
    const out = el('div');
    const startBtn = el('button', { type: 'button', class: 'gem' }, 'Start camera');
    const snapBtn = el('button', { type: 'button', class: 'gem', disabled: '' }, 'Take 3 photos');
    const upload = el('input', { type: 'file', accept: 'image/*', multiple: '', hidden: '' });
    const upBtn = el('button', { type: 'button', class: 'gem', onclick: () => upload.click() }, 'Use my photos');
    let stream = null;

    startBtn.onclick = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        video.srcObject = stream; msg.remove(); snapBtn.disabled = false; startBtn.disabled = true;
        say('Looking cute! Press Take 3 photos.');
      } catch {
        say('The camera is blocked or missing. Press Use my photos to pick pictures instead.');
      }
    };
    const wait = ms => new Promise(r => setTimeout(r, ms));
    function grab(src, w, h) {
      const c = el('canvas'); c.width = 480; c.height = 360;
      const x = c.getContext('2d');
      x.filter = 'saturate(1.25) contrast(1.05) brightness(1.05)';
      const s = Math.max(480 / w, 360 / h);
      x.translate(480, 0); x.scale(-1, 1);
      x.drawImage(src, (480 - w * s) / 2, (360 - h * s) / 2, w * s, h * s);
      x.setTransform(1, 0, 0, 1, 0, 0); x.filter = 'none';
      x.fillStyle = 'rgba(255,146,193,.18)'; x.fillRect(0, 0, 480, 360);
      return c;
    }
    function strip(shots) {
      const c = el('canvas'); c.width = 540; c.height = 60 + shots.length * 390 + 70;
      const x = c.getContext('2d');
      x.fillStyle = '#ffcae4'; x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = '#fff';
      for (let i = 0; i < 120; i++) { x.beginPath(); x.arc(Math.random() * 540, Math.random() * c.height, 3, 0, 7); x.fill(); }
      shots.forEach((s, i) => {
        x.fillStyle = '#fff'; x.fillRect(22, 32 + i * 390, 496, 376);
        x.drawImage(s, 30, 40 + i * 390);
      });
      x.fillStyle = '#f10291'; x.font = '34px "Cherry Bomb One", cursive'; x.textAlign = 'center';
      x.fillText('♥ photobooth ♥', 270, c.height - 46);
      x.fillStyle = '#89235b'; x.font = '18px "Special Elite", monospace';
      x.fillText(new Date().toLocaleDateString(), 270, c.height - 18);
      const img = el('img', { class: 'strip', alt: 'Your photo strip' });
      img.src = c.toDataURL('image/png');
      const a = el('a', { class: 'gem', href: img.src, download: 'photobooth-strip.png' }, 'Download strip');
      out.replaceChildren(img, el('div', { class: 'row-btns', style: 'margin-top:14px' }));
      out.lastChild.append(a);
      say('Your strip is ready!');
      win();
    }
    snapBtn.onclick = async () => {
      snapBtn.disabled = true;
      const shots = [];
      for (let i = 0; i < 3; i++) {
        for (const n of [3, 2, 1]) { count.textContent = n; await wait(650); }
        count.textContent = '';
        flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
        if (window.Sfx) Sfx.snap();
        shots.push(grab(video, video.videoWidth, video.videoHeight));
        await wait(500);
      }
      strip(shots);
      snapBtn.disabled = false;
    };
    upload.onchange = async () => {
      const files = [...upload.files].slice(0, 3);
      if (!files.length) return;
      const shots = [];
      for (const f of files) {
        const img = new Image(); img.src = URL.createObjectURL(f);
        await img.decode();
        shots.push(grab(img, img.naturalWidth, img.naturalHeight));
      }
      strip(shots);
    };
    const row = el('div', { class: 'row-btns' });
    row.append(startBtn, snapBtn, upBtn, upload);
    body.append(booth, row, out);
    return () => stream && stream.getTracks().forEach(t => t.stop());
  }
};

/* ---------------- Chess: mate in one ---------------- */
Games.chess = {
  title: 'Chess: mate in one',
  help: 'You play the white pieces. Find the one move that wins right now. Click a white piece, then the square to move it to.',
  mount(body, say, win) {
    // a8 is index 0, h1 is index 63
    const sq = name => (8 - +name[1]) * 8 + 'abcdefgh'.indexOf(name[0]);
    const pieces = {
      g8: ['♚', 'b'], f7: ['♟', 'b'], g7: ['♟', 'b'], h7: ['♟', 'b'], h5: ['♞', 'b'], b6: ['♟', 'b'],
      g1: ['♚', 'w'], a1: ['♜', 'w'], f2: ['♟', 'w'], g2: ['♟', 'w'], h2: ['♟', 'w'], d4: ['♝', 'w']
    };
    const board = el('div', { class: 'board', role: 'grid', 'aria-label': 'Chess board' });
    const cells = [];
    const pos = {};
    for (const k in pieces) pos[sq(k)] = pieces[k];
    let sel = null, done = false;
    for (let i = 0; i < 64; i++) {
      const r = Math.floor(i / 8), c = i % 8;
      const name = 'abcdefgh'[c] + (8 - r);
      const b = el('button', { type: 'button', class: (r + c) % 2 ? 'dark' : '', 'aria-label': name });
      b.addEventListener('click', () => click(i));
      cells.push(b); board.append(b);
    }
    function draw() {
      cells.forEach((b, i) => {
        const p = pos[i];
        b.textContent = p ? p[0] : '';
        b.classList.toggle('w', !!p && p[1] === 'w');
        b.classList.toggle('sel', i === sel);
      });
    }
    function click(i) {
      if (done) return;
      if (pos[i] && pos[i][1] === 'w') { sel = i; draw(); return; }
      if (sel === null) { say('Pick one of your white pieces first.'); return; }
      if (sel === sq('a1') && i === sq('a8')) {
        pos[i] = pos[sel]; delete pos[sel]; sel = null; done = true; draw();
        cells[i].classList.add('land');
        say('Checkmate! The king is trapped behind its own pawns.'); win();
      } else {
        sel = null; draw();
        board.classList.remove('shake'); void board.offsetWidth; board.classList.add('shake');
        say('Not quite. Hint: look at the back row.');
      }
    }
    draw();
    body.append(board);
  }
};

/* ---------------- Tower of Hanoi ---------------- */
Games.hanoi = {
  title: 'Tower of Hanoi',
  help: 'Move the whole stack to the right peg. Click a peg to pick up its top disk, then click another peg to drop it. A bigger disk can never sit on a smaller one.',
  mount(body, say, win) {
    const shades = ['#f10291', '#ff92c1', '#efd47a', '#c9a7ff', '#89235b'];
    let n = 3, pegs, from, moves;
    const wrap = el('div', { class: 'hanoi' });
    const pegEls = [0, 1, 2].map(i => {
      const p = el('button', { type: 'button', class: 'peg', 'aria-label': ['Left', 'Middle', 'Right'][i] + ' peg' });
      p.addEventListener('click', () => pick(i));
      wrap.append(p); return p;
    });
    function reset() { pegs = [[...Array(n)].map((_, i) => n - i), [], []]; from = null; moves = 0; draw(); say(`Best possible: ${2 ** n - 1} moves`); }
    function draw() {
      pegEls.forEach((p, i) => {
        p.classList.toggle('from', from === i);
        p.replaceChildren(...pegs[i].map(d => el('span', { class: 'disk', style: `width:${30 + d * 14}%;background:${shades[d - 1]}` })));
      });
    }
    function pick(i) {
      if (from === null) { if (pegs[i].length) { from = i; draw(); } return; }
      const d = pegs[from].at(-1), top = pegs[i].at(-1);
      if (i !== from && (!top || d < top)) { pegs[i].push(pegs[from].pop()); moves++; }
      else if (i !== from) say('A big disk cannot go on a smaller one.');
      from = null; draw();
      if (pegs[2].length === n) {
        say(moves === 2 ** n - 1 ? `Perfect! ${moves} moves, the fewest possible.` : `Done in ${moves} moves! Try again with fewer?`);
        win();
      } else if (moves) say(`Moves: ${moves}`);
    }
    const row = el('div', { class: 'row-btns' });
    row.append(
      el('button', { type: 'button', class: 'gem small', onclick: () => { n = 3; reset(); } }, '3 disks'),
      el('button', { type: 'button', class: 'gem small', onclick: () => { n = 4; reset(); } }, '4 disks'),
      el('button', { type: 'button', class: 'gem small', onclick: () => { n = 5; reset(); } }, '5 disks')
    );
    body.append(wrap, row);
    reset();
  }
};
