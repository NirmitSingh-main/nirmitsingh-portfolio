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
    <article className="project-card-reveal group relative border-t border-ivory/12 py-14 sm:py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left sticky metadata + narrative */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
              <span className="rounded-full bg-gradient-to-r from-vermilion to-violet px-2.5 py-1 font-semibold text-ivory">
                {project.number}
              </span>
              <span className="text-lime">{project.category}</span>
            </div>

            <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.025em] text-ivory sm:text-4xl">
              {project.name}
            </h3>
            <p className="mt-1 font-serif text-xl italic text-muted-light">
              {project.subtitle}
            </p>

            <p className="mt-5 text-base leading-relaxed text-ivory/80">
              {project.shortDescription}
            </p>

            {project.measurableResult ? (
              <div className="mt-5 rounded-xl border border-violet/40 bg-violet/15 px-4 py-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-lime">
                  Measured Result: {project.measurableResult}
                </p>
                {project.resultNote ? (
                  <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                    {project.resultNote}
                  </p>
                ) : null}
              </div>
            ) : null}

            {project.achievement ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-lime/40 bg-lime/15 px-3.5 py-1.5 font-mono text-[11px] font-medium text-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                {project.achievement}
              </div>
            ) : null}

            {/* Tech tags */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-ivory/15 bg-ink-soft/80 px-2.5 py-1 font-mono text-[11px] text-ivory/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Expandable inline contributions */}
            {expanded ? (
              <div className="mt-6 space-y-2.5 border-l-2 border-vermilion pl-4 text-sm text-ivory/80">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-light">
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
                className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-obsidian transition-colors hover:bg-lime"
              >
                <FileText className="h-3.5 w-3.5" />
                Case Study
              </Link>

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-ivory transition-colors hover:border-lime hover:text-lime"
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
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-ivory/80 underline decoration-ivory/30 underline-offset-4 transition-colors hover:text-vermilion hover:decoration-vermilion"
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

        {/* Right visual architecture preview */}
        <div className="lg:col-span-7">
          <Link
            href={`/projects/${project.slug}`}
            data-cursor="view"
            data-cursor-label="Open"
            className="gradient-border-card block overflow-hidden rounded-2xl p-2 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1"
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
          start: "top 78%",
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
      className="relative border-b border-ivory/10 bg-ink py-24 text-ivory sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_12%,rgba(255,86,56,0.14),transparent_44%),radial-gradient(circle_at_10%_75%,rgba(119,87,232,0.18),transparent_48%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
              03 / Selected Case Studies
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-ivory sm:text-6xl">
              Research &{" "}
              <span className="gradient-spectrum-text font-serif font-normal italic">
                Engineering
              </span>{" "}
              Systems
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-light">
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
        <div className="border-t border-ivory/12 pt-16">
          <div className="mb-8 flex items-baseline justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-light">
              Additional Engineering & Hardware Systems
            </span>
            <span className="font-mono text-xs text-muted">05 — 06</span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {secondary.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between rounded-2xl border border-ivory/15 bg-obsidian/70 p-6 transition-colors hover:border-violet/60"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em]">
                    <span className="rounded-full bg-plum px-2.5 py-0.5 text-lime">
                      {project.number}
                    </span>
                    <span className="text-muted-light">{project.category}</span>
                  </div>

                  <div className="mb-5 overflow-hidden rounded-xl border border-ivory/15">
                    <ProjectVisual kind={project.visualKind} compact />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-ivory">
                    {project.name}
                  </h3>
                  <p className="font-serif text-base italic text-muted-light">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-ivory/15 bg-ink-soft px-2 py-0.5 font-mono text-[10px] text-ivory/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-ivory/10 pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-ivory hover:text-lime"
                  >
                    Read Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs uppercase tracking-[0.12em] text-muted-light hover:text-ivory"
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
