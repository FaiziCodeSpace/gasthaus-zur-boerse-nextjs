import Image from "next/image";
import Link from "next/link";

const liefern = [
  ["Lieferung", "Ab 10 km Entfernung gilt ein Mindestbestellwert von 75 €."],
  ["Catering", "Wir kommen bis 20 km weit zu Ihnen."],
  ["Vorlauf", "Bitte sagen Sie uns mindestens 3 Tage vorher Bescheid."],
];

export default function Feiern() {
  return (
    <section id="events">
      <div className="auf-dunkel relative bg-stube text-white">
        <div className="relative h-[62svh] min-h-96 lg:absolute lg:inset-0 lg:h-auto">
          <Image src="/images/events/events-veranstaltung-gasthaus-boerse-celle.webp" alt="Gäste stoßen in der Gaststube miteinander an" fill sizes="100vw" className="object-cover object-[55%_40%]" />
          <span className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-stube),transparent_60%)] lg:bg-[linear-gradient(90deg,rgb(28_20_16/0.94)_8%,rgb(28_20_16/0.55)_48%,rgb(28_20_16/0.05)_80%)]" />
        </div>
        <div className="rand relative -mt-24 pb-20 lg:mt-0 lg:flex lg:min-h-[46rem] lg:flex-col lg:justify-center lg:py-32">
          <h2 className="gross max-w-[11ch]">Feiern Sie bei uns</h2>
          <p className="mt-7 max-w-lg text-xl leading-relaxed text-white/85">Hochzeit, Geburtstag, Jubiläum oder Firmenfeier: Sie bringen die Gäste mit, wir kümmern uns um Essen, Getränke und Tische.</p>
          <div><Link href="/kontakt?art=feier" className="knopf knopf-gelb mt-9">Feier anfragen</Link></div>
        </div>
      </div>

      <div className="rand grid gap-10 py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-32">
        <div className="relative aspect-[3/2]">
          <Image src="/images/events/catering-gasthaus-boerse-celle.webp" alt="Buffet mit Schnitzel, Bratkartoffeln, Spätzle und Rotkohl" fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
        </div>
        <div>
          <h2 className="text-[clamp(2.2rem,4.4vw,4rem)]">Oder wir kommen zu Ihnen</h2>
          <dl className="mt-8 border-t-2 border-balken">
            {liefern.map(([was, wie]) => (
              <div key={was} className="grid gap-x-6 border-b border-balken/20 py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="font-bold">{was}</dt>
                <dd className="text-lese">{wie}</dd>
              </div>
            ))}
          </dl>
          <Link href="/kontakt?art=catering" className="knopf knopf-linie mt-9">Catering anfragen</Link>
        </div>
      </div>
    </section>
  );
}
