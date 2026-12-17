import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CallToAction from "@/components/sections/CallToAction";

export const metadata = { title: "À propos" };

export default function AboutPage() {
  return <>
    <PageHero eyebrow="Qui sommes-nous ?" title="Une vision tournée vers les opportunités." description="Découvrez l'histoire, la mission et les valeurs de la Fondation Francis Ngannou. Les informations institutionnelles de cette page sont à compléter et valider par la fondation." />
    <section className="py-20 md:py-28"><Container>
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <AnimatedSection><div className="relative aspect-[4/5] overflow-hidden bg-stone-200"><Image src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1300&q=85" alt="Groupe de personnes réunies" fill className="image-cover" unoptimized /></div></AnimatedSection>
        <AnimatedSection delay={.1}><span className="eyebrow">Notre histoire</span><h2 className="section-title mt-6">Une ambition qui va au-delà d'une discipline.</h2><p className="body-copy mt-6">Présentez ici les circonstances de création de la fondation, les motivations de son fondateur et les grandes étapes de son développement. Ce récit doit s'appuyer sur des informations officielles.</p><p className="body-copy mt-4">La page doit permettre aux visiteurs de comprendre l'identité de la fondation, son ancrage et les engagements qu'elle souhaite porter.</p><Link href="/realisations" className="mt-8 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-widest text-[var(--red)]">Voir les réalisations <ArrowUpRight size={16} /></Link></AnimatedSection>
      </div>
    </Container></section>
    <section className="bg-[#171717] py-20 text-white"><Container><div className="grid gap-10 md:grid-cols-3">
      {[["Notre mission","Décrire la mission officielle et les publics auxquels la fondation souhaite s'adresser."],["Notre vision","Présenter les changements durables auxquels la fondation souhaite contribuer."],["Nos valeurs","Définir les principes qui guident ses décisions, ses actions et ses collaborations."]].map(([title, text], i) => <AnimatedSection key={title} delay={i*.08}><span className="text-xs font-bold text-[var(--red)]">0{i+1}</span><h3 className="mt-5 text-2xl font-bold">{title}</h3><p className="mt-4 text-sm leading-7 text-white/55">{text}</p></AnimatedSection>)}
    </div></Container></section>
    <section className="py-20"><Container><div className="mx-auto max-w-3xl text-center"><span className="eyebrow">Notre approche</span><h2 className="section-title mt-5">Écouter. Évaluer. Collaborer.</h2><p className="body-copy mt-6">Expliquez ici comment la fondation identifie les initiatives, examine les propositions et construit des collaborations. Les critères et engagements doivent être publiés uniquement après validation.</p></div></Container></section>
    <CallToAction />
  </>;
}
