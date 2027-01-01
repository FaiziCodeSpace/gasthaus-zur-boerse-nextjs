import Image from "next/image";

export default function Haus() {
  return (
    <section id="willkommen" className="rand grid gap-10 py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20 lg:py-36">
      <div className="lg:order-2 lg:self-end">
        <h2 className="gross">Das gelbe Haus an der Heerstraße</h2>
        <p className="mt-7 text-xl leading-relaxed text-lese">
          Unsere Familie kocht hier nach Rezepten, die von einer Generation zur nächsten gegangen sind. Das Gemüse richtet
          sich nach der Jahreszeit, das Fleisch kommt frisch aus der Pfanne oder vom Grill.
        </p>
        <p className="mt-5 text-xl leading-relaxed text-lese">
          Drinnen sitzen Sie auf weichen Bänken, draußen im grünen Biergarten. Und wenn es spät wird, bleiben Sie einfach über Nacht.
        </p>
      </div>
      <div className="grid grid-cols-[3fr_2fr] items-end gap-3 sm:gap-5 lg:order-1">
        <div className="relative col-span-2 aspect-[4/3]">
          <Image src="/images/welcome/welcome-gasthaus-aussen-celle.webp" alt="Das gelbe Fachwerkhaus mit Efeu an der Hannoverschen Heerstraße" fill sizes="(min-width: 1024px) 54vw, 92vw" className="object-cover object-[80%_50%]" />
        </div>
        <div className="relative aspect-[3/2]">
          <Image src="/images/hero/hero-biergarten-terrasse-celle.webp" alt="Biergarten mit grüner Hecke und Abendsonne" fill sizes="(min-width: 1024px) 32vw, 56vw" className="object-cover" />
        </div>
        <div className="relative aspect-square self-start">
          <Image src="/images/hero/hero-restaurant-flur-celle.webp" alt="Gaststube mit Deckenbalken und weinroter Sitzbank" fill sizes="(min-width: 1024px) 21vw, 36vw" className="object-cover object-[35%_50%]" />
        </div>
      </div>
    </section>
  );
}
