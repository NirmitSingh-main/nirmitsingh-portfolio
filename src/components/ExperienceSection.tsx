"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profileData, ExperienceItem } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

const KIND_STYLES: Record<ExperienceItem["kind"], string> = {
  Award: "border-vermilion/50 bg-vermilion/15 text-vermilion",
  Selection: "border-lime/50 bg-lime/15 text-lime",
  Leadership: "border-violet/50 bg-violet/20 text-ivory",
  Participation: "border-ivory/20 bg-ink-soft text-muted-light",
};

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".exp-row", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power2.out",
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
      id="experience"
      ref={sectionRef}
      className="relative border-b border-ivory/10 bg-obsidian py-24 text-ivory sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(56,35,68,0.45),transparent_52%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-ivory/12 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
              04 / Honors, Leadership & Hackathons
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-ivory sm:text-5xl">
              Competitions,{" "}
              <span className="font-serif font-normal italic text-vermilion">
                technical leadership
              </span>{" "}
              & research sprints
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-light lg:col-span-5">
            Distinctions, team leadership roles, and national engineering
            hackathons across space systems, signal intelligence, and applied
            AI.
          </p>
        </div>

        <div className="divide-y divide-ivory/10 border-b border-ivory/10">
          {profileData.experience.map((item) => (
            <div
              key={item.id}
              className="exp-row grid grid-cols-1 gap-3 py-6 transition-colors hover:bg-ink/70 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-4"
            >
              <div className="flex items-center justify-between sm:col-span-3 sm:justify-start sm:gap-4">
                <span className="font-mono text-xs font-semibold text-ivory/90">
                  {item.year}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                    KIND_STYLES[item.kind]
                  }`}
                >
                  {item.kind}
                </span>
              </div>

              <div className="sm:col-span-5">
                <h3 className="font-display text-lg font-bold text-ivory sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-muted-light">
                  {item.organization}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-ivory/75 sm:col-span-4">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
