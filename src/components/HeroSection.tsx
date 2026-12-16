"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { Magnetic } from "./MagneticButton";

const QuantumOrbitalCanvas = dynamic(
  () => import("./QuantumOrbitalCanvas").then((m) => m.QuantumOrbitalCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-44 w-44 animate-pulse rounded-full border border-ink/15 bg-violet/5" />
      </div>
    ),
  }
);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const interests = [
    "Machine Learning",
    "Computer Vision",
    "Scientific ML",
    "Quantum ML",
    "HPC",
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-ink/15 bg-ivory pt-24 pb-10 sm:pt-28"
    >
      {/* Subtle architectural multi-color gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-mesh opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-violet/15 via-vermilion/10 to-lime/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
        {/* Left editorial typography column */}
        <div className="lg:col-span-7">
          <div className="hero-stagger mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-ink/15 bg-ivory/80 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-vermilion" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/80">
              {profileData.identity.name} · {profileData.identity.institution}
            </span>
          </div>

          <h1 className="hero-stagger font-display text-[clamp(2.45rem,5.4vw,4.85rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
            Building at the{" "}
            <span className="font-serif font-normal italic text-violet">
              intersection
            </span>{" "}
            of computation and{" "}
            <span className="gradient-spectrum-text">discovery.</span>
          </h1>

          <p className="hero-stagger mt-6 max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">
            {profileData.identity.heroSupporting}{" "}
            <span className="text-ink/60">
              {profileData.identity.role} researching intelligent systems,
              signal physics, and quantum-classical architectures.
            </span>
          </p>

          {/* Research domains strip */}
          <div className="hero-stagger mt-7 flex flex-wrap gap-2">
            {interests.map((item) => (
              <span
                key={item}
                className="rounded-full border border-ink/15 bg-ivory-dim/65 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ink/85"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Primary actions */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-3.5">
            <Magnetic>
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-vermilion"
              >
                Selected Case Studies
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={`mailto:${profileData.identity.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-ivory/85 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact
              </a>
            </Magnetic>

            <a
              href={profileData.identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink/80 transition-colors hover:border-ink hover:text-ink"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={profileData.identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink/80 transition-colors hover:border-ink hover:text-ink"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {profileData.identity.publicCvPath ? (
              <a
                href={profileData.identity.publicCvPath}
                download
                className="inline-flex items-center gap-1.5 rounded-full bg-lime px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-transform hover:-translate-y-0.5"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV
              </a>
            ) : null}
          </div>
        </div>

        {/* Right interactive 3D scientific sculpture column */}
        <div className="hero-stagger relative flex flex-col items-center lg:col-span-5">
          <div className="relative h-[340px] w-full max-w-[520px] sm:h-[440px] lg:h-[510px]">
            {/* Editorial reticle frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-ink/15"
            />
            <QuantumOrbitalCanvas />

            <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-ink/15 bg-ivory/90 px-3.5 py-1 backdrop-blur-sm">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/75">
                Orbital Harmonic Manifold · Click to Excite
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom editorial metadata bar */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl flex-col justify-between gap-3 border-t border-ink/15 px-5 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <span>{profileData.identity.targetNote}</span>
        <span>CGPA 8.73 / 10.0 · 2024 — 2028</span>
      </div>
    </section>
  );
}
