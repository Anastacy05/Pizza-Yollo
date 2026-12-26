"use server";
import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { v2 as cloudinary } from "cloudinary";
import { db } from "@/lib/db";
import { Commande, LIVRAISON, Produit, STYLES, Style, VIANDES } from "@/lib/data";

const signer = (id: string) => {
  if (!process.env.SESSION_SECRET) throw new Error("SESSION_SECRET manquant");
  return createHmac("sha256", process.env.SESSION_SECRET).update(id).digest("hex");
};
async function moi() {
  const [id, sig] = (await cookies()).get("session")?.value.split(".") ?? [];
  if (!id || !sig) return null;
  const a = Buffer.from(sig), b = Buffer.from(signer(id));
  return a.length === b.length && timingSafeEqual(a, b) ? db.user.findUnique({ where: { id } }) : null;
}
async function admin() {
  if ((await moi())?.role !== "admin") throw new Error("Accès refusé");
}
async function ouvrirSession(id: string) {
  (await cookies()).set("session", `${id}.${signer(id)}`, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 24 * 30 });
}

export async function getCatalogue() {
  const [u, produits, reglage] = await Promise.all([moi(), db.produit.findMany(), db.reglage.findUnique({ where: { id: 1 } })]);
  return {
    produits: produits as unknown as Produit[],
    style: (reglage?.style ?? "defaut") as Style,
    session: u ? { nom: u.nom, email: u.email, role: u.role } : null,
    favoris: u?.favoris ?? [],
  };
}

export async function inscrire(nom: string, email: string, mdp: string) {
  email = email.trim().toLowerCase();
  if (!nom.trim() || !email.includes("@") || mdp.length < 8) return "Informations invalides.";
  if (await db.user.findUnique({ where: { email } })) return "Cet email a déjà un compte.";
  const u = await db.user.create({ data: { nom: nom.trim(), email, mdp: await bcrypt.hash(mdp, 10) } });
  await ouvrirSession(u.id);
}
export async function connecter(email: string, mdp: string) {
  const u = await db.user.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!u || !(await bcrypt.compare(mdp, u.mdp))) return "Email ou mot de passe incorrect.";
  await ouvrirSession(u.id);
}
export async function deconnecter() {
  (await cookies()).delete("session");
}
export async function basculerFavori(id: string) {
  const u = await moi();
  if (!u) return;
  await db.user.update({ where: { id: u.id }, data: { favoris: u.favoris.includes(id) ? u.favoris.filter((x) => x !== id) : [...u.favoris, id] } });
}

export async function sauverProduit(p: Produit) {
  await admin();
  if (!p.nom.trim() || !Number.isInteger(p.prix) || p.prix < 1) throw new Error("Produit invalide");
  let photo = p.photo;
  if (photo.startsWith("data:image/")) photo = (await cloudinary.uploader.upload(photo, { folder: "pizza-yollo" })).secure_url;
  const data = { type: p.type, nom: p.nom.trim(), prix: p.prix, photo, detail: p.detail, actif: p.actif !== false, contenu: p.contenu };
  await db.produit.upsert({ where: { id: p.id }, update: data, create: { id: p.id, ...data } });
}
export async function supprimerProduit(id: string) {
  await admin();
  await db.produit.delete({ where: { id } });
}
export async function changerStyle(style: Style) {
  await admin();
  if (!STYLES.includes(style)) return;
  await db.reglage.upsert({ where: { id: 1 }, update: { style }, create: { style } });
}

type Saisie = { jour: string; heure: string; lieu: string; numero: string; moyen: string; transaction: string; panier: { id: string; viande: string; qte: number }[] };
export async function commander(s: Saisie) {
  const demain = new Date(Date.now() + 86400000).toLocaleDateString("en-CA", { timeZone: "Africa/Douala" });
  if (!(s.jour >= demain && s.heure >= "14:00")) return "Livraison au plus tôt demain, à partir de 14h.";
  if (!s.lieu.trim() || !s.numero.trim() || !s.transaction.trim() || !s.panier.length) return "Commande incomplète.";
  const produits = await db.produit.findMany({ where: { actif: true, id: { in: s.panier.map((l) => l.id) } } });
  const panier = [];
  let total = LIVRAISON;
  for (const l of s.panier) {
    const p = produits.find((x) => x.id === l.id);
    if (!p || !Number.isInteger(l.qte) || l.qte < 1 || !VIANDES.includes(l.viande)) return "Un article n’est plus disponible, vérifiez votre panier.";
    total += p.prix * l.qte; // prix recalculés côté serveur
    panier.push({ id: p.id, nom: p.nom, viande: l.viande, qte: l.qte });
  }
  const { jour, heure, lieu, numero, moyen, transaction } = s;
  await db.commande.create({ data: { jour, heure, lieu, numero, moyen, transaction, total, panier, userId: (await moi())?.id } });
}
export async function getCommandes(toutes: boolean) {
  const u = await moi();
  if (!u || (toutes && u.role !== "admin")) return [];
  return (await db.commande.findMany({ where: toutes ? {} : { userId: u.id }, orderBy: { creee: "desc" }, include: { user: { select: { nom: true } } } })) as unknown as Commande[];
}
export async function marquerPayee(id: string) {
  await admin();
  await db.commande.update({ where: { id }, data: { statut: "payée" } });
}
