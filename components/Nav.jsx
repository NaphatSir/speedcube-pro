"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const TABS = [
  { href: "/2x2", label: "2x2" },
  { href: "/3x3", label: "3x3" },
  { href: "/4x4", label: "4x4" },
  { href: "/5x5", label: "5x5" },
  { href: "/6x6", label: "6x6" },
  { href: "/7x7", label: "7x7" },
  { href: "/pyraminx", label: "Pyraminx" },
  { href: "/megaminx", label: "Megaminx" },
  { href: "/skewb", label: "Skewb" },
  { href: "/square1", label: "Square-1" },
  { href: "/clock", label: "Clock" },
  { href: "/timer", label: "⏱ Timer" },
];

export const LAST_TAB_KEY = "sc:last-tab";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // จำแท็บ (route) ล่าสุดที่เปิด — เปิดเว็บครั้งหน้าจะพากลับมาที่นี่
  // และตั้งธงว่าอยู่ในเว็บแล้ว (sessionStorage) — HomeRedirect ใช้แยกว่ากดโลโก้มาเอง ไม่ต้องเด้ง
  useEffect(() => {
    try {
      sessionStorage.setItem("sc:in-app", "1");
      if (TABS.some(t => pathname === t.href || pathname.startsWith(t.href + "/"))) {
        localStorage.setItem(LAST_TAB_KEY, pathname);
      }
    } catch {}
  }, [pathname]);

  const isActive = href => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
      <nav aria-label="เมนูหลัก" className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <Image src="/logo.png" alt="SpeedcubePro Logo" width={40} height={40}
            className="rounded-lg border border-cyan-500/30" />
          <span className="font-orbitron font-bold text-white text-lg tracking-wide">
            Speedcube<span className="text-neon-cyan">Pro</span>
          </span>
        </Link>
        <ul className="hidden xl:flex items-center gap-1 text-sm">
          {TABS.map(t => (
            <li key={t.href}>
              <Link href={t.href} aria-current={isActive(t.href) ? "page" : undefined}
                className={`px-2.5 py-2 rounded-lg font-semibold transition ${
                  isActive(t.href)
                    ? "bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/50"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}>
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
        <button onClick={() => setOpen(v => !v)} aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
          aria-expanded={open} aria-controls="mobile-menu"
          className="xl:hidden px-3 py-2 rounded-lg border border-slate-700 text-slate-300">{open ? "✕" : "☰"}</button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="xl:hidden grid grid-cols-2 sm:grid-cols-3 px-4 pb-3 gap-1 text-sm bg-slate-950/95">
          {TABS.map(t => (
            <li key={t.href}>
              <Link href={t.href} onClick={() => setOpen(false)} aria-current={isActive(t.href) ? "page" : undefined}
                className={`block px-3 py-2 rounded-lg ${isActive(t.href) ? "text-neon-cyan bg-slate-800" : "hover:bg-slate-800"}`}>
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
