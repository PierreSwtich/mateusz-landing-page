// The pole on the client's land, a plain silhouette with its wires. They climb out through the top of the panel, never ending inside it. Decorative.
export function Pole({ className }: { className: string }) {
  return (
    <svg className={`pole ${className}`} viewBox="0 0 148 660" aria-hidden="true">
      <path
        className="pole__wire"
        d="M16 34Q-560 140-2000-480M74 22Q-500 130-2000-520M132 34Q-440 148-2000-440M16 34Q330 120 1500-120M74 22Q380 112 1500-160M132 34Q420 128 1500-80"
      />
      <path d="M67 22h14l6 638H61zM0 50h148v9H0zM12 34h8v16h-8zM70 14h8v12h-8zM128 34h8v16h-8zM20 58h9l41 40v9zM128 58h-9L78 98v9z" />
      <path className="pole__glint" d="M77 24h4l6 636h-6zM0 50h148v2H0z" />
    </svg>
  );
}
