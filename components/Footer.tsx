import { Camera, CirclePlay, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const infos = [
    [Phone, "Orange : 690 00 00 00"],
    [Phone, "MTN : 670 00 00 00"],
    [Mail, "contact@pizzayollo.cm"],
    [Camera, "Instagram : @pizzayollo"],
    [CirclePlay, "YouTube : Pizza Yollo"],
    [MapPin, "Bastos, Yaoundé"],
  ] as const;
  return (
    <footer className="grid min-h-96 content-center items-center justify-items-center gap-12 border-t-4 border-white bg-braise px-6 py-16 text-center text-xl text-white md:grid-cols-3 md:px-16">
      <ul className="space-y-4 text-left">
        {infos.map(([Icone, texte]) => (
          <li key={texte} className="flex items-center gap-3"><Icone size={22} />{texte}</li>
        ))}
      </ul>
      <div className="w-full max-w-xs space-y-5">
        <p className="italic">Une envie, une fête à organiser ? Écrivez-nous, la Cheffe Yollo vous répond.</p>
        <a href="mailto:contact@pizzayollo.cm" className="block rounded-2xl border-2 border-white p-5 transition hover:bg-tomate">Contactez-nous</a>
      </div>
      <div className="flex flex-col items-center gap-6 lg:flex-row"><p className="text-5xl italic">Pizza Yollo</p><img src="/pizzas/pizza.png" alt="" className="w-32" /></div>
    </footer>
  );
}
