"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/content/profile";

export function Nav() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    // Una sección se considera activa cuando cruza la franja superior del viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="hidden md:block" aria-label="Secciones">
      <ul className="flex items-center gap-8">
        {navItems.map(({ id, label }, i) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={`group relative block py-2 font-mono text-xs uppercase tracking-widest transition-colors duration-200 hover:text-fg ${
                  isActive ? "text-fg" : "text-muted"
                }`}
              >
                <span className="text-accent">0{i + 1}.</span> {label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-px h-px origin-left bg-accent transition-transform duration-300 ease-out-soft group-hover:scale-x-100 motion-reduce:transition-none ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
