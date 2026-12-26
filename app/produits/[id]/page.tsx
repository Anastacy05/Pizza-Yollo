"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Heart, Minus, Pizza, Plus, ShoppingCart } from "lucide-react";
import { basculerFavori } from "@/app/actions";
import Carte from "@/components/Carte";
import ModalAuth from "@/components/ModalAuth";
import { VIANDES, fcfa, icone } from "@/lib/data";
import { recharger, useCatalogue } from "@/lib/serveur";
import { Ligne, useStored } from "@/lib/store";

const rond = "grid size-12 place-items-center rounded-full bg-tomate text-white";

export default function Detail() {
  const { id } = useParams<{ id: string }>();
  const { produits, favoris, session, style, pret } = useCatalogue();
  const [panier, setPanier] = useStored<Ligne[]>("panier", []);
  const [qte, setQte] = useState(1);
  const [viande, setViande] = useState(VIANDES[0]);
  const [liste, setListe] = useState(false);
  const [auth, setAuth] = useState(false);
  const [ajoute, setAjoute] = useState(false);
  const p = produits.find((x) => x.id === id);
  if (!pret) return <main />;
  if (!p) return <main className="p-8">Produit introuvable.</main>;
  const favori = favoris.includes(id);
  const ajouter = () => {
    const meme = (l: Ligne) => l.id === id && l.viande === viande;
    setPanier(panier.some(meme) ? panier.map((l) => (meme(l) ? { ...l, qte: l.qte + qte } : l)) : [...panier, { id, viande, qte }]);
    setAjoute(true);
  };
  return (
    <main className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-8 lg:grid-cols-2">
      {auth && !session && <ModalAuth fermer={() => setAuth(false)} />}
      <motion.div initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} className="relative self-start">
        <img src={icone(style)} alt="" className="absolute -right-6 -top-6 z-10 w-24 md:w-32" />
        <img src={icone(style)} alt="" className="absolute -bottom-6 -left-6 z-10 w-24 md:w-32" />
        <img src={p.photo} alt={p.nom} className="aspect-square w-full rounded-[2.5rem] border-[10px] border-braise bg-white object-contain p-8" />
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} className="space-y-8 rounded-[2.5rem] border-4 border-braise bg-white p-6 md:p-10">
        <h1 className="text-5xl italic md:text-6xl">{p.nom}</h1>
        <ul className="space-y-3 border-y-2 border-corail py-5 text-2xl">
          {p.detail.split(", ").map((d) => <li key={d} className="flex items-center gap-4"><Pizza className="shrink-0 text-tomate" />{d}</li>)}
        </ul>
        <p className="text-5xl text-tomate">{fcfa(p.prix)}</p>
        <div className="flex items-center gap-6 text-2xl">
          <span className="w-32">Quantité</span>
          <button onClick={() => setQte(Math.max(1, qte - 1))} aria-label="Moins" className={rond}><Minus /></button>
          <span className="w-8 text-center text-3xl">{qte}</span>
          <button onClick={() => setQte(qte + 1)} aria-label="Plus" className={rond}><Plus /></button>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-2xl">
          <span className="w-32">Garniture</span>
          <div className="relative w-full max-w-72">
            <button onClick={() => setListe(!liste)} aria-expanded={liste} className="flex w-full justify-between rounded-full border-2 border-braise px-6 py-3">
              {viande}<ChevronDown className={`transition ${liste ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {liste && (
                <motion.ul initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="absolute z-20 mt-2 w-full overflow-hidden rounded-3xl border-2 border-braise bg-white shadow-xl">
                  {VIANDES.map((v) => (
                    <li key={v}><button onClick={() => { setViande(v); setListe(false); }} className="flex w-full justify-between px-6 py-3 hover:bg-corail hover:text-white">{v}{v === viande && <Check />}</button></li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>
        <motion.button whileTap={{ scale: 0.95 }} onClick={ajouter} className="flex w-full items-center justify-center gap-4 rounded-full bg-tomate py-5 text-2xl text-white"><ShoppingCart />Ajouter au Panier</motion.button>
        <button onClick={() => (!session ? setAuth(true) : basculerFavori(id).then(recharger))} className="flex w-full items-center justify-center gap-4 rounded-full border-2 border-braise py-4 text-xl">
          <Heart className={favori ? "fill-tomate text-tomate" : ""} />{favori ? "Retirer des favoris" : "Ajouter aux favoris"}
        </button>
        {ajoute && <p>Ajouté. <Link href="/panier" className="underline">Voir le panier</Link></p>}
      </motion.div>
      <section className="lg:col-span-2">
        <h2 className="mb-8 mt-6 text-3xl italic">Vous pourriez aussi aimer</h2>
        <div className="grid gap-12 sm:grid-cols-3">
          {produits.filter((x) => x.id !== id && x.actif !== false).slice(0, 3).map((x, i) => <Carte key={x.id} p={x} i={i} />)}
        </div>
      </section>
    </main>
  );
}
