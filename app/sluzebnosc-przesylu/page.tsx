import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Offer } from "@/components/Offer";
import { PageHead } from "@/components/PageHead";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { site, bookingHref } from "@/content/site";

export const metadata: Metadata = {
  ...pageMeta("/sluzebnosc-przesylu/"),
  title: "Służebność przesyłu",
  description:
    "Słup, linia energetyczna albo rura na Twojej działce. Kiedy właścicielowi może należeć się wynagrodzenie i jakie dokumenty sprawdzić. Adwokat Mateusz Jaguszewski, Poznań i Olsztyn.",
};

const signs = [
  "przez działkę biegnie linia, gazociąg albo wodociąg",
  "na działce stoi słup albo stacja transformatorowa",
  "urządzenia stoją, a w księdze wieczystej nie ma wpisu o służebności",
];

export default function EasementPage() {
  return (
    <>
      <PageHead
        title="Słup na Twojej działce? Sprawdź dokumenty."
        lead="Kiedy właścicielowi gruntu może należeć się wynagrodzenie za urządzenia przesyłowe."
        tone="pole"
      >
        <p className="do">
          <Link href={bookingHref} className="btn btn--light" data-books>
            Umów bezpłatną rozmowę
          </Link>
          <Link href="/baza-wiedzy/sluzebnosc-przesylu-co-to-jest/" className="link">
            Przeczytaj wpis
          </Link>
        </p>
      </PageHead>

      <section className="container section" aria-labelledby="signs-head">
        <header className="head">
          <h2 id="signs-head">Kiedy warto sprawdzić</h2>
          <p className="lead">Wystarczy, że na działce są urządzenia przesyłowe. O wynagrodzeniu decydują dokumenty.</p>
        </header>
        <ol className="steps steps--across">
          {signs.map((s) => (
            <li key={s}>
              <p>{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <Offer
        title="Przygotuj numer księgi wieczystej i zdjęcie"
        lead="Na rozmowie powiem, czy mogę się tym zająć i co sprawdzimy na konsultacji."
      />

      <section className="section well" aria-labelledby="ebook-head">
        <div className="container split split--wide">
          <div className="split__text">
            <h2 id="ebook-head">E-book o służebności</h2>
            <p className="lead">
              Dokumenty, liczenie wynagrodzenia, przebieg sprawy.{" "}
              {site.ebookFile ? "Zostaw e-mail, wyślę plik." : "W przygotowaniu: zostaw e-mail, dam znać, gdy będzie gotowy."}
            </p>
          </div>
          <div className="panel">
            <LeadForm variant="ebook" topic="E-book służebność przesyłu" />
          </div>
        </div>
      </section>
    </>
  );
}
