import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { Pole } from "@/components/Pole";
import { Steady } from "@/components/Steady";
import { Portrait } from "@/components/Portrait";
import { LeadForm } from "@/components/LeadForm";
import { JmMark } from "@/components/JmMark";
import { StageList, Billing } from "@/components/Stages";
import { areas } from "@/content/areas";
import { career } from "@/content/about";
import { site, bookingHref } from "@/content/site";

const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address.mapsQuery)}`;

export const metadata: Metadata = pageMeta("/");

export default function Home() {
  return (
    <div className="home">
      <section className="hero" aria-labelledby="hero-head">
        <div className="hero__pic">
          <Portrait which="siedzi" slot="hero" priority sizes="(min-width: 64rem) 55vw, 150vw" />
        </div>
        <div className="hero__ground" />
        <div className="cut hero__cut" />
        <div className="hero__text">
          <h1 id="hero-head">
            Najpierw rozmowa, <br />
            potem sprawa.
          </h1>
          <p className="lead">
            Adwokat w Poznaniu i Olsztynie. Rozmowa wstępna trwa do 15 minut i jest bezpłatna.
          </p>
          <p className="hero__do">
            <Link href={bookingHref} className="btn" data-books>
              Umów bezpłatną rozmowę
            </Link>
            <a href={site.phoneHref} className="hero__phone">
              {site.phone}
            </a>
          </p>
        </div>
      </section>

      <div className="matters">
        <section className="areas" id="sprawy" aria-labelledby="areas-head">
          <header className="areas__head">
            <h2 id="areas-head">Z czym możesz przyjść</h2>
            <p className="lead">Nie musisz wiedzieć, jaka to dziedzina prawa.</p>
          </header>
          <Steady className="index">
            {areas.map((a, i) => (
              <details key={a.slug} name="sprawy" open={i === 0}>
                <summary>
                  <h3>{a.title}</h3>
                  <span className="index__sign" aria-hidden="true" />
                </summary>
                <div className="index__more">
                  <ul>
                    {a.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {/* a plain link: a full navigation is what lights the chosen row there */}
                  <a className="link" href={a.slug === "sluzebnosc-przesylu" ? "/sluzebnosc-przesylu/" : `/czym-sie-zajmuje/#${a.slug}`}>
                    Co przygotować<span className="visually-hidden">: {a.title}</span>
                  </a>
                </div>
              </details>
            ))}
          </Steady>
        </section>

        <section className="me" aria-labelledby="me-head">
          <JmMark className="me__mark" />
          <div className="me__text">
            <h2 id="me-head">Tłumaczę prawo zwykłym językiem</h2>
            <p className="me__lead">
              Mówię wprost, co jest możliwe, co ryzykowne i ile to będzie kosztować.
            </p>
            <ol className="me__path">
              {career.map((c) => (
                <li key={c.year}>
                  <b>{c.year}</b>
                  <span>{c.what}</span>
                </li>
              ))}
            </ol>
            <Link href="/o-mnie/" className="link">
              Więcej o mnie
            </Link>
          </div>
        </section>
      </div>

      <div className="scene">
        <section className="call" id="rozmowa" aria-labelledby="call-head">
          <p className="num">
            <b>15</b>
            <span>
              minut <em>0 zł</em>
            </span>
          </p>
          <h2 id="call-head">Rozmowa, zanim zdecydujesz</h2>
          <dl className="call__how">
            <dt>Ty opowiadasz</dt>
            <dd>Co się stało i na jakim etapie jest sprawa.</dd>
            <dt>Ja dopytuję</dt>
            <dd>O daty, strony i pisma, które już przyszły.</dd>
            <dt>Mówię, co dalej</dt>
            <dd>Czy mogę się tym zająć i jakich kosztów się spodziewać.</dd>
          </dl>
          <p className="call__do">
            <Link href={bookingHref} className="btn btn--light" data-books>
              Umów bezpłatną rozmowę
            </Link>
          </p>
          <p className="call__not">Telefonicznie, online albo w kancelarii. To jeszcze nie porada prawna.</p>
        </section>
        <div className="scene__pic">
          <Portrait which="stoi" slot="scene" position="50% 0%" sizes="(min-width: 64rem) 60vw, 100vw" />
        </div>
        <div className="cut scene__cut" />
        <section className="stages" aria-labelledby="stages-head">
          <header className="stages__head">
            <h2 id="stages-head">Co dalej, krok po kroku</h2>
            <p className="lead">Zasady rozliczenia ustalamy i zapisujemy, zanim zacznę pracę.</p>
            <Link href="/zasady-wspolpracy/" className="link">
              Zasady współpracy
            </Link>
          </header>
          <StageList />
          <Billing />
        </section>
      </div>

      <section className="know" aria-labelledby="know-head">
        <Pole className="know__pole" />
        <div className="know__in">
          <div className="know__main">
            <h2 id="know-head">Słup na Twojej działce? Sprawdź dokumenty.</h2>
            <p className="lead">
              Kiedy właścicielowi może należeć się wynagrodzenie. Na rozmowę przygotuj numer księgi wieczystej i zdjęcie.
            </p>
            <Link href="/sluzebnosc-przesylu/" className="link">
              Służebność przesyłu
            </Link>
          </div>
          <div className="know__more">
            <h3>
              <Link href="/baza-wiedzy/jak-przygotowac-sie-do-rozmowy/">Jak przygotować się do pierwszej rozmowy z adwokatem</Link>
            </h3>
            <p className="know__line">Cztery rzeczy, które warto mieć pod ręką.</p>
            <Link href="/baza-wiedzy/" className="link">
              Cała baza wiedzy
            </Link>
          </div>
        </div>
      </section>

      <section className="contact" id="kontakt" aria-labelledby="contact-head">
        <div className="contact__facts">
          <h2 id="contact-head">Zadzwoń albo napisz</h2>
          <a className="phone-big" href={site.phoneHref}>
            {site.phone}
          </a>
          <a className="link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <div className="where">
            <div>
              <h3>Kancelaria przy Mostowej</h3>
              <p className="where__line">
                {site.address.street}
                <br />
                {site.address.postal} {site.address.city}
              </p>
              <a className="link" href={directions} rel="noopener">
                Wyznacz trasę
              </a>
            </div>
            <div>
              <h3>Godziny</h3>
              {site.hours.map((h) => (
                <p className="where__line" key={h.days}>
                  {h.days} {h.time}
                </p>
              ))}
              <p className="where__line">Olsztyn po umówieniu</p>
            </div>
          </div>
        </div>
        <div className="contact__form">
          <h3>Dwa zdania wystarczą</h3>
          <LeadForm variant="kontakt" />
        </div>
      </section>
    </div>
  );
}
