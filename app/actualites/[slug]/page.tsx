import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import { news } from "@/lib/data";

export function generateStaticParams() { return news.map((n) => ({ slug: n.slug })); }

export default async function NewsDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = news.find((n) => n.slug === slug);
  if (!article) notFound();
  return <>
    <section className="bg-[var(--soft)] py-14"><Container><Link href="/actualites" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><ArrowLeft size={15} /> Toutes les actualités</Link><p className="eyebrow mt-12">{article.category}</p><h1 className="display-title mt-5 max-w-4xl">{article.title}</h1><p className="body-copy mt-6">{article.date}</p></Container></section>
    <section className="py-12"><Container><div className="relative aspect-[16/8] overflow-hidden"><Image src={article.image} alt="" fill className="image-cover" unoptimized /></div><article className="mx-auto max-w-3xl py-12"><p className="body-copy text-lg">{article.excerpt}</p><h2 className="mt-10 text-2xl font-bold">À propos de cette actualité</h2><p className="body-copy mt-5">Cette page est un modèle éditorial. Remplacez ce contenu par une information exacte, datée et validée par la fondation. Vous pourrez y intégrer des photos, des vidéos, des citations et des liens vers les partenaires concernés.</p></article></Container></section>
  </>;
}
