"use client";

import Image from "next/image";
import { useState } from "react";

const monate = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];

const saisons = [
  {
    name: "Spargel",
    zeit: "April bis Juni",
    spannen: [[3, 5]],
    gerichte: [{ name: "Frischer weißer Spargel", text: "Zart gekocht, mit Sauce Hollandaise, Schinken und Salzkartoffeln.", bild: "/images/seasonal/weisser-spargel-gasthaus-zur-boerse-celle.webp" }],
  },
  {
    name: "Pfifferlinge",
    zeit: "Juni bis Oktober",
    spannen: [[5, 9]],
    gerichte: [
      { name: "Pfifferlings-Schnitzel", text: "Knuspriges Schnitzel mit cremiger Pfifferlings-Rahmsauce.", bild: "/images/seasonal/pfifferlings-schnitzel-gasthaus-zur-boerse-celle.webp" },
      { name: "Pfifferlings-Spätzle", text: "Hausgemachte Spätzle mit frischen Pfifferlingen, Butter und Kräutern.", bild: "/images/seasonal/pfifferlings-pasta-gasthaus-zur-boerse-celle.webp" },
    ],
  },
  {
    name: "Gans & Ente",
    kurz: "Gans",
    zeit: "November und Dezember",
    spannen: [[10, 11]],
    gerichte: [{ name: "Gebratene Gans und Ente", text: "Zu Martini und Weihnachten, langsam gebraten, mit Rotkohl und Semmelknödeln.", bild: "/images/seasonal/gebratene-ente-und-gans-gasthaus-zur-boerse-celle.webp" }],
  },
  {
    name: "Grünkohl",
    zeit: "September bis März",
    spannen: [[0, 2], [8, 11]],
    gerichte: [
      { name: "Grünkohl mit Pinkel", text: "Der norddeutsche Winterklassiker, mit geräucherter Pinkelwurst, Speck und Kartoffeln.", bild: "/images/seasonal/gruenkohl-mit-pinkel-gasthaus-zur-boerse-celle.webp" },
      { name: "Knusprige Schweinshaxe", text: "Mit knuspriger Kruste, Sauerkraut und Kartoffelknödeln.", bild: "/images/seasonal/schweinshaxe-gasthaus-zur-boerse-celle.webp" },
    ],
  },
];

const laeuft = (saison, monat) => saison.spannen.some(([von, bis]) => monat >= von && monat <= bis);

export default function Saison({ monat }) {
  const [aktiv, setAktiv] = useState(() => Math.max(0, saisons.findIndex((s) => laeuft(s, monat))));
  const saison = saisons[aktiv];
  const jetzt = laeuft(saison, monat);

  return (
    <section id="saisonal" className="rand py-20 lg:py-36">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-20">
        <h2 className="gross">Das Jahr auf dem Teller</h2>
        <p className="max-w-md text-xl leading-relaxed text-lese">Manches gibt es nur, wenn es wirklich Zeit dafür ist. Tippen Sie auf eine Saison.</p>
      </div>

      <div className="mt-12 lg:mt-16">
        <ol className="grid grid-cols-12 border-b-2 border-balken text-center text-base sm:text-lg" aria-label="Monate">
          {monate.map((name, i) => (
            <li key={name} aria-current={i === monat ? "date" : undefined} className={`py-2 ${i === monat ? "bg-balken font-bold text-putz" : "text-lese"}`}>
              <span aria-hidden="true" className="lg:hidden">{name[0]}</span>
              <span className="max-lg:sr-only">{name}</span>
            </li>
          ))}
        </ol>
        <div className="relative">
          <span aria-hidden="true" className="absolute inset-y-0 bg-balken/8" style={{ left: `${(monat / 12) * 100}%`, width: `${100 / 12}%` }} />
          {saisons.map((s, i) => (
            <div key={s.name} className="relative grid grid-cols-12 border-b border-balken/15 py-2">
              {s.spannen.map(([von, bis], k) => (
                <button
                  key={von}
                  type="button"
                  onClick={() => setAktiv(i)}
                  aria-pressed={aktiv === i}
                  tabIndex={k ? -1 : undefined}
                  aria-label={`${s.name}, ${s.zeit}`}
                  style={{ gridColumn: `${von + 1} / ${bis + 2}`, gridRow: 1 }}
                  className={`min-h-13 truncate px-1.5 text-left text-base font-bold transition-colors duration-200 sm:px-4 sm:text-lg ${aktiv === i ? "bg-wein text-white" : "bg-gelb hover:bg-gelb-tief"}`}
                >
                  {s.kurz ? <><span className="sm:hidden">{s.kurz}</span><span className="max-sm:hidden">{s.name}</span></> : s.name}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div key={saison.name} className={`mt-10 grid animate-klar gap-8 lg:mt-14 ${saison.gerichte.length > 1 ? "lg:grid-cols-2" : "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-20"}`} aria-live="polite">
        {saison.gerichte.length === 1 ? (
          <>
            <div className="relative aspect-video bg-stube"><Image src={saison.gerichte[0].bild} alt={saison.gerichte[0].name} fill sizes="(min-width: 1024px) 54vw, 92vw" className="object-cover" /></div>
            <div>
              <p className="font-bold text-wein">{jetzt ? "Gerade ist Saison" : saison.zeit}</p>
              <h3 className="mt-2 text-4xl lg:text-5xl">{saison.gerichte[0].name}</h3>
              <p className="mt-4 text-xl text-lese">{saison.gerichte[0].text}</p>
            </div>
          </>
        ) : (
          saison.gerichte.map((g) => (
            <div key={g.name}>
              <div className="relative aspect-video bg-stube"><Image src={g.bild} alt={g.name} fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" /></div>
              <p className="mt-5 font-bold text-wein">{jetzt ? "Gerade ist Saison" : saison.zeit}</p>
              <h3 className="mt-1.5 text-3xl lg:text-4xl">{g.name}</h3>
              <p className="mt-3 max-w-lg text-lg text-lese">{g.text}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
