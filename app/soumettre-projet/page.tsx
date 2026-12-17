import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/sections/ContactForm";

export const metadata = { title: "Soumettre un projet" };

export default function SubmitProjectPage() {
  return <>
    <PageHero eyebrow="Proposer une initiative" title="Votre projet mérite d'être entendu." description="Présentez votre initiative à la fondation. La transmission d'un dossier ne garantit pas un financement ou un accompagnement : chaque proposition doit être étudiée selon les orientations et les capacités de la fondation." />
    <section className="py-16 md:py-24"><Container><div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
      <div><span className="eyebrow">Avant de commencer</span><h2 className="section-title mt-5">Quelques informations utiles.</h2><p className="body-copy mt-5">Décrivez clairement le besoin auquel votre projet répond, les personnes concernées, les objectifs et le type de collaboration souhaité.</p><div className="mt-8 space-y-5">{["Présentez votre organisation ou votre parcours.", "Expliquez le contexte et les objectifs du projet.", "Précisez les bénéficiaires et le calendrier envisagé.", "Indiquez le soutien ou le partenariat recherché."].map((t,i)=><div key={i} className="flex gap-4 border-t border-stone-200 pt-4"><span className="text-xs font-bold text-[var(--red)]">0{i+1}</span><p className="text-sm leading-6 text-stone-600">{t}</p></div>)}</div></div>
      <ContactForm mode="project" />
    </div></Container></section>
  </>;
}
