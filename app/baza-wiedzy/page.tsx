import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageHead } from "@/components/PageHead";
import { Pole } from "@/components/Pole";
import Link from "next/link";
import { getArticles, formatDate } from "@/lib/content";
import { site } from "@/content/site";

export const metadata: Metadata = {
  ...pageMeta("/baza-wiedzy/"),
  title: "Baza wiedzy",
  description: "Krótkie wpisy o prawie rodzinnym, karnym, cywilnym i służebności przesyłu, napisane zwykłym językiem.",
};

export default function KnowledgePage() {
  const articles = getArticles();
  const first = articles.find((a) => a.slug.startsWith("sluzebnosc")) ?? null; // the pole stands behind this one
  const rest = articles.filter((a) => a !== first);
  return (
    <>
      <PageHead title="Baza wiedzy" lead="Krótkie wpisy o prawie, napisane zwykłym językiem." tone="walnut" />

      {first && (
        <section className="feature" aria-labelledby="feature-head">
          <Pole className="feature__pole" />
          <div className="container feature__in">
            <h2 id="feature-head">{first.title}</h2>
            <p className="lead">{first.lead}</p>
            <p className="do">
              <Link href={`/baza-wiedzy/${first.slug}/`} className="btn btn--light">
                Przeczytaj wpis
              </Link>
              <time dateTime={first.date}>{formatDate(first.date)}</time>
            </p>
          </div>
        </section>
      )}

      <section className="container section--s" aria-label="Pozostałe wpisy">
        <ul className="posts">
          {rest.map((a) => (
            <li key={a.slug}>
              <h2>
                <Link href={`/baza-wiedzy/${a.slug}/`}>{a.title}</Link>
              </h2>
              <p>{a.lead}</p>
              <p className="posts__meta">
                <Link href={`/baza-wiedzy/${a.slug}/`} className="link">
                  Czytaj<span className="visually-hidden">: {a.title}</span>
                </Link>
                <time dateTime={a.date}>{formatDate(a.date)}</time>
              </p>
            </li>
          ))}
        </ul>
        {articles.length === 0 && <p>Pierwsze wpisy są w przygotowaniu.</p>}
      </section>

      <section className="section well">
        <div className="container split split--wide">
          <div className="split__text">
            <h2>Nowe wpisy na e-mail</h2>
            <p className="lead">Kilka razy w roku, bez spamu. Wypisujesz się jednym kliknięciem.</p>
            {!site.ebookFile && <p>Przygotowuję też e-book o służebności przesyłu. Powiadomienie o nim zamówisz na <Link href="/sluzebnosc-przesylu/#ebook-head">stronie o służebności</Link>.</p>}
          </div>
          <aside className="panel">
            <NewsletterForm />
          </aside>
        </div>
      </section>
    </>
  );
}

import { LeadForm } from "@/components/LeadForm";
function NewsletterForm() {
  return <LeadForm variant="newsletter" topic="Newsletter" />;
}
