"use client";
import { motion } from "framer-motion";
import { icone } from "@/lib/data";
import { useCatalogue } from "@/lib/serveur";

export default function Titre({ titre, texte }: { titre: string; texte: string }) {
  const { style } = useCatalogue();
  const part = (x: number) => (
    <motion.img src={icone(style)} alt="" className="size-10 md:size-16" initial={{ opacity: 0, x, rotate: x }} whileInView={{ opacity: 1, x: 0, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }} />
  );
  return (
    <div className="flex items-center justify-center gap-4 px-4 text-center md:gap-10">
      {part(-120)}
      <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <h2 className="text-3xl italic md:text-5xl">{titre}</h2>
        <p className="mt-2 text-tomate">{texte}</p>
      </motion.div>
      {part(120)}
    </div>
  );
}
