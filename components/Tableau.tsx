"use client";
import { useCatalogue } from "@/lib/serveur";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, House } from "lucide-react";
import { motion } from "framer-motion";
import { Style, icone } from "@/lib/data";
import { useStored } from "@/lib/store";

export default function Tableau({ nom, titre, onglets, actif, choisir, children }: { nom: string; titre: string; onglets: string[]; actif: string; choisir: (o: string) => void; children: React.ReactNode }) {
  const { style } = useCatalogue();
  const router = useRouter();
  return (
    <main className="flex flex-col border-t-4 border-white md:flex-row">
      <aside className="flex items-center gap-3 overflow-x-auto border-white bg-braise p-5 max-md:border-b-4 md:border-r-4 text-white md:w-72 md:flex-col md:items-stretch">
        <div className="flex shrink-0 gap-4 md:mb-6">
          <button onClick={() => router.back()} aria-label="Retour"><ArrowLeft size={32} /></button>
          <Link href="/" aria-label="Accueil"><House size={32} /></Link>
        </div>
        <img src={icone(style)} alt="" className="w-20 md:mx-auto md:mb-8 md:w-32" />
        {onglets.map((o) => (
          <button key={o} onClick={() => choisir(o)} className={`rounded-xl px-5 py-4 text-left text-2xl italic ${o === actif ? "bg-tomate" : ""}`}>{o}</button>
        ))}
      </aside>
      <section className="min-h-[75vh] flex-1 p-6 md:p-10">
        <p className="text-2xl italic">Bienvenue, {nom} !</p>
        <motion.div key={actif} initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="my-6 text-center text-3xl md:my-8 md:text-4xl italic underline underline-offset-8">{titre}</h1>
          {children}
        </motion.div>
      </section>
    </main>
  );
}
