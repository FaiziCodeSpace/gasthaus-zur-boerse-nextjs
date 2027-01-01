"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { haus } from "@/lib/haus";

const arten = {
  tisch: { name: "Tisch", felder: ["datum", "uhrzeit", "personen"] },
  zimmer: { name: "Zimmer", felder: ["anreise", "abreise", "personen", "zimmerart"] },
  feier: { name: "Feier", felder: ["datum", "uhrzeit", "personen", "anlass"] },
  catering: { name: "Catering", felder: ["datum", "uhrzeit", "personen", "ort"] },
  frage: { name: "Frage", felder: [] },
};

const felder = {
  datum: { label: "Datum", type: "date" },
  uhrzeit: { label: "Uhrzeit", type: "time" },
  personen: { label: "Personen", type: "number", min: 1, max: 500, inputMode: "numeric" },
  anreise: { label: "Anreise", type: "date" },
  abreise: { label: "Abreise", type: "date" },
  zimmerart: { label: "Zimmer", auswahl: ["Doppelzimmer", "Einzelzimmer", "Familienzimmer", "Alle fünf Zimmer"] },
  anlass: { label: "Anlass", type: "text", placeholder: "z. B. Geburtstag", optional: true },
  ort: { label: "Lieferort", type: "text", placeholder: "Straße und Ort" },
};

const heute = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export default function ContactForm() {
  const gewuenscht = useSearchParams().get("art");
  const [art, setArt] = useState(Object.hasOwn(arten, gewuenscht || "") ? gewuenscht : "tisch");
  const [werte, setWerte] = useState({});
  const [stand, setStand] = useState("offen");
  const [meldung, setMeldung] = useState("");
  const danke = useRef(null);

  useEffect(() => {
    if (stand !== "fertig") return;
    danke.current?.focus({ preventScroll: true });
    danke.current?.scrollIntoView({ block: "start" });
  }, [stand]);

  const setze = (name) => (e) => setWerte((w) => ({ ...w, [name]: e.target.value }));

  const senden = async (e) => {
    e.preventDefault();
    if (stand === "sendet") return;
    if (art === "zimmer" && werte.abreise <= werte.anreise) {
      setMeldung("Die Abreise muss nach der Anreise liegen.");
      return;
    }
    setStand("sendet");
    setMeldung("");
    const angaben = Object.fromEntries(["name", "telefon", "email", "nachricht", "zusatz", ...arten[art].felder].map((n) => [n, werte[n] || ""]));
    try {
      const antwort = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ art, ...angaben }),
      });
      const daten = await antwort.json().catch(() => ({}));
      if (!antwort.ok || !daten.success) throw new Error(daten.error || "");
      setStand("fertig");
    } catch (fehler) {
      setMeldung(`${fehler.message && fehler.name !== "TypeError" ? fehler.message : "Das hat leider nicht geklappt."} Sie erreichen uns auch unter ${haus.telefon}.`);
      setStand("offen");
    }
  };

  if (stand === "fertig")
    return (
      <div ref={danke} tabIndex={-1} role="status" className="scroll-mt-10 animate-klar self-start outline-none bg-gelb p-8 lg:p-14">
        <span className="grid size-16 place-items-center bg-wein text-white"><Check size={34} strokeWidth={3} aria-hidden="true" /></span>
        <h2 className="mt-7 text-4xl lg:text-5xl">Vielen Dank, {werte.name}</h2>
        <p className="mt-5 max-w-lg text-xl leading-relaxed">
          Ihre Nachricht ist bei uns. Wir melden uns unter <b>{werte.telefon}</b>{art === "frage" ? "." : ". Fest gebucht ist erst, wenn wir es Ihnen bestätigt haben."}
        </p>
        <Link href="/speisekarte" className="knopf knopf-linie mt-8">Zur Speisekarte</Link>
      </div>
    );

  const feld = (name, { label, auswahl, optional, ...rest }, breit = "") => (
    <label key={name} className={`block ${breit}`}>
      <span className="mb-2 block font-bold">{label}{optional && <span className="font-normal text-lese"> (freiwillig)</span>}</span>
      {auswahl ? (
        <select name={name} required={!optional} value={werte[name] || ""} onChange={setze(name)} className="feld">
          <option value="" disabled>Bitte wählen</option>
          {auswahl.map((w) => <option key={w}>{w}</option>)}
        </select>
      ) : (
        <input name={name} required={!optional} value={werte[name] || ""} onChange={setze(name)} maxLength={120} className="feld" {...rest} {...(rest.type === "date" && { min: name === "abreise" && werte.anreise ? werte.anreise : heute(), suppressHydrationWarning: true })} />
      )}
    </label>
  );

  return (
    <form onSubmit={senden} className="self-start">
      <fieldset>
        <legend className="mb-3 font-bold">Worum geht es?</legend>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {Object.entries(arten).map(([key, { name }]) => (
            <label key={key} className={`flex min-h-14 cursor-pointer items-center justify-center border-2 px-3 text-center font-bold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-wein ${art === key ? "border-wein bg-wein text-white" : "border-[#cdbf9f] bg-white hover:border-balken"} ${key === "frage" ? "max-sm:col-span-2" : ""}`}>
              <input type="radio" name="art" value={key} checked={art === key} onChange={() => { setArt(key); setMeldung(""); }} className="sr-only" />
              {name}
            </label>
          ))}
        </div>
      </fieldset>

      {arten[art].felder.length > 0 && (
        <div key={art} className={`mt-8 grid animate-klar grid-cols-2 gap-x-4 gap-y-6 ${arten[art].felder.length === 3 ? "sm:grid-cols-3" : ""}`}>
          {arten[art].felder.map((name) => feld(name, felder[name], arten[art].felder.length === 3 && name === "personen" ? "col-span-2 sm:col-span-1" : ""))}
        </div>
      )}

      <div className="mt-8 grid gap-x-4 gap-y-6 sm:grid-cols-2">
        {feld("name", { label: "Ihr Name", type: "text", autoComplete: "name" })}
        {feld("telefon", { label: "Telefon", type: "tel", autoComplete: "tel", placeholder: "Für unsere Bestätigung" })}
        {feld("email", { label: "E-Mail", type: "email", autoComplete: "email", optional: true }, "sm:col-span-2")}
        <label className="block sm:col-span-2">
          <span className="mb-2 block font-bold">{art === "frage" ? "Ihre Frage" : <>Nachricht <span className="font-normal text-lese">(freiwillig)</span></>}</span>
          <textarea name="nachricht" rows={4} maxLength={2000} required={art === "frage"} value={werte.nachricht || ""} onChange={setze("nachricht")} className="feld resize-y" />
        </label>
        <label className="absolute -left-[9999px]" aria-hidden="true">Bitte leer lassen<input name="zusatz" tabIndex={-1} autoComplete="off" value={werte.zusatz || ""} onChange={setze("zusatz")} /></label>
      </div>

      {meldung && <p role="alert" className="mt-6 border-l-4 border-[#b3261e] bg-[#fbe9e6] px-5 py-4 font-semibold text-[#8a1c16]">{meldung}</p>}

      <button type="submit" disabled={stand === "sendet"} className="knopf knopf-wein mt-8 w-full sm:w-auto sm:min-w-64">
        {stand === "sendet" ? <><Loader2 size={21} className="animate-spin" aria-hidden="true" /> Wird gesendet</> : "Anfrage senden"}
      </button>
      <p className="mt-5 max-w-xl text-base text-lese">Wir nutzen Ihre Angaben nur, um Ihnen zu antworten. Mehr dazu in der <Link href="/datenschutz" className="verweis">Datenschutzerklärung</Link>.</p>
    </form>
  );
}
