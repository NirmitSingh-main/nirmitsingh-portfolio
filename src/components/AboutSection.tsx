"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profileData } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".about-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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
      id="about"
      ref={sectionRef}
      className="relative border-b border-ivory/10 bg-ink py-24 text-ivory sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(119,87,232,0.16),transparent_48%),radial-gradient(circle_at_12%_82%,rgba(255,86,56,0.12),transparent_46%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-ivory/10 pb-6 sm:flex-row sm:items-end">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
            {profileData.about.eyebrow}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-light">
            {profileData.identity.positioning}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Asymmetric sticky left column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <h2 className="about-reveal font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-ivory sm:text-4xl">
                {profileData.about.headline}
              </h2>

              {/* Procedural editorial schematic (illustrative) */}
              <div className="about-reveal gradient-border-card mt-8 overflow-hidden rounded-2xl p-6 text-ivory shadow-2xl">
                <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-ivory/65">
                  <span>Phase Space · Convergence Diagram</span>
                  <span className="text-lime">VIT-AP · B.Tech CSE</span>
                </div>
                <svg
                  viewBox="0 0 360 190"
                  className="w-full"
                  fill="none"
                  aria-label="Illustrative diagram uniting statistical learning, domain physics, and systems compute"
                >
                  <defs>
                    <linearGradient id="aboutGrad" x1="0" y1="0" x2="360" y2="190">
                      <stop offset="0%" stopColor="#FF5638" />
                      <stop offset="50%" stopColor="#7757E8" />
                      <stop offset="100%" stopColor="#C6E86B" />
                    </linearGradient>
                  </defs>
                  <line x1="20" y1="95" x2="340" y2="95" stroke="#F5F0E8" strokeOpacity="0.14" strokeDasharray="3 4" />
                  <line x1="180" y1="16" x2="180" y2="174" stroke="#F5F0E8" strokeOpacity="0.14" strokeDasharray="3 4" />
                  <circle cx="132" cy="95" r="56" stroke="#FF5638" strokeOpacity="0.75" strokeWidth="1.2" />
                  <circle cx="180" cy="95" r="56" stroke="#7757E8" strokeOpacity="0.75" strokeWidth="1.2" />
                  <circle cx="228" cy="95" r="56" stroke="#C6E86B" strokeOpacity="0.75" strokeWidth="1.2" />
                  <path
                    d="M 28 148 C 95 142, 124 44, 180 95 C 236 146, 268 48, 332 42"
                    stroke="url(#aboutGrad)"
                    strokeWidth="2.2"
                  />
                  <circle cx="180" cy="95" r="5" fill="#C6E86B" />
                  <text x="58" y="34" fill="#F5F0E8" fillOpacity="0.75" fontSize="9" fontFamily="monospace">
                    ML / DL
                  </text>
                  <text x="155" y="26" fill="#F5F0E8" fillOpacity="0.75" fontSize="9" fontFamily="monospace">
                    SCI-ML
                  </text>
                  <text x="250" y="34" fill="#F5F0E8" fillOpacity="0.75" fontSize="9" fontFamily="monospace">
                    QML / HPC
                  </text>
                </svg>
                <div className="mt-4 grid grid-cols-3 gap-3 border-t border-ivory/15 pt-4 font-mono text-[11px]">
                  <div>
                    <span className="block text-ivory/50">DEGREE</span>
                    <span className="text-ivory">B.Tech CSE</span>
                  </div>
                  <div>
                    <span className="block text-ivory/50">COHORT</span>
                    <span className="text-ivory">2024–2028</span>
                  </div>
                  <div>
                    <span className="block text-ivory/50">DIVISION</span>
                    <span className="text-lime">SEDS AI/ML</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right editorial narrative column */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pl-8">
            <div className="space-y-6">
              {profileData.about.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`about-reveal leading-[1.75] ${
                    idx === 0
                      ? "font-serif text-2xl text-ivory sm:text-[1.7rem] sm:leading-[1.48]"
                      : "text-base text-ivory/80 sm:text-lg"
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-12 border-t border-ivory/15 pt-8">
              <p className="about-reveal mb-6 font-mono text-xs uppercase tracking-[0.16em] text-muted-light">
                Engineering & Research Methodology
              </p>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {profileData.about.principles.map((item, index) => (
                  <div
                    key={item.label}
                    className="about-reveal border-l border-ivory/20 pl-4"
                  >
                    <span className="font-mono text-[11px] text-lime">
                      0{index + 1}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-ivory">
                      {item.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
