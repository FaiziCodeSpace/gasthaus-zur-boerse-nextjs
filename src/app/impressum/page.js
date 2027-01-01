export const metadata = {
    title: "Impressum",
    description:
        "Impressum des Gasthaus zur Börse in Celle gemäß § 5 DDG — Anbieterkennzeichnung, Kontaktdaten und rechtliche Hinweise.",
    alternates: {
        canonical: "/impressum",
    },
    openGraph: {
        title: "Impressum | Gasthaus zur Börse Celle",
        description: "Impressum und Anbieterkennzeichnung des Gasthaus zur Börse in Celle gemäß § 5 DDG.",
        url: "/impressum",
    },
};

export default function ImpressumPage() {
    return (
        <main>
            <div className="bretter border-b-2 border-balken">
                <div className="rand pb-14 pt-36 lg:pb-20 lg:pt-52">
                    <h1 className="text-[clamp(2.9rem,10vw,8rem)] leading-[0.94] tracking-[-0.035em]">Impressum</h1>
                    <p className="mt-5 max-w-2xl text-xl leading-snug">Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</p>
                </div>
            </div>

            <div className="rand py-16 lg:py-28"><div className="max-w-3xl flex flex-col gap-14">
                <section>
                    <h2 className="mb-4 text-3xl">
                        Angaben zum Anbieter
                    </h2>
                    <div className="text-lese leading-relaxed flex flex-col gap-1">
                        <p className="font-bold text-balken">Gasthaus zur Börse</p>
                        <p>Inhaber: Rakan Keti</p>
                        <p>Hannoversche Heerstraße 132</p>
                        <p>29227 Celle</p>
                        <p>Deutschland</p>
                    </div>
                </section>
                <section>
                    <h2 className="mb-4 text-3xl">
                        Kontakt
                    </h2>
                    <div className="text-lese leading-relaxed flex flex-col gap-1">
                        <p>
                            Telefon:{" "}
                            <a href="tel:+4951419937973" className="verweis text-balken">
                                05141 9937973
                            </a>
                        </p>
                        <p>
                            E-Mail:{" "}
                            <a href="mailto:gasthauszuerboerse@web.de" className="verweis text-balken">
                                gasthauszuerboerse@web.de
                            </a>
                        </p>
                    </div>
                </section>
                <section>
                    <h2 className="mb-4 text-3xl">
                        Haftungsausschluss
                    </h2>
                    <div className="text-lese leading-relaxed flex flex-col gap-4">
                        <div>
                            <h3 className="font-bold text-balken mb-1 font-sans text-xl tracking-normal">Haftung für Inhalte</h3>
                            <p>
                                Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
                                Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
                                Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten
                                nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als
                                Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
                                Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
                                Tätigkeit hinweisen.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-bold text-balken mb-1 font-sans text-xl tracking-normal">Haftung für Links</h3>
                            <p>
                                Unser Angebot kann Links zu externen Websites Dritter enthalten, auf deren Inhalte wir
                                keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
                                übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
                                Betreiber der Seiten verantwortlich. Eine permanente inhaltliche Kontrolle der
                                verlinkten Seiten ist ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht
                                zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend
                                entfernen.
                            </p>
                        </div>
                    </div>
                </section>
                <section>
                    <h2 className="mb-4 text-3xl">
                        Urheberrecht
                    </h2>
                    <p className="text-lese leading-relaxed">
                        Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem
                        deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
                        Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des
                        jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten,
                        nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom
                        Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Sollten Sie trotzdem auf
                        eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis.
                        Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
                    </p>
                </section>
                <section>
                    <h2 className="mb-4 text-3xl">
                        Externe Links
                    </h2>
                    <p className="text-lese leading-relaxed">
                        Diese Website kann Links zu externen Webseiten Dritter enthalten (z. B. Google Maps, soziale
                        Netzwerke), auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten
                        ist stets der jeweilige Anbieter verantwortlich. Wir haben keine Kenntnis von rechtswidrigen
                        Inhalten auf diesen Seiten. Eine permanente inhaltliche Kontrolle der verlinkten Seiten findet
                        nicht statt. Bei Bekanntwerden von Rechtsverletzungen werden entsprechende Links umgehend
                        entfernt.
                    </p>
                </section>

            </div></div>
        </main>
    );
}
