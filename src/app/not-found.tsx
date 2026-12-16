import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center text-ink">
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-vermilion">
        Error 404 · Boundary Unmapped
      </span>
      <h1 className="mt-4 font-display text-6xl font-bold tracking-tight sm:text-8xl">
        404
      </h1>
      <p className="mt-4 max-w-md text-base text-ink/75">
        This coordinate does not map to a portfolio route or case study.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-vermilion"
      >
        <ArrowLeft className="h-4 w-4" />
        Return to Index
      </Link>
    </section>
  );
}
