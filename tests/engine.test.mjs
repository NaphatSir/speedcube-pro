import { canonicalSolved, caseState, applyMove, tokenize, CUBE_FACES, ollDiagramSVG, pllDiagramSVG, f2lMiniState, begGoalState, normalizeOrient, simSolvedCube, netRotation, invertAlg } from '../lib/cube.mjs';
import { OLL_CASES, OLL_FULL_CASES, PLL_CASES, OCLL_SHORTCUTS, F2L_CASES, F2L_ADV_CASES, F2L_FULL_CASES, F2L_XTRA_CASES, BEGINNER_STEPS, PBL_CASES, CFOP_DEMO } from '../lib/data.mjs';

let fails = 0;
const assert = (cond, msg) => { console.log((cond ? 'PASS' : 'FAIL') + ': ' + msg); if (!cond) fails++; };
const isSolved = st => CUBE_FACES.every(f => st[f].every(c => c === st[f][4]));

// กรอบมาตรฐาน
const s = canonicalSolved();
assert(s.U[4] === 'y' && s.D[4] === 'w' && s.F[4] === 'g' && s.R[4] === 'o' && s.L[4] === 'r', 'canonical: yellow up, white down, green front');

/* หมายเหตุสำคัญ: caseState(alg) = inverse ของ alg บนลูก solved — "ตั้งเคสแล้วเล่นสูตรกลับ" จึงจบ solved เสมอ
   ไม่ว่าสูตรจะพิมพ์ผิดแค่ไหน (ตรวจอะไรไม่ได้เลย) การตรวจสูตรข้างล่างจึงดู "คุณสมบัติของสภาพเคส" แทน:
   เคสต้องพังเฉพาะส่วนที่สูตรอ้างว่าแก้ — สูตรพิมพ์ผิดแทบทั้งหมดจะทิ้งรอยไว้นอกบริเวณนั้น */
const SIDES = ['F', 'R', 'B', 'L'];
const AUF = ['', 'U', 'U2', "U'"];
const f2lIntact = st => st.D.every(c => c === st.D[4]) &&
  SIDES.every(f => [3, 4, 5, 6, 7, 8].every(i => st[f][i] === st[f][4]));
const crossIntact = st => [1, 3, 5, 7].every(i => st.D[i] === st.D[4]) && SIDES.every(f => st[f][7] === st[f][4]);
const uAllTop = st => st.U.every(c => c === st.U[4]);
const uCrossDone = st => [1, 3, 5, 7].every(i => st.U[i] === st.U[4]);

// ลายเซ็น orientation ของชั้นบน (เหลือง/ไม่เหลือง รวมสติกเกอร์ข้าง) แบบ canonical เหนือ AUF
const oriSig = alg => AUF.map(pre => {
  const v = caseState(alg);
  if (pre) applyMove(v, pre);
  const y = a => a.map(c => (c === 'y' ? 1 : 0)).join('');
  return [y(v.U), ...SIDES.map(f => y(v[f].slice(0, 3)))].join('|');
}).sort()[0];

// footprint ของเคส F2L: sticker ชั้นล่าง 2 ชั้นที่ต่างจาก solved ต้องอยู่ในสล็อตเท่านั้น (Cross/center ห้ามโดน)
const SLOT_OF = {};
for (const [s, list] of Object.entries({
  FR: ['F5', 'R3', 'F8', 'R6', 'D2'], FL: ['F3', 'L5', 'F6', 'L8', 'D0'],
  BL: ['B5', 'L3', 'B8', 'L6', 'D6'], BR: ['B3', 'R5', 'B6', 'R8', 'D8'],
})) for (const p of list) SLOT_OF[p] = s;
function slotFootprint(st) {
  const solved = simSolvedCube();
  let clean = true;
  const touched = new Set();
  for (const f of ['F', 'R', 'B', 'L', 'D']) {
    for (let i = 0; i < 9; i++) {
      if (f !== 'D' && i < 3) continue; // แถวบนสุดของหน้าข้าง = ชั้น U
      if (st[f][i] === solved[f][i]) continue;
      const slot = SLOT_OF[f + i];
      if (!slot) clean = false; else touched.add(slot);
    }
  }
  return { clean, touched };
}

/* ---------- PLL 21 ---------- */
// (1) เคสเป็น permutation ของชั้นบนเพียว ๆ: สองชั้นล่างครบ + หน้าบนเหลืองเต็ม
// (2) 21 เคสไม่ซ้ำกันและไม่มีเคสไหนเป็น "ไม่ทำอะไร" — เทียบแบบ mod AUF ทั้งก่อนและหลังสูตร
// (3) หมวดตรงผลจริง: Corners Only ขอบต้องอยู่ครบ / Edges Only มุมต้องอยู่ครบ
{
  // สภาพเคสของ U^a alg U^b ครบ 16 แบบ (rotation สุทธิของสูตรต้องมาก่อน AUF — AUF ทำในเฟรมปลายทาง)
  const pllVariants = alg => {
    const nu = netRotation(alg), out = [];
    for (const pre of AUF) for (const post of AUF) {
      const st = simSolvedCube();
      if (nu) tokenize(nu).forEach(t => applyMove(st, t));
      if (pre) applyMove(st, pre);
      tokenize(invertAlg(alg)).forEach(t => applyMove(st, t));
      if (post) applyMove(st, post);
      out.push(st);
    }
    return out;
  };
  const stSig = st => JSON.stringify([st.U, ...SIDES.map(f => st[f].slice(0, 3))]);
  const pllSig = alg => pllVariants(alg).map(stSig).sort()[0];
  const edgesHome = st => SIDES.every(f => st[f][1] === st[f][4]);
  const cornersHome = st => SIDES.every(f => st[f][0] === st[f][4] && st[f][2] === st[f][4]);
  const sigs = new Map([[pllSig(''), '(ไม่ทำอะไร)']]);
  let pure = 0, catOK = 0, dup = false;
  for (const c of PLL_CASES) {
    const st = caseState(c.alg);
    if (f2lIntact(st) && uAllTop(st)) pure++; else console.log('  ไม่ใช่ PLL แท้:', c.name, c.alg);
    const vs = pllVariants(c.alg);
    const ok = c.cat === 'Corners Only' ? vs.some(v => edgesHome(v) && !cornersHome(v))
      : c.cat === 'Edges Only' ? vs.some(v => cornersHome(v) && !edgesHome(v))
      : vs.every(v => !edgesHome(v) && !cornersHome(v)); // หมวดที่เหลือสลับทั้งมุมและขอบ
    if (ok) catOK++; else console.log('  หมวดไม่ตรงผลจริง:', c.name, c.cat);
    const sig = pllSig(c.alg);
    if (sigs.has(sig)) { console.log(`  เคสซ้ำ: ${c.name} = ${sigs.get(sig)}`); dup = true; }
    sigs.set(sig, c.name);
  }
  assert(pure === PLL_CASES.length, `PLL 21: ทุกสูตรสลับเฉพาะชั้นบน ไม่พลิกชิ้น ไม่แตะสองชั้นล่าง (${pure}/${PLL_CASES.length})`);
  assert(!dup && PLL_CASES.length === 21, `PLL 21: ครบ ${PLL_CASES.length}/21 เคส ไม่ซ้ำกันและไม่มีเคสว่าง mod AUF`);
  assert(catOK === PLL_CASES.length, `PLL 21: หมวด (มุมล้วน/ขอบล้วน/สลับทั้งคู่) ตรงผลจริง (${catOK}/${PLL_CASES.length})`);
}

/* ---------- 2-Look OLL 10 + ทางลัด OCLL 7 ---------- */
// 2-Look: last-layer แท้, เป็นเคสที่มีอยู่ในชุด 57 จริง และ 10 เคสไม่ซ้ำกัน · หมวด Corners ต้องเป็นเคสที่กากบาทเสร็จแล้ว
// ทางลัด OCLL: ชื่อบนการ์ดต้องตรงกับเคสชื่อเดียวกันของ 2-Look (เทียบสภาพจริง — จับชื่อสลับกันได้)
{
  const fullSigs = new Set(OLL_FULL_CASES.map(c => oriSig(c.alg)));
  const twoLook = new Map();
  let ok = 0;
  for (const c of OLL_CASES) {
    const st = caseState(c.alg), sig = oriSig(c.alg);
    const good = f2lIntact(st) && !uAllTop(st) && fullSigs.has(sig) && !twoLook.has(sig) &&
      (c.cat === 'Corners' ? uCrossDone(st) : !uCrossDone(st));
    if (good) ok++; else console.log('  2-Look ผิดคุณสมบัติ:', c.name, c.alg);
    twoLook.set(sig, c.name);
  }
  assert(ok === OLL_CASES.length && OLL_CASES.length === 10, `2-Look OLL: last-layer แท้ อยู่ในชุด 57 ไม่ซ้ำกัน (${ok}/10)`);

  const key = name => name.split(/[\s(]/)[0].replace(/-Shape$/, ''); // 'U (Headlights)' กับ 'U-Shape (Headlights)' → 'U'
  let named = 0;
  for (const c of OCLL_SHORTCUTS) {
    const st = caseState(c.alg), match = twoLook.get(oriSig(c.alg));
    const good = f2lIntact(st) && uCrossDone(st) && match !== undefined && key(match) === key(c.name);
    if (good) named++; else console.log(`  ทางลัด "${c.name}" จริง ๆ คือเคส: ${match}`);
  }
  assert(named === OCLL_SHORTCUTS.length && OCLL_SHORTCUTS.length === 7, `ทางลัด OCLL: ชื่อตรงกับเคสจริงครบ (${named}/7)`);
}

// OLL เต็ม 57: (1) เคสต้องไม่แตะสองชั้นล่าง = สูตรเป็น last-layer แท้ (จับ typo ได้เพราะสูตรพิมพ์ผิดแทบทั้งหมดจะพังชั้นล่าง)
//              (2) ทั้ง 57 เคสไม่ซ้ำกันแม้หมุน U (จับสูตรสลับเบอร์/ซ้ำ)
{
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

// F2L ชุดเริ่มต้น 5 + ขั้นสูง 6: เคสต้องพังแค่ชั้นบน + สล็อตเดียวพอดี (Cross/center และสล็อตอื่นสมบูรณ์)
for (const c of [...F2L_CASES, ...F2L_ADV_CASES]) {
  const { clean, touched } = slotFootprint(caseState(c.alg));
  assert(clean && touched.size === 1, `F2L ${c.name}: เคสแตะเฉพาะชั้นบน + สล็อตเดียว [${[...touched]}]`);
}

// CFOP demo: ตรวจทีละเฟส — ก่อนเฟสยังไม่เสร็จ หลังเฟสต้องเสร็จตามที่ป้ายบอก (เฟสสุดท้ายจบ solved)
{
  const full = CFOP_DEMO.map(p => p.alg).join(' ');
  const st = caseState(full);
  const DONE = { CROSS: crossIntact, F2L: s => f2lIntact(s), OLL: s => f2lIntact(s) && uAllTop(s), PLL: isSolved };
  for (const p of CFOP_DEMO) {
    const before = DONE[p.label](st);
    tokenize(p.alg).forEach(t => applyMove(st, t));
    assert(!before && DONE[p.label](st), `CFOP demo: เฟส ${p.label} ทำงานจริง (ก่อนยังไม่เสร็จ → หลังเสร็จ)`);
  }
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
//     — นี่คือตัวตรวจสูตรจริง: เคส = สภาพที่สูตรแก้ได้ ถ้ามันพังแค่บริเวณนี้ สูตรก็เก็บคู่นี้ได้จริงโดยไม่พังส่วนอื่น
// (2) round-trip ของเอนจิน: ตั้งเคสแล้วเล่นกลับต้องจบเฟรมมาตรฐานหลัง normalize (สูตรที่มี y/d จบแบบเฟรมหมุน)
//     — ตรวจ netRotation/normalizeOrient เท่านั้น ไม่ได้ตรวจตัวสูตร (เล่นกลับจาก inverse จบ solved เสมออยู่แล้ว)
// (3) 41 เคสไม่ซ้ำกันเลย mod AUF
{
  const solved = simSolvedCube();
  const eqState = (a, b) => CUBE_FACES.every(f => a[f].every((c, i) => c === b[f][i]));
  const ALLOWED = new Set(['F5', 'F8', 'R3', 'R6', 'D2']); // sticker ของขอบ FR + มุม DFR
  // ลายเซ็นเคส = ตำแหน่ง+ทิศของมุม w-g-o กับขอบ g-o เท่านั้น (ชิ้น LL ที่ถูกดันมาคาสล็อตไม่ใช่ส่วนของเคส)
  const casePieces = st => Object.values(cubieStickers())
    .map(list => ({ list, colors: list.map(([f, i]) => st[f][i]).sort().join('') }))
    .filter(x => x.colors === 'gow' || x.colors === 'go')
    .map(x => x.list.map(([f, i]) => f + i + st[f][i]).sort().join(','))
    .sort().join(' | ');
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
  assert(repOK === F2L_FULL_CASES.length, `F2L 41: เอนจิน round-trip — สูตรที่มี rotation จบเฟรมมาตรฐานหลัง normalize (${repOK}/${F2L_FULL_CASES.length})`);
  assert(!dup && F2L_FULL_CASES.length === 41, `F2L 41: ครบ ${F2L_FULL_CASES.length}/41 เคส ไม่ซ้ำกัน mod AUF${dup ? ' — ' + dup : ''}`);
}

/* ---------- F2L Advanced 36 + Expert 17 (JPerm Section 2-3) ---------- */
// เคสมีชิ้นคาผิดสล็อต: (1) footprint (ตัวตรวจสูตรจริง): แตะได้เฉพาะชั้น U + สล็อต 1-2 ช่อง — Cross/center และสล็อตอื่นห้ามโดนเด็ดขาด
// (2) round-trip ของเอนจิน (สูตรที่มี rotation จบแบบเฟรมหมุน — normalize ก่อนเทียบ) ไม่ได้ตรวจตัวสูตร
// (ไม่ assert ความไม่ซ้ำระหว่างเคสชุดนี้ — บางเคส JPerm ตั้งใจสอนสถานะเดียวกันจากสองมุมมอง)
{
  const solved = simSolvedCube();
  const eqState = (a, b) => CUBE_FACES.every(f => a[f].every((c, i) => c === b[f][i]));
  let footOK = 0, repOK = 0;
  for (const c of F2L_XTRA_CASES) {
    const { clean, touched } = slotFootprint(caseState(c.alg));
    if (clean && touched.size >= 1 && touched.size <= 2) footOK++;
    else console.log('  footprint ไม่สะอาด:', c.name, c.alg, [...touched]);
    const rep = caseState(c.alg);
    tokenize(c.alg).forEach(t => applyMove(rep, t));
    normalizeOrient(rep);
    if (eqState(rep, solved)) repOK++;
  }
  assert(footOK === F2L_XTRA_CASES.length && F2L_XTRA_CASES.length === 53,
    `F2L Advanced+Expert: footprint สะอาดครบ (${footOK}/53 — Cross/center ไม่โดน, ≤2 สล็อต)`);
  assert(repOK === F2L_XTRA_CASES.length, `F2L Advanced+Expert: เอนจิน round-trip — จบเฟรมมาตรฐานหลัง normalize (${repOK}/53)`);
}

console.log(fails === 0 ? '\nALL PASS' : `\n${fails} FAILURES`);
process.exit(fails ? 1 : 0);
