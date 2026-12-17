import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CallToAction from "@/components/sections/CallToAction";
import { teamMembers } from "@/lib/data";

export const metadata = { title: "Notre équipe" };

export default function TeamPage() {
  return <>
    <PageHero eyebrow="Les personnes derrière l'engagement" title="Une équipe au service d'une vision." description="Découvrez les responsables et les membres de l'équipe de la fondation. Les noms, fonctions, portraits et biographies ci-dessous sont des emplacements de démonstration à remplacer." />
    <section className="py-20 md:py-28"><Container>
      <div className="mb-12 max-w-2xl"><span className="eyebrow">Gouvernance & direction</span><h2 className="section-title mt-5">Les responsables.</h2><p className="body-copy mt-5">Présentez les membres de la direction et les responsables de départements selon l'organigramme officiel de la fondation.</p></div>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {teamMembers.map((person, i) => <AnimatedSection key={i} delay={i*.06}><article className="group"><div className="relative aspect-[4/5] overflow-hidden bg-stone-200"><Image src={person.image} alt="" fill className="image-cover transition-transform duration-700 group-hover:scale-105" unoptimized /></div><p className="mt-5 text-[10px] font-extrabold uppercase tracking-widest text-[var(--red)]">{person.role}</p><h3 className="mt-2 text-xl font-bold">{person.name}</h3><p className="mt-3 text-sm leading-6 text-stone-500">{person.bio}</p></article></AnimatedSection>)}
      </div>
    </Container></section>
    <section className="bg-[var(--soft)] py-20"><Container><div className="mx-auto max-w-3xl text-center"><span className="eyebrow">Une organisation collective</span><h2 className="section-title mt-5">Des compétences complémentaires.</h2><p className="body-copy mt-5">Cette section peut présenter les pôles, départements ou équipes opérationnelles, sans publier de données personnelles qui n'auraient pas été approuvées.</p></div></Container></section>
    <CallToAction />
  </>;
}
