// The four stages of working with Mateusz. The free 15-minute call is his own idea (his brief);
// the billing models (flat fee or hourly) come from his current site.

export const stages = [
  {
    n: 1,
    title: "Rozmowa wstępna",
    line: "Czy mogę pomóc, co dalej i jakich kosztów się spodziewać.",
  },
  {
    n: 2,
    title: "Konsultacja",
    line: "Dokumenty, szanse i ryzyka, plan. Ustalamy rozliczenie.",
  },
  {
    n: 3,
    title: "Prowadzenie sprawy",
    line: "Pisma, negocjacje, sąd. Informuję o każdym ważnym kroku.",
  },
  {
    n: 4,
    title: "Zakończenie",
    line: "Wyrok, ugoda albo decyzja. Rozliczenie takie, jak ustaliliśmy.",
  },
] as const;

export const billing = [
  {
    title: "Ryczałt",
    line: "Kwota za całą sprawę, ustalona z góry.",
  },
  {
    title: "Stawka godzinowa",
    line: "Gdy zakresu nie da się przewidzieć. Dostajesz zestawienie czasu i działań.",
  },
] as const;
