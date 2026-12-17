"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm({ mode = "contact" }: { mode?: "contact" | "project" | "partner" }) {
  const [sent, setSent] = useState(false);
  const title = mode === "project" ? "Présentez votre initiative" : mode === "partner" ? "Parlons partenariat" : "Envoyez-nous un message";

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="bg-white p-6 shadow-[0_15px_55px_rgba(0,0,0,.045)] md:p-9">
      {sent ? (
        <div className="py-12 text-center">
          <CheckCircle2 className="mx-auto text-green-600" size={42} />
          <h3 className="mt-5 text-2xl font-bold">Merci pour votre message.</h3>
          <p className="body-copy mt-3">Ceci est une confirmation de démonstration. Le formulaire doit être connecté à un système de réception avant sa mise en production.</p>
          <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm font-bold text-[var(--red)]">Envoyer un autre message</button>
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          <p className="body-copy mt-2 text-sm">Les champs marqués d'un astérisque sont obligatoires.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <label><span className="form-label">Nom complet *</span><input required className="form-field" placeholder="Votre nom" /></label>
            <label><span className="form-label">Adresse e-mail *</span><input required type="email" className="form-field" placeholder="vous@exemple.com" /></label>
            <label><span className="form-label">Téléphone</span><input className="form-field" placeholder="+237 ..." /></label>
            <label><span className="form-label">Organisation</span><input className="form-field" placeholder="Nom de votre organisation" /></label>
            {mode !== "contact" && <label className="sm:col-span-2"><span className="form-label">{mode === "project" ? "Domaine du projet *" : "Type de partenariat *"}</span><select required className="form-field" defaultValue=""><option value="" disabled>Choisir une option</option><option>Sport et jeunesse</option><option>Éducation et formation</option><option>Développement communautaire</option><option>Autre</option></select></label>}
            <label className="sm:col-span-2"><span className="form-label">{mode === "project" ? "Résumé du projet *" : "Votre message *"}</span><textarea required rows={5} className="form-field resize-y" placeholder="Présentez votre demande..." /></label>
          </div>
          <p className="mt-5 text-xs leading-5 text-stone-500">En envoyant ce formulaire, vous acceptez que les informations soient utilisées pour traiter votre demande. Ajoutez ici le lien vers la politique de confidentialité officielle.</p>
          <button className="btn-primary mt-7 w-full sm:w-auto" type="submit">Envoyer la demande <span aria-hidden>↗</span></button>
        </>
      )}
    </form>
  );
}
