"use client";

import React, { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [hoverState, setHoverState] = useState<"default" | "link" | "view">("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let isShown = false;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isShown) {
        isShown = true;
        setVisible(true);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        const mode = cursorTarget.getAttribute("data-cursor");
        const text = cursorTarget.getAttribute("data-cursor-label") || "";
        if (mode === "view") {
          setHoverState("view");
          setLabel(text || "Inspect");
        } else {
          setHoverState("link");
          setLabel(text);
        }
      } else if (target?.closest("a, button, [role='button']")) {
        setHoverState("link");
        setLabel("");
      } else {
        setHoverState("default");
        setLabel("");
      }
    };

    const onLeave = () => {
      isShown = false;
      setVisible(false);
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`custom-cursor-root pointer-events-none fixed inset-0 z-[70] hidden lg:block transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
            hoverState === "view"
              ? "h-20 w-20 border-vermilion bg-ink/90 text-ivory shadow-xl"
              : hoverState === "link"
              ? "h-11 w-11 border-vermilion bg-vermilion/15"
              : "h-7 w-7 border-ink/40 bg-transparent"
          }`}
        >
          {label ? (
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory">
              {label}
            </span>
          ) : null}
        </div>
      </div>
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-vermilion transition-opacity duration-150 will-change-transform ${
          hoverState === "view" ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>
  );
}
