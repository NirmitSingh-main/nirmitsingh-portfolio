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
        <div className="h-44 w-44 animate-pulse rounded-full border border-ivory/15 bg-violet/10" />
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
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-ivory/10 bg-obsidian pt-24 pb-10 text-ivory sm:pt-28"
    >
      {/* Rich multi-color atmospheric editorial gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-mesh opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-plum/50 via-violet/20 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-16 h-[440px] w-[440px] rounded-full bg-gradient-to-br from-vermilion/20 via-violet/20 to-lime/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
        {/* Left editorial typography column */}
        <div className="lg:col-span-7">
          <div className="hero-stagger mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-ivory/15 bg-ink/80 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-lime" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/85">
              {profileData.identity.name} · {profileData.identity.institution}
            </span>
          </div>

          <h1 className="hero-stagger font-display text-[clamp(2.45rem,5.4vw,4.85rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ivory">
            Building at the{" "}
            <span className="font-serif font-normal italic text-lime">
              intersection
            </span>{" "}
            of computation and{" "}
            <span className="gradient-spectrum-text">discovery.</span>
          </h1>

          <p className="hero-stagger mt-6 max-w-2xl text-lg leading-relaxed text-ivory/85 sm:text-xl">
            {profileData.identity.heroSupporting}{" "}
            <span className="text-muted-light">
              {profileData.identity.role} researching intelligent systems,
              signal physics, and quantum-classical architectures.
            </span>
          </p>

          {/* Research domains strip */}
          <div className="hero-stagger mt-7 flex flex-wrap gap-2">
            {interests.map((item) => (
              <span
                key={item}
                className="rounded-full border border-ivory/15 bg-ink-soft/75 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ivory/85"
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
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-vermilion via-violet to-violet px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ivory shadow-lg shadow-violet/20 transition-transform hover:-translate-y-0.5"
              >
                Selected Case Studies
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={`mailto:${profileData.identity.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-ink/80 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ivory transition-colors hover:border-lime hover:text-lime"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact
              </a>
            </Magnetic>

            <a
              href={profileData.identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/15 px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ivory/80 transition-colors hover:border-ivory hover:text-ivory"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={profileData.identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/15 px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ivory/80 transition-colors hover:border-ivory hover:text-ivory"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {profileData.identity.publicCvPath ? (
              <a
                href={profileData.identity.publicCvPath}
                download
                className="inline-flex items-center gap-1.5 rounded-full bg-lime px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-obsidian transition-transform hover:-translate-y-0.5"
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
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-ivory/15"
            />
            <QuantumOrbitalCanvas />

            <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-ivory/15 bg-ink/90 px-3.5 py-1 backdrop-blur-sm">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/75">
                Orbital Harmonic Manifold · Click to Excite
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom general portfolio metadata bar */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl flex-col justify-between gap-3 border-t border-ivory/10 px-5 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <span>{profileData.identity.targetNote}</span>
        <span>2024 — 2028 · Engineering & Computational Discovery</span>
      </div>
    </section>
  );
}
