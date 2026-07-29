/* ตรวจสูตรทุกลูกด้วย KPuzzle ของ cubing.js (จำลองลูกจริง)
   หลักการ: apply สูตรลง solved state แล้วดู orbit ไหนขยับบ้าง ต้องตรงกับที่สูตรอ้างว่าทำ */
import { puzzles } from "cubing/puzzles";
import { Alg } from "cubing/alg";
import { PARITY_4X4, PYRAMINX_L3E, MEGAMINX_ALGS, BEGINNER_STEPS } from "../lib/data.mjs";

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
  // S2L insert (= สูตรขั้น 3 ของ 3x3): local + ไม่บิด center
  for (const [name, alg] of [["insertLeft", M.insertLeft], ["insertRight", M.insertRight]]) {
    const d = await analyze("megaminx", alg);
    assert(d.CENTERS.oriChanged === 0 && d.EDGES.permMoved <= 5 && d.CORNERS.permMoved <= 5,
      `megaminx ${name}: insert เฉพาะจุด ไม่บิด center  [${fmt(d)}]`);
  }
}

console.log(fails === 0 ? "\nALL PASS" : `\n${fails} FAILURES`);
process.exit(fails ? 1 : 0);
