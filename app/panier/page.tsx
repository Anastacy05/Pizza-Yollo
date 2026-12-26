"use client";
import Link from "next/link";
import { Calendar, Clock, Coins, MapPin, Phone, ShoppingCart } from "lucide-react";
import { commander } from "@/app/actions";
import { useCatalogue } from "@/lib/serveur";
import Image from "next/image";
import { useState } from "react";
import ModalPaiement from "@/components/ModalPaiement";
import { Style, Produit, LIVRAISON, PRODUITS, fcfa } from "@/lib/data";
import { Ligne, useStored } from "@/lib/store";

export default function Panier() {
  const { produits, style } = useCatalogue();
  const [panier, setPanier] = useStored<Ligne[]>("panier", []);
  const [message, setMessage] = useState("");
  const [aPayer, setAPayer] = useState<object | null>(null);
  const total = panier.reduce((s, l) => s + (produits.find((p) => p.id === l.id)?.prix ?? 0) * l.qte, 0);
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const demain = d.toLocaleDateString("en-CA");
  const changer = (i: number, delta: number) =>
    setPanier(panier.map((l, k) => (k === i ? { ...l, qte: l.qte + delta } : l)).filter((l) => l.qte > 0));

  const valider = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    if (!panier.length) return setMessage("Votre panier est vide.");
    if (String(f.jour) < demain || String(f.heure) < "14:00") return setMessage("Livraison au plus tôt demain, à partir de 14h.");
    setAPayer(f);
  };
  const confirmer = async (paiement: { moyen: string; transaction: string }) => {
    const probleme = await commander({ ...(aPayer as { jour: string; heure: string; lieu: string; numero: string }), ...paiement, panier });
    setAPayer(null);
    if (probleme) return setMessage(probleme);
    setPanier([]);
    setMessage("Commande enregistrée, paiement en attente de vérification.");
  };

  const champ = "block w-full border-b border-braise py-2";
  return (
    <main className="grid gap-8 p-6 text-xl md:grid-cols-[2fr_3fr] md:px-16 md:py-8 md:pb-24">
      <aside className="max-md:order-2 flex flex-col gap-4 rounded-3xl bg-braise p-6 text-white">
        <div className="relative min-h-80 md:min-h-[30rem] flex-1 overflow-hidden rounded-3xl border-2 border-white">
          <Image src="/boss.jpg" alt="Photo de la boss" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </div>
        <p className="rounded-[50%] bg-white p-8 text-center italic text-braise">« Merci pour votre commande, je la prépare avec soin ! »</p>
      </aside>
      <section className="max-md:order-1 min-h-96 flex flex-col rounded-3xl bg-white p-5 md:p-8 shadow-xl">
        <h1 className="text-4xl italic md:text-5xl">Mon Panier</h1>
        {!panier.length && (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 py-10 text-center">
            <ShoppingCart size={72} className="text-corail" />
            <p className="max-w-md text-2xl italic">Choisissez vos pizzas et ajoutez-les à votre panier pour commander.</p>
            <Link href="/menus" className="rounded-full bg-tomate px-8 py-3 text-white">Voir la carte</Link>
          </div>
        )}
        {panier.map((l, i) => (
          <p key={l.id + l.viande} className="flex justify-between gap-2 border-b border-corail py-4 text-lg md:py-6 md:text-2xl">
            <span><span className="text-tomate">▲</span> {l.qte} × {produits.find((p) => p.id === l.id)?.nom ?? "Produit retiré"} ({l.viande})</span>
            <span><button onClick={() => changer(i, -1)} className="mx-1 size-10 rounded-full bg-tomate text-white">−</button><button onClick={() => changer(i, 1)} className="mx-1 size-10 rounded-full bg-tomate text-white">+</button></span>
          </p>
        ))}
        <p className="mt-auto rounded-2xl bg-tomate p-6 text-3xl text-white">Total : {fcfa(total)}</p>
      </section>
      <div className="relative min-h-72 overflow-hidden rounded-3xl max-md:hidden">
          <Image src={`/styles/image-${style}.jpg`} alt="Image de style" fill sizes="40vw" className="object-cover" />
        </div>
      <form onSubmit={valider} className="max-md:order-3 space-y-6 rounded-3xl bg-white p-5 md:p-8 shadow-xl">
        <h2 className="text-4xl italic md:text-5xl">Ma Livraison</h2>
        <label className="block">
          <span className="flex items-center gap-2"><Calendar /> Jour</span>
          <input name="jour" type="date" min={demain} required className={champ} />
        </label>
        <label className="block">
          <span className="flex items-center gap-2"><Clock /> Heure</span>
          <input name="heure" type="time" min="14:00" required className={champ} />
        </label>
        <label className="block">
          <span className="flex items-center gap-2"><MapPin /> Lieu</span>
          <input name="lieu" required className={champ} />
        </label>
        <label className="block">
          <span className="flex items-center gap-2"><Phone />Numéro</span>
          <input name="numero" type="tel" required className={champ} />
        </label>
        <p><span className="flex items-center gap-2"><Coins /> Frais : {fcfa(LIVRAISON)} · À payer : {fcfa(total + LIVRAISON)}</span></p>
        <button className="rounded-full bg-tomate px-6 py-3 text-white">Valider & Payer</button>
        <p role="status">{message}</p>
      </form>
      {aPayer && <ModalPaiement montant={total + LIVRAISON} fermer={() => setAPayer(null)} confirmer={confirmer} />}
    </main>
  );
}
