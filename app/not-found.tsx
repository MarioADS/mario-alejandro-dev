import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-fg">
        Página no encontrada
      </h1>
      <p className="mt-3">La ruta que buscas no existe.</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-accent-soft px-5 py-3 font-mono text-sm text-accent transition-colors duration-200 hover:bg-accent hover:text-bg"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
