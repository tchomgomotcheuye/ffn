"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks } from "@/lib/data";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[var(--paper)]/95 backdrop-blur-xl">
      <div className="container-site flex h-[82px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center bg-[var(--red)] text-sm font-black text-white">FFN</span>
          <span className="max-w-[170px] text-[11px] font-extrabold uppercase leading-[1.25] tracking-[.12em]">Fondation<br />Francis Ngannou</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className={`text-[11px] font-bold transition-colors hover:text-[var(--red)] ${pathname === item.href ? "text-[var(--red)]" : "text-stone-600"}`}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href="/soumettre-projet" className="btn-primary !min-h-[46px] !px-4">Soumettre un projet <ArrowUpRight size={15} /></Link>
        </div>

        <button aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center border border-stone-300 lg:hidden">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .28 }} className="overflow-hidden border-t border-stone-200 bg-[var(--paper)] lg:hidden">
            <div className="container-site flex flex-col py-4">
              {navLinks.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-stone-200 py-4 text-sm font-semibold">{item.label}</Link>
              ))}
              <Link href="/soumettre-projet" onClick={() => setOpen(false)} className="btn-primary mt-5">Soumettre un projet <ArrowUpRight size={16} /></Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
