import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageHead } from "@/components/PageHead";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  ...pageMeta("/bezplatna-rozmowa/"),
  title: "Bezpłatna rozmowa wstępna",
  description:
    "15 minut bez opłaty: opowiadasz o sprawie, adwokat mówi, czy może pomóc i jakich kosztów się spodziewać. Telefonicznie, online albo w kancelarii w Poznaniu.",
};

export default function CallPage() {
  const external = Boolean(site.bookingUrl);
  return (
    <>
      <PageHead title="Bezpłatna rozmowa wstępna" tone="call" />

      <section className="container section--s">
        <div className="split split--book">
          <div className="split__text">
            <h2>Jak wygląda rozmowa</h2>
            <ol className="steps">
              <li>
                <div>
                  <h3>Ty opowiadasz</h3>
                  <p>Co się stało i czego oczekujesz.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Ja słucham i dopytuję</h3>
                  <p>O daty, strony i pisma, które już przyszły.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Mówię, co dalej</h3>
                  <p>Czy mogę się tym zająć i jakich kosztów się spodziewać.</p>
                </div>
              </li>
            </ol>
            <div className="split__call">
              <h3>Wolisz zadzwonić?</h3>
              <a className="phone-big phone-big--s" href={site.phoneHref}>
                {site.phone}
              </a>
              <p className="where__line">{site.hoursShort}</p>
            </div>
            <p>
              Rozmowa nie jest poradą prawną. Szczegóły w <Link href="/regulamin-rozmowy-wstepnej/">regulaminie</Link>.
            </p>
          </div>
          <aside className="panel" aria-labelledby="book-head">
            <h2 id="book-head">{external ? "Wybierz termin" : "Poproś o termin"}</h2>
            {external ? (
              <>
                <p>Kalendarz pokaże wolne godziny. Rozmowa odbywa się telefonicznie albo przez wideo, jak wolisz.</p>
                <p className="do">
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
                <p>Oddzwonię albo napiszę w dni robocze i ustalimy termin.</p>
                <LeadForm variant="rozmowa" topic="Bezpłatna rozmowa wstępna" />
              </>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
