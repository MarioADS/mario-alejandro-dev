export function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs leading-5 text-accent"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
