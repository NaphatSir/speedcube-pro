/* ============================================================
   สถิติของหน้า Timer (pure — ไม่มี DOM/React) ตรวจใน tests/tools.test.mjs
   solve = { id, ms, penalty: null | '+2' | 'DNF', scramble, at }
   เวลาเก็บเป็นมิลลิวินาทีที่ตัดเศษเหลือ 1/100 วินาทีแล้ว (ตามกติกา WCA: ตัดทิ้ง ไม่ปัด)
============================================================ */
export const DNF = Infinity;

export const truncateMs = ms => Math.floor(ms / 10) * 10;

// เวลาที่ใช้คิดสถิติ: +2 บวกสองวินาที, DNF = แย่ที่สุดเสมอ
export const effectiveMs = s => (s.penalty === 'DNF' ? DNF : s.ms + (s.penalty === '+2' ? 2000 : 0));

export function formatMs(ms) {
  if (ms === null || ms === undefined) return '—';
  if (ms === DNF) return 'DNF';
  const cs = Math.floor(ms / 10), m = Math.floor(cs / 6000), s = Math.floor(cs / 100) % 60, c = cs % 100;
  const cc = String(c).padStart(2, '0');
  return m ? `${m}:${String(s).padStart(2, '0')}.${cc}` : `${s}.${cc}`;
}

export function formatSolve(s) {
  if (s.penalty === 'DNF') return `DNF (${formatMs(s.ms)})`;
  return formatMs(effectiveMs(s)) + (s.penalty === '+2' ? '+' : '');
}

/* average of N แบบ WCA: ตัดดีสุดและแย่สุดออกฝั่งละ 5% (ปัดขึ้น — ao5 และ ao12 ตัดฝั่งละ 1) แล้วเฉลี่ยที่เหลือ
   DNF นับเป็นแย่สุด ถ้า DNF เกินจำนวนที่ตัดทิ้งได้ ทั้ง average เป็น DNF · คืน null ถ้ายังไม่ครบ N ครั้ง */
export function averageOf(times) {
  const n = times.length;
  if (n < 3) return null;
  const trim = Math.ceil(n * 0.05);
  const kept = [...times].sort((a, b) => a - b).slice(trim, n - trim);
  if (kept.some(t => t === DNF)) return DNF;
  return truncateMs(kept.reduce((a, b) => a + b, 0) / kept.length);
}

// ao-N ล่าสุด (solves เรียงเก่า → ใหม่)
export function currentAverage(solves, n) {
  if (solves.length < n) return null;
  return averageOf(solves.slice(-n).map(effectiveMs));
}

// ao-N ที่ดีที่สุดเท่าที่เคยทำได้ในเซสชัน
export function bestAverage(solves, n) {
  let best = null;
  for (let i = n; i <= solves.length; i++) {
    const a = averageOf(solves.slice(i - n, i).map(effectiveMs));
    if (best === null || a < best) best = a;
  }
  return best;
}

export function sessionStats(solves) {
  const times = solves.map(effectiveMs), done = times.filter(t => t !== DNF);
  return {
    count: solves.length,
    solved: done.length,
    best: done.length ? Math.min(...done) : null,
    worst: done.length ? Math.max(...done) : null,
    // mean = เฉลี่ยตรง ๆ ของครั้งที่ไม่ DNF (ไม่ตัดหัวท้าย)
    mean: done.length ? truncateMs(done.reduce((a, b) => a + b, 0) / done.length) : null,
    ao5: currentAverage(solves, 5),
    ao12: currentAverage(solves, 12),
    bestAo5: bestAverage(solves, 5),
    bestAo12: bestAverage(solves, 12),
  };
}
