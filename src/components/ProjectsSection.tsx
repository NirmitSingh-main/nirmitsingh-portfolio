"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronDown, ChevronUp, FileText } from "lucide-react";
import { profileData, ProjectCaseStudy } from "@/data/profile";
import { ProjectVisual } from "./ProjectVisual";

gsap.registerPlugin(ScrollTrigger);

function FeaturedProjectRow({ project }: { project: ProjectCaseStudy }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="project-card-reveal group relative border-t border-ink/15 py-14 sm:py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left sticky metadata + narrative */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
              <span className="rounded-full bg-ink px-2.5 py-1 text-ivory">
                {project.number}
              </span>
              <span className="text-vermilion">{project.category}</span>
            </div>

            <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl">
              {project.name}
            </h3>
            <p className="mt-1 font-serif text-xl italic text-ink/75">
              {project.subtitle}
            </p>

            <p className="mt-5 text-base leading-relaxed text-ink/80">
              {project.shortDescription}
            </p>

            {project.measurableResult ? (
              <div className="mt-5 rounded-xl border border-violet/30 bg-violet/10 px-4 py-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-violet">
                  Measured Result: {project.measurableResult}
                </p>
                {project.resultNote ? (
                  <p className="mt-1 text-xs leading-relaxed text-ink/75">
                    {project.resultNote}
                  </p>
                ) : null}
              </div>
            ) : null}

            {project.achievement ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-lime/45 px-3.5 py-1.5 font-mono text-[11px] font-medium text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                {project.achievement}
              </div>
            ) : null}

            {/* Tech tags */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-ink/15 bg-ivory-dim/70 px-2.5 py-1 font-mono text-[11px] text-ink/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Expandable inline contributions */}
            {expanded ? (
              <div className="mt-6 space-y-2.5 border-l-2 border-vermilion pl-4 text-sm text-ink/80">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  My Actual Contribution
                </p>
                <ul className="space-y-2">
                  {project.contributions.map((c) => (
                    <li key={c} className="leading-relaxed">
                      • {c}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/projects/${project.slug}`}
                data-cursor="view"
                data-cursor-label="Case"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-vermilion"
              >
                <FileText className="h-3.5 w-3.5" />
                Case Study
              </Link>

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
              >
                {expanded ? "Hide Notes" : "Quick Notes"}
                {expanded ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-ink/75 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-vermilion hover:decoration-vermilion"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  {project.repoStatusLabel}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right dark ink architectural preview */}
        <div className="lg:col-span-7">
          <Link
            href={`/projects/${project.slug}`}
            data-cursor="view"
            data-cursor-label="Open"
            className="block overflow-hidden rounded-2xl border border-ink/20 bg-obsidian p-2 shadow-xl transition-transform duration-500 group-hover:-translate-y-1"
          >
            <ProjectVisual kind={project.visualKind} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = profileData.projects.filter((p) => p.featured);
  const secondary = profileData.projects.filter((p) => !p.featured);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".project-card-reveal", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative border-b border-ink/15 bg-ivory py-24 text-ink sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
              03 / Selected Case Studies
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-6xl">
              Research &{" "}
              <span className="font-serif font-normal italic text-plum">
                Engineering
              </span>{" "}
              Systems
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink/70">
            Selected implementations across quantum machine learning, signal
            intelligence, orbital risk tracking, and embedded perception.
            Diagrams below are illustrative architectural visualizations.
          </p>
        </div>

        {/* Flagship & Primary Sticky Showcases (01 - 04) */}
        <div>
          {featured.map((project) => (
            <FeaturedProjectRow key={project.slug} project={project} />
          ))}
        </div>

        {/* Secondary Applied & Hardware Systems (05 - 06) */}
        <div className="border-t border-ink/15 pt-16">
          <div className="mb-8 flex items-baseline justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Additional Engineering & Hardware Systems
            </span>
            <span className="font-mono text-xs text-muted">05 — 06</span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {secondary.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between rounded-2xl border border-ink/15 bg-ivory-dim/45 p-6 transition-colors hover:border-ink/35"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em]">
                    <span className="rounded-full bg-ink px-2.5 py-0.5 text-ivory">
                      {project.number}
                    </span>
                    <span className="text-muted">{project.category}</span>
                  </div>

                  <div className="mb-5 overflow-hidden rounded-xl border border-ink/15 bg-obsidian">
                    <ProjectVisual kind={project.visualKind} compact />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-ink">
                    {project.name}
                  </h3>
                  <p className="font-serif text-base italic text-ink/75">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-ink/15 bg-ivory px-2 py-0.5 font-mono text-[10px] text-ink/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-ink hover:text-vermilion"
                  >
                    Read Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-ink"
                    >
                      GitHub ↗
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      {project.repoStatusLabel}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
