/* ชิ้นส่วน UI ที่ใช้ซ้ำหลายหน้า — หน้าตาและ aria อยู่ที่เดียว แก้ทีเดียวเปลี่ยนทั้งเว็บ
   (ทุกตัวรับ handler เป็น prop จึงใช้ได้เฉพาะใต้ client component) */

const asOption = o => (typeof o === "string" ? { id: o, label: o } : o);

const CHIP_ON = {
  white: "bg-white text-slate-950 border-white",
  cyan: "bg-neon-cyan text-slate-950 border-neon-cyan",
};

/** แถวปุ่มเลือกหนึ่งค่า เช่น ตัวกรองหมวด / เลือกลูก — options เป็น string หรือ { id, label } · onChange(id, event) */
export function ChipGroup({ label, options, value, onChange, tone = "white", className = "" }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`} role="group" aria-label={label}>
      {options.map(asOption).map(o => (
        <button key={o.id} onClick={e => onChange(o.id, e)} aria-pressed={o.id === value}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
            o.id === value ? CHIP_ON[tone] : "border-slate-600 text-slate-400 hover:border-slate-400 hover:text-white"
          }`}>{o.label}</button>
      ))}
    </div>
  );
}

const SEGMENT = {
  lg: { wrap: "flex-wrap gap-2 rounded-2xl p-1.5", item: "flex-1 py-2.5 px-3 rounded-xl text-sm" },
  sm: { wrap: "gap-1 rounded-xl p-1", item: "px-3 py-1.5 rounded-lg text-xs" },
};

/** สวิตช์แบบแถบ (เลือกชุดสูตร / โหมดแสดงผล) — activeClass = สีพื้นของตัวที่เลือกอยู่ */
export function Segmented({ label, options, value, onChange, activeClass = "bg-neon-yellow", size = "lg", className = "" }) {
  const s = SEGMENT[size];
  return (
    <div role="group" aria-label={label} className={`flex bg-slate-900 border border-slate-700 ${s.wrap} ${className}`}>
      {options.map(asOption).map(o => (
        <button key={o.id} onClick={() => onChange(o.id)} aria-pressed={o.id === value}
          className={`font-bold transition ${s.item} ${o.id === value ? `${activeClass} text-slate-950` : "text-slate-400 hover:text-white"}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** ปุ่มรองขนาดเล็ก (ขอบบาง) */
export function GhostButton({ className = "", ...props }) {
  return (
    <button {...props}
      className={`px-3 py-1.5 rounded-lg border border-slate-600 text-[11px] text-slate-300 hover:border-neon-cyan hover:text-neon-cyan transition disabled:opacity-40 ${className}`} />
  );
}

/** ปุ่มเปิด/ปิดตัวเล่น 3D ของการ์ดสูตร */
export function Toggle3DButton({ open, onToggle, className = "" }) {
  return (
    <GhostButton onClick={onToggle} aria-expanded={open} className={className}>
      {open ? "✕ ปิด 3D" : "▶ ดูท่าบนคิวบ์ 3D"}
    </GhostButton>
  );
}

/** กล่องตัวอักษรสูตร */
export function AlgBox({ alg, accent = "text-neon-yellow", size = "text-xs", className = "" }) {
  return (
    <div className={`px-3 py-2 bg-slate-950 rounded-lg border border-slate-700 alg-code font-bold break-words ${size} ${accent} ${className}`}>{alg}</div>
  );
}

/** กรอบของตัวเล่น 3D */
export function PlayerFrame({ className = "h-56", children }) {
  return <div className={`w-full rounded-xl border border-slate-800 bg-slate-950/60 ${className}`}>{children}</div>;
}

/** กรอบแผนภาพ 2D พร้อมคำบรรยายใต้ภาพ — ส่ง svg (string ที่เราสร้างเอง) หรือ children (เช่นตัวเล่นแบบ 2D) */
export function DiagramFrame({ svg, label, caption, children }) {
  return (
    <div>
      {svg
        ? <div className="h-40 rounded-xl bg-slate-950/60 border border-slate-800 overflow-hidden p-2"
            role="img" aria-label={label || caption || "แผนภาพคิวบ์"} dangerouslySetInnerHTML={{ __html: svg }} />
        : <div className="h-40 rounded-xl bg-slate-950/60 border border-slate-800 overflow-hidden">{children}</div>}
      {caption && <p className="text-[10px] text-slate-500 text-center mt-1">{caption}</p>}
    </div>
  );
}
