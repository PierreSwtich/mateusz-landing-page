import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageHead } from "@/components/PageHead";
import { Toc } from "@/components/Toc";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  ...pageMeta("/regulamin-rozmowy-wstepnej/"),
  title: "Regulamin bezpłatnej rozmowy wstępnej",
  description: "Zasady bezpłatnej, 15-minutowej rozmowy wstępnej z adwokatem Mateuszem Jaguszewskim.",
};

// Mateusz reviews this text before publication.
const contents = [
  "Czym jest rozmowa wstępna",
  "Czym rozmowa wstępna nie jest",
  "Umówienie i odwołanie",
  "Poufność i dane",
  "Dalsza współpraca"
];

export default function CallTermsPage() {
  return (
    <>
      <PageHead title="Regulamin bezpłatnej rozmowy wstępnej" lead="Na czym polega rozmowa, czym nie jest, jak ją umówić i odwołać." tone="plain" />
      <section className="container section--s split split--article split--legal">
        <article className="prose">
          <h2 id="p1">1. Czym jest rozmowa wstępna</h2>
          <p>
            Rozmowa wstępna to bezpłatna, trwająca do 15 minut rozmowa telefoniczna, wideo lub w kancelarii, w której adwokat Mateusz
            Jaguszewski ({site.firm}, {site.address.street}, <span className="nowrap">{site.address.postal}</span> {site.address.city}) poznaje problem osoby zainteresowanej
            i informuje, czy może się nim zająć oraz jakich orientacyjnych kosztów prowadzenia sprawy można się spodziewać.
          </p>
          <h2 id="p2">2. Czym rozmowa wstępna nie jest</h2>
          <p>
            Rozmowa wstępna nie jest poradą prawną, opinią prawną ani konsultacją. Nie obejmuje analizy dokumentów i nie powstaje w jej wyniku
            stosunek pełnomocnictwa. Podane w jej trakcie szacunki kosztów mają charakter orientacyjny i są potwierdzane przed rozpoczęciem
            współpracy.
          </p>
          <h2 id="p3">3. Umówienie i odwołanie</h2>
          <p>
            Termin umawia się przez stronę ({site.url}), telefonicznie ({site.phone}) lub mailowo ({site.email}). Termin można odwołać lub
            przełożyć bez podania przyczyny, najlepiej z wyprzedzeniem, tą samą drogą. Adwokat może odmówić rozmowy lub ją zakończyć, jeśli
            sprawa wykracza poza zakres jego praktyki albo zachodzi konflikt interesów.
          </p>
          <h2 id="p4">4. Poufność i dane</h2>
          <p>
            Treść rozmowy jest poufna. Dane osobowe podane przy umawianiu rozmowy przetwarzane są zgodnie z{" "}
            <Link href="/polityka-prywatnosci/">polityką prywatności</Link>.
          </p>
          <h2 id="p5">5. Dalsza współpraca</h2>
          <p>
            Jeśli po rozmowie obie strony zdecydują się na współpracę, jej zakres, sposób rozliczenia (ryczałt lub stawka godzinowa) i
            wynagrodzenie ustalane są odrębnie, przed rozpoczęciem pracy nad sprawą.
          </p>
          <p>Regulamin obowiązuje od grudnia 2026.</p>
        </article>
        <Toc items={contents} />
      </section>
    </>
  );
}
