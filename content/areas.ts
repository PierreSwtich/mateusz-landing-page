// Practice areas, in Mateusz's own scope (his current site), written in plain language.

export type Area = {
  slug: string;
  title: string;
  line: string;
  points: string[];
  ready: string; // what helps to have at hand for the first call; Mateusz approves these
  audience: "osoby" | "firmy" | "obie";
};

export const areas: Area[] = [
  {
    slug: "prawo-rodzinne",
    title: "Prawo rodzinne",
    line: "Rozwód, alimenty, kontakty z dzieckiem, podział majątku.",
    points: [
      "rozwód i separacja",
      "alimenty i kontakty z dzieckiem",
      "władza rodzicielska",
      "podział majątku",
    ],
    ready: "Kilka dat: ślubu, rozstania, urodzenia dzieci. Jeśli przyszedł pozew, także jego datę.",
    audience: "osoby",
  },
  {
    slug: "prawo-karne",
    title: "Prawo karne",
    line: "Obrona i reprezentacja pokrzywdzonych na każdym etapie.",
    points: [
      "obrona w śledztwie i przed sądem",
      "dozór elektroniczny, odroczenie, warunkowe zwolnienie",
      "reprezentacja pokrzywdzonego",
    ],
    ready: "Wezwanie albo postanowienie, a w nim sygnaturę sprawy i termin.",
    audience: "osoby",
  },
  {
    slug: "prawo-cywilne",
    title: "Prawo cywilne",
    line: "Odszkodowania, zapłata, umowy, współwłasność.",
    points: [
      "zadośćuczynienie i odszkodowanie",
      "sprawy o zapłatę i z umów",
      "zniesienie współwłasności",
    ],
    ready: "Umowę, wezwanie do zapłaty albo pozew i datę, kiedy przyszły.",
    audience: "obie",
  },
  {
    slug: "prawo-spadkowe",
    title: "Prawo spadkowe",
    line: "Nabycie spadku, dział spadku, zachowek.",
    points: ["stwierdzenie nabycia spadku", "dział spadku i zachowek", "odrzucenie spadku i długi"],
    ready: "Datę śmierci spadkodawcy, listę najbliższej rodziny i testament, jeśli jest.",
    audience: "osoby",
  },
  {
    slug: "sluzebnosc-przesylu",
    title: "Służebność przesyłu",
    line: "Słupy, linie i rury na Twojej działce oraz wynagrodzenie za korzystanie z gruntu.",
    points: [
      "ustanowienie służebności za wynagrodzeniem",
      "wynagrodzenie za lata korzystania z gruntu",
      "obrona przed zasiedzeniem",
    ],
    ready: "Numer księgi wieczystej i zdjęcie urządzeń na działce.",
    audience: "obie",
  },
  {
    slug: "firma",
    title: "Obsługa firm",
    line: "Umowy, spółki, KRS, spory z kontrahentami.",
    points: [
      "umowy, regulaminy i statuty",
      "spółki i zmiany w KRS",
      "spory z kontrahentami",
    ],
    ready: "Umowę, której dotyczy sprawa, i numer NIP albo KRS firmy.",
    audience: "firmy",
  },
  {
    slug: "administracja-i-upadlosc",
    title: "Sprawy administracyjne i upadłość",
    line: "Decyzje urzędów, skargi do sądu, upadłość konsumencka.",
    points: [
      "odwołania od decyzji i skargi do sądu",
      "upadłość konsumencka",
    ],
    ready: "Decyzję urzędu i datę, kiedy ją doręczono. Przy upadłości: listę długów i wierzycieli.",
    audience: "obie",
  },
];
