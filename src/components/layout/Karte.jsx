"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { haus } from "@/lib/haus";

export default function Karte({ className = "" }) {
  const [an, setAn] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#dfe5cf] ${className}`}>
      {an ? (
        <iframe src={haus.karte} title="Karte: Gasthaus zur Börse in Celle" className="size-full animate-klar border-0" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <>
          <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
            <g fill="none" stroke="#fff" strokeLinecap="round">
              <path d="M210 460C250 330 300 250 330 190S400 60 430-30" strokeWidth="26" />
              <path d="M-20 300C90 285 190 290 285 282M340 175C430 190 520 180 640 150M395 95C480 100 560 70 640 60M-20 150C80 160 200 130 352 140" strokeWidth="12" />
              <path d="M90 440L120 285M160 145L140-20M500 185L520 440M60 155L40 290" strokeWidth="8" />
            </g>
            <path d="M600 330C540 320 520 380 470 440H620Z" fill="#c4d1ad" />
            <path d="M-10-10H110C120 40 70 90-10 90Z" fill="#c4d1ad" />
          </svg>
          <div className="relative flex size-full flex-col items-center justify-center gap-5 p-6 text-center">
            <span className="grid size-16 place-items-center bg-wein text-white"><MapPin size={30} aria-hidden="true" /></span>
            <button type="button" onClick={() => setAn(true)} className="knopf bg-balken text-putz hover:bg-wein">Karte anzeigen</button>
            <p className="max-w-xs bg-[#dfe5cf]/90 px-2 text-base leading-snug">Dabei werden Daten an Google übertragen.</p>
          </div>
        </>
      )}
    </div>
  );
}
