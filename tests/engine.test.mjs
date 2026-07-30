import { canonicalSolved, caseState, applyMove, tokenize, CUBE_FACES, ollDiagramSVG, pllDiagramSVG, f2lMiniState, begGoalState, normalizeOrient, simSolvedCube } from '../lib/cube.mjs';
import { OLL_CASES, OLL_FULL_CASES, PLL_CASES, OCLL_SHORTCUTS, F2L_CASES, F2L_ADV_CASES, F2L_FULL_CASES, F2L_XTRA_CASES, BEGINNER_STEPS, PBL_CASES, CFOP_DEMO } from '../lib/data.mjs';

let fails = 0;
const assert = (cond, msg) => { console.log((cond ? 'PASS' : 'FAIL') + ': ' + msg); if (!cond) fails++; };
const isSolved = st => CUBE_FACES.every(f => st[f].every(c => c === st[f][4]));

// กรอบมาตรฐาน
const s = canonicalSolved();
assert(s.U[4] === 'y' && s.D[4] === 'w' && s.F[4] === 'g' && s.R[4] === 'o' && s.L[4] === 'r', 'canonical: yellow up, white down, green front');

// ทุกสูตร 3x3 ตั้งเคสแล้วเล่นจบต้อง solved (OLL/PLL/OCLL) หรือ U เต็มเหลือง (OCLL)
for (const list of [OLL_CASES, PLL_CASES, OCLL_SHORTCUTS]) {
  for (const c of list) {
    const st = caseState(c.alg);
    tokenize(c.alg).forEach(t => applyMove(st, t));
    assert(isSolved(st), `${c.name}: setup + replay solves`);
  }
}

// OLL เต็ม 57: (1) เคสต้องไม่แตะสองชั้นล่าง = สูตรเป็น last-layer แท้ (จับ typo ได้เพราะสูตรพิมพ์ผิดแทบทั้งหมดจะพังชั้นล่าง)
//              (2) ทั้ง 57 เคสไม่ซ้ำกันแม้หมุน U (จับสูตรสลับเบอร์/ซ้ำ)
{
  const f2lIntact = st => st.D.every(c => c === st.D[4]) &&
    ['F', 'R', 'B', 'L'].every(f => [3, 4, 5, 6, 7, 8].every(i => st[f][i] === st[f][4]));
  const sigs = new Set();
  let ok = true, dup = false;
  for (const c of OLL_FULL_CASES) {
    const st = caseState(c.alg);
    if (!f2lIntact(st)) { console.log('  พังชั้นล่าง:', c.name, c.alg); ok = false; }
    // ลายเซ็นเคสแบบ canonical เหนือ AUF: เลือก string ที่น้อยสุดจาก 4 มุมหมุน
    const variants = [];
    for (const pre of ['', 'U', 'U2', "U'"]) {
      const v = caseState(c.alg);
      if (pre) applyMove(v, pre);
      variants.push(JSON.stringify(v.U) + JSON.stringify([v.F.slice(0, 3), v.R.slice(0, 3), v.B.slice(0, 3), v.L.slice(0, 3)]));
    }
    const sig = variants.sort()[0];
    if (sigs.has(sig)) { console.log('  เคสซ้ำ:', c.name); dup = true; }
    sigs.add(sig);
  }
  assert(ok, 'OLL 57: ทุกสูตรไม่แตะสองชั้นล่าง (last-layer แท้)');
  assert(!dup && sigs.size === OLL_FULL_CASES.length && OLL_FULL_CASES.length === 57,
    `OLL 57: ครบ ${OLL_FULL_CASES.length}/57 เคส ไม่ซ้ำกันแม้หมุน U`);
}

// F2L: เล่นจบต้อง solved
for (const c of [...F2L_CASES, ...F2L_ADV_CASES]) {
  const st = caseState(c.alg);
  tokenize(c.alg).forEach(t => applyMove(st, t));
  assert(isSolved(st), `F2L ${c.name}: solves`);
}

// CFOP demo ต่อกันทั้ง 4 เฟสจบ solved
{
  const full = CFOP_DEMO.map(p => p.alg).join(' ');
  const st = caseState(full);
  tokenize(full).forEach(t => applyMove(st, t));
  assert(isSolved(st), 'CFOP demo: full solve');
}

// Diagram builders คืน SVG
assert(ollDiagramSVG(OLL_CASES[3].alg).startsWith('<svg'), 'ollDiagramSVG renders');
assert(pllDiagramSVG(PLL_CASES[7].alg).includes('<line'), 'pllDiagramSVG has arrows');
assert(f2lMiniState(F2L_CASES[0].alg).U.every((c, i) => i === 4 || c !== 'y'), 'f2lMiniState grays yellow layer');
assert(begGoalState(2).D.every(c => c === 'w'), 'begGoalState: white cross bottom');
assert(begGoalState(5).U.every(c => c === 'y'), 'begGoalState: yellow top step5');

// 2x2 PBL: orientation ไม่พัง + ชนิดการสลับถูกต้อง (ดูเฉพาะมุม)
import { cubieStickers, stickerCoord } from '../lib/cube.mjs';
const cs = cubieStickers();
const cornerKeys = Object.keys(cs).filter(k => k.split(',').every(v => Math.abs(+v) === 1));
const expected = [['adj', 'solved'], ['diag', 'solved'], ['adj', 'adj'], ['diag', 'diag'], ['diag', 'adj']];
PBL_CASES.forEach((c, idx) => {
  const solved = canonicalSolved(), st = canonicalSolved();
  tokenize(c.alg).forEach(t => applyMove(st, t));
  const colorSet = (state, k) => cs[k].map(([f, i]) => state[f][i]).sort().join('');
  const home = {}; cornerKeys.forEach(k => home[colorSet(solved, k)] = k);
  const ori = ['U', 'D'].every(f => [0, 2, 6, 8].every(i => st[f][i] === solved[f][4]));
  const perm = y => {
    const mv = cornerKeys.filter(k => k.split(',')[1] == y && home[colorSet(st, k)] !== k);
    if (!mv.length) return 'solved';
    if (mv.length === 2) { const [a, b] = mv.map(k => k.split(',').map(Number)); return (a[0] !== b[0] && a[2] !== b[2]) ? 'diag' : 'adj'; }
    return 'cycle';
  };
  assert(ori && perm(1) === expected[idx][0] && perm(-1) === expected[idx][1], `2x2 PBL "${c.name}"`);
});

/* ---------- F2L Full 41 ---------- */
// (1) เคสแตะเฉพาะชั้นบน + สล็อต FR — Cross และสล็อตอีก 3 ต้องสมบูรณ์
// (2) ทำสูตรจากภาพเคสแล้วจบ solved จริง (เทียบหลัง normalize เฟรม — สูตรที่มี y/d จบแบบเฟรมหมุน)
// (3) 41 เคสไม่ซ้ำกันเลย mod AUF
{
  const solved = simSolvedCube();
  const eqState = (a, b) => CUBE_FACES.every(f => a[f].every((c, i) => c === b[f][i]));
  const ALLOWED = new Set(['F5', 'F8', 'R3', 'R6', 'D2']); // sticker ของขอบ FR + มุม DFR
  const sigs = new Map();
  let locOK = 0, repOK = 0, dup = false;
  for (const c of F2L_FULL_CASES) {
    const st = caseState(c.alg);
    let local = true;
    for (const f of ['F', 'R', 'B', 'L', 'D']) {
      for (let i = 0; i < 9; i++) {
        if (f !== 'D' && i < 3) continue; // แถวบนสุดของหน้าข้าง = ชั้น U
        if (ALLOWED.has(f + i)) continue;
        if (st[f][i] !== solved[f][i]) local = false;
      }
    }
    if (local) locOK++;
    const rep = caseState(c.alg);
    tokenize(c.alg).forEach(t => applyMove(rep, t));
    normalizeOrient(rep);
    if (eqState(rep, solved)) repOK++;
    // ลายเซ็นเคส = ตำแหน่ง+ทิศของมุม w-g-o กับขอบ g-o เท่านั้น (ชิ้น LL ที่ถูกดันมาคาสล็อตไม่ใช่ส่วนของเคส)
    const casePieces = st => Object.values(cubieStickers())
      .map(list => ({ list, colors: list.map(([f, i]) => st[f][i]).sort().join('') }))
      .filter(x => x.colors === 'gow' || x.colors === 'go')
      .map(x => x.list.map(([f, i]) => f + i + st[f][i]).sort().join(','))
      .sort().join(' | ');
    const variants = [];
    for (const pre of ['', 'U', 'U2', "U'"]) {
      const v = caseState(c.alg);
      if (pre) applyMove(v, pre);
      variants.push(casePieces(v));
    }
    const sig = variants.sort()[0];
    if (sigs.has(sig)) dup = `${c.name} ซ้ำกับ ${sigs.get(sig)}`;
    sigs.set(sig, c.name);
  }
  assert(locOK === F2L_FULL_CASES.length, `F2L 41: ทุกเคสแตะเฉพาะชั้นบน+สล็อต FR (${locOK}/${F2L_FULL_CASES.length})`);
  assert(repOK === F2L_FULL_CASES.length, `F2L 41: ทำสูตรจากเคสแล้วจบ solved จริง (${repOK}/${F2L_FULL_CASES.length})`);
  assert(!dup && F2L_FULL_CASES.length === 41, `F2L 41: ครบ ${F2L_FULL_CASES.length}/41 เคส ไม่ซ้ำกัน mod AUF${dup ? ' — ' + dup : ''}`);
}

/* ---------- F2L Advanced 36 + Expert 17 (JPerm Section 2-3) ---------- */
// เคสมีชิ้นคาผิดสล็อต: (1) replay จบ solved จริง (สูตรที่มี rotation จบแบบเฟรมหมุน — normalize ก่อนเทียบ)
// (2) footprint: แตะได้เฉพาะชั้น U + สล็อตไม่เกิน 2 ช่อง — Cross/center และสล็อตอื่นห้ามโดนเด็ดขาด
// (ไม่ assert ความไม่ซ้ำระหว่างเคสชุดนี้ — บางเคส JPerm ตั้งใจสอนสถานะเดียวกันจากสองมุมมอง)
{
  const solved = simSolvedCube();
  const eqState = (a, b) => CUBE_FACES.every(f => a[f].every((c, i) => c === b[f][i]));
  const SLOT_OF = {};
  for (const [s, list] of Object.entries({
    FR: ['F5', 'R3', 'F8', 'R6', 'D2'], FL: ['F3', 'L5', 'F6', 'L8', 'D0'],
    BL: ['B5', 'L3', 'B8', 'L6', 'D6'], BR: ['B3', 'R5', 'B6', 'R8', 'D8'],
  })) for (const p of list) SLOT_OF[p] = s;
  let footOK = 0, repOK = 0;
  for (const c of F2L_XTRA_CASES) {
    const st = caseState(c.alg);
    let clean = true;
    const touched = new Set();
    for (const f of ['F', 'R', 'B', 'L', 'D']) {
      for (let i = 0; i < 9; i++) {
        if (f !== 'D' && i < 3) continue;
        if (st[f][i] === solved[f][i]) continue;
        const slot = SLOT_OF[f + i];
        if (!slot) clean = false; else touched.add(slot);
      }
    }
    if (clean && touched.size <= 2) footOK++;
    const rep = caseState(c.alg);
    tokenize(c.alg).forEach(t => applyMove(rep, t));
    normalizeOrient(rep);
    if (eqState(rep, solved)) repOK++;
  }
  assert(footOK === F2L_XTRA_CASES.length && F2L_XTRA_CASES.length === 53,
    `F2L Advanced+Expert: footprint สะอาดครบ (${footOK}/53 — Cross/center ไม่โดน, ≤2 สล็อต)`);
  assert(repOK === F2L_XTRA_CASES.length, `F2L Advanced+Expert: ทำสูตรจากเคสแล้วจบ solved จริง (${repOK}/53)`);
}

console.log(fails === 0 ? '\nALL PASS' : `\n${fails} FAILURES`);
process.exit(fails ? 1 : 0);
