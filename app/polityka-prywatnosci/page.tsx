import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageHead } from "@/components/PageHead";
import { Toc } from "@/components/Toc";
import { site } from "@/content/site";

export const metadata: Metadata = {
  ...pageMeta("/polityka-prywatnosci/"),
  title: "Polityka prywatności",
  description: "Jak kancelaria adwokacka Mateusza Jaguszewskiego przetwarza dane osobowe osób korzystających ze strony i formularzy.",
};

// Standard RODO clauses with the firm's real data. Mateusz reviews this text before publication.
const contents = [
  "Administrator danych",
  "Jakie dane i w jakim celu",
  "Tajemnica adwokacka",
  "Komu przekazuję dane",
  "Jak długo",
  "Twoje prawa",
  "Pliki cookies",
  "Zmiany"
];

export default function PrivacyPage() {
  return (
    <>
      <PageHead title="Polityka prywatności" lead="Kto, po co i jak długo przetwarza dane z tej strony." tone="plain" />
      <section className="container section--s split split--article split--legal">
        <article className="prose">
          <h2 id="p1">1. Administrator danych</h2>
          <p>
            Administratorem danych osobowych jest Mateusz Jaguszewski, prowadzący działalność pod firmą {site.firm}, {site.address.street},{" "}
            <span className="nowrap">{site.address.postal}</span> {site.address.city}, NIP {site.nip}. Kontakt w sprawie danych: {site.email}, telefon {site.phone}.
          </p>

          <h2 id="p2">2. Jakie dane i w jakim celu</h2>
          <ul>
            <li>
              <strong>Formularz kontaktowy i prośba o rozmowę wstępną:</strong> imię, numer telefonu albo adres e-mail, treść wiadomości, a przy prośbie o rozmowę także preferowany termin (jeśli go podasz). Cel: odpowiedź na wiadomość, umówienie rozmowy i ewentualne podjęcie współpracy. Podstawa: art. 6 ust. 1 lit.
              b RODO (działania przed zawarciem umowy) oraz art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora, czyli
              prowadzenie korespondencji).
            </li>
            <li>
              <strong>E-book i newsletter:</strong> adres e-mail. Cel: wysłanie materiału i, jeśli się zapiszesz, informowanie o nowych wpisach.
              Podstawa: art. 6 ust. 1 lit. a RODO (zgoda), którą możesz cofnąć w każdej chwili.
            </li>
            <li>
              <strong>Dane techniczne:</strong> serwer, na którym działa strona, zapisuje standardowe logi (adres IP, czas, adres strony). Cel:
              bezpieczeństwo i działanie strony. Podstawa: art. 6 ust. 1 lit. f RODO.
            </li>
          </ul>
          <p>Podanie danych jest dobrowolne, ale bez nich nie odpowiem na wiadomość ani nie wyślę materiału.</p>

          <h2 id="p3">3. Tajemnica adwokacka</h2>
          <p>
            Informacje, które przekazujesz w związku z udzielaniem pomocy prawnej, objęte są tajemnicą adwokacką. Dane klientów przetwarzane są
            także na podstawie przepisów o adwokaturze i w zakresie niezbędnym do prowadzenia sprawy.
          </p>

          <h2 id="p4">4. Komu przekazuję dane</h2>
          <p>
            Podmiotom, z których usług korzysta kancelaria: dostawcy hostingu i poczty elektronicznej, a w przypadku formularzy dostawcy
            usługi obsługującej ich wysyłkę. Mapa Google na stronie ładuje się dopiero po Twoim kliknięciu, i dopiero wtedy Google może
            przetworzyć Twoje dane zgodnie z własną polityką. Dane nie są sprzedawane ani przekazywane w celach marketingowych innych
            podmiotów.
          </p>

          <h2 id="p5">5. Jak długo</h2>
          <p>
            Korespondencję przechowuję przez czas potrzebny do załatwienia sprawy, a następnie do upływu terminów przedawnienia ewentualnych
            roszczeń. Dane z zapisu na newsletter przetwarzam do cofnięcia zgody. Logi serwera są usuwane w cyklu ustalonym przez dostawcę
            hostingu.
          </p>

          <h2 id="p6">6. Twoje prawa</h2>
          <ul>
            <li>dostęp do danych i otrzymanie ich kopii</li>
            <li>sprostowanie, usunięcie lub ograniczenie przetwarzania</li>
            <li>przeniesienie danych, gdy przetwarzam je na podstawie zgody lub umowy</li>
            <li>sprzeciw wobec przetwarzania opartego na prawnie uzasadnionym interesie</li>
            <li>cofnięcie zgody w każdej chwili, bez wpływu na wcześniejsze przetwarzanie</li>
            <li>skarga do Prezesa Urzędu Ochrony Danych Osobowych, ul. Stanisława Moniuszki 1A, <span className="nowrap">00-014</span> Warszawa</li>
          </ul>
          <p>Żeby skorzystać z tych praw, napisz na {site.email}.</p>

          <h2 id="p7">7. Pliki cookies</h2>
          <p>
            Strona nie używa plików cookies do śledzenia ani do reklam. Pliki techniczne, niezbędne do działania strony, mogą być zapisywane
            przez przeglądarkę. Osadzona mapa Google, uruchamiana po kliknięciu, podlega polityce prywatności Google.
          </p>

          <h2 id="p8">8. Zmiany</h2>
          <p>Ta polityka może być aktualizowana. Aktualna wersja jest zawsze na tej stronie. Ostatnia zmiana: grudzień 2026.</p>
        </article>
        <Toc items={contents} />
      </section>
    </>
  );
}
