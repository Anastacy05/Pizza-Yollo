export type Produit = { id: string; type: "unite" | "pack"; nom: string; prix: number; photo: string; detail: string; actif?: boolean; contenu?: Record<string, number> };
export type Commande = { user?: { nom: string } | null; id: string; moyen: string; transaction: string; jour: string; heure: string; lieu: string; numero: string; total: number; statut: string; panier: { id: string; nom: string; viande: string; qte: number }[] };
export const PRODUITS: Produit[] = [
  { id: "princesse", type: "unite", nom: "Pizza Princesse", prix: 7000, photo: "/pizzas/pizza1.png", detail: "Généreuse et fondante." },
  { id: "verdure", type: "unite", nom: "Pizza Verdure", prix: 3500, photo: "/pizzas/pizza2.png", detail: "Épinards, herbes et mozzarella." },
  { id: "jardin", type: "unite", nom: "Pizza Jardin", prix: 4000, photo: "/pizzas/pizza5.png", detail: "Légumes frais de saison." },
  { id: "famille", type: "pack", nom: "Menu Dîner en Famille", prix: 20000, photo: "/pizzas/pizza6.png", detail: "1 pizza et 2 croque-monsieur." },
];
export const VIANDES = ["Poulet", "Viande hachée", "Crevettes"];
export const STYLES = ["defaut", "noel", "nouvel-an", "saint-valentin", "paques", "rentree", "ramadan", "tabaski"] as const;
export type Style = (typeof STYLES)[number];
// Ajouter ici les images de chaque style quand elles seront prêtes.
export const icone = (s: Style) => (s === "defaut" ? "/pizzas/pizza.png" : `/styles/${s}.png`);
export const LIVRAISON = 1000;
export const fcfa = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;
// Paragraphes de la landing page, à remplacer.
export const TEXTES: Record<Style, string> = {
  defaut: "Des pizzas préparées à la commande par la Cheffe Yollo, livrées chez vous. Chaque pâte est pétrie le matin, garnie généreusement puis cuite à la commande. Choisissez votre garniture, réservez votre créneau dès la veille et laissez la Cheffe Yollo s’occuper du reste.",
  noel: "Fêtez Noël autour de nos pizzas, à partager en famille. Chaque pâte est pétrie le matin, garnie généreusement puis cuite à la commande. Choisissez votre garniture, réservez votre créneau dès la veille et laissez la Cheffe Yollo s’occuper du reste.",
  "nouvel-an": "Commencez la nouvelle année avec une bonne pizza entre amis. Chaque pâte est pétrie le matin, garnie généreusement puis cuite à la commande. Choisissez votre garniture, réservez votre créneau dès la veille et laissez la Cheffe Yollo s’occuper du reste.",
  "saint-valentin": "Une pizza à deux pour célébrer la Saint Valentin. Chaque pâte est pétrie le matin, garnie généreusement puis cuite à la commande. Choisissez votre garniture, réservez votre créneau dès la veille et laissez la Cheffe Yollo s’occuper du reste.",
  paques: "Pour Pâques, réunissez les vôtres autour d’une pizza généreuse. Chaque pâte est pétrie le matin, garnie généreusement puis cuite à la commande. Choisissez votre garniture, réservez votre créneau dès la veille et laissez la Cheffe Yollo s’occuper du reste.",
  rentree: "C’est la rentrée : faites-vous plaisir après les cours. Chaque pâte est pétrie le matin, garnie généreusement puis cuite à la commande. Choisissez votre garniture, réservez votre créneau dès la veille et laissez la Cheffe Yollo s’occuper du reste.",
  ramadan: "Ramadan Kareem : commandez à l’avance pour la rupture du jeûne. Chaque pâte est pétrie le matin, garnie généreusement puis cuite à la commande. Choisissez votre garniture, réservez votre créneau dès la veille et laissez la Cheffe Yollo s’occuper du reste.",
  tabaski: "Bonne fête de Tabaski : des pizzas à partager en famille. Chaque pâte est pétrie le matin, garnie généreusement puis cuite à la commande. Choisissez votre garniture, réservez votre créneau dès la veille et laissez la Cheffe Yollo s’occuper du reste.",
};
