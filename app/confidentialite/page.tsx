import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
export const metadata = { title: "Politique de confidentialité" };
export default function PrivacyPage() { return <><PageHero eyebrow="Données personnelles" title="Politique de confidentialité." description="Cette page doit expliquer précisément quelles données sont collectées, pourquoi, pendant combien de temps et comment exercer ses droits."/><section className="py-16"><Container><h2 className="text-2xl font-bold">Traitement des données</h2><p className="body-copy mt-4">Le contenu juridique doit être rédigé et validé selon les traitements réellement mis en place, notamment les formulaires et éventuels outils de mesure d'audience.</p></Container></section></>; }
