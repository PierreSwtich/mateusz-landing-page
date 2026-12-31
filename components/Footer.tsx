import Link from "next/link";
import { nav, site } from "@/content/site";

// The letter close: a sign-off, the real links, the colophon, then his surname across the page,
// crossed by the beam. The big name is decorative; the sign-off carries it as text.
export function Footer() {
  return (
    <footer className="foot">
      <div className="foot__in">
        <p className="foot__sign">
          Do usłyszenia,
          <br />
          {site.name}
          <small>
            {site.title}, {site.bar}
          </small>
        </p>
        <ul className="foot__links">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} prefetch={false}>{item.label}</Link>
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
            <Link href="/regulamin-rozmowy-wstepnej/">Regulamin rozmowy</Link>
          </li>
        </ul>
        <p className="foot__legal">
          {site.firm}, {site.address.street}, {site.address.postal} {site.address.city}. NIP {site.nip}. Wpisy w bazie wiedzy nie są
          poradą prawną.
        </p>
      </div>
      <div className="word" aria-hidden="true">
        <span>Jaguszewski</span>
        <span className="word__lit">Jaguszewski</span>
      </div>
    </footer>
  );
}
