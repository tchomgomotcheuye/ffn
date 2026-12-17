import Link from "next/link";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return <section className="py-32"><Container><p className="eyebrow">Erreur 404</p><h1 className="display-title mt-6">Page introuvable.</h1><p className="body-copy mt-6">La page recherchée n'existe pas ou a été déplacée.</p><Link href="/" className="btn-primary mt-8">Retour à l'accueil</Link></Container></section>;
}
