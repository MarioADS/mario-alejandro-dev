import Link from "next/link";
import { Nav } from "./Nav";
import { SocialLinks } from "./SocialLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-3 md:px-8">
        <Link href="/" className="font-mono text-sm text-accent">
          ~/mario
        </Link>
        <div className="flex items-center gap-6">
          <Nav />
          <SocialLinks />
        </div>
      </div>
    </header>
  );
}
