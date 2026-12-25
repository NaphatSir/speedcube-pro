/* ตรวจสูตรทุกลูกด้วย KPuzzle ของ cubing.js (จำลองลูกจริง)
   หลักการ: apply สูตรลง solved state แล้วดู orbit ไหนขยับบ้าง ต้องตรงกับที่สูตรอ้างว่าทำ */
import { puzzles } from "cubing/puzzles";
import { Alg } from "cubing/alg";
import {
  PARITY_4X4, PYRAMINX_L3E, MEGAMINX_ALGS, BEGINNER_STEPS,
  SKEWB_CORNER_CASES, SKEWB_CENTER_ALGS, SQ1_ALGS, CLOCK_DEMO, BIG_CUBES,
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

// ทิศ "ตามเข็ม/ทวนเข็ม" บนชื่อเคส: ขอบ 3 ชิ้นสุดท้ายคือชิ้นรอบยอด U — สูตรตามเข็มต้องให้ผลบนขอบเหมือนหมุน U เป๊ะ
{
  const kp = await kpz("pyraminx");
  const edges = alg => JSON.stringify(kp.algToTransformation(new Alg(alg)).transformationData.EDGES);
  const [cw, ccw] = PYRAMINX_L3E;
  assert(cw.name.includes("ตามเข็ม") && edges(cw.alg) === edges("U"), `pyraminx "${cw.name}": ผลบนขอบ = หมุน U (ตามเข็ม)`);
  assert(ccw.name.includes("ทวนเข็ม") && edges(ccw.alg) === edges("U'"), `pyraminx "${ccw.name}": ผลบนขอบ = หมุน U' (ทวนเข็ม)`);
}

/* ---------- ลูกใหญ่ 5x5 / 6x6 / 7x7 ---------- */
// ตรวจจาก "หน้าตาที่เห็น" ไม่ใช่เลขชิ้น (ชิ้น center สีเดียวกันสลับกันเองได้โดยมองไม่ออก):
//  - center ของหน้าไหนเปลี่ยน = มีชิ้นจากหน้าอื่นเข้ามาอยู่
//  - ขอบ "เป็นแท่ง" = ชิ้นส่วนทั้งหมดของขอบนั้นอยู่ในรูปที่การหมุนหน้านอกล้วน ๆ พาไปได้ (24 แบบ: 12 ตำแหน่ง × 2 ด้าน)
async function reductionModel(puzzleId) {
  const kp = await kpz(puzzleId);
  const FACES = ["U", "D", "L", "R", "F", "B"];
  const orbits = kp.definition.orbits;
  const tf = alg => kp.algToTransformation(new Alg(alg)).transformationData;
  const movedBy = {};
  for (const o of orbits) movedBy[o.orbitName] = Array.from({ length: o.numPieces }, () => []);
  for (const f of FACES) {
    const d = tf(f);
    for (const o of orbits) d[o.orbitName].permutation.forEach((src, i) => { if (src !== i) movedBy[o.orbitName][i].push(f); });
  }
  const nOri = Object.fromEntries(orbits.map(o => [o.orbitName, o.numOrientations]));
  const centerOrbits = orbits.map(o => o.orbitName).filter(n => n.startsWith("CENTERS"));
  const edgeOrbits = orbits.map(o => o.orbitName).filter(n => n.startsWith("EDGES"));
  const loc = (orbit, i) => movedBy[orbit][i].slice().sort().join(""); // ตำแหน่งขอบ = สองหน้าที่หมุนแล้วมันขยับ เช่น "FU"
  const LOCS = [...new Set(edgeOrbits.flatMap(o => movedBy[o].map((_, i) => loc(o, i))))];
  // ลายเซ็นของขอบหนึ่งแท่ง: ชิ้นส่วนแต่ละชิ้น (ตามตำแหน่งบ้าน) ตอนนี้อยู่ช่องไหน หันด้านไหน
  const sigOf = (d, L) => edgeOrbits.flatMap(o => {
    const out = [];
    d[o].permutation.forEach((src, pos) => { if (loc(o, src) === L) out.push(`${o}:${src}@${pos}/${d[o].orientationDelta[pos] % nOri[o]}`); });
    return out;
  }).sort().join(" ");
  // เก็บรูปแบบ "แท่งครบ" ทั้ง 24 แบบของทุกขอบ ด้วยการเดินสุ่มหมุนเฉพาะหน้านอก
  const rigid = Object.fromEntries(LOCS.map(L => [L, new Set()]));
  let seed = 12345, cur = kp.identityTransformation();
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n; };
  for (let k = 0; k < 3000; k++) {
    for (const L of LOCS) rigid[L].add(sigOf(cur.transformationData, L));
    cur = cur.applyAlg(new Alg(FACES[rnd(6)]));
  }
  const home = Object.fromEntries(LOCS.map(L => [L, sigOf(kp.identityTransformation().transformationData, L)]));
  const effect = algStr => {
    const d = tf(algStr.replace(/[()]/g, " "));
    const centerFaces = new Set();
    let centerPieces = 0;
    for (const o of centerOrbits) d[o].permutation.forEach((src, pos) => {
      const here = movedBy[o][pos][0], from = movedBy[o][src][0];
      if (here === undefined ? src !== pos : here !== from) { centerFaces.add(here || "กลาง"); centerPieces++; }
    });
    const broken = [], flipped = [], displaced = [];
    for (const L of LOCS) {
      const s = sigOf(d, L);
      if (!rigid[L].has(s)) broken.push(L);
      else if (s !== home[L]) {
        const first = s.split(" ")[0];
        const nowAt = loc(first.split(":")[0], Number(first.split("@")[1].split("/")[0]));
        (nowAt === L ? flipped : displaced).push(L);
      }
    }
    const c = d.CORNERS;
    const corners = c.permutation.filter((src, i) => src !== i || c.orientationDelta[i] % 3).length;
    return { centerFaces: [...centerFaces].sort().join(","), centerPieces, broken: broken.sort().join(","),
      flipped: flipped.sort().join(","), displaced: displaced.sort().join(","), corners };
  };
  // ปีกที่ย้ายข้ามระหว่างขอบ FL กับ FR — บอกเป็น "ขอบ:ชั้น" (t2 = ชั้นที่ 2 นับจากบน, b2 = ชั้นที่ 2 นับจากล่าง)
  const layerTag = {};
  for (const [mv, tag] of [["2U", "t2"], ["3U", "t3"], ["2D", "b2"], ["3D", "b3"]]) {
    let d;
    try { d = tf(mv); } catch { continue; }
    for (const o of edgeOrbits) d[o].permutation.forEach((src, i) => { if (src !== i) layerTag[`${o}:${i}`] = tag; });
  }
  const slot = (o, i) => `${loc(o, i)}:${layerTag[`${o}:${i}`] || "กลาง"}`;
  const wingMoves = algStr => {
    const d = tf(algStr.replace(/[()]/g, " "));
    return edgeOrbits.flatMap(o => d[o].permutation.map((src, pos) =>
      (src !== pos && loc(o, src) !== loc(o, pos) && /^F[LR]$/.test(loc(o, src)) && /^F[LR]$/.test(loc(o, pos)) ? `${slot(o, src)}>${slot(o, pos)}` : null)).filter(Boolean)).sort().join(" ");
  };
  const complete = LOCS.length === 12 && LOCS.every(L => rigid[L].size === 24);
  return { effect, complete, wingMoves };
}
const show = e => `center:[${e.centerFaces}] ขอบแตก:[${e.broken}] พลิก:[${e.flipped}] ย้าย:[${e.displaced}] มุม:${e.corners}`;

// โมเดลต้องให้ผลตรงกับความรู้ที่ตรวจไว้แล้วบน 4x4 ก่อน (กันโมเดลเองผิด)
{
  const m = await reductionModel("4x4x4");
  const oll = m.effect(PARITY_4X4.oll), pll = m.effect(PARITY_4X4.pll);
  assert(m.complete && oll.centerFaces === "" && oll.broken === "" && oll.flipped === "FU",
    `โมเดล reduction (4x4): OLL parity = พลิกขอบ FU ทั้งแท่ง center ไม่เปลี่ยน  [${show(oll)}]`);
  assert(pll.centerFaces === "" && pll.broken === "" && pll.flipped === "" && pll.displaced === "BU,FU" && pll.corners === 0,
    `โมเดล reduction (4x4): PLL parity = สลับขอบ FU↔BU ทั้งแท่ง  [${show(pll)}]`);
}

for (const [slug, cube] of Object.entries(BIG_CUBES)) {
  const m = await reductionModel(cube.twisty);
  assert(m.complete, `${slug}: โมเดลเก็บรูปแบบขอบครบ 12 ตำแหน่ง × 24 แบบ`);
  const pure = e => e.centerFaces === "" && e.corners === 0 && e.displaced === "";
  // สลับแท่ง center: เปลี่ยนเฉพาะหน้า F กับ U — แท่งละ (n-2) ชิ้น ไปกลับสองหน้า ต่อหนึ่งชั้นที่ขยับ
  for (const [i, b] of cube.centerBars.entries()) {
    const e = m.effect(b.alg);
    assert(e.centerFaces === "F,U" && e.centerPieces === 2 * (cube.n - 2) * (i + 1),
      `${slug} center "${b.alg}": เปลี่ยนเฉพาะ center หน้า F กับ U (${e.centerPieces} ชิ้น)  [${show(e)}]`);
  }
  // จับคู่ขอบ: center ไม่พัง และการจับคู่เปลี่ยนเฉพาะขอบ FL กับ FR
  for (const p of cube.pairing) {
    const e = m.effect(p.alg);
    assert(e.centerFaces === "" && e.broken === "FL,FR", `${slug} pairing "${p.alg}": ไม่พัง center แตกเฉพาะ FL+FR  [${show(e)}]`);
    // ข้อความบนหน้าเว็บ: ปีก FL ชั้น k นับจากบน ↔ ปีก FR ชั้น k นับจากล่าง — และไม่มีปีกอื่นข้ามขอบ
    const want = p.layers.flatMap(k => [`FL:t${k}>FR:b${k}`, `FR:b${k}>FL:t${k}`]).sort().join(" ");
    assert(m.wingMoves(p.alg) === want, `${slug} pairing "${p.label}": สลับปีก FL(บน) ↔ FR(ล่าง) ตรงชั้น [${p.layers}]  [${m.wingMoves(p.alg)}]`);
  }
  // ท่าในวงเล็บเปล่า ๆ = พลิกขอบ FR ทั้งแท่งกลับหัว (หน้าเว็บบอกให้ใช้ตอนปีกอยู่ผิดฟาก) — center และขอบแท่งอื่นไม่แตก
  {
    const e = m.effect("R U R' F R' F' R");
    assert(e.centerFaces === "" && e.broken === "" && e.flipped === "FR", `${slug}: ท่า R U R' F R' F' R พลิกขอบ FR ทั้งแท่ง  [${show(e)}]`);
  }
  // ปีกกลับด้าน: ขอบ FU แตกอันเดียว ที่เหลือไม่ขยับเลย
  for (const f of cube.edgeFlips) {
    const e = m.effect(f.alg);
    assert(pure(e) && e.broken === "FU" && e.flipped === "", `${slug} "${f.label}": สลับปีกของขอบ FU เพียว ๆ  [${show(e)}]`);
  }
  if (cube.edgeFlips.length === 2) {
    const both = m.effect(`${cube.edgeFlips[0].alg} ${cube.edgeFlips[1].alg}`);
    // ลูกคู่: พลิกปีกครบทุกคู่ = ขอบกลับมาเป็นแท่ง (แต่พลิกทั้งแท่ง) · ลูกคี่: ยังแตกเพราะชิ้นกลางไม่ได้พลิกตาม
    assert(cube.even ? both.broken === "" && both.flipped === "FU" : both.broken === "FU",
      `${slug}: สูตรปีกคู่นอก/คู่ในเป็นคนละชั้นกันจริง  [${show(both)}]`);
  }
  assert(cube.even === (cube.n % 2 === 0) && Boolean(cube.ollParity) === cube.even && Boolean(cube.pllParity) === cube.even,
    `${slug}: มีสูตร OLL/PLL parity เฉพาะลูกคู่`);
  if (cube.even) {
    const o = m.effect(cube.ollParity), p = m.effect(cube.pllParity);
    assert(pure(o) && o.broken === "" && o.flipped === "FU", `${slug} OLL parity: พลิกขอบ FU ทั้งแท่งเพียว ๆ  [${show(o)}]`);
    assert(p.centerFaces === "" && p.corners === 0 && p.broken === "" && p.flipped === "" && p.displaced === "BU,FU",
      `${slug} PLL parity: สลับขอบ FU↔BU ทั้งแท่งเพียว ๆ  [${show(p)}]`);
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
  // ชื่อบนการ์ดต้องตรงผลจริง: A = มุม 0 (หน้า-ซ้าย) + 1 (หลัง-ขวา), B = มุม 3 (หน้า-ขวา) + 6 (หลัง-ซ้าย)
  // และ "กลับทิศ" = คู่เดิมแต่บิดสวนทางกันทั้งสองมุม
  {
    const twist = alg => { const d = kp.algToTransformation(new Alg(alg)).transformationData.CORNERS;
      return Object.fromEntries(d.orientationDelta.map((o, i) => [i, o % 3]).filter(([, o]) => o)); };
    const [a, aRev, b, bRev] = SKEWB_CORNER_CASES.map(c => twist(c.alg));
    const opposite = (x, y, i, j) => Object.keys(x).join() === `${i},${j}` && Object.keys(y).join() === `${i},${j}` &&
      (x[i] + y[i]) % 3 === 0 && (x[j] + y[j]) % 3 === 0;
    assert(opposite(a, aRev, 0, 1) && SKEWB_CORNER_CASES[0].name.includes("หน้า-ซ้าย + หลัง-ขวา"), "skewb คู่ทแยง A: มุมหน้า-ซ้าย+หลัง-ขวา และตัวกลับทิศบิดสวนทางจริง");
    assert(opposite(b, bRev, 3, 6) && SKEWB_CORNER_CASES[2].name.includes("หน้า-ขวา + หลัง-ซ้าย"), "skewb คู่ทแยง B: มุมหน้า-ขวา+หลัง-ซ้าย และตัวกลับทิศบิดสวนทางจริง");
    // ทิศการวน center: index 0=หน้า 1=ขวา 3=บน 5=หลัง (2=ล่าง/เหลือง, 4=ซ้าย) — ชิ้นจาก a ไป b = ตำแหน่ง b รับชิ้นจาก a
    const goes = alg => { const p = kp.algToTransformation(new Alg(alg)).transformationData.CENTERS.permutation;
      return p.map((src, pos) => (src !== pos ? `${src}>${pos}` : null)).filter(Boolean).sort().join(" "); };
    const [ccw, cw, vertical] = SKEWB_CENTER_ALGS;
    assert(ccw.name.includes("หน้า→ขวา→หลัง") && goes(ccw.alg) === "0>1 1>5 5>0", `skewb "${ccw.name}": ทิศตรงชื่อ  [${goes(ccw.alg)}]`);
    assert(cw.name.includes("หน้า→หลัง→ขวา") && goes(cw.alg) === "0>5 1>0 5>1", `skewb "${cw.name}": ทิศตรงชื่อ  [${goes(cw.alg)}]`);
    assert(vertical.name.includes("หน้า→หลัง→บน") && goes(vertical.alg) === "0>5 3>0 5>3", `skewb "${vertical.name}": ทิศตรงชื่อ  [${goes(vertical.alg)}]`);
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
  // slot 0-11 = ชั้นบน, 12-23 = ชั้นล่าง · มุมกินสอง slot ติดกัน (0-1, 3-4, 6-7, 9-10 / 13-14, 16-17, 19-20, 22-23) ขอบกิน slot เดียว
  const from = (name, slots) => slots.map(i => effects[name]?.pieces[i]).join(",");
  // cornersPosition: มุมบนคู่ติดกันสลับกัน (6-7 ↔ 9-10) + มุมล่างคู่ตรงข้ามสลับกัน (16-17 ↔ 22-23) — มุมอื่นไม่ขยับ
  assert(from("cornersPosition", [6, 7, 9, 10, 16, 17, 22, 23]) === "9,10,6,7,22,23,16,17" &&
    from("cornersPosition", [0, 1, 3, 4, 13, 14, 19, 20]) === "0,1,3,4,13,14,19,20",
    `square1 cornersPosition: สลับมุมบนคู่ติดกัน + มุมล่างคู่ตรงข้าม  [ขยับ: ${effects.cornersPosition?.moved}]`);
  // edgesSwapLayer: ขอบบน↔ล่าง 1 คู่ (8↔15) + ขอบบนอีกคู่สลับกันเอง (5↔11) — มุมไม่ขยับ
  assert(effects.edgesSwapLayer && effects.edgesSwapLayer.moved.join(",") === "5,8,11,15" && from("edgesSwapLayer", [8, 15, 5, 11]) === "15,8,11,5",
    `square1 edgesSwapLayer: สลับขอบข้ามชั้น 1 คู่ + ขอบบนอีกคู่  [ขยับ: ${effects.edgesSwapLayer?.moved}]`);
  // cornersSwapLayer: ชุด "มุม+ขอบ" (3 slot) ข้ามชั้นฝั่งละชุดพอดี และทรงลูกบาศก์ยังอยู่ (ชั้นกลางไม่บิด)
  {
    const e = effects.cornersSwapLayer;
    const topFromBottom = e ? [...Array(12).keys()].filter(i => e.pieces[i] >= 12) : [];
    const bottomFromTop = e ? [...Array(12).keys()].filter(i => e.pieces[12 + i] < 12) : [];
    assert(e && topFromBottom.length === 3 && bottomFromTop.length === 3 && e.eq.orientation.join(",") === "0,0",
      `square1 cornersSwapLayer: ชุดมุม+ขอบข้ามชั้นฝั่งละ 1 ชุด  [บนรับจากล่าง: ${topFromBottom} · ล่างรับจากบน: ${bottomFromTop.map(i => i + 12)}]`);
  }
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
