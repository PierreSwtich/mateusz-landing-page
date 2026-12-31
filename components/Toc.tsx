// The contents of a legal text, in the free column beside it.
export function Toc({ items }: { items: string[] }) {
  return (
    <nav className="toc" aria-label="Spis treści">
      <ol>
        {items.map((t, i) => (
          <li key={t}>
            <a href={`#p${i + 1}`}>{t}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
