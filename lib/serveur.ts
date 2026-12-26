"use client";
import { useEffect, useState } from "react";
import { getCatalogue } from "@/app/actions";

type Catalogue = Awaited<ReturnType<typeof getCatalogue>>;
const vide: Catalogue = { produits: [], style: "defaut", session: null, favoris: [] };
let cache: Promise<Catalogue> | null = null;
export function recharger() {
  cache = null;
  window.dispatchEvent(new Event("catalogue"));
}
export function useCatalogue() {
  const [etat, setEtat] = useState({ ...vide, pret: false });
  useEffect(() => {
    const lire = () => (cache ??= getCatalogue()).then((c) => setEtat({ ...c, pret: true })).catch(() => { cache = null; });
    lire();
    window.addEventListener("catalogue", lire);
    return () => window.removeEventListener("catalogue", lire);
  }, []);
  return etat;
}
