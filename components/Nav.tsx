import Link from "next/link";
import { nav, site, bookingHref } from "@/content/site";

// The slab: a heavy full-width bar in sand with the ink rule beneath (Hallmark draw caac95).
// The small-screen menu is a native <details>, so it works with scripting off.
export function Nav() {
  return (
    <header className="slab">
      <nav className="container slab__row" aria-label="Główna">
        <Link href="/" className="slab__mark" aria-label="Strona główna, Mateusz Jaguszewski, adwokat">
          <img src="/images/jm-znak.png" alt="" width="40" height="40" />
          <span className="slab__name">
            Mateusz Jaguszewski
            <small>adwokat</small>
          </span>
        </Link>
        <details className="slab__menu">
          <summary>Menu</summary>
          <ul className="slab__links">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li className="slab__phone">
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
          </ul>
        </details>
        <ul className="slab__links slab__links--wide">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <Link href={bookingHref} className="slab__action">
          Umów rozmowę
        </Link>
      </nav>
    </header>
  );
}
