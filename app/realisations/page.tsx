import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import ProjectCard from "@/components/ui/ProjectCard";
import CallToAction from "@/components/sections/CallToAction";
import { projects } from "@/lib/data";

export const metadata = { title: "Nos réalisations" };

export default function ProjectsPage() {
  return <>
    <PageHero eyebrow="Sur le terrain" title="Des initiatives, des engagements, des histoires." description="Retrouvez les projets et actions que la fondation souhaite mettre en avant. Les exemples affichés sont des contenus de démonstration et ne doivent pas être interprétés comme des réalisations confirmées." />
    <section className="py-20"><Container>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-5"><div><span className="eyebrow">Nos projets</span><h2 className="section-title mt-5">Ce qui se construit.</h2></div><p className="max-w-sm text-sm leading-6 text-stone-500">Chaque fiche projet pourra présenter le contexte, les partenaires, les bénéficiaires et les résultats documentés.</p></div>
      <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <ProjectCard key={p.slug} item={p} />)}</div>
    </Container></section>
    <CallToAction />
  </>;
}
