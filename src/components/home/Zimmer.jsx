import Image from "next/image";
import Link from "next/link";

const zimmer = [
  ["Doppelzimmer", "Drei Zimmer", "Für zwei, die nach dem Essen nicht mehr fahren möchten.", "/images/rooms/doppelzimmer-gasthaus-zur-boerse-celle.webp", "Doppelzimmer mit frischer weißer Bettwäsche am Fenster"],
  ["Einzelzimmer", "Ein Zimmer", "Ruhig gelegen, für Alleinreisende und Geschäftsreisende.", "/images/rooms/einzelzimmer-gasthaus-zur-boerse-celle.webp", "Einzelzimmer mit Holzboden und Blick ins Grüne"],
  ["Familienzimmer", "Ein Zimmer", "Mit Doppelbett und einem Einzelbett, damit alle zusammen bleiben.", "/images/rooms/familienzimmer-gasthaus-zur-boerse-celle.webp", "Geräumiges Familienzimmer mit Holzboden"],
];

export default function Zimmer() {
  return (
    <section id="zimmer" className="bretter">
      <div id="gastehaus" className="rand grid gap-x-16 gap-y-12 py-20 lg:grid-cols-2 lg:py-32 xl:gap-x-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="gross">Bleiben Sie über Nacht</h2>
          <p className="mt-7 max-w-lg text-xl leading-relaxed">
            Fünf Zimmer hat unser Gästehaus, jedes schlicht, warm und sauber. Wer alle fünf nimmt, hat das Haus für sich.
          </p>
          <Link href="/kontakt?art=zimmer" className="knopf knopf-wein mt-9">Zimmer anfragen</Link>
        </div>
        <ul className="grid gap-12">
          {zimmer.map(([name, zahl, text, bild, alt]) => (
            <li key={name}>
              <div className="relative aspect-[5/4] border-[clamp(8px,0.9vw,14px)] border-[#fffdf5] shadow-[0_18px_36px_-14px_rgb(90_55_10/0.6)]">
                <Image src={bild} alt={alt} fill sizes="(min-width: 1024px) 44vw, 92vw" className="object-cover" />
              </div>
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-3xl lg:text-4xl">{name}</h3>
                <p className="font-semibold">{zahl}</p>
              </div>
              <p className="mt-2 max-w-lg">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
