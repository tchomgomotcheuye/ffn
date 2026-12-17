import { Mail, Phone, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/sections/ContactForm";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return <>
    <PageHero eyebrow="Restons en contact" title="Une question ? Échangeons." description="Pour toute demande générale, information ou prise de contact avec la fondation, utilisez le formulaire ci-dessous." />
    <section className="py-16 md:py-24"><Container><div className="grid gap-12 lg:grid-cols-[.65fr_1.35fr]">
      <div><span className="eyebrow">Coordonnées</span><h2 className="section-title mt-5">Nous joindre.</h2><p className="body-copy mt-5">Les coordonnées ci-dessous sont à remplacer par les informations officielles de la fondation.</p>
        <div className="mt-9 space-y-6">{[[Mail,"E-mail","Adresse officielle à renseigner"],[Phone,"Téléphone","Numéro officiel à renseigner"],[MapPin,"Adresse","Adresse officielle à renseigner"]].map(([Icon,title,value])=>{const I=Icon as typeof Mail;return <div key={String(title)} className="flex gap-4 border-t border-stone-200 pt-5"><span className="flex h-11 w-11 items-center justify-center bg-[var(--soft)] text-[var(--red)]"><I size={18}/></span><div><p className="text-sm font-bold">{String(title)}</p><p className="mt-1 text-sm text-stone-500">{String(value)}</p></div></div>})}</div>
      </div>
      <ContactForm />
    </div></Container></section>
  </>;
}
