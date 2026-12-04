import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getArticles } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/o-mnie/",
    "/czym-sie-zajmuje/",
    "/sluzebnosc-przesylu/",
    "/zasady-wspolpracy/",
    "/bezplatna-rozmowa/",
    "/baza-wiedzy/",
    "/kontakt/",
    "/polityka-prywatnosci/",
    "/regulamin-rozmowy-wstepnej/",
  ];
  const articles = getArticles().map((a) => ({ url: `${site.url}/baza-wiedzy/${a.slug}/`, lastModified: a.date }));
  return [...pages.map((p) => ({ url: `${site.url}${p}` })), ...articles];
}
