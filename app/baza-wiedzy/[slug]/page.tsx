import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, getArticles, formatDate } from "@/lib/content";
import { bookingHref } from "@/content/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return { title: a.title, description: a.lead };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  return (
    <>
      <header className="container page-head">
        <h1>{a.title}</h1>
        <p className="lead">{a.lead}</p>
        <p className="byline">
          {a.topic}, <time dateTime={a.date}>{formatDate(a.date)}</time>
          {a.status === "szkic" ? ", wersja robocza" : ""}
        </p>
      </header>
      <section className="container section--s">
        <div className="cols">
          <article className="prose cols__main" dangerouslySetInnerHTML={{ __html: a.html }} />
          <aside className="aside cols__side">
            <h2>Masz podobną sprawę?</h2>
            <p>Piętnaście minut bezpłatnej rozmowy wystarczy, żeby powiedzieć, czy warto iść dalej.</p>
            <p>
              <Link href={bookingHref} className="btn">
                Umów rozmowę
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
