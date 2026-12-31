import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageHead } from "@/components/PageHead";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, getArticles, formatDate } from "@/lib/content";
import { site, bookingHref } from "@/content/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return { ...pageMeta(`/baza-wiedzy/${slug}/`, "article", a.date), title: a.title, description: a.lead };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.lead,
    datePublished: a.date,
    inLanguage: "pl",
    image: `${site.url}/og.jpg`,
    mainEntityOfPage: `${site.url}/baza-wiedzy/${slug}/`,
    author: { "@type": "Person", "@id": `${site.url}/#mateusz`, name: site.name },
    publisher: { "@id": `${site.url}/#kancelaria` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHead title={a.title} lead={a.lead} tone="plain">
        <p className="byline">
          {a.topic}, <time dateTime={a.date}>{formatDate(a.date)}</time>
          {a.status === "szkic" ? ", wersja robocza" : ""}
        </p>
      </PageHead>
      <section className="container section--s">
        <div className="split split--article">
          <article className="prose" dangerouslySetInnerHTML={{ __html: a.html }} />
          <aside className="panel panel--walnut">
            <h2>Masz podobną sprawę?</h2>
            <p>Rozmowa wstępna trwa do 15 minut i jest bezpłatna.</p>
            <p>
              <Link href={bookingHref} className="btn btn--light" data-books>
                Umów bezpłatną rozmowę
              </Link>
            </p>
            <p>
              <Link href="/baza-wiedzy/" className="link">
                Inne wpisy
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
