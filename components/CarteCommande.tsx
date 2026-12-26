"use client";
import { motion } from "framer-motion";
import { CalendarDays, CircleCheck, Clock, MapPin, Phone, Pizza, Receipt, User, Wallet } from "lucide-react";
import { Commande, fcfa } from "@/lib/data";

export default function CarteCommande({ c, i, payer }: { c: Commande; i: number; payer: () => void }) {
  const infos = [[CalendarDays, new Date(c.jour).toLocaleDateString("fr-FR")], [Clock, c.heure], [MapPin, c.lieu], [User, c.user?.nom ?? "Invité"]] as const;
  return (
    <motion.article initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 2) * 0.2, duration: 0.6 }} className="flex flex-col overflow-hidden rounded-2xl border-2 border-braise bg-white shadow-lg">
      <div className="grid grid-cols-2 gap-3 bg-braise p-5 text-white">
        {infos.map(([Icone, texte], k) => <p key={k} className="flex items-center gap-3"><Icone size={20} className="shrink-0" />{texte}</p>)}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <ul className="space-y-2">
          {c.panier.map((l) => (
            <li key={l.id + l.viande} className="grid grid-cols-[1.5rem_2.5rem_1fr_auto] items-center gap-2">
              <Pizza size={20} className="text-tomate" /><span>{l.qte} ×</span><span>{l.nom}</span><span className="text-tomate">{l.viande}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto grid grid-cols-[1.5rem_6rem_1fr] items-center gap-y-2 border-t-2 border-corail pt-4">
          <Receipt size={20} /><span>Total</span><b className="text-2xl text-tomate">{fcfa(c.total)}</b>
          <Phone size={20} /><span>Contact</span><a href={`tel:${c.numero}`} className="underline">{c.numero}</a>
          <Wallet size={20} /><span>{c.moyen === "MTN MoMo" ? "MoMo" : "OM"}</span><span className="break-all">ID {c.transaction}</span>
        </div>
        {c.statut === "payée"
          ? <p className="flex items-center gap-2 text-tomate"><CircleCheck size={20} />Payée</p>
          : <button onClick={payer} className="rounded-full bg-tomate py-2 text-white">Paiement reçu</button>}
      </div>
    </motion.article>
  );
}
