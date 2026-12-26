"use client";
import { useEffect, useState } from "react";
import { changerStyle, getCommandes, marquerPayee, sauverProduit, supprimerProduit } from "@/app/actions";
import { recharger, useCatalogue } from "@/lib/serveur";
import { AnimatePresence, motion } from "framer-motion";
import CarteCommande from "@/components/CarteCommande";
import Modal from "@/components/Modal";
import Tableau from "@/components/Tableau";
import { Commande, Produit, PRODUITS, STYLES, Style, fcfa } from "@/lib/data";
import { Pencil, Trash } from "lucide-react";

const NOMS = ["Par défaut", "Noël", "Nouvel An", "Saint Valentin", "Pâques", "Rentrée scolaire", "Ramadan"];
const champ = "block w-full rounded-lg border-2 border-braise p-2";

async function reduire(f: File) {
  const img = await createImageBitmap(f);
  const k = Math.min(1, 600 / img.width);
  const c = Object.assign(document.createElement("canvas"), { width: img.width * k, height: img.height * k });
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/webp", 0.8);
}

export default function Admin() {
  const [onglet, setOnglet] = useState("Stats");
  const [deplie, setDeplie] = useState("");
  const { produits, style, session, pret } = useCatalogue();
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const [envoi, setEnvoi] = useState(false);
  const lire = () => getCommandes(true).then(setCommandes);
  useEffect(() => { lire(); }, []);
  const faire = async (action: Promise<unknown>) => {
    try { await action; recharger(); await lire(); return true; }
    catch { alert("Action impossible. Vérifiez la connexion et la configuration."); return false; }
  };
  const [edit, setEdit] = useState<Produit | null>(null);
  const [qtes, setQtes] = useState<Record<string, number>>({});

  const ouvrir = (p: Produit) => { setEdit(p); setQtes(p.contenu ?? {}); };
  const enregistrer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!edit) return;
    if (!edit.photo) return alert("Ajoutez une photo.");
    const contenu = Object.fromEntries(Object.entries(qtes).filter(([, q]) => q > 0));
    if (edit.type === "pack" && !Object.keys(contenu).length) return alert("Choisissez au moins un produit.");
    const p = edit.type === "pack" ? { ...edit, contenu, detail: Object.entries(contenu).map(([id, q]) => `${q} × ${produits.find((x) => x.id === id)?.nom}`).join(", ") } : edit;
    setEnvoi(true);
    if (await faire(sauverProduit(p))) setEdit(null);
    setEnvoi(false);
  };
  const payees = commandes.filter((c) => c.statut === "payée");
  const grouper = (paires: [string, number][]) => Object.entries(paires.reduce<Record<string, number>>((r, [k, v]) => ({ ...r, [k]: (r[k] ?? 0) + v }), {}));
  const stats: [string, [string, number][], (n: number) => string][] = [
    ["Par mois", grouper(payees.map((c) => [c.jour.slice(0, 7), c.total])), fcfa],
    ["Par quartier", grouper(payees.map((c) => [c.lieu, c.total])), fcfa],
    ["Par clients", grouper(payees.map((c) => [c.numero, c.total])), fcfa],
    ["Par produits", grouper(payees.flatMap((c) => c.panier.map((l): [string, number] => [produits.find((p) => p.id === l.id)?.nom ?? "Retiré", l.qte]))), (n) => `${n} vendu(s)`],
  ];
  const titres: Record<string, string> = { Stats: "Consultez vos Stats", Menus: "Modifiez vos Menus", Styles: "Choisissez votre Style", Commandes: "Vos Commandes" };

  if (!pret) return <main />;
  if (session?.role !== "admin") return <main className="p-8">Connectez-vous avec le compte administrateur (icône compte).</main>;

  return (
    <Tableau nom="Carla" titre={titres[onglet]} onglets={Object.keys(titres)} actif={onglet} choisir={setOnglet}>
      {onglet === "Stats" && (
        <div className="grid gap-6 lg:grid-cols-2">
          {stats.map(([titre, lignes, format]) => {
            const max = Math.max(1, ...lignes.map(([, v]) => v));
            const ouvert = deplie === titre;
            return (
              <div key={titre} className="self-start rounded-2xl bg-white p-6 shadow-lg">
                <button onClick={() => setDeplie(ouvert ? "" : titre)} aria-expanded={ouvert} className="flex w-full justify-between text-2xl italic">{titre}<span>{ouvert ? "▲" : "▼"}</span></button>
                <AnimatePresence>
                  {ouvert && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                      {lignes.length ? [...lignes].sort((x, y) => (titre === "Par mois" ? x[0].localeCompare(y[0]) : y[1] - x[1])).map(([k, v]) => (
                        <div key={k} className="mt-4">
                          <p className="flex justify-between"><span>{k}</span><span>{format(v)}</span></p>
                          <motion.div initial={{ width: 0 }} animate={{ width: `${(v / max) * 100}%` }} transition={{ duration: 0.8 }} className="h-5 rounded-full bg-tomate" />
                        </div>
                      )) : <p className="mt-4">Aucune commande.</p>}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
      {onglet === "Menus" && (
        <div className="grid gap-8 lg:grid-cols-2">
          {(["unite", "pack"] as const).map((type) => (
            <div key={type} className="rounded-2xl bg-white p-6 shadow-lg">
              <h2 className="text-3xl italic">{type === "unite" ? "Unités" : "Packs"}</h2>
              {produits.filter((p) => p.type === type).map((p) => (
                <div key={p.id} className="flex items-center gap-3 border-b border-corail py-4">
                  <input type="checkbox" aria-label="Visible au menu" checked={p.actif !== false} onChange={(e) => faire(sauverProduit({ ...p, actif: e.target.checked }))} className="size-6 accent-tomate" />
                  <span className="flex-1">{p.nom} · {fcfa(p.prix)}</span>
                  <button onClick={() => ouvrir(p)} aria-label="Modifier"><Pencil /></button>
                  <button onClick={() => confirm(`Supprimer ${p.nom} ?`) && faire(supprimerProduit(p.id))} aria-label="Supprimer"><Trash /></button>
                </div>
              ))}
              <button onClick={() => ouvrir({ id: crypto.randomUUID(), type, nom: "", prix: 0, photo: "", detail: "" })} className="mt-6 rounded-full bg-tomate px-6 py-3 text-white">+ Ajouter</button>
            </div>
          ))}
        </div>
      )}
      {onglet === "Commandes" && (
        <div className="grid gap-8 lg:grid-cols-2">
          {commandes.map((c, i) => <CarteCommande key={c.id} c={c} i={i} payer={() => faire(marquerPayee(c.id))} />)}
          {!commandes.length && <p>Aucune commande.</p>}
        </div>
      )}
      {onglet === "Styles" && (
        <div className="mx-auto max-w-xl space-y-3">
          {STYLES.map((s, i) => (
            <button key={s} role="switch" aria-checked={s === style} onClick={() => faire(changerStyle(s))} className="flex w-full items-center justify-between rounded-2xl bg-white p-5 text-2xl shadow">
              {NOMS[i]}
              <span className={`flex w-16 rounded-full p-1 ${s === style ? "justify-end bg-tomate" : "bg-braise/30"}`}><span className="size-6 rounded-full bg-white" /></span>
            </button>
          ))}
        </div>
      )}
      {edit && (
        <Modal titre={edit.type === "pack" ? "Pack" : "Produit à l’unité"} fermer={() => setEdit(null)}>
          <form onSubmit={enregistrer} className="space-y-4">
            <label className="block">Nom<input required value={edit.nom} onChange={(e) => setEdit({ ...edit, nom: e.target.value })} className={champ} /></label>
            <label className="block">Prix (FCFA)<input required type="number" min={1} value={edit.prix || ""} onChange={(e) => setEdit({ ...edit, prix: Number(e.target.value) })} className={champ} /></label>
            <label className="block">Photo<input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const photo = await reduire(f); setEdit((x) => x && { ...x, photo }); } }} className={champ} /></label>
            {edit.photo && <img src={edit.photo} alt="" className="h-32" />}
            {edit.type === "pack" && produits.filter((p) => p.type === "unite").map((p) => (
              <label key={p.id} className="flex justify-between">{p.nom}<input type="number" min={0} value={qtes[p.id] ?? 0} onChange={(e) => setQtes({ ...qtes, [p.id]: Number(e.target.value) })} className="w-20 rounded border border-braise" /></label>
            ))}
            <button disabled={envoi} className="rounded-full bg-tomate px-6 py-3 text-white disabled:opacity-50">{envoi ? "Envoi…" : "Enregistrer"}</button>
          </form>
        </Modal>
      )}
    </Tableau>
  );
}
