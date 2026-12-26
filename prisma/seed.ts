import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { PRODUITS } from "../lib/data";
import { mocks } from "./mocks";

const db = new PrismaClient();
async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase(), mdp = process.env.ADMIN_PASSWORD;
  if (!email || !mdp) throw new Error("ADMIN_EMAIL et ADMIN_PASSWORD requis");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error(`ADMIN_EMAIL invalide : "${email}" (exemple : nom@domaine.com)`);
  if (mdp.length < 8) throw new Error("ADMIN_PASSWORD doit contenir au moins 8 caractères");
  const hash = await bcrypt.hash(mdp, 10);
  await db.user.upsert({ where: { email }, update: { role: "admin", mdp: hash }, create: { email, nom: "Carla", role: "admin", mdp: hash } });
  for (const p of PRODUITS) await db.produit.upsert({ where: { id: p.id }, update: {}, create: p });
  if (process.argv.includes("--mocks")) await mocks(db);
}
main().finally(() => db.$disconnect());
