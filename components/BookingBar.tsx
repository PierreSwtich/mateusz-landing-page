import Link from "next/link";
import { site, bookingHref } from "@/content/site";

// The job's action, kept in reach: a bar that sticks to the bottom of the screen
// (position: sticky on the last child of main; a scroll-driven CSS animation keeps it off the first screen).
export function BookingBar() {
  return (
    <aside className="book" aria-label="Umów bezpłatną rozmowę">
      <p className="container book__row">
        <a className="book__phone" href={site.phoneHref}>
          {site.phone}
        </a>
        <Link href={bookingHref} className="btn">
          Umów rozmowę
        </Link>
      </p>
    </aside>
  );
}
