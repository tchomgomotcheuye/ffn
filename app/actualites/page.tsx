import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import CallToAction from "@/components/sections/CallToAction";
import { news } from "@/lib/data";

export const metadata = { title: "Actualités" };

export default function NewsPage() {
  return <>
    <PageHero eyebrow="La vie de la fondation" title="Actualités & perspectives." description="Les annonces, événements, initiatives et prises de parole officielles de la fondation réunis au même endroit." />
    <section className="py-20"><Container>
      <div className="grid gap-8 md:grid-cols-3">
        {news.map((item, i) => <Link key={item.slug} href={`/actualites/${item.slug}`} className={`group ${i===0 ? "md:col-span-2" : ""}`}>
          <div className={`relative overflow-hidden bg-stone-200 ${i===0 ? "aspect-[16/8]" : "aspect-[5/4]"}`}><Image src={item.image} alt="" fill className="image-cover transition-transform duration-700 group-hover:scale-105" unoptimized /></div>
          <div className="mt-5 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-widest text-[var(--red)]"><span>{item.category}</span><span className="text-stone-400">/</span><span className="text-stone-400">{item.date}</span></div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight group-hover:text-[var(--red)]">{item.title}</h2>
          <p className="body-copy mt-3 text-sm">{item.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest">Lire l'article <ArrowUpRight size={14} /></span>
        </Link>)}
      </div>
    </Container></section>
    <CallToAction />
  </>;
}
