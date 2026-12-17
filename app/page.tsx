import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MoveRight, Target, Handshake, Lightbulb } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ProjectCard from "@/components/ui/ProjectCard";
import CallToAction from "@/components/sections/CallToAction";
import { actionAreas, projects, teamMembers, news } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[680px] overflow-hidden bg-[#181818] text-white md:min-h-[760px]">
        <Image src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=2200&q=90" alt="Jeunes réunis lors d'une activité collective" fill priority className="image-cover opacity-45" unoptimized />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />
        <Container className="relative z-10 flex min-h-[680px] items-center py-24 md:min-h-[760px]">
          <div className="max-w-4xl">
            <span className="eyebrow !text-white/80">Fondation Francis Ngannou</span>
            <h1 className="display-title mt-7">Faire émerger<br />les possibilités<span className="text-[var(--red)]">.</span></h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-white/75 md:text-lg">Une fondation tournée vers les initiatives, les personnes et les projets qui contribuent à construire un avenir porteur d'opportunités.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/a-propos" className="btn-primary">Découvrir la fondation <ArrowUpRight size={17} /></Link>
              <Link href="/soumettre-projet" className="btn-secondary !border-white/50 !text-white hover:!bg-white hover:!text-black">Proposer un projet</Link>
            </div>
          </div>
        </Container>
        <div className="absolute bottom-8 right-8 hidden text-[10px] font-bold uppercase tracking-[.2em] text-white/60 md:block">Agir · Accompagner · Construire</div>
      </section>

      <section className="py-24 md:py-32">
        <Container>
          <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-24">
            <AnimatedSection><span className="eyebrow">Notre raison d'être</span><h2 className="section-title mt-6">Les idées prennent de la force lorsqu'on leur donne une chance.</h2></AnimatedSection>
            <AnimatedSection delay={.12}>
              <p className="body-copy text-lg">La Fondation Francis Ngannou souhaite mettre en lumière son engagement, ses initiatives et les possibilités de collaboration avec celles et ceux qui portent des projets utiles.</p>
              <p className="body-copy mt-5">Ce site est conçu comme un point de rencontre : découvrir les actions de la fondation, comprendre son approche et lui transmettre une proposition ou une demande de partenariat.</p>
              <Link href="/a-propos" className="mt-8 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-widest text-[var(--red)]">En savoir plus <MoveRight size={17} /></Link>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--soft)] py-24">
        <Container>
          <AnimatedSection><SectionHeading eyebrow="Nos engagements" title="Des actions guidées par l'impact." text="Découvrez les domaines d'intervention à présenter et à confirmer avec l'équipe de la fondation." /></AnimatedSection>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {actionAreas.map((area, i) => (
              <AnimatedSection key={area.number} delay={i * .07}>
                <Link href="/domaines-action" className="group block bg-white">
                  <div className="relative aspect-[5/4] overflow-hidden"><Image src={area.image} alt="" fill className="image-cover transition-transform duration-700 group-hover:scale-105" unoptimized /></div>
                  <div className="p-6">
                    <span className="text-xs font-bold text-[var(--red)]">{area.number}</span>
                    <h3 className="mt-3 text-xl font-bold tracking-tight">{area.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-stone-500">{area.description}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest">Découvrir <ArrowUpRight size={14} /></span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Sur le terrain" title="Des initiatives à raconter." text="Chaque réalisation mérite d'être présentée avec son contexte, ses partenaires et ses résultats vérifiés." />
            <Link href="/realisations" className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-widest text-[var(--red)]">Toutes les réalisations <MoveRight size={17} /></Link>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">{projects.map((p) => <ProjectCard key={p.slug} item={p} />)}</div>
        </Container>
      </section>

      <section className="bg-[#171717] py-24 text-white">
        <Container>
          <div className="grid gap-14 md:grid-cols-2 md:items-center">
            <AnimatedSection>
              <span className="eyebrow !text-white/70">Une fondation, des personnes</span>
              <h2 className="section-title mt-6">Derrière chaque engagement, une équipe.</h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-white/60">Découvrez les responsables et les personnes qui contribuent à la vision et aux activités de la fondation. Les profils seront complétés avec les informations officielles.</p>
              <Link href="/equipe" className="mt-8 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-widest text-white">Découvrir notre équipe <ArrowUpRight size={16} /></Link>
            </AnimatedSection>
            <div className="grid grid-cols-2 gap-3">
              {teamMembers.slice(0, 4).map((person, i) => <div key={i} className="relative aspect-[4/5] overflow-hidden bg-white/10"><Image src={person.image} alt="" fill className="image-cover opacity-80" unoptimized /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-12"><p className="text-sm font-bold">{person.name}</p><p className="mt-1 text-[10px] text-white/65">{person.role}</p></div></div>)}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="flex items-end justify-between gap-6"><SectionHeading eyebrow="À la une" title="La vie de la fondation." /><Link href="/actualites" className="hidden items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--red)] sm:flex">Toutes les actualités <MoveRight size={16} /></Link></div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {news.map((item) => <Link key={item.slug} href={`/actualites/${item.slug}`} className="group"><div className="relative aspect-[5/3] overflow-hidden"><Image src={item.image} alt="" fill className="image-cover transition-transform duration-700 group-hover:scale-105" unoptimized /></div><p className="mt-5 text-[10px] font-extrabold uppercase tracking-widest text-[var(--red)]">{item.category}</p><h3 className="mt-3 text-xl font-bold tracking-tight group-hover:text-[var(--red)]">{item.title}</h3><p className="body-copy mt-2 text-sm">{item.excerpt}</p></Link>)}
          </div>
        </Container>
      </section>
      <CallToAction />
    </>
  );
}
