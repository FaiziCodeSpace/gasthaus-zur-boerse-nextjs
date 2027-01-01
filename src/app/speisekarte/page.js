import Menu from "@/components/menu/Menu";
import { haus } from "@/lib/haus";

export const metadata = {
  title: "Speisekarte",
  description:
    "Die Speisekarte vom Gasthaus zur Börse in Celle: Mittagskarte, Celler Spezialitäten, Schnitzel, Grillgerichte, Burger, Fisch und Getränke mit Preisen.",
  alternates: { canonical: "/speisekarte" },
  openGraph: { title: "Speisekarte | Gasthaus zur Börse Celle", url: "/speisekarte" },
};

export default function SpeisekartePage() {
  return (
    <main>
      <div className="bretter border-b-2 border-balken">
        <div className="rand pb-14 pt-36 lg:pb-20 lg:pt-52">
          <h1 className="text-[clamp(3.2rem,11vw,9rem)] leading-[0.94] tracking-[-0.035em]">Speisekarte</h1>
          <p className="mt-5 max-w-xl text-xl leading-snug lg:text-2xl">Frisch gekocht, von Montag bis Freitag {haus.zeiten[0][1]} und am Wochenende {haus.zeiten[1][1]}.</p>
        </div>
      </div>
      <Menu />
    </main>
  );
}
