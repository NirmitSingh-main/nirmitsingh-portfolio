"use client";

import React, { useState } from "react";
import { profileData } from "@/data/profile";

export function ExpertiseAndEducationSection() {
  const [activeSkillId, setActiveSkillId] = useState<string>(
    profileData.skills[0].id
  );

  const selectedCategory =
    profileData.skills.find((s) => s.id === activeSkillId) ||
    profileData.skills[0];

  return (
    <section
      id="expertise"
      className="relative border-b border-ivory/10 bg-ink py-24 text-ivory sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(119,87,232,0.16),transparent_48%),radial-gradient(circle_at_15%_80%,rgba(198,232,107,0.08),transparent_45%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* EDUCATION BLOCK */}
        <div className="mb-24 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
              05 / Academic Foundation
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-ivory sm:text-4xl">
              Education &{" "}
              <span className="font-serif font-normal italic text-vermilion">
                Coursework
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-light">
              Formal undergraduate training in computer science, statistical
              learning, perception, and systems engineering.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="gradient-border-card rounded-2xl p-7 text-ivory sm:p-9">
              <div className="flex flex-col justify-between gap-4 border-b border-ivory/15 pb-6 sm:flex-row sm:items-start">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-lime">
                    {profileData.education.period}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ivory sm:text-3xl">
                    {profileData.education.degree}
                  </h3>
                  <p className="mt-1 text-base text-ivory/80">
                    {profileData.education.institution}
                  </p>
                </div>
                <div className="shrink-0 rounded-xl border border-lime/40 bg-plum/70 px-4 py-3 text-left sm:text-right">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/70">
                    CGPA
                  </span>
                  <span className="font-display text-2xl font-bold text-lime">
                    {profileData.education.cgpa}
                  </span>
                  <span className="block font-mono text-[10px] text-ivory/55">
                    {profileData.education.cgpaNote}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-light">
                  Relevant Coursework
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {profileData.education.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-ivory/20 bg-obsidian/75 px-3.5 py-1.5 font-mono text-xs text-ivory/90"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-ivory/15 pt-6 sm:grid-cols-2">
                {profileData.education.priorEducation.map((edu) => (
                  <div key={edu.level} className="text-sm">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-light">
                      {edu.period}
                    </p>
                    <p className="mt-1 font-semibold text-ivory">{edu.level}</p>
                    <p className="text-ivory/70">{edu.school}</p>
                    <p className="mt-0.5 font-mono text-xs text-lime/90">
                      {edu.score}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* TECHNICAL CONSTELLATION */}
        <div className="mb-24 border-t border-ivory/12 pt-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
                06 / Technical Constellation
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-ivory sm:text-4xl">
                Tools &{" "}
                <span className="gradient-spectrum-text font-serif font-normal italic">
                  Systems Stack
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-light">
              Organized by primary research workflows versus supporting tools—no
              arbitrary proficiency bars.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Interactive constellation selector */}
            <div className="flex flex-wrap gap-2.5 lg:col-span-5 lg:flex-col">
              {profileData.skills.map((cat, idx) => {
                const isSelected = cat.id === selectedCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveSkillId(cat.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                      isSelected
                        ? "border-lime/60 bg-plum/75 text-ivory shadow-lg"
                        : "border-ivory/12 bg-obsidian/60 text-ivory/80 hover:border-ivory/35"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs ${
                          isSelected ? "text-lime" : "text-muted"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-display text-base font-bold">
                        {cat.category}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-vermilion" : "text-muted"
                      }`}
                    >
                      {cat.primary.length + cat.secondary.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Typographic Constellation Matrix */}
            <div className="lg:col-span-7">
              <div className="gradient-border-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between border-b border-ivory/12 pb-4">
                    <h3 className="font-display text-2xl font-bold text-ivory">
                      {selectedCategory.category}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
                      Active Cluster
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-muted-light">
                    {selectedCategory.leadNote}
                  </p>

                  <div className="mt-7">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-light">
                      Core Working Stack
                    </span>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {selectedCategory.primary.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-gradient-to-r from-vermilion/90 to-violet/90 px-4 py-2 font-mono text-xs font-medium text-ivory"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedCategory.secondary.length > 0 ? (
                    <div className="mt-6">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-light">
                        Supporting & Foundational
                      </span>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedCategory.secondary.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-ivory/20 bg-obsidian/70 px-3.5 py-1.5 font-mono text-xs text-ivory/85"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="mt-8 border-t border-ivory/10 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    All Categories Indexed: ML/DS · Quantum · Systems · Vision · Backend · Cloud · DB
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CERTIFICATIONS & LEARNING */}
        <div className="border-t border-ivory/12 pt-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
                07 / Certifications & Continuing Study
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-ivory sm:text-4xl">
                Verified{" "}
                <span className="font-serif font-normal italic text-vermilion">
                  Coursework & Credentials
                </span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {profileData.certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col justify-between rounded-2xl border border-ivory/12 bg-obsidian/75 p-6 transition-colors hover:border-violet/50"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-lime">
                    <span>{cert.issuer}</span>
                    {cert.year ? (
                      <span className="text-muted-light">{cert.year}</span>
                    ) : null}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ivory">
                    {cert.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/75">
                    {cert.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
