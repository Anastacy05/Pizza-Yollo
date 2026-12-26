"use client";
import { useCatalogue } from "@/lib/serveur";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ModalAuth from "./ModalAuth";

export default function BoutonCompte({ className, children }: { className: string; children: React.ReactNode }) {
  const { session } = useCatalogue();
  const [ouvert, setOuvert] = useState(false);
  const router = useRouter();
  if (session) return <Link href={session.role === "admin" ? "/admin" : "/compte"} aria-label="Mon compte" className={className}>{children}</Link>;
  return (
    <>
      <button onClick={() => setOuvert(true)} aria-label="Se connecter" className={className}>{children}</button>
      {ouvert && <ModalAuth fermer={() => setOuvert(false)} connecte={(role) => { setOuvert(false); router.push(role === "admin" ? "/admin" : "/compte"); }} />}
    </>
  );
}
