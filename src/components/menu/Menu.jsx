"use client";

import { useEffect, useRef, useState } from "react";
import { speisen } from "@/lib/speisen";

const anker = (name) => name.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/[^a-z]+/g, "-");

export default function Menu() {
  const [aktiv, setAktiv] = useState(speisen[0].name);
  const leiste = useRef(null);

  useEffect(() => {
    const teile = [...document.querySelectorAll("[data-kategorie]")];
    const check = () => {
      const linie = window.innerHeight * 0.34;
      const treffer = teile.filter((t) => t.getBoundingClientRect().top <= linie).pop() || teile[0];
      setAktiv(treffer.dataset.kategorie);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  useEffect(() => {
    const box = leiste.current;
    const knopf = box.querySelector("[aria-current]");
    if (!knopf || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: knopf.offsetLeft - (box.clientWidth - knopf.offsetWidth) / 2, behavior: "smooth" });
  }, [aktiv]);

  return (
    <div className="lg:rand lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-20 xl:gap-28">
      <nav aria-label="Kategorien" className="sticky top-[4.5rem] z-30 border-b-2 border-balken bg-putz lg:top-28 lg:self-start lg:border-0 lg:pb-10 lg:pt-20">
        <ul ref={leiste} className="relative flex gap-1 overflow-x-auto px-4 [scrollbar-width:none] lg:block lg:px-0">
          {speisen.map(({ name }) => (
            <li key={name} className="shrink-0">
              <a href={`#${anker(name)}`} aria-current={aktiv === name ? "true" : undefined} className={`block whitespace-nowrap border-b-4 px-3 py-3.5 font-semibold transition-colors lg:border-b-0 lg:border-l-4 lg:px-5 lg:py-1.5 ${aktiv === name ? "border-wein text-wein" : "border-transparent text-lese hover:text-balken lg:border-balken/12"}`}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-5 pb-24 sm:px-[5vw] lg:px-0 lg:pb-36 lg:pt-6">
        {speisen.map(({ name, hinweis, gerichte }) => (
          <section key={name} id={anker(name)} data-kategorie={name} className="scroll-mt-9 pt-14 lg:scroll-mt-0 lg:pt-16">
            <h2 className="text-[clamp(2.3rem,4.6vw,4rem)]">{name}</h2>
            {hinweis && <p className="mt-4 max-w-2xl text-lese">{hinweis}</p>}
            <ul className="mt-6 border-t-2 border-balken">
              {gerichte.map((g) => (
                <li key={g.name} className="grid grid-cols-[2.2rem_1fr_auto] gap-x-2 border-b border-balken/15 py-4 sm:grid-cols-[2.8rem_1fr_auto] sm:gap-x-4">
                  <span className="pt-[0.2rem] text-base tabular-nums text-lese">{g.nr || ""}</span>
                  <div className="min-w-0">
                    <h3 className="font-sans text-[1.25rem] font-bold leading-snug tracking-normal">{g.name}</h3>
                    {g.text && <p className="mt-0.5 max-w-xl leading-snug text-lese">{g.text}</p>}
                  </div>
                  <dl className={`sm:col-start-3 sm:mt-0 sm:min-w-28 sm:text-right ${g.preise.length > 1 ? "col-span-2 col-start-2 mt-1.5 sm:col-span-1" : "pl-2 text-right"}`}>
                    {g.preise.map(([menge, preis]) => (
                      <div key={menge + preis} className={`flex sm:flex-row sm:justify-end sm:gap-4 ${g.preise.length > 1 ? "gap-4" : "flex-col-reverse items-end"}`}>
                        {menge && <dt className="leading-snug text-lese max-sm:min-w-20 sm:leading-[inherit]">{menge}</dt>}
                        <dd className="whitespace-nowrap font-bold tabular-nums sm:min-w-20">{preis}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="mt-14 max-w-xl text-lese">Fragen zu Zutaten oder Allergenen? Sprechen Sie uns im Haus an oder rufen Sie vorher an.</p>
      </div>
    </div>
  );
}
