import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Scroll from "@/components/layout/Scroll";
import Schnellleiste from "@/components/layout/Schnellleiste";
import { haus, SITE_URL } from "@/lib/haus";

const serif = localFont({ src: "./fonts/young-serif.woff2", weight: "400", display: "swap", variable: "--font-haus" });
const sans = localFont({ src: "./fonts/atkinson.woff2", weight: "200 800", display: "swap", variable: "--font-lesen" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gasthaus zur Börse Celle | Restaurant & Gästehaus",
    template: "%s | Gasthaus zur Börse Celle",
  },
  description:
    "Gasthaus zur Börse in Celle: deutsche Küche, Fleisch vom Grill, saisonale Gerichte und fünf Gästezimmer an der Hannoverschen Heerstraße.",
  authors: [{ name: "Gasthaus zur Börse" }],
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/",
    siteName: "Gasthaus zur Börse Celle",
    title: "Gasthaus zur Börse Celle | Restaurant & Gästehaus",
    description: "Deutsche Küche, Fleisch vom Grill und fünf Gästezimmer in Celle.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: "#efd27a" };

const adresse = {
  "@type": "PostalAddress",
  streetAddress: haus.strasse,
  addressLocality: "Celle",
  postalCode: "29227",
  addressRegion: "Niedersachsen",
  addressCountry: "DE",
};
const gemeinsam = {
  url: SITE_URL,
  telephone: "+49 5141 9937973",
  email: haus.email,
  address: adresse,
  geo: { "@type": "GeoCoordinates", latitude: 52.599336, longitude: 10.069346 },
  sameAs: [haus.instagram],
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Gasthaus zur Börse",
    image: `${SITE_URL}/images/welcome/welcome-gasthaus-aussen-celle.webp`,
    servesCuisine: ["Deutsch", "Grill"],
    priceRange: "€€",
    hasMenu: `${SITE_URL}/speisekarte`,
    acceptsReservations: true,
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "11:00", closes: "22:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "10:00", closes: "23:00" },
    ],
    ...gemeinsam,
  },
  {
    "@context": "https://schema.org",
    "@type": "BedAndBreakfast",
    name: "Gästehaus zur Börse",
    image: `${SITE_URL}/images/rooms/doppelzimmer-gasthaus-zur-boerse-celle.webp`,
    numberOfRooms: 5,
    ...gemeinsam,
  },
];

export default function RootLayout({ children }) {
  return (
    <html lang="de" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Scroll />
        <Navbar />
        {children}
        <Footer />
        <Schnellleiste />
      </body>
    </html>
  );
}
