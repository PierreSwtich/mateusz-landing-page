import Link from "next/link";
import { bookingHref } from "@/content/site";

// The free first call at the foot of an inner page: fifteen minutes and zero złoty as one figure, in walnut.
export function Offer({ title, lead, children }: { title: string; lead: string; children?: React.ReactNode }) {
  return (
    <section className="offer" aria-labelledby="offer-head">
      <div className="container offer__in">
        <p className="num">
          <b>15</b>
          <span>
            minut <em>0 zł</em>
          </span>
        </p>
        <div className="offer__text">
          <h2 id="offer-head">{title}</h2>
          <p className="lead">{lead}</p>
          <p className="do">
            <Link href={bookingHref} className="btn btn--light" data-books>
              Umów bezpłatną rozmowę
            </Link>
            {children}
          </p>
        </div>
      </div>
    </section>
  );
}
