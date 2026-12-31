"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, bookingHref } from "@/content/site";

// The phone dock: call or book, in thumb reach. It shows only while no booking button of the page
// itself is on screen, and steps aside for the contact section, the footer and the booking pages.
export function BookingBar() {
  const path = usePathname() ?? "/";
  const [on, setOn] = useState(false);
  const off = path.startsWith("/bezplatna-rozmowa") || path.startsWith("/kontakt");

  useEffect(() => {
    if (off) {
      setOn(false);
      return;
    }
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        // a booking button counts only when all of it shows; a section counts as soon as it enters
        const there = (e.target as HTMLElement).dataset.books !== undefined ? e.intersectionRatio > 0.9 : e.isIntersecting;
        if (there) seen.add(e.target);
        else seen.delete(e.target);
      }
      setOn(seen.size === 0);
    }, { threshold: [0, 0.92, 1] });
    document.querySelectorAll("[data-books], #kontakt, .foot").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [off, path]);

  if (off) return null;
  return (
    <aside className={on ? "dock dock--on" : "dock"} aria-label="Kontakt z kancelarią">
      <a href={site.phoneHref}>Zadzwoń</a>
      <Link href={bookingHref}>Umów bezpłatną rozmowę</Link>
    </aside>
  );
}
