"use client";
import { useState } from "react";
import Modal from "./Modal";
import { connecter, getCatalogue, inscrire } from "@/app/actions";
import { recharger } from "@/lib/serveur";

export default function ModalAuth({ fermer, connecte }: { fermer: () => void; connecte?: (role?: string) => void }) {
  const [inscription, setInscription] = useState(false);
  const [erreur, setErreur] = useState("");
  const champ = "block w-full rounded-lg border-2 border-braise p-3";
  const valider = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const [nom, email, mdp] = ["nom", "email", "mdp"].map((k) => String(f.get(k) ?? ""));
    setErreur("");
    if (inscription && !nom.trim()) return setErreur("Entrez votre nom.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErreur("Email invalide. Exemple : nom@domaine.com");
    if (!mdp) return setErreur("Entrez votre mot de passe.");
    if (inscription && mdp.length < 8) return setErreur("Le mot de passe doit contenir au moins 8 caractères.");
    try {
      const probleme = await (inscription ? inscrire(nom, email, mdp) : connecter(email, mdp));
      if (probleme) return setErreur(probleme);
    } catch {
      return setErreur("Connexion au serveur impossible. Réessayez.");
    }
    recharger();
    if (!connecte) return fermer();
    connecte((await getCatalogue()).session?.role);
  };
  return (
    <Modal titre={inscription ? "Créer un compte" : "Se connecter"} fermer={fermer}>
      <form noValidate className="space-y-4" onSubmit={valider}>
        {inscription && <input name="nom" required placeholder="Nom" className={champ} />}
        <input name="email" type="email" required placeholder="Email" className={champ} />
        <input name="mdp" type="password" required minLength={8} placeholder="Mot de passe" className={champ} />
        <p role="alert" className="text-tomate">{erreur}</p>
        <button className="w-full rounded-full bg-tomate py-3 text-white">Valider</button>
      </form>
      <button onClick={() => setInscription(!inscription)} className="mt-4 underline">{inscription ? "J’ai déjà un compte" : "Créer un compte"}</button>
    </Modal>
  );
}
