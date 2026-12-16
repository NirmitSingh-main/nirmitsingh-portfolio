"use client";

import React, { useEffect, useRef, useState } from "react";
import { profileData, ResearchInterest } from "@/data/profile";

function ResearchExperimentCanvas({
  active,
  param,
}: {
  active: ResearchInterest;
  param: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(240, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.getBoundingClientRect().width || 480;
      const h = canvas.getBoundingClientRect().height || 300;
      ctx.clearRect(0, 0, w, h);

      // Background subtle coordinate grid
      ctx.strokeStyle = "rgba(245, 240, 232, 0.07)";
      ctx.lineWidth = 1;
      for (let x = 24; x < w; x += 36) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 24; y < h; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const norm = param / 100;

      if (active.id === "machine-learning") {
        // Multi-layer attention / neural graph
        const layers = [4, 6, 5, 3];
        const xs = layers.map((_, i) => ((i + 1) / (layers.length + 1)) * w);
        const nodes: { x: number; y: number }[][] = layers.map((count, li) =>
          Array.from({ length: count }, (_, ni) => ({
            x: xs[li],
            y: ((ni + 1) / (count + 1)) * h,
          }))
        );

        for (let l = 0; l < nodes.length - 1; l++) {
          for (let a = 0; a < nodes[l].length; a++) {
            for (let b = 0; b < nodes[l + 1].length; b++) {
              const pulse =
                0.5 + 0.5 * Math.sin(time * (1.2 + norm * 2) + a * 0.9 + b * 1.3);
              const activeEdge = pulse > 0.55 - norm * 0.3;
              ctx.strokeStyle = activeEdge
                ? `rgba(255, 86, 56, ${0.18 + pulse * 0.55})`
                : "rgba(245, 240, 232, 0.08)";
              ctx.lineWidth = activeEdge ? 1.4 : 0.7;
              ctx.beginPath();
              ctx.moveTo(nodes[l][a].x, nodes[l][a].y);
              ctx.lineTo(nodes[l + 1][b].x, nodes[l + 1][b].y);
              ctx.stroke();
            }
          }
        }

        nodes.flat().forEach((n, idx) => {
          const r = 4.5 + 2 * Math.sin(time * 2 + idx);
          ctx.fillStyle = idx % 3 === 0 ? "#C6E86B" : "#F5F0E8";
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (active.id === "visual-computing") {
        // Inter-frame optical motion vectors + kinematic skeleton
        const cx = w * 0.5;
        const cy = h * 0.52;
        const swing = Math.sin(time * (1.4 + norm * 1.6)) * (16 + norm * 18);

        // Optical flow field arrows
        ctx.strokeStyle = "rgba(119, 87, 232, 0.45)";
        ctx.lineWidth = 1;
        for (let gx = 40; gx < w - 30; gx += 46) {
          for (let gy = 36; gy < h - 30; gy += 46) {
            const angle =
              Math.atan2(cy - gy, cx - gx) + Math.sin(time + gx * 0.02) * 0.4;
            const len = 10 + norm * 12;
            ctx.beginPath();
            ctx.moveTo(gx, gy);
            ctx.lineTo(gx + Math.cos(angle) * len, gy + Math.sin(angle) * len);
            ctx.stroke();
          }
        }

        // Pose joints
        const joints: [number, number][] = [
          [cx, cy - 68], // head
          [cx, cy - 38], // neck
          [cx - 34, cy - 28 + swing * 0.3], // L shoulder
          [cx + 34, cy - 28 - swing * 0.3], // R shoulder
          [cx - 56, cy + 4 + swing * 0.7], // L elbow
          [cx + 56, cy + 4 - swing * 0.7], // R elbow
          [cx, cy + 20], // pelvis
          [cx - 24, cy + 68 - swing * 0.4], // L knee
          [cx + 24, cy + 68 + swing * 0.4], // R knee
        ];
        const edges: [number, number][] = [
          [0, 1],
          [1, 2],
          [1, 3],
          [2, 4],
          [3, 5],
          [1, 6],
          [6, 7],
          [6, 8],
        ];

        ctx.strokeStyle = "#C6E86B";
        ctx.lineWidth = 2.2;
        edges.forEach(([i, j]) => {
          ctx.beginPath();
          ctx.moveTo(joints[i][0], joints[i][1]);
          ctx.lineTo(joints[j][0], joints[j][1]);
          ctx.stroke();
        });
        joints.forEach(([jx, jy], idx) => {
          ctx.fillStyle = idx === 4 || idx === 5 ? "#FF5638" : "#F5F0E8";
          ctx.beginPath();
          ctx.arc(jx, jy, 4.5, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (active.id === "scientific-ml") {
        // S1 / S2 waveform + wavelet envelope
        const midY = h * 0.54;
        ctx.strokeStyle = "#C6E86B";
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 20; x < w - 20; x++) {
          const u = (x - 20) / (w - 40);
          const s1 =
            Math.exp(-Math.pow((u - 0.28) / 0.045, 2)) *
            Math.sin((u - 0.28) * (40 + norm * 35)) *
            44;
          const s2 =
            Math.exp(-Math.pow((u - 0.68) / 0.09, 2)) *
            (0.6 + 0.4 * Math.cos((u - 0.68) * 32 - time * 3)) *
            84;
          const noise = Math.sin(u * 90 + time * 4) * (4 + norm * 8);
          const y = midY - s1 - s2 + noise;
          if (x === 20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Annotate S1 & S2 peaks
        ctx.fillStyle = "rgba(245, 240, 232, 0.72)";
        ctx.font = "11px monospace";
        ctx.fillText("S1 PROMPT", w * 0.22, midY + 46);
        ctx.fillText("S2 IONIZATION", w * 0.6, midY + 46);
      } else if (active.id === "quantum-computing") {
        // Variational quantum interference phase rings
        const cx = w * 0.5;
        const cy = h * 0.5;
        const qubits = 4 + Math.round(norm * 4);
        for (let q = 0; q < qubits; q++) {
          const r = 28 + q * 16;
          const phase = time * (0.6 + q * 0.15) + norm * Math.PI;
          ctx.strokeStyle =
            q % 2 === 0
              ? "rgba(119, 87, 232, 0.85)"
              : "rgba(198, 232, 107, 0.75)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(cx, cy, r, phase, phase + Math.PI * 1.45);
          ctx.stroke();

          const dotX = cx + Math.cos(phase) * r;
          const dotY = cy + Math.sin(phase) * r;
          ctx.fillStyle = "#FF5638";
          ctx.beginPath();
          ctx.arc(dotX, dotY, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // HPC CUDA thread-block warp grid
        const cols = 10;
        const rows = 5;
        const padX = 36;
        const padY = 36;
        const cellW = (w - padX * 2) / cols;
        const cellH = (h - padY * 2) / rows;
        const activeSweep = ((time * (1.2 + norm * 2.2)) % (cols + 3)) - 1;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const dist = Math.abs(c - activeSweep);
            const intensity = Math.max(0, 1 - dist / 2.2);
            ctx.fillStyle =
              intensity > 0.45
                ? `rgba(255, 86, 56, ${0.3 + intensity * 0.65})`
                : `rgba(198, 232, 107, ${0.08 + ((r + c) % 3) * 0.06})`;
            ctx.strokeStyle = "rgba(245, 240, 232, 0.14)";
            ctx.lineWidth = 1;
            const rx = padX + c * cellW + 3;
            const ry = padY + r * cellH + 3;
            ctx.fillRect(rx, ry, cellW - 6, cellH - 6);
            ctx.strokeRect(rx, ry, cellW - 6, cellH - 6);
          }
        }
      }

      if (!prefersReduced) {
        time += 0.025;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active, param]);

  return (
    <canvas
      ref={canvasRef}
      className="h-[250px] w-full rounded-xl bg-ink/80 sm:h-[290px]"
      aria-label={`Interactive simulation for ${active.title}`}
    />
  );
}

export function ResearchLabSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [param, setParam] = useState(55);
  const active = profileData.researchInterests[selectedIndex];

  return (
    <section
      id="research"
      className="relative overflow-hidden border-b border-ivory/10 bg-obsidian py-24 text-ivory sm:py-32"
    >
      {/* Atmospheric dark editorial gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(119,87,232,0.26),transparent_48%),radial-gradient(circle_at_85%_82%,rgba(255,86,56,0.2),transparent_48%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-ivory/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
              02 / Research Lab & Frontiers
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-ivory sm:text-5xl">
              Interactive Research{" "}
              <span className="font-serif font-normal italic text-vermilion">
                Playground
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ivory/70">
            Five interconnected computational domains shaping my experiments.
            Select any domain and perturb the live procedural simulation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left selector list */}
          <div className="flex flex-col gap-2 lg:col-span-5" role="tablist" aria-label="Research domains">
            {profileData.researchInterests.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  className={`group flex w-full items-start justify-between rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-lime/60 bg-plum/70 shadow-lg"
                      : "border-ivory/10 bg-ivory/[0.02] hover:border-ivory/30 hover:bg-ivory/[0.05]"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className="font-mono text-xs"
                        style={{ color: isSelected ? "#C6E86B" : "#B7AEC4" }}
                      >
                        {item.index}
                      </span>
                      <span className="font-display text-lg font-semibold text-ivory sm:text-xl">
                        {item.title}
                      </span>
                    </div>
                    <p className="mt-1.5 pl-7 font-mono text-[11px] uppercase tracking-[0.1em] text-ivory/55">
                      {item.shortTag}
                    </p>
                  </div>
                  <span
                    className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full transition-transform ${
                      isSelected ? "scale-125 bg-lime" : "bg-ivory/25 group-hover:bg-ivory/60"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right live visual laboratory panel */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-ivory/15 bg-plum/35 p-6 backdrop-blur-sm sm:p-8">
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-lime">
                    Simulation // {active.index} · {active.title}
                  </span>
                  <label className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-ivory/75">
                    <span>Perturbation</span>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={param}
                      onChange={(e) => setParam(Number(e.target.value))}
                      aria-label="Simulation perturbation parameter"
                      className="h-1.5 w-24 accent-vermilion"
                    />
                    <span className="w-8 text-right text-lime">{param}%</span>
                  </label>
                </div>

                <ResearchExperimentCanvas active={active} param={param} />

                <p className="mt-6 text-base leading-relaxed text-ivory/88 sm:text-lg">
                  {active.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-ivory/15 pt-5 sm:grid-cols-2">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/55">
                      Open Questions
                    </span>
                    <ul className="mt-2.5 space-y-2 text-sm text-ivory/80">
                      {active.questions.map((q) => (
                        <li key={q} className="flex gap-2">
                          <span className="text-vermilion">→</span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/55">
                      Active Methods
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {active.methods.map((method) => (
                        <span
                          key={method}
                          className="rounded-full border border-ivory/20 bg-ink/60 px-3 py-1 font-mono text-[11px] text-ivory/90"
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
