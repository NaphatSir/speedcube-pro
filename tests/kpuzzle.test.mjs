/* ตรวจสูตรทุกลูกด้วย KPuzzle ของ cubing.js (จำลองลูกจริง)
   หลักการ: apply สูตรลง solved state แล้วดู orbit ไหนขยับบ้าง ต้องตรงกับที่สูตรอ้างว่าทำ */
import { puzzles } from "cubing/puzzles";
import { Alg } from "cubing/alg";
import {
  PARITY_4X4, PYRAMINX_L3E, MEGAMINX_ALGS, BEGINNER_STEPS,
  SKEWB_CORNER_CASES, SKEWB_CENTER_ALGS, SQ1_ALGS, CLOCK_DEMO,
} from "../lib/data.mjs";

let fails = 0;
const assert = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + ": " + msg); if (!cond) fails++; };

const kpCache = {};
async function kpz(id) { return (kpCache[id] ||= await puzzles[id].kpuzzle()); }

async function analyze(puzzleId, algStr) {
  const kp = await kpz(puzzleId);
  const solved = kp.defaultPattern();
  const after = solved.applyAlg(new Alg(algStr));
  const diffs = {};
  for (const o of kp.definition.orbits) {
    const a = solved.patternData[o.orbitName], b = after.patternData[o.orbitName];
    let permMoved = 0, oriChanged = 0;
    const moved = [];
    for (let i = 0; i < o.numPieces; i++) {
      const p = a.pieces[i] !== b.pieces[i];
      const r = (a.orientation[i] % o.numOrientations) !== (b.orientation[i] % o.numOrientations);
      if (p) permMoved++; else if (r) oriChanged++;
      if (p || r) moved.push(i);
    }
    diffs[o.orbitName] = { permMoved, oriChanged, moved };
  }
  return diffs;
}

// ตำแหน่งชิ้นของเลเยอร์หนึ่ง = ชิ้นที่ขยับเมื่อหมุนหน้านั้น
async function layerPositions(puzzleId, move) {
  const kp = await kpz(puzzleId);
  const solved = kp.defaultPattern();
  const after = solved.applyAlg(new Alg(move));
  const sets = {};
  for (const o of kp.definition.orbits) {
    const a = solved.patternData[o.orbitName], b = after.patternData[o.orbitName];
    sets[o.orbitName] = new Set([...Array(o.numPieces).keys()].filter(i => a.pieces[i] !== b.pieces[i]));
  }
  return sets;
}

const confined = (diffs, layer) =>
  Object.entries(diffs).every(([orbit, d]) => d.moved.every(i => layer[orbit].has(i)));
const untouches = (diffs, layer) =>
  Object.entries(diffs).every(([orbit, d]) => d.moved.every(i => !layer[orbit].has(i)));
const fmt = d => Object.entries(d).map(([k, v]) => `${k}:${v.permMoved}p/${v.oriChanged}o`).join(" ");

/* ---------- 3x3 Beginner (ขั้นที่ property ตรวจได้) ---------- */
{
  const dLayer = await layerPositions("3x3x3", "D");
  // ขั้น 3: สูตรใส่ขอบชั้นกลาง ต้องไม่แตะชั้นล่าง (Cross)
  for (const [name, alg] of [["ใส่ขวา", "U R U' R' U' F' U F"], ["ใส่ซ้าย (กระจก)", "U' L' U L U F U' F'"]]) {
    const d = await analyze("3x3x3", alg);
    assert(untouches(d, dLayer), `3x3 ขั้น 3 ${name}: ไม่แตะชั้น Cross ล่าง  [${fmt(d)}]`);
  }
  // ขั้น 6: Jb-Perm สลับมุมชั้นบนอย่างเดียว ไม่แตะชั้นล่าง
  const jb = await analyze("3x3x3", BEGINNER_STEPS[5].alg);
  assert(untouches(jb, dLayer) && jb.CORNERS.permMoved === 2, `3x3 ขั้น 6 Jb-Perm: สลับมุมคู่บนชั้นบน  [${fmt(jb)}]`);
  // ขั้น 7: U-Perm วนขอบ 3 ชิ้นเพียว ๆ
  const up = await analyze("3x3x3", BEGINNER_STEPS[6].alg);
  assert(up.EDGES.permMoved === 3 && up.EDGES.oriChanged === 0 && up.CORNERS.permMoved === 0 && up.CORNERS.oriChanged === 0,
    `3x3 ขั้น 7 U-Perm: วนขอบ 3 ชิ้นเพียว ๆ  [${fmt(up)}]`);
}

/* ---------- Pyraminx L3E ---------- */
for (const c of PYRAMINX_L3E) {
  const d = await analyze("pyraminx", c.alg);
  const others = Object.entries(d).filter(([k]) => k !== "EDGES");
  const othersClean = others.every(([, v]) => v.permMoved === 0 && v.oriChanged === 0);
  if (c.name.startsWith("วน")) {
    assert(d.EDGES.permMoved === 3 && othersClean, `pyraminx "${c.name}" = วนขอบ 3 ชิ้นเท่านั้น  [${fmt(d)}]`);
  } else {
    assert(d.EDGES.permMoved === 0 && d.EDGES.oriChanged === 2 && othersClean, `pyraminx "${c.name}" = พลิก 2 ขอบเท่านั้น  [${fmt(d)}]`);
  }
}

/* ---------- 4x4 ---------- */
{
  const uLayer = await layerPositions("4x4x4", "U");
  // OLL parity: กระทบเฉพาะชั้นบน (สูตรมาตรฐานสลับชิ้นบนชั้นบนด้วย — ใช้ตอนชั้นบนยังไม่เสร็จ จึงถูกต้อง)
  const oll = await analyze("4x4x4", PARITY_4X4.oll);
  assert(confined(oll, uLayer), `4x4 OLL parity: กระทบเฉพาะชั้นบน  [${fmt(oll)}]`);
  // PLL parity: สลับ wings ของขอบ 2 คู่เพียว ๆ — มุมห้ามขยับ
  const pll = await analyze("4x4x4", PARITY_4X4.pll);
  assert(pll.CORNERS.permMoved === 0 && pll.CORNERS.oriChanged === 0 && pll.EDGES.permMoved === 4,
    `4x4 PLL parity: สลับ wings 4 ชิ้นเพียว ๆ มุมไม่ขยับ  [${fmt(pll)}]`);
  // จับคู่ขอบแบบ sandwich: center ต้องไม่ขยับแม้แต่ชิ้นเดียว
  const pair = await analyze("4x4x4", PARITY_4X4.pairing.replace(/[()]/g, " "));
  assert(pair.CENTERS.permMoved === 0 && pair.CENTERS.oriChanged === 0,
    `4x4 edge pairing sandwich: ไม่พัง center  [${fmt(pair)}]`);
}

/* ---------- Megaminx ---------- */
{
  const M = MEGAMINX_ALGS;
  // EO: แตะเฉพาะชิ้นชั้นบน + ไม่บิดหน้า center ค้าง
  for (const [name, alg] of [["eoAdjacent", M.eoAdjacent], ["eoLine", M.eoLine]]) {
    const d = await analyze("megaminx", alg);
    assert(d.CENTERS.oriChanged === 0 && d.EDGES.permMoved + d.EDGES.oriChanged <= 5 && d.CORNERS.permMoved <= 5,
      `megaminx ${name}: ชั้นบนเท่านั้น ไม่บิด center  [${fmt(d)}]`);
  }
  // EP: วนขอบ 3 ชิ้น ไม่บิด center (มุมสลับได้ — ขั้นถัดไปจัดมุม)
  for (const [name, alg] of [["epCW", M.epCW], ["epCCW", M.epCCW]]) {
    const d = await analyze("megaminx", alg);
    assert(d.EDGES.permMoved === 3 && d.EDGES.oriChanged === 0 && d.CENTERS.oriChanged === 0,
      `megaminx ${name}: วนขอบ 3 ชิ้น ไม่บิด center  [${fmt(d)}]`);
  }
  // CP: วนมุม 3 ชิ้นเพียว ๆ — ขอบที่จัดแล้วห้ามขยับ
  for (const [name, alg] of [["cpCW", M.cpCW], ["cpCCW", M.cpCCW]]) {
    const d = await analyze("megaminx", alg);
    assert(d.CORNERS.permMoved === 3 && d.EDGES.permMoved === 0 && d.EDGES.oriChanged === 0 && d.CENTERS.oriChanged === 0,
      `megaminx ${name}: วนมุม 3 ชิ้นเพียว ๆ  [${fmt(d)}]`);
  }
  // คำอธิบายบนหน้าเว็บ: "วนอีกทาง" ต้องเป็น inverse แท้ของสูตรหลัก และชิ้นที่บอกว่า "อยู่นิ่ง" ต้องนิ่งจริง
  {
    const kp = await kpz("megaminx");
    const solved = kp.defaultPattern();
    const same = alg => JSON.stringify(solved.applyAlg(new Alg(alg)).patternData) === JSON.stringify(solved.patternData);
    assert(same(`${M.epCW} ${M.epCCW}`), "megaminx epCCW: เป็น inverse ของ epCW จริง (วนขอบชุดเดิมกลับทาง)");
    assert(same(`${M.cpCW} ${M.cpCCW}`), "megaminx cpCCW: เป็น inverse ของ cpCW จริง (วนมุมชุดเดิมกลับทาง)");
    const [uL, fL, lL, rL] = await Promise.all(["U", "F", "L", "R"].map(m => layerPositions("megaminx", m)));
    const ep = await analyze("megaminx", M.epCW);
    const frontLeftEdges = [...uL.EDGES].filter(i => fL.EDGES.has(i) || lL.EDGES.has(i));
    assert(frontLeftEdges.length === 2 && frontLeftEdges.every(i => !ep.EDGES.moved.includes(i)),
      `megaminx epCW: ขอบบนฝั่งหน้า+ซ้ายอยู่นิ่ง  [ขยับ: ${ep.EDGES.moved}]`);
    const cp = await analyze("megaminx", M.cpCW);
    const rightCorners = [...uL.CORNERS].filter(i => rL.CORNERS.has(i));
    assert(rightCorners.length === 2 && rightCorners.every(i => !cp.CORNERS.moved.includes(i)),
      `megaminx cpCW: มุมบนหน้า-ขวา+ขวาอยู่นิ่ง  [ขยับ: ${cp.CORNERS.moved}]`);

    // CO: ต้องมีผลจริง (กัน commutator ของสองหน้าที่ไม่ติดกัน = ไม่ทำอะไรเลย), แตะชั้นบนแค่มุมขวา-หน้าตัวเดียว,
    // 2 รอบ = มุมนั้นบิดอยู่กับที่, 6 รอบ = กลับ solved
    const co1 = await analyze("megaminx", M.co);
    const topTouched = Object.entries(co1).flatMap(([orbit, d]) => d.moved.filter(i => uL[orbit].has(i)).map(i => `${orbit}:${i}`));
    const target = [...uL.CORNERS].filter(i => fL.CORNERS.has(i) && rL.CORNERS.has(i))[0];
    assert(topTouched.length === 1 && topTouched[0] === `CORNERS:${target}`,
      `megaminx co: แตะชั้นบนเฉพาะมุมขวา-หน้า  [ชั้นบนที่ขยับ: ${topTouched}]`);
    const co2 = solved.applyAlg(new Alg(`(${M.co})2`)).patternData.CORNERS;
    assert(co2.pieces[target] === target && co2.orientation[target] % 3 !== 0, "megaminx co: 2 รอบ = บิดมุมขวา-หน้าอยู่กับที่");
    assert(!same(M.co) && same(`(${M.co})6`), "megaminx co: มีผลจริง และครบ 6 รอบกลับ solved");
  }
  // S2L insert (= สูตรขั้น 3 ของ 3x3): local + ไม่บิด center
  for (const [name, alg] of [["insertLeft", M.insertLeft], ["insertRight", M.insertRight]]) {
    const d = await analyze("megaminx", alg);
    assert(d.CENTERS.oriChanged === 0 && d.EDGES.permMoved <= 5 && d.CORNERS.permMoved <= 5,
      `megaminx ${name}: insert เฉพาะจุด ไม่บิด center  [${fmt(d)}]`);
  }
}

/* ---------- Skewb ---------- */
// วิธีของเรา: หน้าเหลือง (center index 2 + มุม 2,4,5,7) คว่ำล่าง — ทุกสูตรห้ามแตะหน้าเหลือง
{
  const kp = await kpz("skewb");
  const solved = kp.defaultPattern();
  const YELLOW_CORNERS = [2, 4, 5, 7];
  const DIAG_PAIRS = ["0,1", "3,6"]; // คู่ทแยงของหน้าบน (0=FL 1=BR 3=FR 6=BL)
  for (const c of SKEWB_CORNER_CASES) {
    const d = await analyze("skewb", c.alg);
    const twistedPair = d.CORNERS.moved.sort((a, b) => a - b).join(",");
    const yellowSafe = YELLOW_CORNERS.every(i => !d.CORNERS.moved.includes(i)) && !d.CENTERS.moved.includes(2);
    assert(d.CORNERS.permMoved === 0 && DIAG_PAIRS.includes(twistedPair) && yellowSafe,
      `skewb "${c.name}": บิดคู่ทแยง [${twistedPair}] เท่านั้น หน้าเหลืองคงเดิม  [${fmt(d)}]`);
  }
  for (const c of SKEWB_CENTER_ALGS) {
    const d = await analyze("skewb", c.alg);
    assert(d.CORNERS.permMoved === 0 && d.CORNERS.oriChanged === 0 && d.CENTERS.permMoved === 3 && !d.CENTERS.moved.includes(2),
      `skewb "${c.name}": 3-cycle centers เพียว ๆ มุมทั้ง 8 ไม่ขยับ  [${fmt(d)}]`);
  }
  // สูตรวนข้างสองตัวต้องเป็น inverse กันจริง (ทำต่อกัน = เหมือนไม่ทำอะไร)
  const both = solved.applyAlg(new Alg(`${SKEWB_CENTER_ALGS[0].alg} ${SKEWB_CENTER_ALGS[1].alg}`));
  assert(JSON.stringify(both.patternData) === JSON.stringify(solved.patternData),
    "skewb: สูตรวนข้างตามเข็ม/ทวนเข็ม เป็น inverse ของกันจริง");
}

/* ---------- Square-1 ---------- */
// เช็คสองชั้น: (1) slash ทุกจังหวะถูกกติกา (ไม่ตัดผ่ามุม) (2) effect ตรงคำอธิบายบนหน้าเว็บ
{
  const kp = await kpz("square1");
  const solved = kp.defaultPattern();
  // คู่ครึ่งมุม (piece id เรียงตามวงแหวน) + รอยต่อที่ slash ตัด
  const CORNER_PAIRS = new Set(["0,1", "3,4", "6,7", "9,10", "13,14", "16,17", "19,20", "22,23"]);
  const BOUNDARIES = [[5, 6], [11, 0], [17, 18], [23, 12]];
  function slashCheck(algStr) {
    const tokens = algStr.match(/\(\s*-?\d+\s*,\s*-?\d+\s*\)|\//g);
    let pat = solved;
    for (const t of tokens) {
      if (t === "/") {
        const p = pat.patternData.WEDGES.pieces;
        for (const [a, b] of BOUNDARIES) if (CORNER_PAIRS.has(`${p[a]},${p[b]}`)) return false;
        pat = pat.applyAlg(new Alg("/"));
      } else {
        const [x, y] = t.replace(/[()\s]/g, "").split(",").map(Number);
        if (x) pat = pat.applyAlg(new Alg(`(${x},0)`));
        if (y) pat = pat.applyAlg(new Alg(`(0,${y})`));
      }
    }
    return pat;
  }
  const effects = {};
  for (const [name, alg] of Object.entries(SQ1_ALGS)) {
    const pat = slashCheck(alg);
    assert(pat !== false, `square1 ${name}: slash ทุกจังหวะถูกกติกา ไม่ตัดผ่ามุม`);
    if (pat) {
      const p = pat.patternData.WEDGES.pieces;
      effects[name] = { moved: [...Array(24).keys()].filter(i => p[i] !== i), pieces: p, eq: pat.patternData.EQUATOR };
    }
  }
  // parity: สลับขอบบนคู่ตรงข้าม (slot 5,11) ล้วน ๆ
  assert(effects.parity && effects.parity.moved.join(",") === "5,11",
    `square1 parity: สลับขอบบน 2 ตัวตรงข้ามเท่านั้น  [ขยับ: ${effects.parity?.moved}]`);
  // edgesPermute: สลับขอบบนคู่ (5,8) + ขอบล่างคู่ (15,18) พร้อมกัน
  assert(effects.edgesPermute && effects.edgesPermute.moved.join(",") === "5,8,15,18",
    `square1 edgesPermute: สลับขอบบนคู่+ล่างคู่  [ขยับ: ${effects.edgesPermute?.moved}]`);
  // middleFix: ชั้นบนหมุน 180° (slot 0-11 เลื่อน 6) + ชั้นกลางพลิก — ชั้นล่างห้ามขยับ
  const mf = effects.middleFix;
  const topRotated = mf && [...Array(12).keys()].every(i => mf.pieces[i] === (i + 6) % 12);
  const bottomStill = mf && [...Array(12).keys()].every(i => mf.pieces[12 + i] === 12 + i);
  assert(topRotated && bottomStill && mf.eq.orientation.join(",") !== "0,0",
    "square1 middleFix: พลิกชั้นกลาง + ชั้นบนหมุน 180° ชั้นล่างนิ่ง");
}

/* ---------- Clock ---------- */
// พิสูจน์วิธีทั้งกระบวนการ: solver ตามขั้นบนหน้าเว็บ ต้องแก้ scramble สุ่มได้ 100%
{
  const kp = await kpz("clock");
  const solved = kp.defaultPattern();
  const turn = (name, k) => { k = ((k % 12) + 12) % 12; if (!k) return ""; return k <= 6 ? `${name}${k}+` : `${name}${12 - k}-`; };
  function solveMethod(pat) {
    const moves = [];
    const apply = m => { if (m) { pat = pat.applyAlg(new Alg(m)); moves.push(m); } };
    const v = () => pat.patternData.DIALS.orientation.map(x => ((x % 12) + 12) % 12);
    for (let side = 0; side < 2; side++) {
      let s = v(); apply(turn("UL", s[5] - s[4]));
      s = v(); apply(turn("UR", s[7] - s[4]));
      s = v(); apply(turn("DR", s[3] - s[4]));
      s = v(); apply(turn("D", s[1] - s[4]));
      s = v(); apply(turn("ALL", 0 - s[4]));
      if (side === 0) apply("y2");
    }
    // มุม: ULw = สามหมุดขึ้น (มุม DR นิ่ง) ฯลฯ — ชื่อ dial ที่หมุน ไม่ใช่มุมที่นิ่ง
    const W = { 8: "ULw", 6: "URw", 2: "DLw", 0: "DRw" };
    for (const c of [0, 2, 6, 8]) {
      const s = v(); if (!s[c]) continue;
      apply(turn(W[c], s[c]));
      const s2 = v(); apply(turn("ALL", 0 - s2[4]));
    }
    return v().every(x => x === 0);
  }
  let rngState = 424242;
  const rnd = n => { rngState = (rngState * 1103515245 + 12345) & 0x7fffffff; return rngState % n; };
  const SCR = ["UR", "DR", "DL", "UL", "U", "R", "D", "L", "ALL"];
  let ok = 0;
  const N = 200; // ตรงกับตัวเลขที่หน้าเว็บ/คอมเมนต์ใน data.mjs อ้าง (พิสูจน์กับ 200 scramble)
  for (let t = 0; t < N; t++) {
    const scramble = [
      ...SCR.map(m => turn(m, rnd(12))), "y2", ...SCR.map(m => turn(m, rnd(12))),
    ].filter(Boolean).join(" ");
    if (solveMethod(solved.applyAlg(new Alg(scramble)))) ok++;
  }
  assert(ok === N, `clock: วิธี cross→cross→มุม แก้ scramble สุ่มสำเร็จ ${ok}/${N}`);
  // ตัวอย่างบนหน้าเว็บ: scramble + solution ต้องจบที่ solved จริง
  const demo = solved.applyAlg(new Alg(`${CLOCK_DEMO.scramble} ${CLOCK_DEMO.solution}`));
  const demoSolved = demo.patternData.DIALS.orientation.every(x => ((x % 12) + 12) % 12 === 0);
  assert(demoSolved, "clock: ตัวอย่างเดโม่ scramble+solution จบที่ solved");
}

console.log(fails === 0 ? "\nALL PASS" : `\n${fails} FAILURES`);
process.exit(fails ? 1 : 0);
