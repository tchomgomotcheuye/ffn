import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
export const metadata = { title: "Mentions légales" };
export default function LegalPage() { return <><PageHero eyebrow="Informations" title="Mentions légales." description="Cette page doit être complétée avec les informations légales officielles de l'éditeur du site."/><section className="py-16"><Container><h2 className="text-2xl font-bold">Éditeur du site</h2><p className="body-copy mt-4">Raison sociale, statut juridique, adresse, contacts et responsable de publication à renseigner après validation.</p><h2 className="mt-10 text-2xl font-bold">Hébergement</h2><p className="body-copy mt-4">Nom et coordonnées de l'hébergeur à renseigner.</p></Container></section></>; }
