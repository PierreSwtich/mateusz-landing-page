// Real facts about the firm, taken from Mateusz's current site (adwokatjaguszewski.pl).
// Nothing here is invented; change it here and every page follows. A CMS can replace this file later.

export const site = {
  name: "Mateusz Jaguszewski",
  title: "adwokat",
  firm: "Kancelaria Adwokacka Adwokat Mateusz Jaguszewski",
  bar: "Wielkopolska Izba Adwokacka w Poznaniu",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://adwokatjaguszewski.pl",
  phone: "+48 882 832 428",
  phoneHref: "tel:+48882832428",
  email: "kancelaria@adwokat-jaguszewski.pl",
  address: {
    street: "ul. Mostowa 35/3",
    postal: "61-854",
    city: "Poznań",
    mapsQuery: "Mostowa 35/3, 61-854 Poznań",
  },
  secondCity: "Olsztyn",
  hoursShort: "pon. do czw. 9:00 do 17:00, pt. 9:00 do 15:00",
  hours: [
    { days: "Poniedziałek do czwartku", time: "9:00 do 17:00" },
    { days: "Piątek", time: "9:00 do 15:00" },
  ],
  nip: "9840215807",
  regon: "521303562",
  instagram: { handle: "@adwokat_jaguszewski", url: "https://www.instagram.com/adwokat_jaguszewski/" },
  // Integrations. Empty means "not connected yet": the site says so instead of pretending.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
  googleReviewsUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL ?? "",
  ebookFile: process.env.NEXT_PUBLIC_EBOOK_FILE ?? "",
} as const;

export const nav = [
  { href: "/o-mnie/", label: "O mnie" },
  { href: "/czym-sie-zajmuje/", label: "Czym się zajmuję" },
  { href: "/zasady-wspolpracy/", label: "Zasady współpracy" },
  { href: "/baza-wiedzy/", label: "Baza wiedzy" },
  { href: "/kontakt/", label: "Kontakt" },
] as const;

export const bookingHref = site.bookingUrl || "/bezplatna-rozmowa/";
