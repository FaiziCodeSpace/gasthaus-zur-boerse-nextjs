"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { haus } from "@/lib/haus";

const links = [
  ["Speisekarte", "/speisekarte"],
  ["Zimmer", "/#zimmer"],
  ["Feiern & Catering", "/#events"],
  ["Kontakt", "/kontakt"],
];

export default function Navbar() {
  const pathname = usePathname();
  const [offen, setOffen] = useState(false);
  const [fest, setFest] = useState(false);

  useEffect(() => {
    const check = () => setFest(window.scrollY > 24);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [pathname]);

  useEffect(() => {
    if (!offen) return;
    const close = (e) => e.key === "Escape" && setOffen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [offen]);

  const hell = fest || offen;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${hell ? "auf-dunkel bg-balken text-putz" : "text-balken"}`}>
      <nav aria-label="Hauptmenü" className={`rand relative z-10 flex items-center justify-between gap-6 transition-[height] duration-300 ${fest ? "h-[4.5rem]" : "h-20 lg:h-28"}`}>
        <Link href="/" onClick={() => setOffen(false)} aria-label="Gasthaus zur Börse, Startseite" className="relative block shrink-0">
          <Image src="/images/logos/logo-dunkel.webp" alt="" width={520} height={182} priority sizes="170px" className={`w-auto transition-[height,opacity] duration-300 ${fest ? "h-11" : "h-12 lg:h-15"} ${hell ? "opacity-0" : ""}`} />
          <Image src="/images/logos/logo-hell.webp" alt="" width={520} height={182} sizes="170px" className={`absolute left-0 top-0 h-full w-auto transition-opacity duration-300 ${hell ? "" : "opacity-0"}`} />
        </Link>

        <ul className="hidden items-center gap-9 font-semibold lg:flex">
          {links.map(([name, href]) => (
            <li key={href}>
              <Link href={href} aria-current={pathname === href ? "page" : undefined} className={`relative block py-2 after:absolute after:inset-x-0 after:bottom-0.5 after:h-[3px] after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-haus ${pathname === href ? "" : "after:scale-x-0 hover:after:scale-x-100"}`}>
                {name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 lg:gap-7">
          <a href={haus.telefonLink} className="hidden items-center gap-2.5 font-semibold tabular-nums xl:flex"><Phone size={19} aria-hidden="true" /> {haus.telefon}</a>
          <Link href="/kontakt?art=tisch" className={`knopf !min-h-12 !px-6 max-lg:hidden ${hell ? "knopf-gelb" : "knopf-wein"}`}>Tisch reservieren</Link>
          <button type="button" onClick={() => setOffen((o) => !o)} aria-expanded={offen} aria-controls="menue" className="-mr-2 flex min-h-12 items-center gap-3 px-2 font-bold lg:hidden">
            {offen ? "Schließen" : "Menü"}
            <span aria-hidden="true" className="relative block h-4 w-7">
              <span className={`absolute inset-x-0 h-[3px] bg-current transition-transform duration-300 ease-haus ${offen ? "top-[7px] rotate-45" : "top-0.5"}`} />
              <span className={`absolute inset-x-0 h-[3px] bg-current transition-transform duration-300 ease-haus ${offen ? "top-[7px] -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      <div id="menue" inert={!offen} className={`fixed inset-0 flex flex-col justify-between overflow-y-auto bg-balken px-5 pb-8 pt-28 transition-[opacity,visibility] duration-300 lg:hidden ${offen ? "visible opacity-100" : "invisible opacity-0"}`}>
        <ul>
          {[["Start", "/"], ...links].map(([name, href]) => (
            <li key={href} className="border-b border-putz/20">
              <Link href={href} onClick={() => setOffen(false)} className="block py-4 font-serif text-[2.1rem] leading-tight tracking-[-0.02em]">{name}</Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-3">
          <Link href="/kontakt?art=tisch" onClick={() => setOffen(false)} className="knopf knopf-gelb">Tisch reservieren</Link>
          <a href={haus.telefonLink} className="knopf knopf-linie"><Phone size={20} aria-hidden="true" /> {haus.telefon}</a>
        </div>
      </div>
    </header>
  );
}
