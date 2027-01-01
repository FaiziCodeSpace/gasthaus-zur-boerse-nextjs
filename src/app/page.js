import Hero from "@/components/home/Hero";
import Haus from "@/components/home/Haus";
import Kueche from "@/components/home/Kueche";
import Saison from "@/components/home/Saison";
import Zimmer from "@/components/home/Zimmer";
import Feiern from "@/components/home/Feiern";
import Besuch from "@/components/home/Besuch";

export const revalidate = 21600;

export const metadata = {
  title: { absolute: "Gasthaus zur Börse Celle | Restaurant & Gästehaus" },
  description:
    "Gasthaus zur Börse in Celle: deutsche Küche, Fleisch vom Grill, saisonale Gerichte und fünf Gästezimmer. Tisch reservieren: 05141 9937973.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const monat = Number(new Intl.DateTimeFormat("en", { timeZone: "Europe/Berlin", month: "numeric" }).format(new Date())) - 1;
  return (
    <main>
      <Hero />
      <Haus />
      <Kueche />
      <Saison monat={monat} />
      <Zimmer />
      <Feiern />
      <Besuch />
    </main>
  );
}
