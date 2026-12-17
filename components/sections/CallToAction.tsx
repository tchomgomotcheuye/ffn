import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";

export default function CallToAction() {
  return (
    <section className="bg-[var(--red)] py-16 text-white md:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[.18em] text-white/70">Construisons ensemble</span>
            <h2 className="mt-5 text-4xl font-bold leading-[1.05] tracking-[-.05em] md:text-6xl">Une initiative en tête ?<br />Parlons-en.</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/75">Présentez votre projet ou prenez contact avec la fondation pour explorer les possibilités de collaboration.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/soumettre-projet" className="inline-flex min-h-[52px] items-center gap-3 bg-white px-5 text-xs font-extrabold uppercase tracking-wider text-[var(--ink)] transition hover:-translate-y-1">Soumettre un projet <ArrowUpRight size={17} /></Link>
            <Link href="/contact" className="inline-flex min-h-[52px] items-center gap-3 border border-white/50 px-5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-white/10">Nous contacter</Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
