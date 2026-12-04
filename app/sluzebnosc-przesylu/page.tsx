import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { site, bookingHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Służebność przesyłu",
  description:
    "Słup, linia energetyczna albo rura na Twojej działce. Sprawdź, czy należy Ci się wynagrodzenie, i pobierz e-book o służebności przesyłu. Adwokat Mateusz Jaguszewski, Poznań i Olsztyn.",
};

const signs = [
  "przez działkę biegnie linia, gazociąg albo wodociąg",
  "na działce stoi słup albo stacja transformatorowa",
  "w księdze wieczystej nie ma wpisu o służebności",
];

export default function EasementPage() {
  return (
    <>
      <header className="container page-head">
        <h1>Słup na działce to też Twoje prawo</h1>
        <p className="lead">
          Co należy się właścicielowi gruntu za urządzenia przesyłowe.
        </p>
      </header>

      <section className="container section--s">
        <div className="split">
          <div className="split__text">
            <h2>Kiedy warto sprawdzić</h2>
            <ol className="steps">
              {signs.map((s) => (
                <li key={s}>
                  <p>{s}</p>
                </li>
              ))}
            </ol>
            <p className="lead">
              Jeśli choć jedno pasuje, możesz żądać wynagrodzenia, także za lata wstecz.
            </p>
          </div>
          <aside className="aside" aria-labelledby="ebook-head">
            <h2 id="ebook-head">E-book o służebności</h2>
            <p>
              Dokumenty, liczenie wynagrodzenia, przebieg sprawy.{" "}
              {site.ebookFile ? "Zostaw e-mail, wyślę plik." : "W przygotowaniu: zostaw e-mail, dostaniesz go pierwszy."}
            </p>
            <LeadForm variant="ebook" topic="E-book służebność przesyłu" />
          </aside>
        </div>
      </section>

      <section className="section--s well">
        <div className="container offer">
          <p className="offer__figure">
            <b>
              15 <small>min</small>
            </b>
            <span>0 zł</span>
          </p>
          <div className="offer__text">
            <h2>Wystarczy numer księgi wieczystej i zdjęcie</h2>
            <p className="lead">Resztę ustalimy później. Na rozmowie wstępnej powiem, czy w Twojej sytuacji warto iść dalej i jakim kosztem.</p>
            <p className="hero__actions">
              <Link href={bookingHref} className="btn">
                Umów bezpłatną rozmowę
              </Link>
              <Link href="/baza-wiedzy/sluzebnosc-przesylu-co-to-jest/" className="link">
                Przeczytaj wpis o służebności
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
