import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageHead } from "@/components/PageHead";
import { LeadForm } from "@/components/LeadForm";
import { MapEmbed } from "@/components/MapEmbed";
import { site } from "@/content/site";

export const metadata: Metadata = {
  ...pageMeta("/kontakt/"),
  title: "Kontakt",
  description: `Kancelaria adwokacka w Poznaniu, ${site.address.street}. Telefon ${site.phone}, e-mail ${site.email}. Pon. do czw. 9 do 17, pt. 9 do 15.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHead title="Kontakt" lead="Napisz, zadzwoń albo przyjdź. Odpowiadam w dni robocze." tone="walnut" />

      <section className="contact contact--page" aria-label="Dane kancelarii i formularz">
        <div className="contact__facts">
          <h2>Kancelaria przy Mostowej</h2>
          <a className="phone-big" href={site.phoneHref}>
            {site.phone}
          </a>
          <a className="link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a className="link" href={site.instagram.url} rel="noopener">
            Instagram: {site.instagram.handle}
          </a>
          <div className="where">
            <div>
              <h3>Poznań</h3>
              <p className="where__line">
                {site.address.street}
                <br />
                {site.address.postal} {site.address.city}
              </p>
            </div>
            <div>
              <h3>Godziny</h3>
              {site.hours.map((h) => (
                <p className="where__line" key={h.days}>
                  {h.days} {h.time}
                </p>
              ))}
              {site.googleReviewsUrl && (
                <p>
                  <a className="link" href={site.googleReviewsUrl} rel="noopener">
                    Opinie klientów w Google
                  </a>
                </p>
              )}
            </div>
            <div>
              <h3>Olsztyn</h3>
              <p className="where__line">Po umówieniu</p>
            </div>
          </div>
          <MapEmbed />
        </div>
        <div className="contact__form">
          <h2>Napisz wiadomość</h2>
          <LeadForm variant="kontakt" />
        </div>
      </section>
    </>
  );
}
