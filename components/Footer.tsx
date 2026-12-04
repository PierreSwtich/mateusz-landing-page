import Link from "next/link";
import { nav, site } from "@/content/site";

// The letter close: a sign-off and a place, then the page's real links and the colophon.
export function Footer() {
  return (
    <footer className="letter">
      <section className="container letter__row">
        <p className="letter__close">
          Do usłyszenia,
          <br />
          <span className="letter__sign">Mateusz Jaguszewski</span>
          <br />
          adwokat, {site.address.city}
        </p>
        <ul className="letter__links">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/sluzebnosc-przesylu/">Służebność przesyłu</Link>
          </li>
          <li>
            <Link href="/bezplatna-rozmowa/">Bezpłatna rozmowa</Link>
          </li>
          <li>
            <a href={site.instagram.url} rel="noopener">
              Instagram
            </a>
          </li>
          <li>
            <Link href="/polityka-prywatnosci/">Polityka prywatności</Link>
          </li>
          <li>
            <Link href="/regulamin-rozmowy-wstepnej/">Regulamin rozmowy wstępnej</Link>
          </li>
        </ul>
        <p className="letter__colophon">
          {site.firm}, {site.address.street}, {site.address.postal} {site.address.city}. NIP {site.nip}. Wpisy w bazie wiedzy nie są
          poradą prawną.
        </p>
      </section>
    </footer>
  );
}
