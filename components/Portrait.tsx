// A photograph of Mateusz in a Hallmark slot: his own files replace the stand-ins via data-slot.
type Which = "siedzi" | "stoi";

const sizes: Record<Which, { w: number; h: number; alt: string }> = {
  siedzi: { w: 1279, h: 1599, alt: "Mateusz Jaguszewski siedzi na krześle w jasnej koszuli i patrzy w obiektyw" },
  stoi: { w: 1066, h: 1599, alt: "Mateusz Jaguszewski stoi w ciemnym garniturze na ciemnym tle" },
};

export function Portrait({
  which,
  slot,
  priority = false,
  position = "50% 20%",
}: {
  which: Which;
  slot: string;
  priority?: boolean;
  position?: string;
}) {
  const s = sizes[which];
  const base = `/images/mateusz-${which}`;
  return (
    <figure className="photo" data-slot={slot} data-alt={`Zdjęcie Mateusza: ${s.alt}`}>
      <img
        src={`${base}.jpg`}
        srcSet={`${base}-640.webp 640w, ${base}-960.webp 960w, ${base}.jpg ${s.w}w`}
        sizes="(min-width: 60rem) 50vw, 100vw"
        width={s.w}
        height={s.h}
        alt={s.alt}
        style={{ objectPosition: position }}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
        decoding={priority ? undefined : "async"}
      />
    </figure>
  );
}
