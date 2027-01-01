import nodemailer from "nodemailer";

const arten = { tisch: "Tischreservierung", zimmer: "Zimmeranfrage", feier: "Feier", catering: "Catering", frage: "Frage" };
const zeilen = {
  datum: "Datum", uhrzeit: "Uhrzeit", anreise: "Anreise", abreise: "Abreise", personen: "Personen",
  zimmerart: "Zimmer", anlass: "Anlass", ort: "Lieferort", name: "Name", telefon: "Telefon", email: "E-Mail", nachricht: "Nachricht",
};

const text = (wert, max = 120) =>
  typeof wert === "string" || typeof wert === "number" ? String(wert).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, max) : "";
const sicher = (wert) =>
  wert.replace(/[&<>"']/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[z]).replace(/\n/g, "<br>");
const schoen = (name, wert) => (/^\d{4}-\d{2}-\d{2}$/.test(wert) && name !== "nachricht" ? wert.split("-").reverse().join(".") : wert);

const gesehen = new Map();
const zuOft = (ip) => {
  const jetzt = Date.now();
  for (const [key, zeiten] of gesehen) if (jetzt - zeiten[zeiten.length - 1] > 3600000) gesehen.delete(key);
  const zeiten = (gesehen.get(ip) || []).filter((z) => jetzt - z < 3600000);
  if (zeiten.length >= 6) return true;
  gesehen.set(ip, [...zeiten, jetzt]);
  return false;
};

const antwort = (error, status) => Response.json({ success: false, error }, { status });

export async function POST(req) {
  let body;
  try {
    const roh = await req.text();
    if (roh.length > 10000) return antwort("Die Nachricht ist zu lang.", 413);
    body = JSON.parse(roh);
  } catch {
    return antwort("Die Anfrage konnte nicht gelesen werden.", 400);
  }
  if (!body || typeof body !== "object") return antwort("Die Anfrage konnte nicht gelesen werden.", 400);

  if (text(body.zusatz)) return Response.json({ success: true });

  const art = Object.hasOwn(arten, text(body.art)) ? text(body.art) : "frage";
  const daten = Object.fromEntries(Object.keys(zeilen).map((name) => [name, text(body[name], name === "nachricht" ? 2000 : 120)]));
  if (!daten.name) return antwort("Bitte geben Sie Ihren Namen an.", 400);
  if (daten.telefon.replace(/\D/g, "").length < 6) return antwort("Bitte prüfen Sie die Telefonnummer.", 400);
  if (daten.email && !/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(daten.email)) return antwort("Bitte prüfen Sie die E-Mail-Adresse.", 400);
  if (art === "frage" && !daten.nachricht) return antwort("Bitte schreiben Sie uns Ihre Frage.", 400);

  const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unbekannt";
  if (zuOft(ip)) return antwort("Das waren sehr viele Anfragen hintereinander.", 429);

  const inhalt = Object.entries(zeilen).filter(([name]) => daten[name]).map(([name, label]) => [label, schoen(name, daten[name])]);
  const einzeilig = (wert) => wert.replace(/\s+/g, " ");

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || "smtp.web.de",
      port: Number(process.env.EMAIL_PORT) || 587,
      secure: false,
      requireTLS: true,
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });
    await transporter.sendMail({
      from: { name: "Gasthaus zur Börse Website", address: process.env.EMAIL_USER },
      to: process.env.EMAIL_USER,
      ...(daten.email && { replyTo: { name: einzeilig(daten.name), address: daten.email } }),
      subject: einzeilig([arten[art], daten.name, schoen("datum", daten.datum || daten.anreise)].filter(Boolean).join(", ")),
      text: inhalt.map(([label, wert]) => `${label}: ${wert}`).join("\n"),
      html: `<div style="font-family:Arial,sans-serif;font-size:17px;line-height:1.5;color:#3a2417;max-width:600px">
<h2 style="background:#efd27a;margin:0;padding:18px 22px;font-size:24px">${arten[art]}</h2>
<table style="width:100%;border-collapse:collapse">${inhalt.map(([label, wert]) => `<tr><td style="padding:10px 22px;border-bottom:1px solid #e8dfc8;color:#5d4a3c;vertical-align:top;width:120px">${label}</td><td style="padding:10px 22px 10px 0;border-bottom:1px solid #e8dfc8;font-weight:bold">${sicher(wert)}</td></tr>`).join("")}</table></div>`,
    });
    return Response.json({ success: true });
  } catch (err) {
    console.error("Mail:", err.code || err.message);
    return antwort("Das hat leider nicht geklappt.", 502);
  }
}
