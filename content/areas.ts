// Practice areas, in Mateusz's own scope (his current site), written in plain language.

export type Area = {
  slug: string;
  title: string;
  line: string;
  points: string[];
  audience: "osoby" | "firmy" | "obie";
};

export const areas: Area[] = [
  {
    slug: "prawo-rodzinne",
    title: "Prawo rodzinne",
    line: "Rozwód, alimenty, kontakty z dzieckiem, podział majątku.",
    points: [
      "rozwód i separacja",
      "alimenty i kontakty z dzieckiem",
      "władza rodzicielska",
      "podział majątku",
    ],
    audience: "osoby",
  },
  {
    slug: "prawo-karne",
    title: "Prawo karne",
    line: "Obrona i reprezentacja pokrzywdzonych na każdym etapie.",
    points: [
      "obrona w śledztwie i przed sądem",
      "dozór elektroniczny, odroczenie, warunkowe zwolnienie",
      "reprezentacja pokrzywdzonego",
    ],
    audience: "osoby",
  },
  {
    slug: "prawo-cywilne",
    title: "Prawo cywilne",
    line: "Odszkodowania, zapłata, umowy, współwłasność.",
    points: [
      "zadośćuczynienie i odszkodowanie",
      "sprawy o zapłatę i z umów",
      "zniesienie współwłasności",
    ],
    audience: "obie",
  },
  {
    slug: "prawo-spadkowe",
    title: "Prawo spadkowe",
    line: "Nabycie spadku, dział spadku, zachowek.",
    points: ["stwierdzenie nabycia spadku", "dział spadku i zachowek", "odrzucenie spadku i długi"],
    audience: "osoby",
  },
  {
    slug: "sluzebnosc-przesylu",
    title: "Służebność przesyłu",
    line: "Słupy, linie i rury na Twojej działce, i wynagrodzenie za nie.",
    points: [
      "ustanowienie służebności za wynagrodzeniem",
      "wynagrodzenie za lata korzystania z gruntu",
      "obrona przed zasiedzeniem",
    ],
    audience: "obie",
  },
  {
    slug: "firma",
    title: "Obsługa firm",
    line: "Umowy, spółki, KRS, spory z kontrahentami.",
    points: [
      "umowy, regulaminy i statuty",
      "spółki i zmiany w KRS",
      "spory z kontrahentami",
    ],
    audience: "firmy",
  },
  {
    slug: "administracja-i-upadlosc",
    title: "Sprawy administracyjne i upadłość",
    line: "Decyzje urzędów, skargi do sądu, upadłość konsumencka.",
    points: [
      "odwołania od decyzji i skargi do sądu",
      "upadłość konsumencka",
    ],
    audience: "obie",
  },
];
