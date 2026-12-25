/* ตรวจเครื่องมือฝึก (หน้า Timer): ตัวสุ่ม scramble ทุกลูกกับ KPuzzle ของ cubing.js + สถิติเวลา */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { puzzles } from "cubing/puzzles";
import { Alg } from "cubing/alg";
import { vendorCubing } from "../scripts/vendor-cubing.mjs";
import { PUZZLES } from "../lib/data.mjs";
import {
  generateScramble, SCRAMBLE_EVENTS, cubeScramble, square1Scramble,
  sq1Turn, sq1Slash, sq1CanSlash, SQ1_SLASH_SWAP, SQ1_CUTS,
} from "../lib/scramble.mjs";
import { DNF, truncateMs, effectiveMs, formatMs, formatSolve, averageOf, currentAverage, bestAverage, sessionStats } from "../lib/timer.mjs";

let fails = 0;
const assert = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + ": " + msg); if (!cond) fails++; };

// ตัวสุ่มแบบ seed — ผลเทสต์ซ้ำได้ทุกรอบ
function seeded(seed) {
  let s = seed >>> 0;
  return n => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return Math.floor((s / 0x100000000) * n); };
}
const N = 100;

/* ---------- ทุก event ในเมนูต้องมีตัวสุ่ม และ scramble ต้องหมุนได้จริงบนลูกนั้น ---------- */
assert(PUZZLES.every(p => SCRAMBLE_EVENTS.includes(p.event)) && SCRAMBLE_EVENTS.length === PUZZLES.length,
  `ตัวสุ่มครบทุกลูกในเมนู (${SCRAMBLE_EVENTS.length}/${PUZZLES.length})`);

for (const p of PUZZLES) {
  const kp = await puzzles[p.twisty].kpuzzle();
  const solved = kp.defaultPattern();
  const rnd = seeded(2026 + p.event.length * 97 + p.event.charCodeAt(0));
  const seen = new Set();
  let parsed = 0, scrambled = 0, err = "";
  for (let i = 0; i < N; i++) {
    const scr = generateScramble(p.event, rnd);
    seen.add(scr);
    try {
      const after = solved.applyAlg(new Alg(scr));
      parsed++;
      if (!after.isIdentical(solved)) scrambled++;
    } catch (e) { err ||= `${scr} → ${e.message}`; }
  }
  assert(parsed === N && scrambled === N, `${p.label}: scramble ${N} ชุด หมุนได้จริงและลูกไม่ค้าง solved (${parsed}/${N})${err ? "  " + err.slice(0, 120) : ""}`);
  assert(seen.size === N, `${p.label}: scramble ไม่ซ้ำกันเลยใน ${N} ชุด (${seen.size})`);
}

/* ---------- NxN: ความยาวตามมาตรฐาน, ไม่มีท่าหักล้างกันเอง, ใช้ชั้นลึกครบ ---------- */
{
  const LENGTH = { 2: 10, 3: 22, 4: 44, 5: 60, 6: 80, 7: 100 };
  const AXIS = { U: 0, D: 0, R: 1, L: 1, F: 2, B: 2 };
  for (const n of [2, 3, 4, 5, 6, 7]) {
    const rnd = seeded(7000 + n);
    let ok = true;
    const layersUsed = new Set();
    for (let i = 0; i < N; i++) {
      const moves = cubeScramble(n, rnd).split(" ");
      if (moves.length !== LENGTH[n]) ok = false;
      let axis = -1, used = new Set();
      for (const mv of moves) {
        const layer = mv.replace(/['2]$/, ""), face = layer.match(/[UDRLFB]/)[0];
        layersUsed.add(layer);
        if (AXIS[face] !== axis) { axis = AXIS[face]; used = new Set(); }
        if (used.has(layer)) ok = false; // ชั้นเดิมซ้ำในแกนเดียวกัน = รวมท่าได้ / หักล้างกัน
        used.add(layer);
      }
    }
    // จำนวนชั้นที่ต้องโผล่: 2x2 = 3 (U R F) · ลูกคี่ = 6 หน้า × ครึ่งลูก · ลูกคู่ = ฝั่ง D/L/B ลึกน้อยกว่าหนึ่งชั้น
    const half = Math.floor(n / 2), expect = n === 2 ? 3 : n % 2 ? 6 * half : 3 * (2 * half - 1);
    assert(ok && layersUsed.size === expect, `${n}x${n}: ยาว ${LENGTH[n]} ท่า ไม่มีชั้นซ้ำในแกนเดียวกัน ใช้ครบ ${expect} ชั้น (${layersUsed.size})`);
  }
}

/* ---------- Square-1: ตารางจำลองทรงต้องตรง KPuzzle และ slash ทุกครั้งต้องถูกกติกา ---------- */
{
  const kp = await puzzles.square1.kpuzzle();
  const perm = alg => kp.algToTransformation(new Alg(alg)).transformationData.WEDGES.permutation;
  const id = Array.from({ length: 24 }, (_, i) => i);
  const same = (a, b) => a.join() === [...b].join();
  assert(same(sq1Turn(id, 1, 0), perm("(1,0)")) && same(sq1Turn(id, 0, 1), perm("(0,1)")) &&
    same(sq1Turn(id, -2, 5), perm("(-2,5)")) && same(sq1Slash(id), perm("/")),
    "square1: ตารางการเลื่อน/สลับของตัวจำลองตรงกับ KPuzzle");
  // solved: ชั้นบนเริ่มด้วยมุม (ช่อง 0-1) ชั้นล่างเริ่มด้วยขอบ (ช่อง 12) — (1,0) จึงยังตัดได้ (สูตรส่วนใหญ่ขึ้นต้นแบบนี้)
  // แต่ (2,0) รอยตัดไปอยู่กลางมุม 9-10 และ (0,1) ไปอยู่กลางมุม 22-23
  assert(SQ1_SLASH_SWAP.length === 6 && SQ1_CUTS.length === 4 && sq1CanSlash(id) && sq1CanSlash(sq1Turn(id, 1, 0)) &&
    !sq1CanSlash(sq1Turn(id, 2, 0)) && !sq1CanSlash(sq1Turn(id, 0, 1)) && sq1CanSlash(sq1Turn(id, 0, -1)),
    "square1: solved และ (1,0) ตัดได้ · (2,0) กับ (0,1) ตัดไม่ได้ (ผ่ามุม)");
  // เดินตาม scramble ด้วย KPattern จริง: ก่อน slash ทุกครั้ง รอยตัดต้องไม่อยู่กลางมุม (คู่ครึ่งมุมมี id ติดกันตามตาราง)
  const HALVES = new Set(["0,1", "3,4", "6,7", "9,10", "13,14", "16,17", "19,20", "22,23"]);
  const rnd = seeded(31337);
  let legal = 0, slashes = 0;
  for (let i = 0; i < N; i++) {
    let pat = kp.defaultPattern(), ok = true;
    for (const t of square1Scramble(rnd).match(/\(-?\d+,-?\d+\)|\//g)) {
      if (t === "/") {
        slashes++;
        const w = pat.patternData.WEDGES.pieces;
        if (SQ1_CUTS.some(([a, b]) => HALVES.has(`${w[a]},${w[b]}`))) ok = false;
      }
      pat = pat.applyAlg(new Alg(t));
    }
    if (ok) legal++;
  }
  assert(legal === N && slashes === N * 14, `square1: slash ถูกกติกาทุกจังหวะ (${legal}/${N} ชุด, ${slashes} slash)`);
}

/* ---------- scramble มาตรฐาน WCA: ชุดไฟล์ cubing.js ที่คัดลอกไปเสิร์ฟเอง ต้องโหลดได้และสุ่มได้จริงทุกลูก ----------
   เบราว์เซอร์โหลดไฟล์ชุดนี้ตรง ๆ (ไม่ผ่าน bundler) — เทสต์ทำแบบเดียวกันด้วย import จาก path ของไฟล์
   ถ้า cubing.js รุ่นใหม่เพิ่ม import ที่สคริปต์ไม่รู้จัก หรือย้ายไฟล์ worker จะพังตรงนี้ก่อนขึ้นเว็บ */
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sc-vendor-"));
  let built = null, error = "";
  try { built = vendorCubing(dir); } catch (e) { error = e.message; }
  assert(built && built.files.includes("scramble/index.js") && built.files.includes("chunks/search-worker-entry.js"),
    `vendor cubing.js: คัดลอกครบ มีทั้งตัวสุ่มและไฟล์ worker (${built?.files.length ?? 0} ไฟล์)${error ? "  " + error : ""}`);
  if (built) {
    // ต้องไม่เหลือ import ชื่อแพ็กเกจเปล่า ๆ — เบราว์เซอร์ (โดยเฉพาะใน worker) หาไม่เจอ
    const bare = [];
    const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
    for (const f of walk(dir).filter(f => f.endsWith(".js"))) {
      const code = fs.readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
      for (const m of code.matchAll(/(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)"([^"\n]+)"/g)) if (!m[1].startsWith(".")) bare.push(`${path.basename(f)}: ${m[1]}`);
    }
    assert(bare.length === 0, `vendor cubing.js: ไม่เหลือ import ที่เบราว์เซอร์หาไม่เจอ${bare.length ? "  " + bare.slice(0, 3).join(", ") : ""}`);

    let ok = 0;
    const failed = [];
    try {
      const { randomScrambleForEvent } = await import(pathToFileURL(path.join(dir, "scramble/index.js")).href);
      const { setSearchDebug } = await import(pathToFileURL(path.join(dir, "search/index.js")).href);
      setSearchDebug({ logPerf: false });
      for (const p of PUZZLES) {
        try {
          const scr = (await randomScrambleForEvent(p.event)).toString();
          const kp = await puzzles[p.twisty].kpuzzle();
          if (kp.defaultPattern().applyAlg(new Alg(scr)).isIdentical(kp.defaultPattern())) throw new Error("ลูกยัง solved");
          ok++;
        } catch (e) { failed.push(`${p.label}: ${e.message}`); }
      }
    } catch (e) { failed.push(`โหลดโมดูลไม่ได้: ${e.message}`); }
    assert(ok === PUZZLES.length, `vendor cubing.js: สุ่ม scramble มาตรฐาน WCA ผ่าน worker ได้ครบทุกลูก (${ok}/${PUZZLES.length})${failed.length ? "  " + failed.join(" | ").slice(0, 200) : ""}`);
  }
  fs.rmSync(dir, { recursive: true, force: true });
}

/* ---------- สถิติเวลา ---------- */
{
  const S = (ms, penalty = null) => ({ ms, penalty });
  assert(truncateMs(12349.9) === 12340 && truncateMs(999) === 990, "timer: ตัดเศษเหลือ 1/100 วินาที (ไม่ปัดขึ้น)");
  assert(formatMs(12340) === "12.34" && formatMs(990) === "0.99" && formatMs(65430) === "1:05.43" && formatMs(600000) === "10:00.00" &&
    formatMs(DNF) === "DNF" && formatMs(null) === "—", "timer: รูปแบบเวลา ss.cc / m:ss.cc / DNF / —");
  assert(effectiveMs(S(10000, "+2")) === 12000 && effectiveMs(S(10000, "DNF")) === DNF && effectiveMs(S(10000)) === 10000,
    "timer: +2 บวกสองวินาที, DNF = แย่สุด");
  assert(formatSolve(S(10000, "+2")) === "12.00+" && formatSolve(S(10000, "DNF")) === "DNF (10.00)" && formatSolve(S(10000)) === "10.00",
    "timer: แสดงผลครั้งที่มีโทษ");
  // ao5: ตัดดีสุด (8) กับแย่สุด (20) → (10+11+12)/3 = 11
  assert(averageOf([10000, 8000, 20000, 11000, 12000]) === 11000, "timer: ao5 ตัดดีสุด/แย่สุดแล้วเฉลี่ย 3 ครั้งกลาง");
  assert(averageOf([10000, 8000, DNF, 11000, 12000]) === 11000, "timer: ao5 มี DNF ครั้งเดียว = ถูกตัดทิ้งเป็นแย่สุด");
  assert(averageOf([10000, DNF, DNF, 11000, 12000]) === DNF, "timer: ao5 มี DNF สองครั้ง = DNF");
  assert(averageOf([10010, 10020, 10020, 5000, 30000]) === 10010, "timer: ค่าเฉลี่ยตัดเศษ ไม่ปัด (10016.67 → 10.01)");
  {
    const t12 = [15, 11, 12, 13, 14, 10, 16, 17, 18, 19, 20, 99].map(x => x * 1000); // ตัด 10 กับ 99 → เฉลี่ย 11..20 = 15.5
    assert(averageOf(t12) === 15500, "timer: ao12 ตัดฝั่งละ 1 ครั้ง");
    const t100 = Array.from({ length: 100 }, (_, i) => (i + 1) * 1000); // ตัดฝั่งละ 5 → เฉลี่ย 6..95 = 50.5
    assert(averageOf(t100) === 50500, "timer: ao100 ตัดฝั่งละ 5 ครั้ง (5%)");
  }
  const solves = [20, 18, 16, 14, 12, 10, 30].map(x => S(x * 1000));
  assert(currentAverage(solves.slice(0, 4), 5) === null, "timer: ยังไม่ครบ 5 ครั้ง ไม่มี ao5");
  // 5 ครั้งล่าสุด: 16 14 12 10 30 → ตัด 10, 30 → 14
  assert(currentAverage(solves, 5) === 14000, "timer: ao5 ปัจจุบันใช้ 5 ครั้งล่าสุด");
  // หน้าต่างที่ดีสุด: 18 16 14 12 10 → 14 · 16 14 12 10 30 → 14 · 20 18 16 14 12 → 16
  assert(bestAverage(solves, 5) === 14000 && bestAverage(solves, 12) === null, "timer: best ao5 ไล่ทุกหน้าต่าง");
  const st = sessionStats([S(10000), S(9000, "+2"), S(5000, "DNF"), S(12000)]);
  assert(st.count === 4 && st.solved === 3 && st.best === 10000 && st.worst === 12000 && st.mean === 11000 && st.ao5 === null,
    "timer: สรุปเซสชัน — best/mean ไม่นับ DNF และคิด +2 แล้ว");
  const empty = sessionStats([]);
  assert(empty.count === 0 && empty.best === null && empty.mean === null, "timer: เซสชันว่างไม่พัง");
}

console.log(fails === 0 ? "\nALL PASS" : `\n${fails} FAILURES`);
process.exit(fails ? 1 : 0);
