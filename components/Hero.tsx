import { profile } from "@/content/profile";
import { EmailLink } from "./EmailLink";

export function Hero() {
  return (
    <div className="intro py-24 md:py-36">
      <p className="font-mono text-sm text-subtle">
        {profile.role} · {profile.location}
      </p>
      <h1 className="mt-5 max-w-4xl font-display text-5xl font-bold leading-[1.02] tracking-tight text-balance text-fg sm:text-6xl lg:text-[5.5rem]">
        {profile.name}
        <span className="text-accent">.</span>
      </h1>
      <p className="mt-8 max-w-xl text-lg leading-normal md:text-xl">
        {profile.tagline}
      </p>
      <div className="mt-11 flex flex-wrap gap-4">
        <a
          href="#experiencia"
          className="rounded-full bg-accent px-6 py-3.5 text-[15px] font-semibold text-bg transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-amber-400"
        >
          Ver experiencia
        </a>
        <EmailLink className="cursor-pointer rounded-full border border-line px-6 py-3.5 text-[15px] font-medium text-fg transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent">
          Contactar
        </EmailLink>
      </div>
    </div>
  );
}
