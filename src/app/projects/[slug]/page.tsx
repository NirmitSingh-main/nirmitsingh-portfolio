import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ContactFooterSection } from "@/components/ContactFooterSection";

export function generateStaticParams() {
  return profileData.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = profileData.projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.number} · ${project.name}`,
    description: project.shortDescription,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = profileData.projects.findIndex((p) => p.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const project = profileData.projects[idx];
  const nextProject =
    profileData.projects[(idx + 1) % profileData.projects.length];

  return (
    <>
      <article className="min-h-screen bg-ivory pt-28 pb-24 text-ink sm:pt-32">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex items-center justify-between border-b border-ink/15 pb-5">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink/75 transition-colors hover:text-vermilion"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Selected Work
            </Link>

            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Case Study {project.number} / 0{profileData.projects.length}
            </span>
          </div>

          {/* Header block */}
          <header>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
              <span className="rounded-full bg-ink px-3 py-1 text-ivory">
                {project.number}
              </span>
              <span className="text-vermilion">{project.category}</span>
              <span className="text-muted">· {project.year}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-6xl">
              {project.name}
            </h1>
            <p className="mt-2 font-serif text-2xl italic text-ink/75 sm:text-3xl">
              {project.subtitle}
            </p>

            <p className="mt-6 text-lg leading-relaxed text-ink/85">
              {project.shortDescription}
            </p>

            {/* Quick metadata & repository link */}
            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-ink/15 bg-ivory-dim/55 p-5 sm:grid-cols-3">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Status
                </span>
                <span className="mt-1 block font-mono text-xs font-semibold text-ink">
                  {project.status}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Repository
                </span>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-mono text-xs font-semibold text-vermilion hover:underline"
                  >
                    View on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="mt-1 block font-mono text-xs text-ink/75">
                    {project.repoStatusLabel}
                  </span>
                )}
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Key Outcome
                </span>
                <span className="mt-1 block font-mono text-xs font-semibold text-ink">
                  {project.measurableResult ||
                    project.achievement ||
                    "End-to-end engineering prototype"}
                </span>
              </div>
            </div>
          </header>

          {/* Dark obsidian architectural diagram */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-ink/20 bg-obsidian p-2 shadow-xl">
            <ProjectVisual kind={project.visualKind} />
          </div>
          <p className="mt-2 font-mono text-[11px] text-muted">
            Figure: Illustrative system architecture and signal flow diagram
            representing the {project.name} pipeline.
          </p>

          {/* Deep dive */}
          <div className="mt-14 space-y-12 border-t border-ink/15 pt-12">
            <section>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
                01 / Problem & Scientific Context
              </h2>
              <p className="mt-3 text-base leading-[1.8] text-ink/85 sm:text-lg">
                {project.problemContext}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
                02 / System Architecture
              </h2>
              <p className="mt-3 text-base leading-[1.8] text-ink/85 sm:text-lg">
                {project.architectureSummary}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
                03 / My Contributions
              </h2>
              <ul className="mt-4 space-y-3 border-l-2 border-ink/20 pl-5">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="text-base leading-relaxed text-ink/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {project.measurableResult || project.achievement ? (
              <section className="rounded-2xl border border-violet/30 bg-violet/10 p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-violet">
                  04 / Verified Results & Recognition
                </h2>
                {project.measurableResult ? (
                  <p className="mt-2 font-display text-2xl font-bold text-ink">
                    {project.measurableResult}
                  </p>
                ) : null}
                {project.resultNote ? (
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
                    {project.resultNote}
                  </p>
                ) : null}
                {project.achievement ? (
                  <p className="mt-2 font-mono text-sm font-medium text-ink">
                    {project.achievement}
                  </p>
                ) : null}
              </section>
            ) : null}

            <section>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
                05 / Technology Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-ink/20 bg-ivory-dim/70 px-4 py-1.5 font-mono text-xs text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Next Project Navigation */}
          <div className="mt-20 border-t border-ink/15 pt-10">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Next Case Study
            </span>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group mt-3 flex items-center justify-between rounded-2xl border border-ink/15 bg-ivory-dim/45 p-6 transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
            >
              <div>
                <span className="font-mono text-xs text-vermilion">
                  {nextProject.number} · {nextProject.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                  {nextProject.name} — {nextProject.subtitle}
                </h3>
              </div>
              <ArrowRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
      <ContactFooterSection />
    </>
  );
}
