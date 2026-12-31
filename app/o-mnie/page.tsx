import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageHead } from "@/components/PageHead";
import Link from "next/link";
import { career } from "@/content/about";
import { site } from "@/content/site";
import { JmMark } from "@/components/JmMark";
import { Offer } from "@/components/Offer";

export const metadata: Metadata = {
  ...pageMeta("/o-mnie/"),
  title: "O mnie",
  description:
    "Mateusz Jaguszewski, adwokat Wielkopolskiej Izby Adwokackiej. Kancelaria w Poznaniu, sprawy także w Olsztynie. Studia na UWM, aplikacja w Warszawie i Poznaniu, egzamin adwokacki w 2024 roku.",
};

export default function AboutPage() {
  return (
    <>
      <PageHead title="Tłumaczę prawo zwykłym językiem" lead="Mateusz Jaguszewski, adwokat. Poznań i Olsztyn." tone="portrait" />
      <section className="container section--s">
        <div className="split split--wide">
          <div className="prose">
            <p>
              Nazywam się Mateusz Jaguszewski i jestem adwokatem wpisanym na listę {site.bar.replace("Wielkopolska Izba Adwokacka", "Wielkopolskiej Izby Adwokackiej")}. Prowadzę
              kancelarię w Poznaniu przy ulicy Mostowej, a z Olsztynem i Warmią jestem związany od studiów, więc prowadzę sprawy także tam.
            </p>
            <p>
              Studia prawnicze skończyłem na Uniwersytecie Warmińsko-Mazurskim w Olsztynie w 2020 roku. Aplikację adwokacką zacząłem w 2021
              roku w Warszawie, a od 2022 kontynuowałem ją w Poznaniu, pracując w tym czasie w kancelariach adwokackich w obu miastach. Egzamin
              adwokacki zdałem w kwietniu 2024 roku.
            </p>
            <h2>Jak pracuję</h2>
            <p>
              Na początku mówię wprost, co jest możliwe, co ryzykowne i ile to będzie kosztować. Dlatego każdą sprawę zaczynam od rozmowy, a nie
              od pisma, i tłumaczę po drodze, co się dzieje.
            </p>
            <p>
              Zajmuję się sprawami osób prywatnych i firm: rodzinnymi, karnymi, cywilnymi i spadkowymi, obsługą działalności gospodarczej,
              a od niedawna także służebnością przesyłu, czyli sprawami o słup lub rurę na czyjejś działce.
            </p>
            </div>
          <aside className="panel panel--walnut" aria-label="W skrócie">
            <JmMark className="panel__mark" />
            <ol className="years">
              {career.map((c) => (
                <li key={c.year}>
                  <b>{c.year}</b>
                  <span>{c.what}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
      <Offer title="Zacznij od rozmowy" lead="Opowiesz, co się dzieje. Ja powiem, czy mogę się tym zająć i jakich kosztów się spodziewać.">
        <Link href="/zasady-wspolpracy/" className="link">
          Zasady współpracy
        </Link>
      </Offer>
    </>
  );
}
