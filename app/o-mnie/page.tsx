import type { Metadata } from "next";
import Link from "next/link";
import { Portrait } from "@/components/Portrait";
import { site, bookingHref } from "@/content/site";

export const metadata: Metadata = {
  title: "O mnie",
  description:
    "Mateusz Jaguszewski, adwokat Wielkopolskiej Izby Adwokackiej. Kancelaria w Poznaniu, sprawy także w Olsztynie. Studia na UWM, aplikacja w Warszawie i Poznaniu, egzamin adwokacki w 2024 roku.",
};

export default function AboutPage() {
  return (
    <>
      <header className="container page-head">
        <h1>Kilka słów o mnie</h1>
        <p className="lead">Adwokat, który woli wytłumaczyć niż zacytować przepis.</p>
      </header>
      <section className="container section--s">
        <div className="split split--wide">
          <div className="split__text prose">
            <p>
              Nazywam się Mateusz Jaguszewski i jestem adwokatem wpisanym na listę {site.bar.replace("Wielkopolska Izba Adwokacka", "Wielkopolskiej Izby Adwokackiej")}. Prowadzę
              kancelarię w Poznaniu przy ulicy Mostowej, a z Olsztynem i Warmią jestem związany od studiów, więc tamtejsze sądy i urzędy znam
              równie dobrze.
            </p>
            <p>
              Studia prawnicze skończyłem na Uniwersytecie Warmińsko-Mazurskim w Olsztynie w 2020 roku. Aplikację adwokacką zacząłem w 2021
              roku w Warszawie, a od 2022 kontynuowałem ją w Poznaniu, pracując w tym czasie w kancelariach adwokackich w obu miastach. Egzamin
              adwokacki zdałem w kwietniu 2024 roku.
            </p>
            <h2>Jak pracuję</h2>
            <p>
              Dobre wsparcie prawne to nie tylko znajomość przepisów. To umiejętność powiedzenia wprost, co jest możliwe, co jest ryzykowne i
              ile to będzie kosztować. Dlatego każdą sprawę zaczynam od rozmowy, a nie od pisma, i tłumaczę po drodze, co się dzieje, zanim
              zapytasz.
            </p>
            <p>
              Zajmuję się sprawami osób prywatnych i firm: rodzinnymi, karnymi, cywilnymi i spadkowymi, obsługą działalności gospodarczej,
              a od niedawna także służebnością przesyłu, czyli tym, co należy się właścicielowi za słup lub rurę na jego działce.
            </p>
            <p className="hero__actions">
              <Link href={bookingHref} className="btn">
                Umów bezpłatną rozmowę
              </Link>
              <Link href="/zasady-wspolpracy/" className="link">
                Zasady współpracy
              </Link>
            </p>
          </div>
          <Portrait which="stoi" slot="about" position="50% 12%" />
        </div>
      </section>
    </>
  );
}
