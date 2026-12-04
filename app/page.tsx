import Link from "next/link";
import { Portrait } from "@/components/Portrait";
import { ProcessFigure } from "@/components/ProcessFigure";
import { MapEmbed } from "@/components/MapEmbed";
import { LeadForm } from "@/components/LeadForm";
import { areas } from "@/content/areas";
import { stages } from "@/content/process";
import { site, bookingHref } from "@/content/site";
import { getArticles, formatDate } from "@/lib/content";

export default function Home() {
  const articles = getArticles().slice(0, 2);
  return (
    <>
      <section className="hero container" aria-labelledby="hero-head">
        <div className="hero__grid">
          <div className="hero__text">
            <h1 id="hero-head">Najpierw rozmowa, potem sprawa.</h1>
            <p className="lead">Adwokat w Poznaniu i Olsztynie. Sprawy rodzinne, karne, cywilne, spadkowe, po ludzku.</p>
            <p className="hero__actions">
              <Link href={bookingHref} className="btn">
                Umów bezpłatną rozmowę
              </Link>
              <Link href="/czym-sie-zajmuje/" className="link">
                Czym się zajmuję
              </Link>
            </p>
            <p className="hero__fact">
              <b>
                15 <small>min</small>
              </b>
              <span>Rozmowa wstępna bez opłaty, zanim o czymkolwiek zdecydujesz.</span>
            </p>
          </div>
          <div className="hero__photo">
            <Portrait which="siedzi" slot="hero" priority position="50% 18%" />
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="areas-head">
        <header className="head">
          <h2 id="areas-head">Rozwód, spadek, słup na działce</h2>
          <p className="lead">Siedem obszarów dla osób i firm, w Poznaniu, Olsztynie i online.</p>
        </header>
        <ul className="rows">
          {areas.map((a) => (
            <li key={a.slug}>
              <h3>
                <Link href={a.slug === "sluzebnosc-przesylu" ? "/sluzebnosc-przesylu/" : `/czym-sie-zajmuje/#${a.slug}`}>{a.title}</Link>
              </h3>
              <p>{a.line}</p>
              <span className="rows__meta">
                {a.audience === "osoby" ? "osoby prywatne" : a.audience === "firmy" ? "firmy" : "osoby i firmy"}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section--s well" aria-labelledby="offer-head">
        <div className="container offer">
          <p className="offer__figure">
            <b>
              15 <small>min</small>
            </b>
            <span>0 zł</span>
          </p>
          <div className="offer__text">
            <h2 id="offer-head">Rozmowa wstępna, zanim cokolwiek zapłacisz</h2>
            <p className="lead">
              Opowiadasz, o co chodzi. Mówię, czy mogę pomóc i jakich kosztów się spodziewać. Decyzję podejmujesz po rozmowie.
            </p>
            <p className="hero__actions">
              <Link href={bookingHref} className="btn">
                Umów rozmowę
              </Link>
              <Link href="/bezplatna-rozmowa/" className="link">
                Jak to wygląda
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="process-head">
        <div className="split">
          <div className="split__text">
            <h2 id="process-head">Od rozmowy do wyroku lub ugody</h2>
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
            <p>
              <Link href="/zasady-wspolpracy/" className="link">
                Zasady współpracy
              </Link>
            </p>
          </div>
          <ProcessFigure />
        </div>
      </section>

      <section className="section--s well" aria-labelledby="know-head">
        <div className="container">
        <header className="head">
          <h2 id="know-head">Zanim zadzwonisz, poczytaj</h2>
          <p className="lead">Krótkie wpisy i e-book do pobrania.</p>
        </header>
        <ul className="rows rows--lead">
          <li>
            <h3>
              <Link href="/sluzebnosc-przesylu/">E-book: służebność przesyłu krok po kroku</Link>
            </h3>
            <p>Co Ci się należy za słup albo rurę na działce. Zostaw e-mail, dostaniesz go pierwszy.</p>
            <span className="rows__meta">w przygotowaniu</span>
          </li>
          {articles.map((a) => (
            <li key={a.slug}>
              <h3>
                <Link href={`/baza-wiedzy/${a.slug}/`}>{a.title}</Link>
              </h3>
              <p>{a.lead}</p>
              <span className="rows__meta">
                <time dateTime={a.date}>{formatDate(a.date)}</time>
              </span>
            </li>
          ))}
        </ul>
        <p className="after-rows">
          <Link href="/baza-wiedzy/" className="link">
            Cała baza wiedzy
          </Link>
        </p>
        </div>
      </section>

      <section className="section--l container place" aria-labelledby="place-head">
        <header className="head">
          <h2 id="place-head">Kancelaria przy Mostowej</h2>
          <p className="lead">Poniedziałek do czwartku 9:00 do 17:00, piątek 9:00 do 15:00. Olsztyn po umówieniu.</p>
        </header>
        <dl className="facts facts--wide">
              <dt>Adres</dt>
              <dd>
                {site.address.street}, {site.address.postal} {site.address.city}
              </dd>
              <dt>Telefon</dt>
              <dd>
                <a href={site.phoneHref}>{site.phone}</a>
              </dd>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
              <dt>Instagram</dt>
              <dd>
                <a href={site.instagram.url} rel="noopener">
                  {site.instagram.handle}
                </a>
              </dd>
        </dl>
        <MapEmbed />
      </section>

      <section className="section container" aria-labelledby="close-head">
        <div className="close">
          <div className="close__text">
            <h2 id="close-head">Napisz, od czego zaczynamy</h2>
            <LeadForm variant="kontakt" />
          </div>
          <Portrait which="stoi" slot="close" position="50% 15%" />
        </div>
      </section>
    </>
  );
}
