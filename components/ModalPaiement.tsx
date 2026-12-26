"use client";
import { useState } from "react";
import Modal from "./Modal";
import { fcfa } from "@/lib/data";

const NUMEROS = { "Orange Money": "690 00 00 00", "MTN MoMo": "670 00 00 00" };
export default function ModalPaiement({ montant, fermer, confirmer }: { montant: number; fermer: () => void; confirmer: (p: { moyen: string; transaction: string }) => void }) {
  const [moyen, setMoyen] = useState<keyof typeof NUMEROS>("Orange Money");
  return (
    <Modal titre="Paiement" fermer={fermer}>
      <div className="flex gap-3">
        {(Object.keys(NUMEROS) as (keyof typeof NUMEROS)[]).map((m) => (
          <button key={m} onClick={() => setMoyen(m)} aria-pressed={m === moyen} className={`flex-1 rounded-xl border-2 border-braise py-4 ${m === moyen ? "bg-tomate text-white" : ""}`}>{m}</button>
        ))}
      </div>
      <p className="my-5">Envoyez <b>{fcfa(montant)}</b> au <b>{NUMEROS[moyen]}</b>, puis saisissez l’ID de la transaction reçu par SMS.</p>
      <form onSubmit={(e) => { e.preventDefault(); confirmer({ moyen, transaction: String(new FormData(e.currentTarget).get("transaction")) }); }} className="space-y-4">
        <input name="transaction" required placeholder="ID de transaction" className="block w-full rounded-lg border-2 border-braise p-3" />
        <button className="w-full rounded-full bg-tomate py-3 text-white">J’ai payé</button>
      </form>
    </Modal>
  );
}
