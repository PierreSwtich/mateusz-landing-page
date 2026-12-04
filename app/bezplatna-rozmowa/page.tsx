import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Bezpłatna rozmowa wstępna",
  description:
    "15 minut bez opłaty: opowiadasz o sprawie, adwokat mówi, czy może pomóc i jakich kosztów się spodziewać. Telefonicznie, online albo w kancelarii w Poznaniu.",
};

export default function CallPage() {
  const external = Boolean(site.bookingUrl);
  return (
    <>
      <header className="container page-head">
        <h1>Bezpłatna rozmowa wstępna</h1>
        <p className="lead">Piętnaście minut: poznaję Twój problem i mówię, co dalej. Bez zobowiązań.</p>
      </header>

      <section className="container section--s">
        <div className="split split--wide">
          <div className="split__text">
            <h2>Co się dzieje w te 15 minut</h2>
            <ol className="steps">
              <li>
                <div>
                  <h3>Ty opowiadasz</h3>
                  <p>Co się stało, na jakim etapie jest sprawa, czego oczekujesz.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Ja słucham i dopytuję</h3>
                  <p>O daty, strony i pisma, które już dostałeś.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Mówię, co dalej</h3>
                  <p>Czy mogę się tym zająć, jaki pierwszy krok i za ile.</p>
                </div>
              </li>
            </ol>
            <p>
              Rozmowa nie jest poradą prawną. Szczegóły w <Link href="/regulamin-rozmowy-wstepnej/">regulaminie</Link>.
            </p>
          </div>
          <aside className="aside" aria-labelledby="book-head">
            <h2 id="book-head">{external ? "Wybierz termin" : "Poproś o termin"}</h2>
            {external ? (
              <>
                <p>Kalendarz pokaże wolne godziny. Rozmowa odbywa się telefonicznie albo przez wideo, jak wolisz.</p>
                <p className="hero__actions">
                  <a className="btn" href={site.bookingUrl} rel="noopener">
                    Otwórz kalendarz
                  </a>
                </p>
                <p>
                  Albo zadzwoń: <a href={site.phoneHref}>{site.phone}</a>.
                </p>
              </>
            ) : (
              <>
                <p>
                  Napisz, kiedy Ci pasuje, albo zadzwoń: <a href={site.phoneHref}>{site.phone}</a>.
                </p>
                <LeadForm variant="rozmowa" topic="Bezpłatna rozmowa wstępna" />
              </>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
