import { PrismaClient } from "@prisma/client";
import { LIVRAISON, PRODUITS, VIANDES } from "../lib/data";

export async function mocks(db: PrismaClient) {
  const unites = ([["paneer", "Pizza Paneer", 5000, 3], ["margherita", "Pizza Margherita", 3000, 4], ["hawaienne", "Pizza Hawaïenne", 6000, 7]] as const)
    .map(([id, nom, prix, n]) => ({ id, type: "unite", nom, prix, photo: `/pizzas/pizza${n}.png`, detail: "Préparée à la commande." }));
  const packs = ([
    ["duo", "Menu Duo", 10000, 1, { princesse: 1, margherita: 1 }],
    ["etudiant", "Menu Étudiant", 6000, 4, { margherita: 2 }],
    ["amis", "Menu Entre Amis", 18000, 6, { princesse: 1, paneer: 1, hawaienne: 1 }],
    ["vert", "Menu Végétarien", 11000, 2, { verdure: 1, jardin: 1, paneer: 1 }],
    ["fete", "Menu de Fête", 30000, 7, { princesse: 2, hawaienne: 2, jardin: 1 }],
  ] as const).map(([id, nom, prix, n, contenu]) => ({
    id, type: "pack", nom, prix, contenu, photo: `/pizzas/pizza${n}.png`,
    detail: Object.entries(contenu).map(([k, q]) => `${q} × ${[...PRODUITS, ...unites].find((p) => p.id === k)!.nom}`).join(", "),
  }));
  for (const p of [...unites, ...packs]) await db.produit.upsert({ where: { id: p.id }, update: { detail: p.detail }, create: p });

  const tous = [...PRODUITS, ...unites, ...packs];
  const commandes: [string, string, string, [string, number][]][] = [
    ["2026-07-12", "Bastos", "690000001", [["princesse", 2]]],
    ["2026-08-03", "Mvan", "670000002", [["duo", 1], ["verdure", 1]]],
    ["2026-08-21", "Melen", "690000003", [["etudiant", 2]]],
    ["2026-09-09", "Bastos", "690000001", [["famille", 1]]],
    ["2026-10-02", "Odza", "670000004", [["margherita", 3], ["paneer", 1]]],
    ["2026-10-30", "Mvan", "670000002", [["amis", 1]]],
    ["2026-11-14", "Melen", "690000005", [["jardin", 2], ["hawaienne", 1]]],
    ["2026-11-27", "Bastos", "690000006", [["fete", 1]]],
    ["2026-12-05", "Odza", "670000004", [["vert", 1], ["princesse", 1]]],
    ["2026-12-19", "Bastos", "690000001", [["duo", 2], ["margherita", 2]]],
  ];
  for (const [i, [jour, lieu, numero, lignes]] of commandes.entries()) {
    const panier = lignes.map(([id, qte], k) => ({ id, qte, nom: tous.find((p) => p.id === id)!.nom, viande: VIANDES[(i + k) % VIANDES.length] }));
    const total = lignes.reduce((s, [id, q]) => s + tous.find((p) => p.id === id)!.prix * q, LIVRAISON);
    const data = { jour, heure: "15:00", lieu, numero, total, panier, moyen: numero.startsWith("67") ? "MTN MoMo" : "Orange Money", transaction: `TEST${i + 1}`, statut: "payée", creee: new Date(jour) };
    await db.commande.upsert({ where: { id: `mock-${i + 1}` }, update: data, create: { id: `mock-${i + 1}`, ...data } });
  }
}
