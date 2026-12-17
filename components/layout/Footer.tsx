import Link from "next/link";
import { ArrowUpRight, Instagram, Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#171717] text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-20">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center bg-[var(--red)] text-sm font-black">FFN</span>
            <span className="text-[11px] font-extrabold uppercase leading-tight tracking-[.12em]">Fondation<br />Francis Ngannou</span>
          </div>
          <p className="mt-6 max-w-xs text-sm leading-7 text-white/55">Agir, accompagner et contribuer à faire émerger des initiatives porteuses d'avenir.</p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => <span key={i} className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/70"><Icon size={17} /></span>)}
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.16em]">Navigation</h3>
          <div className="mt-6 flex flex-col gap-3 text-sm text-white/60">
            <Link href="/a-propos" className="hover:text-white">À propos</Link>
            <Link href="/equipe" className="hover:text-white">Notre équipe</Link>
            <Link href="/domaines-action" className="hover:text-white">Nos domaines d'action</Link>
            <Link href="/realisations" className="hover:text-white">Réalisations</Link>
            <Link href="/actualites" className="hover:text-white">Actualités</Link>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.16em]">Collaborer</h3>
          <div className="mt-6 flex flex-col gap-3 text-sm text-white/60">
            <Link href="/soumettre-projet" className="hover:text-white">Soumettre un projet</Link>
            <Link href="/partenariats" className="hover:text-white">Devenir partenaire</Link>
            <Link href="/contact" className="hover:text-white">Nous contacter</Link>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.16em]">Contact</h3>
          <div className="mt-6 flex flex-col gap-4 text-sm text-white/60">
            <p className="flex gap-3"><Mail size={17} /> Adresse e-mail officielle à renseigner</p>
            <p className="flex gap-3"><Phone size={17} /> Téléphone officiel à renseigner</p>
            <p className="flex gap-3"><MapPin size={17} /> Adresse officielle à renseigner</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col justify-between gap-3 py-6 text-[11px] text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Fondation Francis Ngannou. Tous droits réservés.</p>
          <div className="flex gap-6"><Link href="/mentions-legales">Mentions légales</Link><Link href="/confidentialite">Confidentialité</Link></div>
        </div>
      </div>
    </footer>
  );
}
