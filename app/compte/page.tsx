"use client";
import { deconnecter, getCommandes } from "@/app/actions";
import { recharger, useCatalogue } from "@/lib/serveur";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Tableau from "@/components/Tableau";
import ModalAuth from "@/components/ModalAuth";
import Carte from "@/components/Carte";
import { Commande, Produit, PRODUITS, fcfa } from "@/lib/data";
import { Ligne, useStored } from "@/lib/store";

export default function Compte() {
  const { produits, favoris, session, pret } = useCatalogue();
  const [onglet, setOnglet] = useState("Historique");
  const [commandes, setCommandes] = useState<Commande[]>([]);
  useEffect(() => { if (session) getCommandes(false).then(setCommandes); }, [session]);
  const [, setPanier] = useStored<Ligne[]>("panier", []);
  const router = useRouter();
  if (!pret) return <main />;
  if (!session) return <main><ModalAuth fermer={() => router.push("/")} connecte={(role) => { if (role === "admin") router.push("/admin"); }} /></main>;
  return (
    <Tableau nom={session.nom} titre={onglet === "Historique" ? "Consultez vos Paniers" : "Consultez vos Favoris"} onglets={["Historique", "♡ Favoris"]} actif={onglet} choisir={setOnglet}>
      <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-3">
        {onglet === "Historique"
          ? commandes.map((c, i) => (
              <article key={i} className="rounded-2xl border-4 border-braise bg-white p-5">
                <p className="text-2xl italic">{c.jour} · {c.lieu}</p>
                {c.panier.map((l) => <p key={l.id + l.viande}>{l.qte} × {produits.find((p) => p.id === l.id)?.nom ?? "Produit retiré"} ({l.viande})</p>)}
                <p className="my-3 text-tomate">{fcfa(c.total)} · {c.statut}</p>
                <button onClick={() => { setPanier(c.panier.filter((l) => produits.some((p) => p.id === l.id && p.actif !== false))); router.push("/panier"); }} className="rounded-full bg-tomate px-5 py-3 text-white">Recommander</button>
              </article>
            ))
          : produits.filter((p) => p.actif !== false && favoris.includes(p.id)).map((p, i) => <Carte key={p.id} p={p} i={i} />)}
      </div>
      <button onClick={() => { deconnecter().then(() => { recharger(); router.push("/"); }); }} className="mt-10 underline">Se déconnecter</button>
      {!(onglet === "Historique" ? commandes : favoris).length && <p className="text-center">Rien pour le moment.</p>}
    </Tableau>
  );
}
