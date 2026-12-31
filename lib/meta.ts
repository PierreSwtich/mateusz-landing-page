import type { Metadata } from "next";

// Canonical address and share card for one page. The title and the description stay in the page's own metadata.
export function pageMeta(path: string, type: "website" | "article" = "website", publishedTime?: string): Metadata {
  const common = {
    locale: "pl_PL",
    siteName: "Mateusz Jaguszewski, adwokat",
    url: path,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Mateusz Jaguszewski, adwokat" }],
  };
  return {
    alternates: { canonical: path },
    openGraph: type === "article" ? { ...common, type, publishedTime } : { ...common, type },
    twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  };
}
