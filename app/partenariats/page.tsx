import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/sections/ContactForm";
import AnimatedSection from "@/components/ui/AnimatedSection";

export const metadata = { title: "Partenariats" };

export default function PartnershipsPage() {
  return <>
    <PageHero eyebrow="Construisons ensemble" title="Les grandes initiatives se construisent à plusieurs." description="La fondation souhaite présenter un point de contact aux entreprises, institutions, associations et organisations intéressées par une collaboration." />
    <section className="py-20"><Container><div className="grid gap-12 md:grid-cols-2 md:items-center"><div className="relative aspect-[5/4] overflow-hidden"><Image src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85" alt="Équipe en réunion" fill className="image-cover" unoptimized /></div><AnimatedSection><span className="eyebrow">L'esprit de collaboration</span><h2 className="section-title mt-5">Mettre les forces en commun.</h2><p className="body-copy mt-5">Présentez ici les principes qui guident les partenariats : objectifs partagés, complémentarité, transparence, respect des engagements et suivi des résultats.</p><p className="body-copy mt-4">Les formes de partenariat proposées devront être validées par la fondation et adaptées à ses capacités opérationnelles.</p></AnimatedSection></div></Container></section>
    <section className="bg-[var(--soft)] py-20"><Container><div className="grid gap-7 md:grid-cols-3">{[["Entreprises","Collaborations avec le secteur privé autour d'objectifs communs."],["Associations & ONG","Mise en relation avec des organisations de terrain."],["Institutions","Dialogue et initiatives conjointes avec les acteurs institutionnels."]].map(([a,b],i)=><div key={a} className="bg-white p-8"><span className="text-xs font-bold text-[var(--red)]">0{i+1}</span><h3 className="mt-5 text-2xl font-bold">{a}</h3><p className="body-copy mt-4 text-sm">{b}</p></div>)}</div></Container></section>
    <section className="py-20"><Container><div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><span className="eyebrow">Entrer en relation</span><h2 className="section-title mt-5">Parlons de votre proposition.</h2><p className="body-copy mt-5">Présentez votre organisation, vos objectifs et la nature de la collaboration envisagée.</p></div><ContactForm mode="partner" /></div></Container></section>
  </>;
}
