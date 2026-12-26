"use client";
import { useCatalogue } from "@/lib/serveur";
import Link from "next/link";
import { motion } from "framer-motion";
import { Produit, Style, fcfa, icone } from "@/lib/data";
import { useStored } from "@/lib/store";

export default function Carte({ p, i = 0, direct = false }: { p: Produit; i?: number; direct?: boolean }) {
  const { style } = useCatalogue();
  const apparition = { opacity: 1, y: 0, transition: { delay: Math.min(i, 8) * 0.2, duration: 0.7 } };
  return (
    <motion.article initial={{ opacity: 0, y: 140 }} {...(direct ? { animate: apparition } : { whileInView: apparition, viewport: { once: true } })} whileHover={{ y: -12, scale: 1.03 }} className="relative rounded-2xl border-4 border-braise bg-braise">
      <img src={icone(style)} alt="" className="absolute -right-4 -top-4 z-10 w-16" />
      <div className="overflow-hidden rounded-xl">
      <Link href={`/produits/${p.id}`} className="block pt-3">
        <div className="group relative overflow-hidden bg-white">
          <img src={p.photo} alt={p.nom} className="aspect-[4/3] w-full object-contain p-3 transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-braise/45 opacity-0 transition duration-500 group-hover:opacity-100" />
        </div>
      </Link>
      <div className="flex items-center justify-between bg-braise p-5 text-white">
        <div><h3 className="text-2xl italic">{p.nom}</h3><p>{fcfa(p.prix)}</p></div>
        <Link href={`/produits/${p.id}`} aria-label={`Choisir la garniture de ${p.nom}`} className="grid size-12 place-items-center rounded-full bg-tomate text-2xl text-white">+</Link>
      </div>
      </div>
    </motion.article>
  );
}
