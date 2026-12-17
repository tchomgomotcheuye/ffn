import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ item }: { item: { slug: string; category: string; title: string; excerpt: string; image: string } }) {
  return (
    <Link href={`/realisations/${item.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
        <Image src={item.image} alt="" fill className="image-cover transition-transform duration-700 group-hover:scale-[1.045]" sizes="(max-width: 768px) 100vw, 33vw" unoptimized />
        <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-widest">{item.category}</span>
      </div>
      <div className="flex items-start justify-between gap-5 border-b border-stone-200 py-5">
        <div>
          <h3 className="text-xl font-bold tracking-tight transition-colors group-hover:text-[var(--red)]">{item.title}</h3>
          <p className="body-copy mt-2 text-sm">{item.excerpt}</p>
        </div>
        <ArrowUpRight className="mt-1 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={20} />
      </div>
    </Link>
  );
}
