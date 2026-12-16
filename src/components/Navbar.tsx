"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { profileData } from "@/data/profile";

const NAV_ITEMS = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Research", href: "/#research", sectionId: "research" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      if (pathname === "/") {
        let current = "home";
        for (const item of NAV_ITEMS) {
          const el = document.getElementById(item.sectionId);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.35) {
              current = item.sectionId;
            }
          }
        }
        setActiveSection(current);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-ivory/10 bg-obsidian/85 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="group flex items-center gap-3 font-display text-lg font-bold tracking-tight text-ivory"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-vermilion via-violet to-lime font-mono text-xs font-bold text-obsidian transition-transform duration-300 group-hover:scale-105">
              NS
            </span>
            <span className="hidden sm:inline-block tracking-[-0.02em]">
              Nirmit Singh
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === "/"
                  ? activeSection === item.sectionId
                  : pathname.startsWith("/projects") &&
                    item.sectionId === "projects";
              return (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  className={`relative font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-200 ${
                    isActive
                      ? "text-lime font-semibold"
                      : "text-ivory/65 hover:text-ivory"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-0 h-[1.5px] w-full bg-gradient-to-r from-vermilion to-lime" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={profileData.identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-ivory/20 bg-ivory/[0.04] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-ivory transition-all hover:border-lime hover:bg-lime hover:text-obsidian sm:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-ink text-ivory md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Fine scroll progress bar */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-vermilion via-violet to-lime transition-[width] duration-75"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian px-6 pb-10 pt-24 text-ivory md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="group flex items-baseline justify-between border-b border-ivory/15 pb-3 font-display text-3xl font-semibold tracking-tight text-ivory transition-colors hover:text-lime"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-ivory/50">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="space-y-4 border-t border-ivory/15 pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ivory/60">
                {profileData.identity.institution} · {profileData.identity.role}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${profileData.identity.email}`}
                  className="rounded-full bg-vermilion px-4 py-2 font-mono text-xs uppercase tracking-wider text-ivory"
                >
                  Email
                </a>
                <a
                  href={profileData.identity.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-ivory/25 px-4 py-2 font-mono text-xs uppercase tracking-wider text-ivory"
                >
                  GitHub
                </a>
                <a
                  href={profileData.identity.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-ivory/25 px-4 py-2 font-mono text-xs uppercase tracking-wider text-ivory"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
