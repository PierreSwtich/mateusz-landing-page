"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

// Google Maps loads only after a click, so no Google cookie is set without the visitor's say-so.
// At rest this is one row under the facts: the consent note, the link that shows the map, the route link.
export function MapEmbed() {
  const [shown, setShown] = useState(false);
  const map = useRef<HTMLElement>(null);
  useEffect(() => {
    if (shown) map.current?.focus({ preventScroll: true });
  }, [shown]);
  const q = encodeURIComponent(site.address.mapsQuery);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

  if (shown) {
    return (
      <figure className="map" ref={map} tabIndex={-1} aria-label={`Mapa: ${site.address.street}, ${site.address.city}`}>
        <iframe
          title={`Mapa: ${site.address.street}, ${site.address.city}`}
          src={`https://www.google.com/maps?q=${q}&output=embed&hl=pl`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <figcaption>
          <a className="link" href={directions} rel="noopener">
            Wyznacz trasę w Mapach Google
          </a>
        </figcaption>
      </figure>
    );
  }

  return (
    <p className="map-row">
      <button type="button" className="link" onClick={() => setShown(true)}>
        Pokaż mapę Google
      </button>
      <a className="link" href={directions} rel="noopener">
        Wyznacz trasę
      </a>
      <span className="map-row__note">Mapa Google może zapisać ciasteczka.</span>
    </p>
  );
}
