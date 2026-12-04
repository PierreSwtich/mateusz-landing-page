import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { Libre_Caslon_Display, Hanken_Grotesk, DM_Mono } from "next/font/google";
import "./layers.css";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BookingBar } from "@/components/BookingBar";
import { site } from "@/content/site";

const display = Libre_Caslon_Display({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-next-display", display: "swap" });
const body = Hanken_Grotesk({ weight: ["400", "500"], subsets: ["latin", "latin-ext"], variable: "--font-next-body", display: "swap" });
const mono = DM_Mono({ weight: ["400", "500"], subsets: ["latin", "latin-ext"], variable: "--font-next-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Mateusz Jaguszewski, adwokat w Poznaniu", template: "%s | Mateusz Jaguszewski, adwokat" },
  description:
    "Adwokat w Poznaniu i Olsztynie. Sprawy rodzinne, karne, cywilne, spadkowe i służebność przesyłu, wytłumaczone po ludzku. Bezpłatna rozmowa wstępna, 15 minut.",
  openGraph: { type: "website", locale: "pl_PL", siteName: "Mateusz Jaguszewski, adwokat" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: site.firm,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postal,
    addressLocality: site.address.city,
    addressCountry: "PL",
  },
  areaServed: ["Poznań", "Olsztyn"],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "09:00", closes: "17:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "09:00", closes: "15:00" },
  ],
  sameAs: [site.instagram.url],
};

// The Hallmark stamp block from site.css, inlined in <head> so the render tier can read the page's
// posture and job from the live page (the bundled stylesheet buries it past the first 4000 characters).
const hallmarkStamp = fs
  .readFileSync(path.join(process.cwd(), "app", "site.css"), "utf8")
  .split(/\r?\n/)
  .filter((line) => /^\s*(\/\*|\*)/.test(line))
  .slice(0, 14)
  .join("\n");

const slotScript = `window.hallmarkSlots=(m)=>{for(const [k,v] of Object.entries(m)){const s=document.querySelector('[data-slot="'+k+'"]');if(!s)continue;const im=new Image();im.src=typeof v==='string'?v:v.src;im.alt=(typeof v==='object'&&v.alt)||s.dataset.alt||'';s.querySelectorAll(':scope > img').forEach((o)=>o.remove());s.prepend(im);}};document.querySelectorAll('[data-slot] img').forEach((i)=>{if(i.complete&&!i.naturalWidth)i.remove();else i.addEventListener('error',()=>i.remove(),{once:true});});`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <style data-hallmark-stamp dangerouslySetInnerHTML={{ __html: hallmarkStamp }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Przejdź do treści
        </a>
        <Providers>
          <Nav />
          <main id="main">
            {children}
            <BookingBar />
          </main>
          <Footer />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script dangerouslySetInnerHTML={{ __html: slotScript }} />
      </body>
    </html>
  );
}
