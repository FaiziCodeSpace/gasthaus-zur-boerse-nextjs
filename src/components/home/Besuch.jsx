import Karte from "@/components/layout/Karte";
import { haus } from "@/lib/haus";

export default function Besuch() {
  return (
    <section className="grid border-t-2 border-balken lg:grid-cols-2">
      <div className="bretter px-5 py-16 sm:px-[5vw] lg:py-28 lg:pl-[max(5vw,calc((100vw-96rem)/2+5.5rem))] lg:pr-16">
        <h2 className="gross">Bis gleich</h2>
        <p className="mt-7 text-2xl leading-snug">{haus.strasse}<br />{haus.ort}</p>
        <dl className="mt-8 max-w-md">
          {haus.zeiten.map(([tage, zeit]) => (
            <div key={tage} className="flex flex-wrap justify-between gap-x-6 border-t border-balken/30 py-3">
              <dt>{tage}</dt><dd className="font-bold tabular-nums">{zeit}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={haus.telefonLink} className="knopf knopf-wein tabular-nums">{haus.telefon}</a>
          <a href={haus.route} target="_blank" rel="noopener noreferrer" className="knopf knopf-linie">Route planen</a>
        </div>
      </div>
      <Karte className="min-h-96" />
    </section>
  );
}
