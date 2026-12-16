import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 text-center text-ivory">
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-lime">
        Error 404 · Boundary Unmapped
      </span>
      <h1 className="gradient-spectrum-text mt-4 font-display text-6xl font-bold tracking-tight sm:text-8xl">
        404
      </h1>
      <p className="mt-4 max-w-md text-base text-muted-light">
        This coordinate does not map to a portfolio route or case study.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-lime"
      >
        <ArrowLeft className="h-4 w-4" />
        Return to Index
      </Link>
    </section>
  );
}
