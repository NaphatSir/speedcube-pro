import SubNav from "@/components/SubNav";
import PuzzleLinks from "@/components/PuzzleLinks";

const ITEMS = [
  { href: "/3x3", label: "🎯 Beginner 7 Steps", activeCls: "bg-neon-green" },
  { href: "/3x3/f2l", label: "🏆 Cross & F2L", activeCls: "bg-neon-cyan" },
  { href: "/3x3/oll", label: "OLL", activeCls: "bg-neon-yellow" },
  { href: "/3x3/pll", label: "PLL", activeCls: "bg-neon-pink" },
];

export default function Layout3x3({ children }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">รูบิค 3x3 — จากมือใหม่สู่ระดับแข่ง CFOP</h1>
      <p className="text-slate-400 mb-6">เลือกเส้นทางของคุณ — เริ่มจาก Beginner 7 ขั้นตอน หรือกระโดดสู่ระบบ CFOP (Cross → F2L → OLL → PLL)</p>
      <SubNav items={ITEMS} />
      {children}
      <PuzzleLinks current="3x3" />
    </div>
  );
}
