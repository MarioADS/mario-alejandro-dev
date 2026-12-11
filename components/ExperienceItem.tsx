import type { Experience } from "@/content/profile";
import { Tags } from "./Tags";
import { ArrowUpRightIcon } from "./icons";

export function ExperienceItem({ item, current }: { item: Experience; current: boolean }) {
  return (
    <li className="reveal relative">
      {/* Punto de la línea de tiempo: relleno en ámbar para el puesto actual. */}
      <span
        aria-hidden="true"
        className={`absolute -left-[2.84rem] top-1.5 size-2.5 rounded-full ${
          current
            ? "bg-accent shadow-[0_0_0_4px_rgb(245_158_11/0.15)]"
            : "border border-subtle bg-bg"
        }`}
      />
      <p
        className="font-mono text-xs uppercase tracking-wider text-subtle"
        aria-label={item.periodLabel}
      >
        {item.period}
      </p>
      <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug text-fg">
        {item.role} ·{" "}
        {item.url ? (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group/link inline-flex items-baseline transition-colors duration-200 hover:text-accent ${
              current ? "text-accent" : ""
            }`}
          >
            {item.company}
            <ArrowUpRightIcon className="ml-1 inline-block size-4 shrink-0 translate-y-px transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none" />
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        ) : (
          item.company
        )}
      </h3>
      <p className="mt-2.5 max-w-2xl">{item.summary}</p>
      <Tags items={item.stack} label="Tecnologías utilizadas" />
    </li>
  );
}
