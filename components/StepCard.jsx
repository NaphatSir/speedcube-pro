// การ์ดขั้นตอนแบบมีเลขข้อ — หน้าตาเดียวกับ Beginner 7 Steps ของ 3x3
export default function StepCard({ n, title, accent = "text-neon-cyan", full = false, children }) {
  return (
    <div className={`bg-slate-900/70 border border-slate-700 rounded-2xl p-6 ${full ? "md:col-span-2" : ""}`}>
      <div className="flex items-center gap-3 mb-3">
        <span className={`font-orbitron font-black text-2xl ${accent}`}>{String(n).padStart(2, "0")}</span>
        <h2 className="font-bold text-white text-lg">{title}</h2>
      </div>
      {children}
    </div>
  );
}
