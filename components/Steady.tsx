"use client";

// One row is open at a time, so opening a lower row closes the one above it and the page would jump.
// This keeps the row that was tapped where the finger is.
export function Steady({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div
      className={className}
      onClick={(ev) => {
        const row = (ev.target as HTMLElement).closest("summary");
        if (!row) return;
        const before = row.getBoundingClientRect().top;
        const hold = () => window.scrollBy({ top: row.getBoundingClientRect().top - before, behavior: "instant" });
        requestAnimationFrame(() => {
          hold();
          requestAnimationFrame(hold);
        });
      }}
    >
      {children}
    </div>
  );
}
