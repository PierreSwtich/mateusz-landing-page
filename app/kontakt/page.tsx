import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { MapEmbed } from "@/components/MapEmbed";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: `Kancelaria adwokacka w Poznaniu, ${site.address.street}. Telefon ${site.phone}, e-mail ${site.email}. Pon. do czw. 9 do 17, pt. 9 do 15.`,
};

export default function ContactPage() {
  return (
    <>
      <header className="container page-head">
        <h1>Kontakt</h1>
        <p className="lead">Napisz, zadzwoń albo przyjdź. Odpowiadam w dni robocze, zwykle tego samego dnia.</p>
      </header>

      <section className="container section--s">
        <div className="close">
          <div className="close__text">
            <h2>Napisz wiadomość</h2>
            <LeadForm variant="kontakt" />
          </div>
          <div className="place__facts">
            <dl className="facts">
              <dt>Telefon</dt>
              <dd>
                <a href={site.phoneHref}>{site.phone}</a>
              </dd>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
              <dt>Adres</dt>
              <dd>
                {site.address.street}
                <br />
                {site.address.postal} {site.address.city}
              </dd>
              {site.hours.map((h) => (
                <div key={h.days} className="facts__pair">
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
              <dt>Olsztyn</dt>
              <dd>Spotkania i sprawy w Olsztynie i okolicach, po umówieniu.</dd>
              <dt>Instagram</dt>
              <dd>
                <a href={site.instagram.url} rel="noopener">
                  {site.instagram.handle}
                </a>
              </dd>
              {site.googleReviewsUrl && (
                <>
                  <dt>Opinie</dt>
                  <dd>
                    <a href={site.googleReviewsUrl} rel="noopener">
                      Opinie klientów w Google
                    </a>
                  </dd>
                </>
              )}
            </dl>
            <MapEmbed />
          </div>
        </div>
      </section>
    </>
  );
}
