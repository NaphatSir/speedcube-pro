"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SubNav({ items }) {
  const pathname = usePathname();
  return (
    <nav aria-label="หมวดย่อย" className="flex flex-wrap gap-2 mb-8 bg-slate-900 border border-slate-700 rounded-2xl p-1.5">
      {items.map(it => {
        const active = pathname === it.href;
        return (
          <Link key={it.href} href={it.href} aria-current={active ? "page" : undefined}
            className={`flex-1 min-w-fit text-center py-2.5 px-4 rounded-xl font-bold text-sm transition ${
              active ? `${it.activeCls} text-slate-950` : "text-slate-400 hover:text-white"
            }`}>
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
