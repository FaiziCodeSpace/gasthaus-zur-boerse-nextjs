"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { haus } from "@/lib/haus";

export default function Hero() {
  const weg = useRef(null);

  useEffect(() => {
    const el = weg.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const teil = (name) => el.querySelector(`[data-${name}]`);
    const [haut, text, links, rechts, raum, gruss, fenster] = ["haut", "text", "links", "rechts", "raum", "gruss", "fenster"].map(teil);
    let ziel = { s: 1, x: 0, y: 0, strecke: 1 };
    let frame = 0;

    const messen = () => {
      haut.style.transform = "none";
      const r = fenster.getBoundingClientRect();
      const b = haut.getBoundingClientRect();
      const mx = r.left - b.left + r.width / 2;
      const my = r.top - b.top + r.height / 2;
      haut.style.transformOrigin = `${mx}px ${my}px`;
      ziel = {
        s: Math.max(b.width / r.width, b.height / r.height) * 1.24,
        x: b.width / 2 - mx,
        y: b.height / 2 - my,
        strecke: el.offsetHeight - window.innerHeight,
      };
      malen();
    };

    const malen = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / ziel.strecke));
      const auf = Math.min(1, p / 0.42);
      const rein = Math.min(1, Math.max(0, (p - 0.12) / 0.7));
      const weich = rein * rein * (3 - 2 * rein);
      const s = Math.exp(Math.log(ziel.s) * weich);
      const zug = ziel.s > 1 ? (s - 1) / (ziel.s - 1) : 0;
      haut.style.transform = `translate3d(${ziel.x * zug}px, ${ziel.y * zug}px, 0) scale(${s})`;
      haut.style.visibility = rein >= 1 ? "hidden" : "visible";
      text.style.opacity = String(1 - Math.min(1, Math.max(0, (p - 0.1) / 0.22)));
      text.inert = p > 0.3;
      const winkel = 1 - Math.pow(1 - auf, 2);
      links.style.transform = `rotateY(${-122 * winkel}deg)`;
      rechts.style.transform = `rotateY(${122 * winkel}deg)`;
      raum.style.transform = `scale(${1.16 - 0.16 * weich})`;
      gruss.style.opacity = String(Math.min(1, Math.max(0, (p - 0.78) / 0.16)));
    };

    const scroll = () => {
      frame ||= requestAnimationFrame(malen);
    };
    messen();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", messen);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", messen);
    };
  }, []);

  const fluegel = (seite) => (
    <span data-links={seite === "links" ? "" : undefined} data-rechts={seite === "rechts" ? "" : undefined} className={`absolute inset-y-0 w-1/2 border-[clamp(7px,0.75vw,12px)] border-white shadow-[inset_0_0_0_1px_rgb(58_36_23/0.18)] will-change-transform ${seite === "links" ? "left-0 origin-left" : "right-0 origin-right"}`}>
      <span className="absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.34),rgb(255_255_255/0.05)_34%,rgb(255_255_255/0.16)_58%,transparent_72%)]" />
      <span className="absolute inset-x-0 top-1/3 h-[clamp(4px,0.4vw,7px)] -translate-y-1/2 bg-white" />
      <span className="absolute inset-x-0 top-2/3 h-[clamp(4px,0.4vw,7px)] -translate-y-1/2 bg-white" />
      <span className="absolute inset-y-0 left-1/2 w-[clamp(4px,0.4vw,7px)] -translate-x-1/2 bg-white" />
    </span>
  );

  return (
    <section ref={weg} className="relative h-[230svh] [--h:39%] [--l:13%] [--o:54%] [--w:74%] motion-reduce:h-svh breit:[--h:66%] breit:[--l:60%] breit:[--o:18%] breit:[--w:30%]">
      <div className="sticky top-0 h-svh min-h-[40rem] overflow-hidden breit:min-h-[21rem] bg-stube">
        <div data-raum className="absolute inset-0 will-change-transform">
          <Image src="/images/hero/hero-restaurant-innen-celle.webp" alt="Gedeckte Tische und lederne Sitzbänke in der Gaststube" fill priority sizes="100vw" className="object-cover object-[72%_50%] breit:object-[30%_50%]" />
          <span className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_12_8/0.82),rgb(20_12_8/0.1)_55%)]" />
        </div>

        <div data-gruss className="absolute inset-x-0 bottom-0 pb-28 text-white opacity-0 sm:pb-16 breit:pb-20">
          <p className="rand font-serif text-[clamp(2.4rem,10.6vw,8.5rem)] leading-[0.95] tracking-[-0.03em]">Kommen Sie rein.</p>
        </div>

        <div data-haut className="absolute inset-0 will-change-transform">
          <div className="bretter absolute inset-0 [clip-path:polygon(evenodd,0_0,100%_0,100%_100%,0_100%,0_0,var(--l)_var(--o),calc(var(--l)_+_var(--w))_var(--o),calc(var(--l)_+_var(--w))_calc(var(--o)_+_var(--h)),var(--l)_calc(var(--o)_+_var(--h)),var(--l)_var(--o))]" />

          <div data-fenster className="absolute [height:var(--h)] [left:var(--l)] [perspective:1400px] [top:var(--o)] [width:var(--w)]">
            <span className="absolute -inset-[clamp(10px,1.1vw,18px)] border-[clamp(10px,1.1vw,18px)] border-[#fffdf5] shadow-[0_2px_0_rgb(58_36_23/0.25),0_22px_40px_-12px_rgb(90_55_10/0.5)]" />
            <span className="absolute inset-0 shadow-[inset_0_10px_26px_rgb(0_0_0/0.55)]" />
            {fluegel("links")}
            {fluegel("rechts")}
            <span className="absolute -inset-x-[clamp(20px,2.2vw,36px)] top-[calc(100%_+_clamp(10px,1.1vw,18px))] h-[clamp(12px,1.3vw,20px)] bg-[#fffdf5] shadow-[0_10px_18px_-4px_rgb(90_55_10/0.55)]" />
          </div>

          <div data-text className="rand absolute inset-x-0 top-0 h-full">
            <div className="flex h-[52%] flex-col justify-end pb-[5%] pt-20 breit:h-full breit:w-[56%] breit:justify-center breit:pb-0 breit:pt-[4.5rem]">
              <h1 className="text-[clamp(2.9rem,13.6vw,4.6rem)] leading-[0.94] tracking-[-0.035em] breit:text-[clamp(2.8rem,min(8.1vw,17svh),9rem)]">
                Gasthaus<br />zur Börse
              </h1>
              <p className="mt-4 max-w-[30rem] text-[1.1rem] leading-snug sm:text-xl breit:mt-[3.4svh] breit:text-[clamp(1.1rem,1.75vw,1.55rem)]">
                Deutsche Küche, Fleisch vom Grill und fünf Gästezimmer in Celle.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 breit:mt-[4.2svh]">
                <Link href="/speisekarte" className="knopf knopf-wein max-sm:flex-auto max-md:!px-3 max-sm:!min-h-13 max-xs:!px-2 max-xs:text-base">Speisekarte</Link>
                <Link href="/kontakt?art=tisch" className="knopf knopf-linie max-sm:flex-auto max-md:!px-3 max-sm:!min-h-13 max-xs:!px-2 max-xs:text-base">Tisch reservieren</Link>
              </div>
              <p className="mt-[4.2svh] hidden text-lg breit:[@media(min-height:38rem)]:block">
                Montag bis Freitag {haus.zeiten[0][1]},<br />am Wochenende {haus.zeiten[1][1]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
