"use client";

import Link from "next/link";
import { Theme } from "@astryxdesign/core/theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import plPL from "@astryxdesign/core/locales/pl-PL.json";
import { loomTheme } from "@/themes/loom";

// The Astryx theme built from Hallmark's Loom tokens, Next's Link for every Astryx link,
// and the Polish catalog so field hints read "Wymagane" and "Opcjonalne", not English.
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <InternationalizationProvider locale="pl-PL" messages={{ "pl-PL": plPL }}>
      <Theme theme={loomTheme} mode="light">
        <LinkProvider component={Link}>{children}</LinkProvider>
      </Theme>
    </InternationalizationProvider>
  );
}
