"use client";
import BoutonCompte from "./BoutonCompte";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Ligne, useStored } from "@/lib/store";
import { ArrowLeft, CircleUserRound, House, Pizza, ShoppingCart } from "lucide-react";

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const [panier] = useStored<Ligne[]>("panier", []);
  const actif = (h: string) => `relative rounded-lg p-2 ${path.startsWith(h) ? "bg-braise" : ""}`;
  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between bg-tomate px-4 py-2 text-white md:px-6 md:py-4">
        <Link href="/" className="border-2 border-white px-6 py-2 text-xl italic">Logo</Link>
        <nav className="flex gap-3">
          <Link href="/menus" aria-label="Menus" className={actif("/menus")}><Pizza size={36} /></Link>
          <BoutonCompte className={actif("/compte") + actif("/admin")}>
            <CircleUserRound size={36} />
          </BoutonCompte>
          <Link href="/panier" aria-label="Panier" className={actif("/panier")}>
            <ShoppingCart size={36} />
            <span className="absolute -right-1 -top-1 rounded-full bg-white px-1.5 text-xs text-tomate">{panier.reduce((s, l) => s + l.qte, 0)}</span>
          </Link>
        </nav>
      </header>
      {!["/", "/admin", "/compte"].includes(path) && (
        <div className="flex gap-2 px-6 py-3 text-3xl">
          <button onClick={() => router.back()} aria-label="Retour"><ArrowLeft size={32} /></button>
          <Link href="/" aria-label="Accueil"><House size={32} /></Link>
        </div>
      )}
    </>
  );
}
