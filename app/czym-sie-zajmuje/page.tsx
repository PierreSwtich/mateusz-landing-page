import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Offer } from "@/components/Offer";
import { PageHead } from "@/components/PageHead";
import Link from "next/link";
import { Pole } from "@/components/Pole";
import { areas } from "@/content/areas";

export const metadata: Metadata = {
  ...pageMeta("/czym-sie-zajmuje/"),
  title: "Czym się zajmuję",
  description:
    "Prawo rodzinne, karne, cywilne, spadkowe, służebność przesyłu, obsługa firm, sprawy administracyjne i upadłość konsumencka. Adwokat w Poznaniu i Olsztynie.",
};

export default function AreasPage() {
  return (
    <>
      <PageHead title="Czym się zajmuję" lead="Siedem obszarów. Nie masz dokumentów? Zadzwoń mimo to." />
      <ul className="fields">
        {areas.map((a) => (
          <li key={a.slug} id={a.slug} className={a.slug === "sluzebnosc-przesylu" ? "fields__pole" : undefined}>
            {a.slug === "sluzebnosc-przesylu" && <Pole className="fields__drawing" />}
            <h2>{a.title}</h2>
            <ul>
              {a.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="fields__ready">
              <h3>Na rozmowę przygotuj</h3>
              <p>{a.ready}</p>
              {a.slug === "sluzebnosc-przesylu" && (
                <Link href="/sluzebnosc-przesylu/" className="link">
                  Więcej o służebności
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
      <Offer
        title="Nie wiesz, jaka to dziedzina prawa?"
        lead="To normalne. Opowiedz, co się dzieje, a ja powiem, czy mogę pomóc i jak."
      />
    </>
  );
}
