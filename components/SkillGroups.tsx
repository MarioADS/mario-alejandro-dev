import { skills } from "@/content/profile";

export function SkillGroups() {
  return (
    <>
      <p className="mb-4 flex items-center gap-4 font-mono text-xs text-subtle">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          Uso diario
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2 rounded-full border border-subtle" />
          Complementario
        </span>
      </p>
      {/* Tabla de habilidades: una fila por grupo. */}
      <dl>
        {skills.map((group) => (
          <div
            key={group.title}
            className="reveal grid gap-2 border-b border-line py-5 last:border-b-0 sm:grid-cols-[12rem_1fr] sm:gap-6"
          >
            <dt>
              <span className="font-medium text-fg">{group.title}</span>
              <span className="mt-1 block text-sm leading-snug text-subtle">
                {group.description}
              </span>
            </dt>
            <dd className="font-mono text-sm leading-relaxed">
              <span className="text-accent">
                {group.core.join(" · ")}
                <span className="sr-only"> (uso diario)</span>
              </span>
              {group.others.length > 0 && (
                <span className="text-muted"> · {group.others.join(" · ")}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
