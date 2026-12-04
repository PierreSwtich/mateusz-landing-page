# Strona kancelarii adwokata Mateusza Jaguszewskiego — spec

Data: 2026-12-04. Status: założenia spisane po briefie Mateusza, researchu strony referencyjnej (prawnikzarzycka.com), obecnej strony (adwokatjaguszewski.pl) i Instagrama. Budowa rusza od razu; blok Picks Hallmarka i ten plik są miejscem na korektę.

## 1. Cel i odbiorca

- **Cel strony (jedno działanie):** umówić bezpłatną 15-minutową rozmowę wstępną. Drugie: formularz kontaktowy. Trzecie: zostawić e-mail po e-book o służebności przesyłu.
- **Odbiorca:** osoby prywatne i małe firmy z Poznania i okolic Olsztyna z problemem prawnym (rodzinnym, karnym, cywilnym, spadkowym), plus właściciele gruntów z infrastrukturą przesyłową na działce.
- **Ton:** przystępny, po ludzku, konkret, bez żargonu. Mniej formalnie niż obecna strona („Prawo. Strategia. Rezultat.”), ale bez infantylizacji. Wzór tonu: strona referencyjna. Kolory referencji (niebieski, pomarańcz, zieleń) odrzucone na życzenie Mateusza.

## 2. Co jest prawdziwe (materiał), a czego nie wymyślamy

Prawdziwe, z obecnej strony Mateusza:

- Adwokat Mateusz Jaguszewski, Wielkopolska Izba Adwokacka w Poznaniu. Kancelaria: ul. Mostowa 35/3, 61-854 Poznań. Obsługa także Olsztyna i okolic.
- Telefon (+48) 882-832-428, e-mail kancelaria@adwokat-jaguszewski.pl. Godziny: pn–czw 9:00–17:00, pt 9:00–15:00. NIP 9840215807, REGON 521303562. Instagram @adwokat_jaguszewski.
- Obszary: prawo cywilne, karne, rodzinne, spadkowe, gospodarcze (umowy, spółki, KRS), administracyjne, upadłościowe. Nowy temat: służebność przesyłu.
- Rozliczenia: ryczałt albo stawka godzinowa; zasady ustalane przed współpracą.
- Bio: studia UWM Olsztyn (2020), aplikacja Warszawa (2021) i Poznań (2022–2023), egzamin adwokacki kwiecień 2024.
- Dwa portrety (siedzący w jasnej koszuli; stojący w garniturze) i znak JM. Mateusz zapowiada nowe, mniej formalne zdjęcia; obecne są miejscami na podmianę.

Nie wymyślamy: ocen i liczby opinii Google, cytatów klientów, cen konsultacji, liczby spraw, logotypów. Gdzie strona potrzebuje takiego faktu, jest slot albo brak sekcji.

## 3. Mapa strony

| Ścieżka | Zawartość |
| --- | --- |
| `/` | Hero z portretem i akcją; obszary jako wiersze; oferta rozmowy wstępnej (15 minut, 0 zł) jako sygnatura; jak wygląda współpraca (4 etapy) z figurą Hairline; baza wiedzy (ostatnie wpisy + e-book); godziny, adres i mapa; formularz obok drugiego portretu; stopka w formie listu |
| `/o-mnie` | Bio w pierwszej osobie, portret, izba, gdzie pracuje |
| `/czym-sie-zajmuje` | 7 obszarów z kotwicami, dla klienta indywidualnego i firmy |
| `/sluzebnosc-przesylu` | Landing tematyczny + e-book za e-mail |
| `/zasady-wspolpracy` | 4 etapy, ryczałt vs godzinowe, FAQ |
| `/bezplatna-rozmowa` | Czym jest 15-minutowa rozmowa, regulamin, rezerwacja |
| `/baza-wiedzy`, `/baza-wiedzy/[slug]` | Artykuły z `content/articles/*.md` (filtr: wpisy, do pobrania) |
| `/kontakt` | Formularz z RODO, dane, mapa po zgodzie, link do opinii Google |
| `/polityka-prywatnosci`, `/regulamin-rozmowy-wstepnej` | Dokumenty prawne z realnymi danymi administratora, do weryfikacji przez Mateusza |

## 4. Stos i narzędzia

- Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript. Bez Tailwinda.
- **Hallmark** prowadzi design: motyw **Loom** (ecru papier, Libre Caslon Display + Hanken Grotesk, jedno indygo), genre editorial, job `book`. Losowanie `caac95`: Split Studio, nav slab, stopka letter close, przyklejony pasek rezerwacji. Zamiany wymuszone materiałem: hero Index → Stage (portret jest najmocniejszym prawdziwym materiałem), „wolne terminy jako przyciski” → oferta rozmowy jako figura, bo kalendarz nie jest jeszcze podpięty.
- **Astryx** daje komponenty: Button, TextInput, TextArea, CheckboxInput, Collapsible, Heading, Text, Link + LinkProvider na Next Link. Motyw neutral rozszerzony przez `defineTheme` tak, by czytał tokeny Hallmarka (`tokens.css`). Struktura stron w semantycznym HTML + CSS Hallmarka; Astryx nie ma prymitywów sekcji marketingowych.
- **Hairline**: jedna figura na stronę, jako schemat czterech etapów współpracy (nazwany w `aria-label`), w kolorach tokenów. Gate 80 Hallmarka: przechodzi przez guard „diagram realnego procesu” albo jest zwaivowany na stemplu.
- **21st MCP**: brak klucza API w tej sesji, więc nie użyty; do researchu sekcji przy iteracjach.
- **unslop**: audyt końcowy po sweepie Hallmarka.

## 5. Integracje (konfigurowalne, uczciwe bez konfiguracji)

| Funkcja | Konfiguracja | Bez konfiguracji |
| --- | --- | --- |
| Formularz kontaktowy, e-book, newsletter | `NEXT_PUBLIC_FORM_ENDPOINT` (POST JSON, np. Formspree lub Web3Forms), pole `formularz` rozróżnia typ | Formularz waliduje, nic nie wysyła i mówi to wprost; podaje telefon i e-mail |
| Rezerwacja rozmowy | `NEXT_PUBLIC_BOOKING_URL` (Zencal, Calendly, Google) | Przycisk prowadzi do `/bezplatna-rozmowa` z formularzem i polem „preferowany termin” |
| Opinie Google | `NEXT_PUBLIC_GOOGLE_REVIEWS_URL` + opcjonalnie `scripts/fetch-reviews.mjs` z Places API do `content/reviews.json` | Jedno zdanie z linkiem, gdy URL jest; sekcja opinii nie istnieje bez danych |
| Mapa | Osadzenie Google Maps po kliknięciu „Pokaż mapę” (RODO), bez klucza | Adres i link „Wyznacz trasę” |
| E-book PDF | `public/downloads/sluzebnosc-przesylu.pdf` | Formularz zbiera e-mail i mówi, że e-book jest w przygotowaniu |
| CMS | Warstwa `lib/content.ts` nad `content/`; później Sanity | Markdown i TypeScript w repo |

## 6. RODO

Formularze: zgoda jako checkbox z linkiem do polityki, pole honeypot, brak cookies poza technicznymi; mapa i inne osadzenia ładowane po zgodzie. Polityka prywatności z administratorem: Mateusz Jaguszewski, adres kancelarii, e-mail. Treści prawne do weryfikacji przez Mateusza przed publikacją.

## 7. Kryteria ukończenia

- `next build` przechodzi; `sloplint --render --url` 0 FAIL na każdej trasie; `npx astryx doctor --built out` przechodzi; `/unslop` nie zgłasza slopu albo poprawki wdrożone.
- Strona działa bez JS (treść widoczna), z `prefers-reduced-motion`, na 375 px.
- Zero zmyślonych faktów; lista slotów i brakujących materiałów w handoffie.
