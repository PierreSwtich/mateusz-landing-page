import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { bookingHref } from "@/content/site";

export const metadata: Metadata = { title: "Nie ma takiej strony" };

export default function NotFound() {
  return (
    <PageHead title="Nie ma takiej strony" lead="Adres się zmienił albo jest w nim literówka.">
      <p className="do">
        <Link href={bookingHref} className="btn btn--light" data-books>
          Umów bezpłatną rozmowę
        </Link>
        <Link href="/" className="link" prefetch={false}>
          Strona główna
        </Link>
        <Link href="/czym-sie-zajmuje/" className="link">
          Czym się zajmuję
        </Link>
      </p>
    </PageHead>
  );
}
