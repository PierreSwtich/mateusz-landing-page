import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageHead } from "@/components/PageHead";
import Link from "next/link";
import { StageList, Billing } from "@/components/Stages";
import { Offer } from "@/components/Offer";
import { faq } from "@/content/faq";

export const metadata: Metadata = {
  ...pageMeta("/zasady-wspolpracy/"),
  title: "Zasady współpracy",
  description:
    "Jak wygląda współpraca z adwokatem krok po kroku: bezpłatna rozmowa wstępna, konsultacja, prowadzenie sprawy i rozliczenie. Ryczałt albo stawka godzinowa, ustalone przed rozpoczęciem.",
};

export default function RulesPage() {
  return (
    <>
      <PageHead title="Jak wygląda współpraca" lead="Cztery etapy, od rozmowy do rozliczenia. Koszty ustalamy na początku." />

      <section className="container section climb" aria-labelledby="stages-head">
        <h2 id="stages-head">Cztery etapy</h2>
        <StageList />
      </section>

      <section className="section--s well" aria-labelledby="billing-head">
        <div className="container">
          <header className="head head--stack">
            <h2 id="billing-head">Dwa sposoby rozliczenia</h2>
            <p className="lead">Zależy od sprawy. Zapisujemy to przed startem.</p>
          </header>
          <div className="bill-wide">
            <Billing />
          </div>
        </div>
      </section>

      <section className="container section split split--faq" aria-labelledby="faq-head">
        <header>
          <h2 id="faq-head">Pytania przed pierwszym kontaktem</h2>
        </header>
        <div className="asks">
          {faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <Offer title="Zacznij od rozmowy" lead="Opowiesz, co się dzieje. Ja powiem, czy mogę się tym zająć i jakich kosztów się spodziewać.">
        <Link href="/kontakt/" className="link">
          Albo napisz
        </Link>
      </Offer>
    </>
  );
}
