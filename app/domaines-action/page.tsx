import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CallToAction from "@/components/sections/CallToAction";
import { actionAreas } from "@/lib/data";

export const metadata = { title: "Nos domaines d'action" };

export default function AreasPage() {
  return <>
    <PageHero eyebrow="Nos engagements" title="Agir là où les initiatives peuvent faire la différence." description="Découvrez les domaines d'intervention présentés à titre de structure éditoriale. Les secteurs définitifs doivent être confirmés par la fondation." />
    <section className="py-20 md:py-28"><Container><div className="space-y-20">
      {actionAreas.map((area, i) => <AnimatedSection key={area.number}><div className={`grid gap-9 md:grid-cols-2 md:items-center ${i%2 ? "md:[&>*:first-child]:order-2" : ""}`}>
        <div className="relative aspect-[5/4] overflow-hidden bg-stone-200"><Image src={area.image} alt="" fill className="image-cover" unoptimized /></div>
        <div className="md:px-8"><span className="text-xs font-bold text-[var(--red)]">{area.number} / DOMAINE</span><h2 className="section-title mt-5">{area.title}</h2><p className="body-copy mt-5">{area.description}</p><p className="body-copy mt-3 text-sm">Ajoutez ici les objectifs, les publics concernés, les types d'initiatives et les actions concrètes associées à ce domaine.</p><Link href="/soumettre-projet" className="mt-7 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-widest text-[var(--red)]">Proposer une initiative <ArrowUpRight size={16} /></Link></div>
      </div></AnimatedSection>)}
    </div></Container></section>
    <CallToAction />
  </>;
}
