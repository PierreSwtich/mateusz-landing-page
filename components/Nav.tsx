"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site, bookingHref } from "@/content/site";
import { JmMark } from "@/components/JmMark";

// The header rides on the dark top of every page and turns solid once the page moves.
// The small-screen menu is a native <details>: a full sheet cut by the beam, links on shadow above,
// phone, address, hours and the booking on the lit half below. It opens with scripting off;
// the script adds Escape, close on navigation, and an inert page behind it.
export function Nav() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const [solid, setSolid] = useState(false);
  const last = useRef(path);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (last.current !== path && menu.current) menu.current.open = false;
    last.current = path;
  }, [path]);

  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    const close = () => {
      el.open = false;
    };
    const behind = () => document.querySelectorAll<HTMLElement>("main, footer, .dock");
    const onToggle = () => behind().forEach((n) => (n.inert = el.open));
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !el.open) return;
      close();
      el.querySelector("summary")?.focus();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    if (el.open) onToggle(); // opened before the script arrived
    el.addEventListener("toggle", onToggle);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    window.addEventListener("pageshow", close);
    return () => {
      el.removeEventListener("toggle", onToggle);
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
      window.removeEventListener("pageshow", close);
      behind().forEach((n) => (n.inert = false));
    };
  }, []);

  const current = (href: string) => (path?.startsWith(href.replace(/\/$/, "")) ? "page" : undefined);
  const closeMenu = () => {
    if (menu.current) menu.current.open = false;
  };

  return (
    <header className={solid ? "top top--solid" : "top"}>
      <nav className="top__bar" aria-label="Główna">
        <Link href="/" prefetch={false} className="brand" aria-label="Strona główna, Mateusz Jaguszewski, adwokat">
          <JmMark className="brand__mark" />
          <span className="brand__name">
            Mateusz Jaguszewski
            <small>adwokat</small>
          </span>
        </Link>
        <ul className="top__links">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} prefetch={item.href === "/o-mnie/" ? false : undefined} aria-current={current(item.href)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={bookingHref} className="btn btn--light top__action">
          Umów rozmowę
        </Link>
        <details className="menu" ref={menu}>
          <summary>
            <span className="menu__on">Menu</span>
            <span className="menu__off">Zamknij</span>
            <span className="menu__sign" aria-hidden="true" />
          </summary>
          <div className="sheet">
            <div className="sheet__in">
              <JmMark className="sheet__mark" />
              <ul className="sheet__links">
                {nav.map((item, i) => (
                  <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
                    <Link href={item.href} prefetch={item.href === "/o-mnie/" ? false : undefined} aria-current={current(item.href)} onClick={closeMenu}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="cut sheet__cut" />
              <div className="sheet__low">
                <a className="sheet__phone" href={site.phoneHref}>
                  {site.phone}
                </a>
                <p className="sheet__where">
                  {site.address.street}, {site.address.city}
                  <br />
                  {site.hoursShort}
                </p>
                <Link href={bookingHref} className="btn" onClick={closeMenu}>
                  Umów bezpłatną rozmowę
                </Link>
              </div>
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
}
