import { canonicalSolved, caseState, applyMove, tokenize, CUBE_FACES, ollDiagramSVG, pllDiagramSVG, f2lMiniState, begGoalState, normalizeOrient, simSolvedCube, netRotation, invertAlg, aufVariant, AUF_PRE } from '../lib/cube.mjs';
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

  // (4) ชื่อเคสตรงกับโครงสร้างการสลับจริง — จับสูตรถูกแต่ติดป้ายผิดตัว (เช่น T กับ F, V กับ Y)
  // ตำแหน่งบนหน้า U: มุม 0=BL 2=BR 6=FL 8=FR · ขอบ 1=B 3=L 5=R 7=F
  const cubies = cubieStickers(), ref = simSolvedCube();
  const pieceKey = (st, i) => cubies[stickerCoord('U', i).join(',')].filter(([f]) => f !== 'U').map(([f, j]) => st[f][j]).sort().join('');
  const homeOf = {};
  for (const i of [0, 1, 2, 3, 5, 6, 7, 8]) homeOf[pieceKey(ref, i)] = i;
  const cyclesOf = (st, idx) => {
    const to = {}, seen = new Set(), out = [];
    for (const i of idx) to[i] = homeOf[pieceKey(st, i)];
    for (const i of idx) {
      if (seen.has(i) || to[i] === i) continue;
      const c = [];
      for (let j = i; !seen.has(j); j = to[j]) { seen.add(j); c.push(j); }
      out.push(c);
    }
    return out;
  };
  const pairKey = (a, b) => [a, b].sort((x, y) => x - y).join(',');
  const EDGE_BETWEEN = { '0,2': 1, '2,8': 5, '6,8': 7, '0,6': 3 };   // มุมติดกัน → ขอบที่อยู่ระหว่างกลาง
  const CORNER_AT = { '1,5': 2, '5,7': 8, '3,7': 6, '1,3': 0 };      // ขอบติดกัน → มุมที่อยู่ตรงหัวมุม
  const shape = alg => {
    // เลือกมุมมอง (AUF) ที่ชิ้นขยับน้อยสุด — สูตรที่มี AUF ติดมาจะได้ไม่ถูกนับเป็นวนทั้งชั้น
    const moved = v => [0, 1, 2, 3, 5, 6, 7, 8].filter(i => homeOf[pieceKey(v, i)] !== i).length;
    const st = pllVariants(alg).sort((a, b) => moved(a) - moved(b))[0];
    const cc = cyclesOf(st, [0, 2, 6, 8]), ec = cyclesOf(st, [1, 3, 5, 7]);
    const cSwap = cc.length === 1 && cc[0].length === 2 ? pairKey(...cc[0]) : null;
    const eSwap = ec.length === 1 && ec[0].length === 2 ? pairKey(...ec[0]) : null;
    const c = !cc.length ? 'c0' : cc.length === 2 ? 'c22' : cc[0].length === 3 ? 'c3' : cSwap in EDGE_BETWEEN ? 'c2adj' : 'c2diag';
    const e = !ec.length ? 'e0' : ec.length === 2 ? (ec.every(x => pairKey(...x) in CORNER_AT) ? 'e22adj' : 'e22opp')
      : ec[0].length === 3 ? 'e3' : eSwap in CORNER_AT ? 'e2adj' : 'e2opp';
    let rel = '';
    if (c === 'c2adj' && eSwap) rel = ec[0].includes(EDGE_BETWEEN[cSwap]) ? '|ขอบกลางคู่มุมสลับด้วย' : '|ขอบกลางคู่มุมอยู่นิ่ง';
    if (c === 'c2diag' && e === 'e2adj') rel = cc[0].includes(CORNER_AT[eSwap]) ? '|ขอบล้อมมุมที่สลับ' : '|ขอบล้อมมุมที่นิ่ง';
    return `${c}|${e}${rel}`;
  };
  const EXPECT = {
    A: 'c3|e0', E: 'c22|e0', U: 'c0|e3', H: 'c0|e22opp', Z: 'c0|e22adj', G: 'c3|e3', N: 'c2diag|e2opp',
    T: 'c2adj|e2opp|ขอบกลางคู่มุมสลับด้วย', F: 'c2adj|e2opp|ขอบกลางคู่มุมอยู่นิ่ง',
    J: 'c2adj|e2adj|ขอบกลางคู่มุมสลับด้วย', R: 'c2adj|e2adj|ขอบกลางคู่มุมอยู่นิ่ง',
    V: 'c2diag|e2adj|ขอบล้อมมุมที่นิ่ง', Y: 'c2diag|e2adj|ขอบล้อมมุมที่สลับ',
  };
  let nameOK = 0;
  for (const c of PLL_CASES) {
    const got = shape(c.alg), want = EXPECT[c.name[0]];
    if (got === want) nameOK++; else console.log(`  ชื่อไม่ตรงโครงสร้าง: ${c.name} ได้ ${got} ควรเป็น ${want}`);
  }
  assert(nameOK === PLL_CASES.length, `PLL 21: ชื่อเคสตรงกับโครงสร้างการสลับจริง (${nameOK}/${PLL_CASES.length})`);

  // (5) คู่ a/b ที่นิยามว่าเป็น inverse ของกัน ต้องเป็นจริง (จับป้าย a/b สลับกันภายในคู่ไม่ได้ แต่จับสูตรผิดคู่ได้)
  const algOf = n => PLL_CASES.find(c => c.name === `${n}-Perm`).alg;
  const invOK = [['Aa', 'Ab'], ['Ua', 'Ub'], ['Ga', 'Gb'], ['Gc', 'Gd']]
    .filter(([a, b]) => pllSig(algOf(a)) === pllSig(invertAlg(algOf(b))));
  assert(invOK.length === 4, `PLL: คู่ inverse (Aa/Ab, Ua/Ub, Ga/Gb, Gc/Gd) ถูกต้อง (${invOK.length}/4)`);

  // โหมดฝึกสุ่มเคส: ภาพที่หมุนมุมมอง (aufVariant) ต้องยังเป็นเคสเดิม และ "หมุน AUF ที่บอก แล้วทำสูตร" ต้องแก้ได้จริง
  {
    const run = (st, alg) => { tokenize(alg).forEach(t => applyMove(st, t)); return st; };
    const llMask = st => [st.U, ...SIDES.map(f => st[f].slice(0, 3))].map(a => a.map(c => (c === st.U[4] ? 1 : 0)).join('')).join('|');
    let pllOK = 0, pllN = 0, ollOK = 0, ollN = 0;
    for (const k of [1, 2, 3]) {
      for (const c of PLL_CASES) {
        pllN++;
        const st = caseState(aufVariant(c.alg, k));
        // ยังเป็น PLL แท้ เคสเดิม (mod AUF) และไม่ใช่ภาพเดียวกับมุมมาตรฐานเว้นแต่เคสสมมาตร
        const same = f2lIntact(st) && uAllTop(st) && pllSig(aufVariant(c.alg, k)) === pllSig(c.alg);
        // ทำตามที่หน้าเว็บบอก: AUF ก่อน → สูตร → หมุนชั้นบนกลับเท่าที่หมุนไป ต้องจบ solved เป๊ะ
        // (เช็คแค่ "เสร็จ mod AUF" ไม่พอ: ภาพลูกศรจะเพี้ยนทั้งชั้นถ้า AUF ปิดท้ายผิดทิศ)
        const after = run(run(run(st, AUF_PRE[k]), c.alg), invertAlg(AUF_PRE[k]));
        normalizeOrient(after);
        const solvedExact = CUBE_FACES.every(f => after[f].every(x => x === after[f][4]));
        if (same && solvedExact) pllOK++; else console.log('  aufVariant PLL ผิด:', c.name, k);
      }
      for (const c of [...OLL_CASES, ...OLL_FULL_CASES]) {
        ollN++;
        const st = caseState(aufVariant(c.alg, k));
        // ลายเหลืองต้องเท่ากับเคสมาตรฐานที่หมุนชั้นบนกลับทาง AUF (ภาพหมุน ไม่ใช่เคสใหม่)
        const rotated = caseState(c.alg);
        for (let i = 0; i < k; i++) applyMove(rotated, "U'");
        const same = f2lIntact(st) && llMask(st) === llMask(rotated);
        const after = run(run(st, AUF_PRE[k]), c.alg);
        normalizeOrient(after);
        if (same && f2lIntact(after) && uAllTop(after)) ollOK++; else console.log('  aufVariant OLL ผิด:', c.name, k);
      }
    }
    assert(pllOK === pllN, `โหมดฝึก: PLL หมุนมุมมอง 3 แบบ ยังเป็นเคสเดิมและทำตาม AUF+สูตรแล้วจบ (${pllOK}/${pllN})`);
    assert(ollOK === ollN, `โหมดฝึก: OLL หมุนมุมมอง 3 แบบ ลายเหลืองหมุนตามและทำตาม AUF+สูตรแล้วหน้าบนเต็ม (${ollOK}/${ollN})`);
  }
}

/* ---------- Beginner 7 Steps: ข้อความบนการ์ดต้องเป็นจริงเมื่อทำตามทีละขั้น ---------- */
{
  const clone = st => { const c = {}; CUBE_FACES.forEach(f => c[f] = [...st[f]]); return c; };
  const run = (st, alg) => { tokenize(alg).forEach(t => applyMove(st, t)); return st; };
  const B = BEGINNER_STEPS;
  const turnUntil = (st, ok) => { for (let k = 0; k < 4 && !ok(st); k++) applyMove(st, 'U'); return ok(st); };

  // ขั้น 4: จุด → ตัว L → (ถือ L ซ้าย-หลัง) เส้น → (ถือแนวนอน) กากบาท
  {
    const eo = st => [1, 3, 5, 7].filter(i => st.U[i] === 'y').join('');
    const st = caseState(OLL_CASES[0].alg); // เคสจุด: ไม่มีขอบเหลืองเลย
    const isL = s => ['13', '15', '37', '57'].includes(eo(s));
    let ok = eo(st) === '';
    run(st, B[3].alg); ok = ok && isL(st);
    ok = ok && turnUntil(st, s => eo(s) === '13');   // ตัว L ชี้มุมซ้าย-หลัง
    run(st, B[3].alg); ok = ok && ['17', '35'].includes(eo(st));
    ok = ok && turnUntil(st, s => eo(s) === '35');   // เส้นแนวนอน
    run(st, B[3].alg); ok = ok && eo(st) === '1357';
    assert(ok, 'Beginner ขั้น 4: จุด → ตัว L → เส้น → กากบาท ตามวิธีถือที่เขียนไว้');
  }

  // ขั้น 5: วน Sune ตามกติกาการถือ — ทุกเคส ทุกทางเลือกที่กติกาอนุญาต ต้องจบภายใน 4 รอบ
  {
    const cornersUp = st => [0, 2, 6, 8].filter(i => st.U[i] === 'y');
    const worst = (st, depth) => {
      if (cornersUp(st).length === 4) return 0;
      if (depth > 6) return 99;
      let w = -1;
      for (const p of AUF) {
        const v = clone(st);
        if (p) applyMove(v, p);
        const up = cornersUp(v);
        // เสร็จ 1 มุม: มุมนั้นอยู่ซ้าย-หน้า · เสร็จ 0/2 มุม: มุมซ้าย-หน้ามีเหลืองหันเข้าหาตัว
        if (!(up.length === 1 ? up[0] === 6 : v.F[0] === 'y')) continue;
        run(v, B[4].alg);
        w = Math.max(w, 1 + worst(v, depth + 1));
      }
      return w < 0 ? 99 : w; // ไม่มีวิธีถือที่เข้ากติกา = ข้อความพาคนอ่านไปต่อไม่ได้
    };
    const rounds = OLL_CASES.filter(c => c.cat === 'Corners').map(c => worst(caseState(c.alg), 0));
    assert(rounds.length === 7 && Math.max(...rounds) <= 4, `Beginner ขั้น 5: วน Sune ไม่เกิน 4 รอบทุกเคส  [${rounds}]`);
  }

  // ขั้น 6: Headlights ไว้ซ้ายแล้ว Jb = มุมครบ · ไม่มี Headlights ทำจากมุมไหนก็ได้ = เกิด Headlights 1 ด้านเสมอ
  {
    const jb = B[5].alg, heads = st => SIDES.filter(f => st[f][0] === st[f][2]).length;
    const key = st => JSON.stringify(SIDES.map(f => [st[f][0], st[f][2]]));
    const seen = new Map([[key(simSolvedCube()), simSolvedCube()]]), queue = [...seen.values()];
    while (queue.length) {
      const s = queue.pop();
      for (const m of ['U', jb]) { const v = run(clone(s), m); if (!seen.has(key(v))) { seen.set(key(v), v); queue.push(v); } }
    }
    let ok = seen.size === 24;
    for (const s of seen.values()) {
      const h = heads(s);
      if (h === 1) { const v = clone(s); ok = ok && turnUntil(v, x => x.L[0] === x.L[2]) && heads(run(v, jb)) === 4; }
      else if (h === 0) ok = ok && AUF.every(p => { const v = clone(s); if (p) applyMove(v, p); return heads(run(v, jb)) === 1; });
      else ok = ok && h === 4; // มุมออกได้แค่ 3 แบบ: Headlights 4 ด้าน / 1 ด้าน / ไม่มีเลย
    }
    assert(ok, `Beginner ขั้น 6: Jb-Perm ครอบคลุมตำแหน่งมุมทั้ง ${seen.size} แบบตามที่เขียนไว้`);
  }

  // ขั้น 7: หันขอบที่เสร็จไปด้านหลัง ทำ U-Perm 1-2 รอบจบ · ไม่มีขอบเสร็จ ทำ 1 รอบจากมุมไหนก็ได้ = เกิดขอบเสร็จ 1 ด้าน
  {
    const ua = B[6].alg;
    const cornersHome = st => SIDES.every(f => st[f][0] === st[f][4] && st[f][2] === st[f][4]);
    const edgesDone = st => SIDES.filter(f => st[f][1] === st[f][4]);
    const key = st => JSON.stringify(SIDES.map(f => st[f].slice(0, 3)));
    const seen = new Map([[key(simSolvedCube()), simSolvedCube()]]), queue = [...seen.values()];
    while (queue.length) {
      const s = queue.pop();
      for (const m of ['U', ua]) { const v = run(clone(s), m); if (!seen.has(key(v))) { seen.set(key(v), v); queue.push(v); } }
    }
    // หมุนทั้งลูกให้หน้า f ไปอยู่ด้านหลัง แล้วทำสูตร แล้วหมุนลูกกลับ (y: ขวา→หน้า, y': ขวา→หลัง)
    const HOLD = { B: ['', ''], R: ["y'", 'y'], F: ['y2', 'y2'], L: ['y', "y'"] };
    const withBack = (st, f) => run(st, [HOLD[f][0], ua, HOLD[f][1]].filter(Boolean).join(' '));
    const rounds = new Set();
    let ok = true, states = 0;
    for (const s of seen.values()) {
      if (!cornersHome(s)) continue;
      states++;
      const done = edgesDone(s);
      if (done.length === 1) {
        const v = clone(s);
        let r = 0;
        while (edgesDone(v).length !== 4 && r < 3) { withBack(v, done[0]); r++; }
        rounds.add(edgesDone(v).length === 4 ? r : 99);
      } else if (done.length === 0) {
        ok = ok && SIDES.every(f => edgesDone(withBack(clone(s), f)).length === 1);
      } else ok = ok && done.length === 4;
    }
    assert(ok && states === 12 && [...rounds].sort().join(',') === '1,2',
      `Beginner ขั้น 7: U-Perm จบใน 1-2 รอบเมื่อหันขอบเสร็จไปหลัง และสร้างขอบเสร็จได้เสมอ  [รอบที่ใช้: ${[...rounds].sort()}]`);
  }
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
