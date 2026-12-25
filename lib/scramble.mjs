/* ============================================================
   ตัวสุ่ม scramble สำรองของหน้า Timer — เขียนเองทั้งหมด ทำงานทันทีไม่พึ่ง worker
   ตัวหลักคือตัวสุ่มมาตรฐาน WCA ของ cubing.js (lib/wcaScramble.mjs) ซึ่งต้องใช้เวลาคำนวณ
   ตัวนี้ออก scramble ให้ก่อนระหว่างรอ และใช้แทนเมื่อเบราว์เซอร์โหลดตัวหลักไม่ได้
   เป็นแบบ "สุ่มท่า" (random-move) ไม่ใช่ "สุ่มสภาพ" (random-state) แบบที่ WCA ใช้แข่งจริง — พอสำหรับฝึกซ้อม
   ทุกลูกตรวจกับ KPuzzle ใน tests/tools.test.mjs ว่าเป็นสัญลักษณ์ที่ถูกต้องและหมุนได้จริง
============================================================ */

// สุ่มจำนวนเต็ม 0..n-1 — ใช้ crypto ถ้ามี (ไม่ลำเอียงเท่า Math.random) · เทสต์ส่งตัวสุ่มแบบ seed เข้ามาแทนได้
export function defaultRandom(n) {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const limit = Math.floor(0x100000000 / n) * n, buf = new Uint32Array(1);
    do crypto.getRandomValues(buf); while (buf[0] >= limit);
    return buf[0] % n;
  }
  return Math.floor(Math.random() * n);
}

const pick = (list, rnd) => list[rnd(list.length)];

/* ---------- NxN ---------- */
const AXES = [['U', 'D'], ['R', 'L'], ['F', 'B']];
const CUBE_LENGTH = { 2: 10, 3: 22, 4: 44, 5: 60, 6: 80, 7: 100 };
const wide = (face, w) => (w === 1 ? face : w === 2 ? `${face}w` : `${w}${face}w`);

// ชั้นที่หมุนได้ของแต่ละแกน: 2x2 ใช้แค่ U R F (มุมหนึ่งอยู่กับที่) ·
// ลูกคู่: ฝั่ง D/L/B หมุนลึกสุดได้น้อยกว่าครึ่งลูกหนึ่งชั้น (ไม่งั้นซ้ำกับท่าฝั่งตรงข้าม)
function cubeLayers(n) {
  const half = Math.floor(n / 2);
  return AXES.map(([a, b]) => {
    const out = [];
    for (let w = 1; w <= half; w++) out.push(wide(a, w));
    if (n > 2) for (let w = 1; w <= (n % 2 ? half : half - 1); w++) out.push(wide(b, w));
    return out;
  });
}

export function cubeScramble(n, rnd = defaultRandom) {
  const layers = cubeLayers(n), out = [];
  let lastAxis = -1, used = new Set();
  while (out.length < CUBE_LENGTH[n]) {
    const axis = rnd(3);
    // ท่าแกนเดียวกันสลับลำดับกันได้ — ห้ามใช้ชั้นเดิมซ้ำจนกว่าจะเปลี่ยนแกน (กัน R L R' ที่หักล้างกันเอง)
    if (axis !== lastAxis) { lastAxis = axis; used = new Set(); }
    const free = layers[axis].filter(m => !used.has(m));
    if (!free.length) continue;
    const move = pick(free, rnd);
    used.add(move);
    out.push(move + pick(['', "'", '2'], rnd));
  }
  return out.join(' ');
}

/* ---------- ลูกที่หมุนได้ 3 จังหวะต่อหน้า (ตาม/ทวน) และหน้าไม่ตรงข้ามกัน: Pyraminx, Skewb ---------- */
function cornerTurnScramble(faces, length, rnd) {
  const out = [];
  let last = '';
  while (out.length < length) {
    const f = pick(faces, rnd);
    if (f === last) continue;
    last = f;
    out.push(f + pick(['', "'"], rnd));
  }
  return out;
}

export function pyraminxScramble(rnd = defaultRandom) {
  const out = cornerTurnScramble(['U', 'L', 'R', 'B'], 10, rnd);
  // ยอด 4 อัน: แต่ละอันอยู่ได้ 3 แบบ (ไม่หมุน / ตาม / ทวน)
  for (const tip of ['u', 'l', 'r', 'b']) {
    const k = rnd(3);
    if (k) out.push(tip + (k === 2 ? "'" : ''));
  }
  return out.join(' ');
}

export function skewbScramble(rnd = defaultRandom) {
  return cornerTurnScramble(['R', 'L', 'U', 'B'], 10, rnd).join(' ');
}

/* ---------- Megaminx (แบบ Pochmann: 7 บรรทัด บรรทัดละ R/D สลับ 10 ท่า ปิดด้วย U) — ++/-- = หมุน 2 จังหวะ (144°) ---------- */
export function megaminxScramble(rnd = defaultRandom) {
  const lines = [];
  for (let i = 0; i < 7; i++) {
    const row = [];
    for (let j = 0; j < 10; j++) row.push((j % 2 ? 'D' : 'R') + pick(['++', '--'], rnd));
    // ธรรมเนียม WCA: ปิดบรรทัดด้วย U ถ้า D ตัวสุดท้ายเป็น ++ และ U' ถ้าเป็น --
    row.push(row[9].endsWith('++') ? 'U' : "U'");
    lines.push(row.join(' '));
  }
  return lines.join('\n');
}

/* ---------- Clock (รูปแบบ WCA: หมุดทีละแบบ 9 จังหวะ → y2 → อีก 5 จังหวะ → หมุดที่ดันขึ้นตอนจบ) ---------- */
export function clockScramble(rnd = defaultRandom) {
  const turn = name => { const k = rnd(12) - 5; return `${name}${Math.abs(k)}${k < 0 ? '-' : '+'}`; };
  const out = ['UR', 'DR', 'DL', 'UL', 'U', 'R', 'D', 'L', 'ALL'].map(turn);
  out.push('y2', ...['U', 'R', 'D', 'L', 'ALL'].map(turn));
  for (const pin of ['UR', 'DR', 'DL', 'UL']) if (rnd(2)) out.push(pin);
  return out.join(' ');
}

/* ---------- Square-1 ----------
   จำลองรูปทรง: 24 ช่อง (ช่องละ 30°) — 0-11 ชั้นบน, 12-23 ชั้นล่าง · มุมกินสองช่องติดกัน ขอบกินช่องเดียว
   ตารางการเลื่อนตรงกับ KPuzzle ของ cubing.js (เทสต์เทียบให้): (x,0) เลื่อนชั้นบน x ช่อง, (0,y) เลื่อนชั้นล่าง,
   "/" สลับช่อง 6-11 ของชั้นบนกับ 12-17 ของชั้นล่าง — slash ได้ก็ต่อเมื่อรอยตัดทั้ง 4 จุดไม่ผ่ากลางมุม */
export const SQ1_SLASH_SWAP = [[6, 12], [7, 13], [8, 14], [9, 15], [10, 16], [11, 17]];
export const SQ1_CUTS = [[5, 6], [11, 0], [17, 18], [23, 12]];
const SQ1_CORNER_HALVES = new Set(['0,1', '3,4', '6,7', '9,10', '13,14', '16,17', '19,20', '22,23']);

export function sq1Turn(state, x, y) {
  const out = state.slice();
  for (let i = 0; i < 12; i++) {
    out[i] = state[((i - x) % 12 + 12) % 12];
    out[12 + i] = state[12 + ((i - y) % 12 + 12) % 12];
  }
  return out;
}
export const sq1CanSlash = state => SQ1_CUTS.every(([a, b]) => !SQ1_CORNER_HALVES.has(`${state[a]},${state[b]}`));
export function sq1Slash(state) {
  const out = state.slice();
  for (const [a, b] of SQ1_SLASH_SWAP) { out[a] = state[b]; out[b] = state[a]; }
  return out;
}

export function square1Scramble(rnd = defaultRandom, slashes = 14) {
  let state = Array.from({ length: 24 }, (_, i) => i);
  const out = [];
  for (let n = 0; n < slashes; n++) {
    // ทุกคู่ (x,y) ที่หมุนแล้วยัง slash ได้ — ไม่เอา (0,0) เพราะ slash ซ้อนกันสองทีจะหักล้างกันเอง
    const options = [];
    for (let x = -5; x <= 6; x++) for (let y = -5; y <= 6; y++) {
      if (!x && !y) continue;
      if (sq1CanSlash(sq1Turn(state, x, y))) options.push([x, y]);
    }
    const [x, y] = pick(options, rnd);
    state = sq1Slash(sq1Turn(state, x, y));
    out.push(`(${x},${y})`, '/');
  }
  return out.join(' ');
}

/* ---------- รวมตาม event id ของ WCA (ตรงกับ PUZZLES ใน lib/data.mjs) ---------- */
const GENERATORS = {
  222: r => cubeScramble(2, r), 333: r => cubeScramble(3, r), 444: r => cubeScramble(4, r),
  555: r => cubeScramble(5, r), 666: r => cubeScramble(6, r), 777: r => cubeScramble(7, r),
  pyram: pyraminxScramble, minx: megaminxScramble, skewb: skewbScramble, sq1: square1Scramble, clock: clockScramble,
};
export const SCRAMBLE_EVENTS = Object.keys(GENERATORS);

export function generateScramble(event, rnd = defaultRandom) {
  const gen = GENERATORS[event];
  if (!gen) throw new Error(`ไม่รู้จัก event: ${event}`);
  return gen(rnd);
}
