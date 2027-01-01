import { Suspense } from "react";
import ContactForm from "@/components/contact/ContactForm";
import Karte from "@/components/layout/Karte";
import { haus } from "@/lib/haus";

export const metadata = {
  title: "Kontakt & Reservierung",
  description:
    "Tisch, Zimmer, Feier oder Catering im Gasthaus zur Börse in Celle anfragen. Telefon 05141 9937973, Hannoversche Heerstraße 132.",
  alternates: { canonical: "/kontakt" },
  openGraph: { title: "Kontakt & Reservierung | Gasthaus zur Börse Celle", url: "/kontakt" },
};

export default function KontaktPage() {
  return (
    <main>
      <div className="bretter border-b-2 border-balken">
        <div className="rand pb-14 pt-36 lg:pb-20 lg:pt-52">
          <h1 className="text-[clamp(3.2rem,11vw,9rem)] leading-[0.94] tracking-[-0.035em]">Was dürfen wir vorbereiten?</h1>
          <p className="mt-7 text-xl leading-snug lg:text-2xl">
            Am schnellsten geht es per Telefon: <a href={haus.telefonLink} className="verweis whitespace-nowrap font-bold tabular-nums">{haus.telefon}</a>
          </p>
        </div>
      </div>

      <div className="rand grid gap-16 py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-24 lg:py-28">
        <Suspense fallback={<div className="min-h-[40rem]" />}>
          <ContactForm />
        </Suspense>
        <aside className="space-y-10 lg:border-l lg:border-balken/15 lg:pl-12">
          <div>
            <h2 className="text-3xl">Adresse</h2>
            <p className="mt-3">{haus.strasse}<br />{haus.ort}</p>
            <a href={haus.route} target="_blank" rel="noopener noreferrer" className="verweis mt-1 inline-block py-1 font-bold">Route planen</a>
          </div>
          <div>
            <h2 className="text-3xl">Geöffnet</h2>
            <dl className="mt-3">
              {haus.zeiten.map(([tage, zeit]) => (
                <div key={tage} className="mb-2"><dt className="text-lese">{tage}</dt><dd className="font-bold tabular-nums">{zeit}</dd></div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl">E-Mail</h2>
            <a href={`mailto:${haus.email}`} className="verweis mt-3 inline-block break-all">{haus.email}</a>
          </div>
          <Karte className="h-80" />
        </aside>
      </div>
    </main>
  );
}
