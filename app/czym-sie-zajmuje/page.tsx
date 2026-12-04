import type { Metadata } from "next";
import Link from "next/link";
import { areas } from "@/content/areas";
import { bookingHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Czym się zajmuję",
  description:
    "Prawo rodzinne, karne, cywilne, spadkowe, służebność przesyłu, obsługa firm, sprawy administracyjne i upadłość konsumencka. Adwokat w Poznaniu i Olsztynie.",
};

export default function AreasPage() {
  return (
    <>
      <header className="container page-head">
        <h1>Czym się zajmuję</h1>
        <p className="lead">Siedem obszarów. Jeśli Twojej sprawy tu nie ma, zapytaj.</p>
      </header>
      <section className="container section--s">
        <ul className="faq">
          {areas.map((a) => (
            <li key={a.slug} id={a.slug}>
              <h3>{a.title}</h3>
              <div>
                <p>{a.line}</p>
                <ul className="prose">
                  {a.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {a.slug === "sluzebnosc-przesylu" && (
                  <p>
                    <Link href="/sluzebnosc-przesylu/" className="link">
                      Więcej o służebności
                    </Link>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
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
            <h2>Nie wiesz, do którego obszaru należy Twoja sprawa?</h2>
            <p className="lead">To normalne. Opowiedz, co się dzieje, a ja powiem, czy mogę pomóc i jak.</p>
            <p className="hero__actions">
              <Link href={bookingHref} className="btn">
                Umów bezpłatną rozmowę
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
