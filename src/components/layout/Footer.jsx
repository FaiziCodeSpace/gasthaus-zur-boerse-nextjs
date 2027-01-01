import Image from "next/image";
import Link from "next/link";
import { FaInstagram } from "react-icons/fa";
import { haus } from "@/lib/haus";

export default function Footer() {
  return (
    <footer className="auf-dunkel bg-balken pb-28 text-putz sm:pb-10">
      <div className="rand grid gap-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:pt-24">
        <div>
          <Image src="/images/logos/logo-hell.webp" alt="Gasthaus zur Börse, Westercelle" width={520} height={182} sizes="200px" className="h-16 w-auto" />
          <p className="mt-6 max-w-xs text-putz/80">Deutsche Küche, Fleisch vom Grill und fünf Gästezimmer in Celle.</p>
        </div>
        <div>
          <h2 className="mb-4 text-2xl">Besuchen</h2>
          <p className="text-putz/80">{haus.strasse}<br />{haus.ort}</p>
          <a href={haus.route} target="_blank" rel="noopener noreferrer" className="verweis mt-2 inline-block py-1 font-semibold">Route planen</a>
        </div>
        <div>
          <h2 className="mb-4 text-2xl">Fragen</h2>
          <a href={haus.telefonLink} className="block py-1 font-semibold tabular-nums hover:text-gelb">{haus.telefon}</a>
          <a href={`mailto:${haus.email}`} className="block break-all py-1 text-putz/80 hover:text-gelb">{haus.email}</a>
          <a href={haus.instagram} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2.5 py-1 hover:text-gelb"><FaInstagram size={21} aria-hidden="true" /> Instagram</a>
        </div>
        <div>
          <h2 className="mb-4 text-2xl">Seiten</h2>
          <ul className="text-putz/80">
            {[["Speisekarte", "/speisekarte"], ["Zimmer", "/#zimmer"], ["Saisonkalender", "/#saisonal"], ["Kontakt", "/kontakt"]].map(([name, href]) => (
              <li key={href}><Link href={href} className="inline-block py-1 hover:text-gelb">{name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="rand mt-16">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-putz/20 pt-6 text-base text-putz/80">
          <p>© {new Date().getFullYear()} Gasthaus zur Börse</p>
          <p className="flex gap-7">
            <Link href="/impressum" className="py-1 hover:text-gelb">Impressum</Link>
            <Link href="/datenschutz" className="py-1 hover:text-gelb">Datenschutz</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
