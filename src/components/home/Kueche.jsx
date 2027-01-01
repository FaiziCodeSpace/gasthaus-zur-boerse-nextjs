"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const gerichte = [
  {
    name: "Jägerschnitzel",
    text: "Knuspriges Schweineschnitzel mit Champignonrahmsauce und goldenen Bratkartoffeln.",
    bild: "/images/signatureDishes/jagerschnitzel-celle.webp",
    alt: "Jägerschnitzel mit Champignonrahmsauce und Bratkartoffeln",
  },
  {
    name: "Schweinshaxe",
    text: "Lange gebraten, mit krachender Kruste, Sauerkraut, Bratkartoffeln und Senf.",
    bild: "/images/signatureDishes/schweinshaxe-celle.webp",
    alt: "Schweinshaxe mit Sauerkraut und Bratkartoffeln",
  },
  {
    name: "Börse Spezial",
    text: "Schnitzel, mit Gouda, Pilzsoße und Hollandaise überbacken. Dazu Bratkartoffeln.",
    preis: "15,90 €",
    bild: "/images/welcome/card-traditionelle-deutsche-kuche.webp",
    alt: "Überbackenes Schnitzel mit Beilagen auf einem Holztisch",
  },
  {
    name: "Familien-Grillplatte",
    text: "Lammkotelett, Lammfleisch, Hähnchenspieß und Adana, mit Pommes oder Bulgur, Salat und Sauce.",
    preis: "ab 19,90 €",
    bild: "/images/welcome/card-hausgemachte-rezepte.webp",
    alt: "Große Grillplatte mit Spießen, Lamm und gegrilltem Gemüse",
  },
];

export default function Kueche() {
  const [aktiv, setAktiv] = useState(0);

  return (
    <section id="signaturgerichte" className="auf-dunkel bg-stube text-putz">
      <div className="rand grid gap-10 py-20 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20 lg:py-32">
        <div className="flex flex-col justify-between gap-12">
          <div>
            <h2 className="text-[clamp(1.9rem,2.6vw,2.5rem)]">Vier Gerichte, die zu uns gehören</h2>
            <p className="mt-3 text-xl text-putz/80">Auf der ganzen Karte stehen 67.</p>
          </div>
          <ul className="hidden lg:block">
            {gerichte.map((g, i) => (
              <li key={g.name} className="border-t border-putz/20 last:border-b">
                <button type="button" onMouseEnter={() => setAktiv(i)} onFocus={() => setAktiv(i)} onClick={() => setAktiv(i)} aria-pressed={aktiv === i} className={`block w-full py-5 text-left transition-colors duration-300 ${aktiv === i ? "text-gelb" : "text-putz/55"}`}>
                  <span className="flex items-baseline justify-between gap-6">
                    <span className="font-serif whitespace-nowrap text-[clamp(2.1rem,3.6vw,3.9rem)] leading-none tracking-[-0.03em]">{g.name}</span>
                    {g.preis && <span className="shrink-0 text-xl font-semibold tabular-nums">{g.preis}</span>}
                  </span>
                  <span className={`grid transition-[grid-template-rows,opacity] duration-500 ease-haus ${aktiv === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <span className="overflow-hidden"><span className="block max-w-lg pt-4 text-putz/80">{g.text}</span></span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <Link href="/speisekarte" className="knopf knopf-gelb hidden self-start lg:inline-flex">Zur Speisekarte</Link>
        </div>

        <div className="relative hidden aspect-[4/5] overflow-hidden lg:block">
          {gerichte.map((g, i) => (
            <Image key={g.name} src={g.bild} alt={aktiv === i ? g.alt : ""} fill sizes="42vw" className={`object-cover transition-[opacity,scale] duration-700 ease-haus ${aktiv === i ? "scale-100 opacity-100" : "scale-105 opacity-0"}`} />
          ))}
        </div>

        <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:hidden">
          {gerichte.map((g) => (
            <li key={g.name} className="w-[80vw] max-w-sm shrink-0 snap-start">
              <span className="relative block aspect-[4/5]"><Image src={g.bild} alt={g.alt} fill sizes="80vw" className="object-cover" /></span>
              <h3 className="mt-5 text-[2rem]">{g.name}</h3>
              <p className="mt-2 text-putz/80">{g.text}</p>
              {g.preis && <p className="mt-2 font-semibold text-gelb">{g.preis}</p>}
            </li>
          ))}
        </ul>
        <Link href="/speisekarte" className="knopf knopf-gelb lg:hidden">Zur Speisekarte</Link>
      </div>
    </section>
  );
}
