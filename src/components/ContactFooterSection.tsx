"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { Magnetic } from "./MagneticButton";

export function ContactFooterSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback gracefully if clipboard API is unavailable
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-ink pt-24 pb-12 text-ivory sm:pt-32"
    >
      {/* Multi-color editorial horizon gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(255,86,56,0.24),transparent_48%),radial-gradient(circle_at_82%_20%,rgba(119,87,232,0.28),transparent_50%),radial-gradient(circle_at_55%_90%,rgba(198,232,107,0.14),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="border-b border-ivory/15 pb-16">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
            08 / Research Collaborations & Internships
          </span>

          <h2 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Have an{" "}
            <span className="gradient-spectrum-dark-text">
              interesting problem
            </span>{" "}
            to solve?
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">
            Open to summer and semester research internships in machine
            learning, scientific computing, computer vision, and quantum-classical
            pipelines—particularly academic groups at ETH Zürich and
            computational research laboratories.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={`mailto:${profileData.identity.email}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-vermilion px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" />
                {profileData.identity.email}
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-ivory/5 px-5 py-4 font-mono text-xs uppercase tracking-[0.14em] text-ivory transition-colors hover:border-lime hover:text-lime"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-lime" />
                  Copied Email
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Email
                </>
              )}
            </button>

            <a
              href={profileData.identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 px-5 py-4 font-mono text-xs uppercase tracking-[0.14em] text-ivory/85 transition-colors hover:border-ivory hover:text-ivory"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={profileData.identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 px-5 py-4 font-mono text-xs uppercase tracking-[0.14em] text-ivory/85 transition-colors hover:border-ivory hover:text-ivory"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Footer metadata grid */}
        <div className="mt-10 flex flex-col justify-between gap-6 font-mono text-xs text-ivory/55 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-ivory/90">© 2026 Nirmit Singh</span>
            <span>B.Tech CSE · VIT-AP University</span>
          </div>

          <div className="flex flex-wrap gap-6">
            <Link href="/#home" className="hover:text-lime">
              Top ↑
            </Link>
            <Link href="/#research" className="hover:text-lime">
              Research Lab
            </Link>
            <Link href="/#projects" className="hover:text-lime">
              Case Studies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
