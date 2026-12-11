import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  index: number;
  children: ReactNode;
};

// Grid editorial: etiqueta en la primera columna y contenido en las tres restantes.
export function Section({ id, title, index, children }: SectionProps) {
  const headingId = `${id}-titulo`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="grid gap-8 border-t border-line py-16 md:grid-cols-4 md:py-20"
    >
      <h2
        id={headingId}
        className="font-mono text-xs uppercase tracking-widest text-fg md:pt-1"
      >
        <span className="text-accent">0{index}</span> / {title}
      </h2>
      <div className="md:col-span-3">{children}</div>
    </section>
  );
}
