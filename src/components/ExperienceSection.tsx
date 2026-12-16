"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profileData, ExperienceItem } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

const KIND_STYLES: Record<ExperienceItem["kind"], string> = {
  Award: "border-vermilion/40 bg-vermilion/15 text-vermilion",
  Selection: "border-ink/25 bg-lime/55 text-ink",
  Leadership: "border-violet/40 bg-violet/15 text-violet",
  Participation: "border-ink/20 bg-ivory-dim text-ink/75",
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
          start: "top 88%",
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
      className="relative border-b border-ink/15 bg-ivory-dim/45 py-24 text-ink sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-ink/15 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
              04 / Honors, Leadership & Hackathons
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-5xl">
              Competitions,{" "}
              <span className="font-serif font-normal italic text-violet">
                technical leadership
              </span>{" "}
              & research sprints
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink/70 lg:col-span-5">
            Distinctions, team leadership roles, and national engineering
            hackathons across space systems, signal intelligence, and applied
            AI.
          </p>
        </div>

        <div className="divide-y divide-ink/15 border-b border-ink/15">
          {profileData.experience.map((item) => (
            <div
              key={item.id}
              className="exp-row grid grid-cols-1 gap-3 py-6 transition-colors hover:bg-ivory/60 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-3"
            >
              <div className="flex items-center justify-between sm:col-span-3 sm:justify-start sm:gap-4">
                <span className="font-mono text-xs font-semibold text-ink/80">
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
                <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-muted">
                  {item.organization}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-ink/75 sm:col-span-4">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
