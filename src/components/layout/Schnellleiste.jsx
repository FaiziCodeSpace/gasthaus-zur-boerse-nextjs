"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { haus } from "@/lib/haus";

export default function Schnellleiste() {
  const pathname = usePathname();
  const [da, setDa] = useState(false);

  useEffect(() => {
    const check = () => setDa(window.scrollY > window.innerHeight * 0.9);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [pathname]);

  if (pathname === "/kontakt") return null;

  return (
    <div inert={!da} className={`auf-dunkel fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px bg-balken pb-[env(safe-area-inset-bottom)] font-bold transition-transform duration-300 ease-haus sm:hidden ${da ? "" : "translate-y-full"}`}>
      <a href={haus.telefonLink} className="flex min-h-16 items-center justify-center gap-2.5 bg-balken text-putz"><Phone size={20} aria-hidden="true" /> Anrufen</a>
      <Link href="/kontakt?art=tisch" className="flex min-h-16 items-center justify-center bg-gelb text-balken">Tisch reservieren</Link>
    </div>
  );
}
