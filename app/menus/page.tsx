"use client";
import { useCatalogue } from "@/lib/serveur";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUITS, Produit } from "@/lib/data";
import { useStored } from "@/lib/store";
import Titre from "@/components/Titre";
import Carte from "@/components/Carte";

export default function Menus() {
  const { produits } = useCatalogue();
  const [type, setType] = useState<Produit["type"]>("unite");
  const [tri, setTri] = useState(1);
  return (
    <main>
      <section className="space-y-8 pb-4 pt-8">
        <Titre titre="La Carte des Menus" texte="Une part à la fois ou tout un festin : choisissez." />
        <div className="flex justify-center gap-4">
          {(["unite", "pack"] as const).map((t, k) => (
            <motion.button key={t} onClick={() => setType(t)} aria-pressed={type === t} animate={{ rotate: k ? 10 : -10, scale: type === t ? 1.08 : 0.92 }} whileHover={{ y: -12 }} className="w-[38vw] max-w-60">
              <svg viewBox="0 0 200 240">
                <path d="M14 58 Q100 18 186 58 L100 232Z" className={type === t ? "fill-tomate" : "fill-white"} stroke="#5c0a12" strokeWidth="4" strokeLinejoin="round" />
                <path d="M14 56 Q100 8 186 56" className="fill-none stroke-corail" strokeWidth="26" strokeLinecap="round" />
                {[[60, 80], [142, 82], [82, 156], [118, 164], [100, 197]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="11" className="fill-braise" opacity="0.8" />)}
                <text x="100" y="122" textAnchor="middle" fontSize="38" className={`italic ${type === t ? "fill-white" : "fill-braise"}`}>{t === "unite" ? "Unité" : "Pack"}</text>
              </svg>
            </motion.button>
          ))}
        </div>
        <motion.button onClick={() => setTri(-tri)} whileTap={{ scale: 0.9 }} className="mx-auto block rounded-full border-2 border-braise bg-white px-6 py-3 text-braise">
          Prix {tri === 1 ? "croissant ↑" : "décroissant ↓"}
        </motion.button>
      </section>
      <AnimatePresence mode="wait">
        <motion.div key={type} exit={{ opacity: 0, y: 120 }} className="mx-auto mt-14 flex pb-24 flex-wrap justify-center gap-10 px-6 md:gap-16 md:px-8">
          {produits.filter((p) => p.type === type && p.actif !== false).sort((a, b) => (a.prix - b.prix) * tri).map((p, i) => (
            <div key={p.id} className="w-full max-w-md md:w-[28%]"><Carte p={p} i={i} direct /></div>
          ))}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
