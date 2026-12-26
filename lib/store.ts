"use client";
import { useEffect, useState } from "react";
export type Ligne = { id: string; viande: string; qte: number };

export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [pret, setPret] = useState(false);
  useEffect(() => {
    const read = () => {
      try { const s = localStorage.getItem(key); if (s) setValue(JSON.parse(s)); } catch {}
    };
    read();
    setPret(true);
    window.addEventListener("stored", read);
    return () => window.removeEventListener("stored", read);
  }, [key]);
  const save = (next: T) => {
    localStorage.setItem(key, JSON.stringify(next));
    setValue(next);
    window.dispatchEvent(new Event("stored"));
  };
  return [value, save, pret] as const;
}
