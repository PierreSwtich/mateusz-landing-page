import type { Metadata } from "next";
import Link from "next/link";
import { ProcessFigure } from "@/components/ProcessFigure";
import { stages, billing } from "@/content/process";
import { faq } from "@/content/faq";
import { bookingHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Zasady współpracy",
  description:
    "Jak wygląda współpraca z adwokatem krok po kroku: bezpłatna rozmowa wstępna, konsultacja, prowadzenie sprawy i rozliczenie. Ryczałt albo stawka godzinowa, ustalone przed rozpoczęciem.",
};

export default function RulesPage() {
  return (
    <>
      <header className="container page-head">
        <h1>Jak wygląda współpraca</h1>
        <p className="lead">Cztery etapy, od rozmowy do rozliczenia. Koszty ustalamy na początku.</p>
      </header>

      <section className="container section--s">
        <div className="split">
          <div className="split__text">
            <ol className="steps">
              {stages.map((s) => (
                <li key={s.n}>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.line}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <ProcessFigure />
        </div>
      </section>

      <section className="section--s well" aria-labelledby="billing-head">
        <div className="container">
          <header className="head">
            <h2 id="billing-head">Dwa sposoby rozliczenia</h2>
            <p className="lead">Zależy od sprawy. Zapisujemy to przed startem.</p>
          </header>
          <div className="compare">
            <div>
              <h3>{billing[0].title}</h3>
              <p>{billing[0].line}</p>
            </div>
            <span className="compare__rule" aria-hidden="true" />
            <div>
              <h3>{billing[1].title}</h3>
              <p>{billing[1].line}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="faq-head">
        <header className="head">
          <h2 id="faq-head">Pytania przed pierwszym kontaktem</h2>
        </header>
        <div className="disclosures">
          {faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <p className="after-rows hero__actions">
          <Link href={bookingHref} className="btn">
            Umów bezpłatną rozmowę
          </Link>
          <Link href="/kontakt/" className="link">
            Albo napisz
          </Link>
        </p>
      </section>
    </>
  );
}
