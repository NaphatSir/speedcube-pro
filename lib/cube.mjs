/* ============================================================
   3x3 CUBE ENGINE (pure) — พอร์ตจากเวอร์ชัน single-file (ตรวจกับ test suite แล้ว)
   state = { U,D,F,B,L,R: [9 stickers] }
   กรอบมาตรฐานของเนื้อหา: เหลืองบน (Last Layer) - ขาวล่าง (Cross) หน้าเขียว
============================================================ */
export const FACE_COLORS = { w: '#f1f5f9', y: '#facc15', g: '#22c55e', b: '#3b82f6', o: '#fb923c', r: '#ef4444', x: '#475569', n: '#1e293b' };
const FACE_OF = { U: 'w', D: 'y', F: 'g', B: 'b', L: 'o', R: 'r' };
export const CUBE_FACES = ['U', 'D', 'F', 'B', 'L', 'R'];

export function solvedCube() { const s = {}; CUBE_FACES.forEach(f => s[f] = Array(9).fill(FACE_OF[f])); return s; }

const STRIP_CYCLES = {
  U: [[['F', 0], ['L', 0], ['B', 0], ['R', 0]], [['F', 1], ['L', 1], ['B', 1], ['R', 1]], [['F', 2], ['L', 2], ['B', 2], ['R', 2]]],
  D: [[['F', 6], ['R', 6], ['B', 6], ['L', 6]], [['F', 7], ['R', 7], ['B', 7], ['L', 7]], [['F', 8], ['R', 8], ['B', 8], ['L', 8]]],
  R: [[['F', 2], ['U', 2], ['B', 6], ['D', 2]], [['F', 5], ['U', 5], ['B', 3], ['D', 5]], [['F', 8], ['U', 8], ['B', 0], ['D', 8]]],
  L: [[['U', 0], ['F', 0], ['D', 0], ['B', 8]], [['U', 3], ['F', 3], ['D', 3], ['B', 5]], [['U', 6], ['F', 6], ['D', 6], ['B', 2]]],
  F: [[['U', 6], ['R', 0], ['D', 2], ['L', 8]], [['U', 7], ['R', 3], ['D', 1], ['L', 5]], [['U', 8], ['R', 6], ['D', 0], ['L', 2]]],
  B: [[['U', 0], ['L', 6], ['D', 8], ['R', 2]], [['U', 1], ['L', 3], ['D', 7], ['R', 5]], [['U', 2], ['L', 0], ['D', 6], ['R', 8]]],
  M: [[['U', 1], ['F', 1], ['D', 1], ['B', 7]], [['U', 4], ['F', 4], ['D', 4], ['B', 4]], [['U', 7], ['F', 7], ['D', 7], ['B', 1]]],
  E: [[['F', 3], ['R', 3], ['B', 3], ['L', 3]], [['F', 4], ['R', 4], ['B', 4], ['L', 4]], [['F', 5], ['R', 5], ['B', 5], ['L', 5]]],
  S: [[['U', 3], ['R', 1], ['D', 5], ['L', 7]], [['U', 4], ['R', 4], ['D', 4], ['L', 4]], [['U', 5], ['R', 7], ['D', 3], ['L', 1]]],
};

const COMPOSITE = {
  x: ['R', "M'", "L'"], y: ['U', "E'", "D'"], z: ['F', 'S', "B'"],
  r: ['R', "M'"], l: ['L', 'M'], u: ['U', "E'"], d: ['D', 'E'], f: ['F', 'S'], b: ['B', "S'"],
};

function rotFaceCW(st, f) { const a = st[f]; st[f] = [a[6], a[3], a[0], a[7], a[4], a[1], a[8], a[5], a[2]]; }

function applyBase(st, m) {
  for (const c of STRIP_CYCLES[m]) {
    const last = st[c[3][0]][c[3][1]];
    for (let i = 3; i > 0; i--) st[c[i][0]][c[i][1]] = st[c[i - 1][0]][c[i - 1][1]];
    st[c[0][0]][c[0][1]] = last;
  }
  if ('UDLRFB'.includes(m)) rotFaceCW(st, m);
}

export function applyMove(st, token) {
  let base = token[0], rest = token.slice(1);
  if (rest[0] === 'w') { base = base.toLowerCase(); rest = rest.slice(1); }
  const times = rest.includes('2') ? 2 : (rest.includes("'") ? 3 : 1);
  const seq = COMPOSITE[base] || (STRIP_CYCLES[base] ? [base] : null);
  if (!seq) return;
  for (let k = 0; k < times; k++)
    seq.forEach(s => { const n = s.includes("'") ? 3 : 1; for (let j = 0; j < n; j++) applyBase(st, s[0]); });
}

export function tokenize(alg) { return alg.replace(/[()\[\]]/g, ' ').split(/\s+/).filter(Boolean); }
export function invertAlg(alg) {
  return tokenize(alg).reverse()
    .map(t => t.endsWith("'") ? t.slice(0, -1) : (t.endsWith('2') ? t : t + "'")).join(' ');
}

/* เคสเดิมแต่มองจากอีกมุม — ใช้สุ่มมุมมองในโหมดฝึก (เคสจริงโผล่มาได้ทั้ง 4 มุม ไม่ได้ตรงกับภาพในตารางเสมอ)
   ครอบสูตรด้วย AUF สองฝั่ง (conjugate) ผลจึงยังเป็นเคสเดียวกันเป๊ะ แค่ภาพหมุนไป:
   คนแก้ต้องหมุน AUF_PRE[k] ก่อนเพื่อให้ตรงมุมมาตรฐาน แล้วทำสูตรตามปกติ */
export const AUF_PRE = ['', 'U', 'U2', "U'"];
export function aufVariant(alg, k = 0) {
  const pre = AUF_PRE[k % 4];
  return pre ? `${pre} ${alg} ${invertAlg(pre)}` : alg;
}

export function canonicalSolved() { const s = solvedCube(); applyMove(s, 'z2'); return s; }

/* ---------- สีด้านบนที่เลือก (= สีชั้นสุดท้าย, Cross อยู่ตรงข้าม) ----------
   rotation อ้างอิงจาก solved ขาวบน — เหลืองใช้ z2 ให้ตรงกรอบมาตรฐานที่เนื้อหาเขียน (เหลืองบน หน้าเขียว) */
export const TOP_ROT = { w: '', g: 'x', b: "x'", y: 'z2', o: 'z', r: "z'" };
export const TOP_COLOR_NAMES = { w: 'ขาว', y: 'เหลือง', g: 'เขียว', b: 'น้ำเงิน', o: 'ส้ม', r: 'แดง' };
export const DEFAULT_TOP = 'y';

export function simSolvedCube(top = DEFAULT_TOP) {
  const s = solvedCube();
  if (TOP_ROT[top]) applyMove(s, TOP_ROT[top]);
  return s;
}

// permutation ของสีจากกรอบมาตรฐาน (เหลืองบน) → orientation ที่เลือก — top='y' ได้ identity
export function contentMap(top = DEFAULT_TOP) {
  const ref = canonicalSolved(), cur = simSolvedCube(top), m = { x: 'x', n: 'n' };
  CUBE_FACES.forEach(f => m[ref[f][4]] = cur[f][4]);
  return m;
}

export function remapColors(st, m) {
  const out = {};
  CUBE_FACES.forEach(f => out[f] = st[f].map(c => m[c] || c));
  return out;
}

export function remapSpec(spec, m) {
  // spec ที่ไม่ระบุ u = หน้าบนเหลืองล้วน ต้องเติมก่อนไม่งั้นหลุด remap
  const out = { ...spec, u: spec.u || Array(9).fill('y') };
  ['u', 'F', 'R', 'B', 'L'].forEach(k => { if (out[k]) out[k] = out[k].map(c => m[c] || c); });
  return out;
}

// แทนคำเรียกสีในข้อความ (ไทย+อังกฤษ) ตาม permutation เดียวกับภาพ — แทนรอบเดียวกันโดนแมปซ้ำ
const COLOR_WORD_RE = /น้ำเงิน|เหลือง|เขียว|ขาว|ส้ม|แดง|White|Yellow|Green|Blue|Orange|Red/g;
const WORD_TO_COLOR = { 'น้ำเงิน': 'b', 'เหลือง': 'y', 'เขียว': 'g', 'ขาว': 'w', 'ส้ม': 'o', 'แดง': 'r',
  White: 'w', Yellow: 'y', Green: 'g', Blue: 'b', Orange: 'o', Red: 'r' };
const EN_COLOR_NAMES = { w: 'White', y: 'Yellow', g: 'Green', b: 'Blue', o: 'Orange', r: 'Red' };
export function colorizeText(s, m) {
  return s.replace(COLOR_WORD_RE, w => {
    const c = m[WORD_TO_COLOR[w]];
    return /[A-Za-z]/.test(w) ? EN_COLOR_NAMES[c] : TOP_COLOR_NAMES[c];
  });
}

// rotation ทั้ง 24 แบบ — ใช้หาเฟรมที่ centers กลับมาตรงมาตรฐาน
const ORIENTS = [];
for (const a of ['', 'x', "x'", 'x2', 'z', "z'"]) for (const b of ['', 'y', "y'", 'y2']) ORIENTS.push(`${a} ${b}`.trim());

// สูตรที่มี rotation ไม่สมดุล (y, d ฯลฯ) จะทิ้งเฟรมหมุนค้างไว้ — หมุนกลับให้ centers ตรง orientation เป้า
export function normalizeOrient(st, top = DEFAULT_TOP) {
  const want = simSolvedCube(top);
  if (CUBE_FACES.every(f => st[f][4] === want[f][4])) return st;
  for (const rot of ORIENTS) {
    const c = {};
    CUBE_FACES.forEach(f => c[f] = [...st[f]]);
    tokenize(rot).forEach(t => applyMove(c, t));
    if (CUBE_FACES.every(f => c[f][4] === want[f][4])) {
      CUBE_FACES.forEach(f => st[f] = c[f]);
      return st;
    }
  }
  return st;
}

// rotation สุทธิของสูตร (เช่นสูตรมี y/d ค้าง) — คืน token string ที่หมุนเฟรมแบบเดียวกัน
// cache ตาม string สูตร: ถูกเรียกซ้ำทุกครั้งที่วาดแผนภาพ (client re-render) แต่คำตอบไม่เคยเปลี่ยน
const netRotationCache = new Map();
export function netRotation(alg) {
  if (netRotationCache.has(alg)) return netRotationCache.get(alg);
  const st = solvedCube();
  tokenize(alg).forEach(t => applyMove(st, t));
  let result = '';
  const ref = solvedCube();
  if (!CUBE_FACES.every(f => st[f][4] === ref[f][4])) {
    for (const rot of ORIENTS) {
      const c = solvedCube();
      tokenize(rot).forEach(t => applyMove(c, t));
      if (CUBE_FACES.every(f => c[f][4] === st[f][4])) { result = rot; break; }
    }
  }
  netRotationCache.set(alg, result);
  return result;
}

/* สภาพก่อนใช้สูตรตาม orientation ที่เลือก — ใช้ทำแผนภาพ OLL/PLL/F2L
   สูตรที่มี rotation สุทธิ (y, d ฯลฯ) ต้องเริ่ม setup ที่เฟรมปลายทางก่อนค่อย inverse กลับ
   — จึงได้เคสที่ centers อยู่มาตรฐาน และทำสูตรจากภาพนี้แล้วจบ solved จริง (แค่เฟรมหมุนตาม) */
export function caseState(alg, top = DEFAULT_TOP) {
  const st = simSolvedCube(top);
  const nu = netRotation(alg);
  if (nu) tokenize(nu).forEach(t => applyMove(st, t));
  tokenize(invertAlg(alg)).forEach(t => applyMove(st, t));
  return st;
}

/* ---------- พิกัดลูกเล็ก: x = L(-1)..R(1), y = D(-1)..U(1), z = B(-1)..F(1) ---------- */
export function stickerCoord(face, i) {
  const c = i % 3, r = Math.floor(i / 3);
  switch (face) {
    case 'U': return [c - 1, 1, r - 1];
    case 'D': return [c - 1, -1, 1 - r];
    case 'F': return [c - 1, 1 - r, 1];
    case 'B': return [1 - c, 1 - r, -1];
    case 'L': return [-1, 1 - r, c - 1];
    case 'R': return [1, 1 - r, 1 - c];
  }
}

let _cubieStickers = null;
export function cubieStickers() {  // key "x,y,z" → รายชื่อ [หน้า, index] ของ sticker บน cubie นั้น
  if (_cubieStickers) return _cubieStickers;
  _cubieStickers = {};
  CUBE_FACES.forEach(f => { for (let i = 0; i < 9; i++) {
    const k = stickerCoord(f, i).join(',');
    (_cubieStickers[k] = _cubieStickers[k] || []).push([f, i]);
  }});
  return _cubieStickers;
}

// สภาพก่อนใช้สูตร F2L — เทาชิ้นชั้นบน (สีที่เลือก) ทิ้ง เหลือคู่ F2L + ส่วนที่เสร็จแล้ว
export function f2lMiniState(alg, top = DEFAULT_TOP) {
  const st = caseState(alg, top);
  Object.values(cubieStickers()).forEach(list => {
    if (list.length < 2) return;
    if (list.some(([f, i]) => st[f][i] === top)) list.forEach(([f, i]) => st[f][i] = 'x');
  });
  return st;
}

/* ---------- SVG diagram builders (คืน string ของ SVG) ---------- */
function svgArrow(x1, y1, x2, y2, color) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const sx = x1 + ux * 7, sy = y1 + uy * 7, ex = x2 - ux * 12, ey = y2 - uy * 12;
  const tx = x2 - ux * 5, ty = y2 - uy * 5, px = -uy, py = ux;
  return `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${color}" stroke-width="3" stroke-linecap="round"/>` +
    `<polygon points="${tx},${ty} ${ex + px * 5},${ey + py * 5} ${ex - px * 5},${ey - py * 5}" fill="${color}"/>`;
}

// ตำแหน่ง home ของชิ้นชั้นบน (key = สีด้านข้างเรียงตามตัวอักษร) — ตาม orientation ที่เลือก
function uHomeMap(top = DEFAULT_TOP) {
  const solved = simSolvedCube(top), cs = cubieStickers(), home = {};
  for (const i of [0, 1, 2, 3, 5, 6, 7, 8])
    home[cs[stickerCoord('U', i).join(',')].filter(([f]) => f !== 'U').map(([f, j]) => solved[f][j]).sort().join('')] = i;
  return home;
}

export function pllDiagramSVG(alg, top = DEFAULT_TOP) {
  const st = caseState(alg, top), cs = cubieStickers(), home = uHomeMap(top);
  const cx = i => 5 + (i % 3) * 36 + 16, cy = i => 5 + Math.floor(i / 3) * 36 + 16;
  let cells = '', arrows = '';
  for (let i = 0; i < 9; i++)
    cells += `<rect x="${5 + (i % 3) * 36}" y="${5 + Math.floor(i / 3) * 36}" width="32" height="32" rx="6" fill="${FACE_COLORS[top]}" stroke="#0f172a" stroke-width="1"/>`;
  for (const i of [0, 1, 2, 3, 5, 6, 7, 8]) {
    const sides = cs[stickerCoord('U', i).join(',')]
      .filter(([f]) => f !== 'U').map(([f, j]) => st[f][j]).sort().join('');
    const h = home[sides];
    if (h === undefined || h === i) continue;
    arrows += svgArrow(cx(i), cy(i), cx(h), cy(h), sides.length === 1 ? '#0891b2' : '#db2777');
  }
  return `<svg width="118" height="118" viewBox="0 0 118 118" class="drop-shadow">${cells}${arrows}</svg>`;
}

function pcRect(x, y, w, h, col, hl) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${FACE_COLORS[col]}" stroke="${hl ? '#fff' : '#0f172a'}" stroke-width="${hl ? 2 : 1}"/>`;
}

// ไดอะแกรมมุมมองบน (หน้า F อยู่ล่างภาพ): u = 9 ช่องหน้าบน, F/R/B/L = แถบสติกเกอร์ข้าง 3 ช่อง
export function topViewSVG(spec) {
  const cell = 22, gap = 2, t = 12, u0 = 30, far = u0 + 3 * cell + 2 * gap + 4;
  const u = spec.u || Array(9).fill('y');
  const hl = spec.hl || [];
  let s = '';
  for (let i = 0; i < 9; i++)
    s += pcRect(u0 + (i % 3) * (cell + gap), u0 + Math.floor(i / 3) * (cell + gap), cell, cell, u[i], hl.includes('U' + i));
  for (const side of ['B', 'F', 'L', 'R']) {
    (spec[side] || ['x', 'x', 'x']).forEach((col, i) => {
      const h = hl.includes(side + i);
      const a = u0 + i * (cell + gap);
      if (side === 'B') s += pcRect(a, 14, cell, t, col, h);
      else if (side === 'F') s += pcRect(a, far, cell, t, col, h);
      else if (side === 'L') s += pcRect(14, a, t, cell, col, h);
      else s += pcRect(far, a, t, cell, col, h);
    });
  }
  const ctr = i => [u0 + (i % 3) * (cell + gap) + cell / 2, u0 + Math.floor(i / 3) * (cell + gap) + cell / 2];
  (spec.arrows || []).forEach(([a, b]) => {
    const [x1, y1] = ctr(a), [x2, y2] = ctr(b);
    s += svgArrow(x1, y1, x2, y2, '#22d3ee');
  });
  return `<svg viewBox="8 8 114 114" class="w-full max-w-[110px] mx-auto">${s}</svg>`;
}

// แผนภาพ OLL: หน้าบน + สติกเกอร์ข้าง คำนวณจากเอนจินจริง — แยกเคสหน้าบนซ้ำกัน (H vs Pi) ได้
export function ollDiagramSVG(alg, top = DEFAULT_TOP) {
  const st = caseState(alg, top);
  const yy = c => c === top ? top : 'n';
  return topViewSVG({
    u: st.U.map(yy),
    F: [st.F[0], st.F[1], st.F[2]].map(yy),
    R: [st.R[2], st.R[1], st.R[0]].map(yy),
    B: [st.B[2], st.B[1], st.B[0]].map(yy),
    L: [st.L[0], st.L[1], st.L[2]].map(yy),
  });
}

/* ---------- สภาพคิวบ์สำหรับการ์ด Beginner ---------- */
// เป้าหมายของขั้น (เขียนในกรอบขาวบน แล้วหมุน z2 ให้ Cross อยู่ล่างตรงกับการถือจริง + remap สีตามที่เลือก)
export function begGoalState(n, top = DEFAULT_TOP) {
  const st = {}; CUBE_FACES.forEach(f => st[f] = Array(9).fill('x'));
  const S = { F: 'g', R: 'r', B: 'b', L: 'o' };
  const sideRows = rows => Object.keys(S).forEach(f => rows.forEach(rw => [0, 1, 2].forEach(cl => st[f][rw * 3 + cl] = S[f])));
  st.D[4] = 'y';
  if (n === 1) { [1, 3, 4, 5, 7].forEach(i => st.U[i] = 'w'); Object.keys(S).forEach(f => st[f][1] = S[f]); }
  if (n >= 2) { st.U.fill('w'); sideRows([0]); }
  if (n >= 3) sideRows([0, 1]);
  if (n === 4) [1, 3, 5, 7].forEach(i => st.D[i] = 'y');
  if (n >= 5) st.D.fill('y');
  if (n === 6) Object.keys(S).forEach(f => { st[f][6] = S[f]; st[f][8] = S[f]; });
  if (n === 7) sideRows([0, 1, 2]);
  applyMove(st, 'z2');
  return remapColors(st, contentMap(top));
}

// สภาพคิวบ์บางส่วนสำหรับภาพเคส (กรอบเหลืองบน): base 1 = ชั้นล่างเสร็จ, 2 = สองชั้นล่างเสร็จ
export function partialCubeState(base, set) {
  const st = {}; CUBE_FACES.forEach(f => st[f] = Array(9).fill('x'));
  const S = { F: 'g', R: 'o', B: 'b', L: 'r' };
  st.U[4] = 'y'; st.D[4] = 'w'; Object.keys(S).forEach(f => st[f][4] = S[f]);
  if (base >= 1) { st.D.fill('w'); Object.keys(S).forEach(f => [6, 7, 8].forEach(i => st[f][i] = S[f])); }
  if (base >= 2) Object.keys(S).forEach(f => [3, 5].forEach(i => st[f][i] = S[f]));
  for (const f in set) for (const i in set[f]) st[f][i] = set[f][i];
  return st;
}
