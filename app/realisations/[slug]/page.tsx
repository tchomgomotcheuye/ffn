import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { projects } from "@/lib/data";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return <>
    <section className="bg-[var(--soft)] py-12"><Container><Link href="/realisations" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><ArrowLeft size={15} /> Toutes les réalisations</Link><p className="eyebrow mt-12">{project.category}</p><h1 className="display-title mt-5 max-w-4xl">{project.title}</h1><p className="body-copy mt-6 max-w-2xl">{project.excerpt}</p></Container></section>
    <section className="py-14"><Container><div className="relative aspect-[16/8] overflow-hidden bg-stone-200"><Image src={project.image} alt="" fill className="image-cover" unoptimized /></div><div className="mx-auto grid max-w-4xl gap-10 py-14 md:grid-cols-[1fr_260px]"><article><h2 className="text-2xl font-bold">À propos de cette initiative</h2><p className="body-copy mt-5">Cette page détail est un modèle. Remplacez ce texte par une présentation factuelle et validée : contexte, objectifs, partenaires impliqués, déroulement, bénéficiaires et résultats mesurables.</p><h3 className="mt-10 text-xl font-bold">Résultats et perspectives</h3><p className="body-copy mt-4">Ajoutez uniquement des chiffres et des informations pouvant être justifiés par les documents de suivi de la fondation.</p></article><aside className="h-fit bg-[var(--soft)] p-6"><p className="text-[10px] font-bold uppercase tracking-widest text-[var(--red)]">Fiche initiative</p><p className="mt-4 text-sm font-bold">Catégorie</p><p className="mt-1 text-sm text-stone-500">{project.category}</p><p className="mt-5 text-sm font-bold">Date</p><p className="mt-1 text-sm text-stone-500">{project.date}</p><Link href="/contact" className="btn-primary mt-7 w-full">Nous contacter <ArrowUpRight size={15} /></Link></aside></div></Container></section>
  </>;
}
