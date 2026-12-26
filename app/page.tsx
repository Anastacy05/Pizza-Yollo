"use client";
import { useCatalogue } from "@/lib/serveur";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BoutonCompte from "@/components/BoutonCompte";
import Titre from "@/components/Titre";
import Carte from "@/components/Carte";
import { Produit, PRODUITS, Style, TEXTES } from "@/lib/data";
import { useStored } from "@/lib/store";

const N = 7;
export default function Accueil() {
  const { produits, style } = useCatalogue();
  const [i, setI] = useState(1);
  useEffect(() => { const t = setInterval(() => setI((v) => (v % N) + 1), 4000); return () => clearInterval(t); }, []);
  return (
    <main className="overflow-hidden">
      <section className="relative flex md:min-h-[calc(100vh-5rem)] flex-col items-center justify-between overflow-hidden bg-cover bg-center pt-10 text-center text-white max-md:pt-32"
        style={{ backgroundColor: "#3d060c", backgroundImage: `linear-gradient(rgb(40 0 5 / .65), rgb(92 10 18 / .75)), url(/styles/hero-${style}.jpg)` }}>
        <AnimatePresence>
          {[-1, 1].map((c) => (
            <motion.div key={`${c}-${i}`} className={`pointer-events-none absolute top-2 w-28 md:top-0 md:w-96 ${c < 0 ? "left-0" : "right-0"}`}
              initial={{ x: c * 500, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: c * 500, opacity: 0 }} transition={{ duration: 0.9 }}>
              <img src={`/pizzas/pizza${i}-1.png`} alt="" className="w-full object-contain max-md:h-28" />
            </motion.div>
          ))}
        </AnimatePresence>
        <div className="relative">
          <h1 className="text-6xl italic md:text-9xl">Pizza Yollo</h1>
          <p className="mt-3 text-2xl italic">La pizza de vos rêves.</p>
        </div>
        <div className="relative mt-8 aspect-[2/1] shrink-0 max-md:order-last max-md:mt-6 w-[min(96vw,1150px,130vh)] overflow-hidden">
          <AnimatePresence>
            <motion.img key={i} src={`/pizzas/pizza${i}.png`} alt="Pizza du moment" className="absolute inset-x-0 top-0 aspect-square w-full object-contain"
              initial={{ rotate: -270, scale: 0.4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: 270, scale: 0.4, opacity: 0 }} transition={{ duration: 1.2, ease: "easeInOut" }} />
          </AnimatePresence>
        </div>
        <p className="absolute bottom-0 left-0 rounded-tr-full bg-braise py-8 pl-4 pr-12 text-left italic text-white max-md:hidden">Par<br />la Cheffe<br />Yollo</p>
        <BoutonCompte className="absolute bottom-6 right-6 rounded-xl border-2 border-white bg-tomate px-6 py-3 max-md:static max-md:mt-6">Se connecter</BoutonCompte>
      </section>
      <div className="border-t-4 border-braise" />
      <section className="space-y-16 px-8 pb-16 pt-24">
        <Titre titre="Nos coups de cœur" texte="Sorties du four, choisies par la Cheffe." />
        <div className="mx-auto grid max-w-7xl gap-14 sm:grid-cols-3 lg:gap-20">{produits.filter((p) => p.actif !== false).slice(0, 3).map((p, i) => <Carte key={p.id} p={p} i={i} />)}</div>
        <Link href="/menus" className="block text-center text-3xl italic underline underline-offset-8">Carte des Menus →</Link>
      </section>
      <div className="mx-8 h-1.5 rounded-full bg-braise md:mx-16" />
      <section className="grid items-center gap-12 px-8 py-20 md:grid-cols-2 md:gap-20 md:px-28 md:py-28">
        <div className="relative h-56 overflow-hidden rounded-3xl">
          <Image src={`/styles/image-${style}.jpg`} alt="Image de style" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <p className="text-2xl">{TEXTES[style]}</p>
      </section>
    </main>
  );
}
