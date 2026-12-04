import type { Metadata } from "next";
import Link from "next/link";
import { getArticles, formatDate } from "@/lib/content";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Baza wiedzy",
  description: "Krótkie wpisy o prawie rodzinnym, karnym, cywilnym i służebności przesyłu, napisane po ludzku, oraz materiały do pobrania.",
};

export default function KnowledgePage() {
  const articles = getArticles();
  return (
    <>
      <header className="container page-head">
        <h1>Baza wiedzy</h1>
        <p className="lead">Prawo przetłumaczone na nasze: wpisy i materiały do pobrania, za darmo.</p>
      </header>

      <section className="container section--s">
        <ul className="rows rows--lead">
          <li>
            <h3>
              <Link href="/sluzebnosc-przesylu/">E-book: służebność przesyłu krok po kroku</Link>
            </h3>
            <p>Co Ci się należy za słup albo rurę na działce. {site.ebookFile ? "Do pobrania za e-mail." : "W przygotowaniu."}</p>
            <span className="rows__meta">do pobrania</span>
          </li>
          {articles.map((a) => (
            <li key={a.slug}>
              <h3>
                <Link href={`/baza-wiedzy/${a.slug}/`}>{a.title}</Link>
              </h3>
              <p>{a.topic}</p>
              <span className="rows__meta">
                <time dateTime={a.date}>{formatDate(a.date)}</time>
              </span>
            </li>
          ))}
        </ul>
        {articles.length === 0 && <p className="after-rows">Pierwsze wpisy są w przygotowaniu.</p>}
      </section>

      <section className="section well">
        <div className="container split split--wide">
          <div className="split__text">
            <h2>Nowe wpisy na e-mail</h2>
            <p className="lead">Kilka razy w roku, bez spamu. Wypisujesz się jednym kliknięciem.</p>
          </div>
          <aside className="aside">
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
