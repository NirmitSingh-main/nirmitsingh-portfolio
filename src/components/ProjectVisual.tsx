"use client";

import React, { useState } from "react";
import { VisualKind } from "@/data/profile";

function XenonQaiVisual({ compact }: { compact?: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-ink p-4 text-ivory sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/60">
        <span>Illustrative Architecture · 248-PMT + S1/S2 + Physics</span>
        <span className="text-lime">87.06% ROC-AUC (CNN)</span>
      </div>
      <svg
        viewBox="0 0 520 260"
        className={`w-full ${compact ? "h-44" : "h-56 sm:h-64"}`}
        fill="none"
        aria-label="Illustrative multimodal architecture for XENON-QAI dark matter event classification"
      >
        {/* Modality 1: S1/S2 Waveform */}
        <rect x="14" y="18" width="138" height="66" rx="8" fill="#2B2436" stroke="#7757E8" strokeOpacity="0.55" />
        <text x="24" y="34" fill="#B7AEC4" fontSize="9" fontFamily="monospace">
          S1 / S2 WAVEFORMS
        </text>
        <path
          d="M 24 68 L 44 68 L 50 46 L 56 68 L 82 68 C 94 68, 98 40, 108 40 C 118 40, 122 68, 138 68"
          stroke="#C6E86B"
          strokeWidth="1.8"
        />

        {/* Modality 2: 248-Channel PMT Array */}
        <rect x="14" y="96" width="138" height="72" rx="8" fill="#2B2436" stroke="#FF5638" strokeOpacity="0.55" />
        <text x="24" y="112" fill="#B7AEC4" fontSize="9" fontFamily="monospace">
          248-PMT HIT PATTERN
        </text>
        <circle cx="83" cy="140" r="20" stroke="#F5F0E8" strokeOpacity="0.25" />
        {[
          [74, 134, "#FF5638", 3.5],
          [88, 131, "#C6E86B", 2.8],
          [94, 144, "#FF5638", 4],
          [79, 149, "#7757E8", 2.6],
          [69, 143, "#F5F0E8", 2],
          [85, 140, "#C6E86B", 3],
        ].map(([cx, cy, fill, r], idx) => (
          <circle key={idx} cx={Number(cx)} cy={Number(cy)} r={Number(r)} fill={String(fill)} />
        ))}

        {/* Modality 3: Physics Features */}
        <rect x="14" y="180" width="138" height="62" rx="8" fill="#2B2436" stroke="#C6E86B" strokeOpacity="0.45" />
        <text x="24" y="196" fill="#B7AEC4" fontSize="9" fontFamily="monospace">
          PHYSICS FEATURES
        </text>
        <text x="24" y="214" fill="#F5F0E8" fontSize="9" fontFamily="monospace">
          log(S2/S1) · drift_t · r²
        </text>
        <text x="24" y="230" fill="#C6E86B" fontSize="8.5" fontFamily="monospace">
          HDF5 · 22,099 events
        </text>

        {/* Convergence lines */}
        <path d="M 152 51 C 190 51, 192 128, 224 128" stroke="#7757E8" strokeWidth="1.5" />
        <path d="M 152 132 L 224 132" stroke="#FF5638" strokeWidth="1.5" />
        <path d="M 152 211 C 190 211, 192 136, 224 136" stroke="#C6E86B" strokeWidth="1.5" />

        {/* Multimodal Encoder / Fusion Node */}
        <rect x="224" y="84" width="126" height="94" rx="10" fill="#382344" stroke="#F5F0E8" strokeOpacity="0.25" />
        <text x="236" y="106" fill="#C6E86B" fontSize="9" fontFamily="monospace">
          MULTIMODAL FUSION
        </text>
        <text x="236" y="124" fill="#F5F0E8" fontSize="10" fontFamily="monospace">
          1D-CNN · GRU
        </text>
        <text x="236" y="140" fill="#F5F0E8" fontSize="10" fontFamily="monospace">
          Transformer · MLP
        </text>
        <text x="236" y="160" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          vs PennyLane VQC
        </text>

        {/* Output branches */}
        <path d="M 350 116 L 386 82" stroke="#C6E86B" strokeWidth="1.6" />
        <path d="M 350 146 L 386 180" stroke="#7757E8" strokeWidth="1.6" strokeDasharray="4 3" />

        <rect x="386" y="48" width="120" height="68" rx="8" fill="#2B2436" stroke="#C6E86B" />
        <text x="396" y="68" fill="#C6E86B" fontSize="9" fontFamily="monospace">
          CLASSICAL CNN
        </text>
        <text x="396" y="88" fill="#F5F0E8" fontSize="13" fontWeight="bold" fontFamily="monospace">
          87.06% AUC
        </text>
        <text x="396" y="104" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          12-class benchmark
        </text>

        <rect x="386" y="146" width="120" height="68" rx="8" fill="#2B2436" stroke="#7757E8" />
        <text x="396" y="166" fill="#7757E8" fontSize="9" fontFamily="monospace">
          PENNYLANE HYBRID
        </text>
        <text x="396" y="184" fill="#F5F0E8" fontSize="10" fontFamily="monospace">
          Param-Matched
        </text>
        <text x="396" y="200" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          Quantum baseline
        </text>
      </svg>
    </div>
  );
}

const CONSTELLATIONS: Record<
  "BPSK" | "QPSK" | "16-QAM",
  { pts: [number, number][]; snr: string }
> = {
  BPSK: {
    pts: [
      [-65, 0],
      [65, 0],
    ],
    snr: "18.4 dB · CFO 112 Hz",
  },
  QPSK: {
    pts: [
      [-48, -48],
      [48, -48],
      [-48, 48],
      [48, 48],
    ],
    snr: "15.2 dB · CFO 84 Hz",
  },
  "16-QAM": {
    pts: [-54, -18, 18, 54].flatMap((x) =>
      [-54, -18, 18, 54].map((y) => [x, y] as [number, number])
    ),
    snr: "21.0 dB · CFO 49 Hz",
  },
};

function SynapsVisual({ compact }: { compact?: boolean }) {
  const [mod, setMod] = useState<"BPSK" | "QPSK" | "16-QAM">("QPSK");
  const active = CONSTELLATIONS[mod];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-ink p-4 text-ivory sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
        <span className="text-ivory/60">
          Illustrative I/Q Constellation & PSD
        </span>
        <div className="flex gap-1">
          {(["BPSK", "QPSK", "16-QAM"] as const).map((scheme) => (
            <button
              key={scheme}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setMod(scheme);
              }}
              className={`rounded px-2 py-0.5 transition-colors ${
                mod === scheme
                  ? "bg-vermilion text-ivory"
                  : "bg-ivory/10 text-ivory/70 hover:bg-ivory/20"
              }`}
            >
              {scheme}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 520 250"
        className={`w-full ${compact ? "h-44" : "h-56 sm:h-64"}`}
        fill="none"
        aria-label="Illustrative I/Q constellation and FFT spectral visualization for SYNAPS"
      >
        {/* Left: I/Q Constellation plane */}
        <rect x="14" y="16" width="210" height="210" rx="10" fill="#2B2436" stroke="#F5F0E8" strokeOpacity="0.16" />
        <line x1="119" y1="26" x2="119" y2="216" stroke="#F5F0E8" strokeOpacity="0.18" strokeDasharray="3 4" />
        <line x1="24" y1="121" x2="214" y2="121" stroke="#F5F0E8" strokeOpacity="0.18" strokeDasharray="3 4" />
        <circle cx="119" cy="121" r="72" stroke="#7757E8" strokeOpacity="0.3" />
        {active.pts.map(([dx, dy], i) => (
          <g key={i}>
            <circle cx={119 + dx} cy={121 + dy} r="10" fill="#FF5638" fillOpacity="0.18" />
            <circle cx={119 + dx} cy={121 + dy} r="4" fill="#C6E86B" />
          </g>
        ))}
        <text x="24" y="34" fill="#B7AEC4" fontSize="9" fontFamily="monospace">
          I/Q · {mod}
        </text>
        <text x="24" y="216" fill="#C6E86B" fontSize="8.5" fontFamily="monospace">
          {active.snr}
        </text>

        {/* Right: PSD Spectrum + Transformer Classifier */}
        <rect x="242" y="16" width="264" height="114" rx="10" fill="#2B2436" stroke="#7757E8" strokeOpacity="0.45" />
        <text x="256" y="35" fill="#B7AEC4" fontSize="9" fontFamily="monospace">
          FFT / POWER SPECTRAL DENSITY (.IQ / .WAV)
        </text>
        <path
          d="M 256 108 L 280 105 L 298 106 L 314 96 L 330 104 L 352 46 L 368 92 L 386 58 L 404 102 L 434 105 L 460 102 L 492 108"
          stroke="#FF5638"
          strokeWidth="2"
        />

        <rect x="242" y="146" width="264" height="80" rx="10" fill="#382344" stroke="#C6E86B" strokeOpacity="0.45" />
        <text x="256" y="168" fill="#C6E86B" fontSize="9" fontFamily="monospace">
          PYTORCH TRANSFORMER + BITSTREAM RECOVERY
        </text>
        <text x="256" y="188" fill="#F5F0E8" fontSize="10" fontFamily="monospace">
          BPSK · QPSK · FSK · 16-QAM · OOD Flag
        </text>
        <text x="256" y="208" fill="#B7AEC4" fontSize="9" fontFamily="monospace">
          1011010010110010 → FastAPI / React
        </text>
      </svg>
    </div>
  );
}

function ConfluxVisual({ compact }: { compact?: boolean }) {
  const modalities = [
    { label: "Telemetry", color: "#FF5638", y: 36 },
    { label: "IR Thermal", color: "#FF5638", y: 80 },
    { label: "Wavefront", color: "#7757E8", y: 124 },
    { label: "Orbital Geom", color: "#C6E86B", y: 168 },
    { label: "Space Weather", color: "#C6E86B", y: 212 },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-ink p-4 text-ivory sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/60">
        <span>Illustrative 5-Modality Mission Fusion</span>
        <span className="text-lime">Offline RAG + Physics</span>
      </div>
      <svg
        viewBox="0 0 520 248"
        className={`w-full ${compact ? "h-44" : "h-56 sm:h-64"}`}
        fill="none"
        aria-label="Illustrative five-modality spacecraft anomaly fusion diagram for CONFLUX"
      >
        {modalities.map((m) => (
          <g key={m.label}>
            <rect x="14" y={m.y - 16} width="122" height="32" rx="6" fill="#2B2436" stroke={m.color} strokeOpacity="0.6" />
            <text x="24" y={m.y + 4} fill="#F5F0E8" fontSize="10" fontFamily="monospace">
              {m.label}
            </text>
            <path
              d={`M 136 ${m.y} C 185 ${m.y}, 190 124, 232 124`}
              stroke={m.color}
              strokeOpacity="0.7"
              strokeWidth="1.4"
            />
          </g>
        ))}

        {/* Fusion core */}
        <circle cx="292" cy="124" r="56" fill="#382344" stroke="#C6E86B" strokeWidth="1.6" />
        <circle cx="292" cy="124" r="38" stroke="#7757E8" strokeDasharray="3 4" />
        <text x="258" y="118" fill="#C6E86B" fontSize="9.5" fontFamily="monospace">
          CONFLUX
        </text>
        <text x="253" y="134" fill="#F5F0E8" fontSize="9" fontFamily="monospace">
          FUSION ENGINE
        </text>

        <path d="M 348 106 L 388 76" stroke="#FF5638" strokeWidth="1.6" />
        <path d="M 348 142 L 388 172" stroke="#C6E86B" strokeWidth="1.6" />

        <rect x="388" y="42" width="118" height="66" rx="8" fill="#2B2436" stroke="#FF5638" />
        <text x="398" y="64" fill="#FF5638" fontSize="9" fontFamily="monospace">
          RISK ASSESSMENT
        </text>
        <text x="398" y="82" fill="#F5F0E8" fontSize="9.5" fontFamily="monospace">
          Isolation Forest
        </text>
        <text x="398" y="96" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          PyWavelets · Conjunction
        </text>

        <rect x="388" y="138" width="118" height="66" rx="8" fill="#2B2436" stroke="#C6E86B" />
        <text x="398" y="160" fill="#C6E86B" fontSize="9" fontFamily="monospace">
          OFFLINE RAG
        </text>
        <text x="398" y="178" fill="#F5F0E8" fontSize="9.5" fontFamily="monospace">
          Mission Knowledge
        </text>
        <text x="398" y="192" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          Evidence Grounded
        </text>
      </svg>
    </div>
  );
}

function AstroGuardVisual({ compact }: { compact?: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-ink p-4 text-ivory sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/60">
        <span>Illustrative 2D Orbital & NEO Velocity</span>
        <span className="text-vermilion">2nd Place · AP SpaceTech</span>
      </div>
      <svg
        viewBox="0 0 520 248"
        className={`w-full ${compact ? "h-44" : "h-56 sm:h-64"}`}
        fill="none"
        aria-label="Illustrative 2D orbital tracking diagram for AstroGuard"
      >
        <ellipse cx="230" cy="124" rx="165" ry="92" stroke="#F5F0E8" strokeOpacity="0.18" strokeDasharray="4 5" />
        <ellipse cx="230" cy="124" rx="115" ry="64" stroke="#7757E8" strokeOpacity="0.45" />
        {/* Earth */}
        <circle cx="230" cy="124" r="22" fill="#7757E8" />
        <circle cx="230" cy="124" r="32" stroke="#C6E86B" strokeOpacity="0.4" />
        <text x="214" y="166" fill="#B7AEC4" fontSize="9" fontFamily="monospace">
          EARTH
        </text>
        {/* Hyperbolic NEO trajectory */}
        <path
          d="M 42 210 Q 250 18, 448 58"
          stroke="#FF5638"
          strokeWidth="2"
        />
        <circle cx="318" cy="70" r="6" fill="#FF5638" />
        <line x1="318" y1="70" x2="365" y2="54" stroke="#C6E86B" strokeWidth="1.8" />
        <text x="330" y="92" fill="#C6E86B" fontSize="9" fontFamily="monospace">
          Δv inter-frame
        </text>
        <rect x="372" y="168" width="134" height="62" rx="8" fill="#2B2436" stroke="#FF5638" strokeOpacity="0.6" />
        <text x="382" y="187" fill="#FF5638" fontSize="9" fontFamily="monospace">
          NASA NEO FEED
        </text>
        <text x="382" y="204" fill="#F5F0E8" fontSize="9" fontFamily="monospace">
          OpenCV Motion Track
        </text>
        <text x="382" y="218" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          HTML5 Canvas 2D
        </text>
      </svg>
    </div>
  );
}

function IqooVisual({ compact }: { compact?: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-ink p-4 text-ivory sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/60">
        <span>Illustrative On-Device CameraX Cascade</span>
        <span className="text-lime">100% Local Inference</span>
      </div>
      <svg
        viewBox="0 0 520 248"
        className={`w-full ${compact ? "h-44" : "h-56 sm:h-64"}`}
        fill="none"
        aria-label="Illustrative on-device camera pipeline for iQOO Wellness AI Engine"
      >
        <rect x="18" y="88" width="112" height="68" rx="8" fill="#2B2436" stroke="#F5F0E8" strokeOpacity="0.3" />
        <text x="28" y="114" fill="#C6E86B" fontSize="9.5" fontFamily="monospace">
          CAMERAX HUD
        </text>
        <text x="28" y="132" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          Scene Router
        </text>

        <path d="M 130 108 L 195 62" stroke="#7757E8" strokeWidth="1.6" />
        <path d="M 130 136 L 195 180" stroke="#FF5638" strokeWidth="1.6" />

        <rect x="195" y="28" width="144" height="72" rx="8" fill="#382344" stroke="#7757E8" />
        <text x="206" y="49" fill="#C6E86B" fontSize="9" fontFamily="monospace">
          POSE KINEMATICS
        </text>
        <text x="206" y="67" fill="#F5F0E8" fontSize="9.5" fontFamily="monospace">
          ML Kit · Joint Angles
        </text>
        <text x="206" y="84" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          Rep State Machine
        </text>

        <rect x="195" y="144" width="144" height="72" rx="8" fill="#2B2436" stroke="#FF5638" />
        <text x="206" y="165" fill="#FF5638" fontSize="9" fontFamily="monospace">
          NUTRITION TFLITE
        </text>
        <text x="206" y="183" fill="#F5F0E8" fontSize="9.5" fontFamily="monospace">
          ONNX · Portion RAG
        </text>
        <text x="206" y="200" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          Local SQLite / Room
        </text>

        <path d="M 339 64 L 388 110" stroke="#7757E8" strokeWidth="1.5" />
        <path d="M 339 180 L 388 134" stroke="#FF5638" strokeWidth="1.5" />

        <rect x="388" y="84" width="118" height="78" rx="8" fill="#2B2436" stroke="#C6E86B" />
        <text x="398" y="108" fill="#C6E86B" fontSize="9" fontFamily="monospace">
          ZERO CLOUD
        </text>
        <text x="398" y="126" fill="#F5F0E8" fontSize="9" fontFamily="monospace">
          On-Device Only
        </text>
        <text x="398" y="144" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          AIDL Blueprint
        </text>
      </svg>
    </div>
  );
}

function MedibotVisual({ compact }: { compact?: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-ink p-4 text-ivory sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/60">
        <span>Illustrative ESP32 Hardware Schematic</span>
        <span className="text-lime">4–5s Cycle · 250–300 mA</span>
      </div>
      <svg
        viewBox="0 0 520 228"
        className={`w-full ${compact ? "h-40" : "h-48 sm:h-56"}`}
        fill="none"
        aria-label="Illustrative embedded hardware schematic for MediBot"
      >
        <rect x="188" y="64" width="144" height="96" rx="10" fill="#382344" stroke="#C6E86B" />
        <text x="234" y="96" fill="#C6E86B" fontSize="11" fontWeight="bold" fontFamily="monospace">
          ESP32
        </text>
        <text x="199" y="116" fill="#F5F0E8" fontSize="8.5" fontFamily="monospace">
          AI Triage: OTC vs Rx
        </text>
        <text x="200" y="133" fill="#FF5638" fontSize="8" fontFamily="monospace">
          Rx → Doctor Approval
        </text>
        <text x="210" y="148" fill="#B7AEC4" fontSize="8" fontFamily="monospace">
          5V DC · 250–300 mA
        </text>

        <rect x="18" y="28" width="134" height="52" rx="8" fill="#2B2436" stroke="#7757E8" strokeOpacity="0.6" />
        <text x="28" y="49" fill="#F5F0E8" fontSize="9.5" fontFamily="monospace">
          MFRC522 RFID
        </text>
        <text x="28" y="66" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          SPI · GPIO 21/22/18
        </text>
        <line x1="152" y1="54" x2="188" y2="92" stroke="#7757E8" strokeWidth="1.5" />

        <rect x="18" y="140" width="134" height="52" rx="8" fill="#2B2436" stroke="#FF5638" strokeOpacity="0.6" />
        <text x="28" y="161" fill="#F5F0E8" fontSize="9.5" fontFamily="monospace">
          Bluetooth Voice
        </text>
        <text x="28" y="178" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          SerialBT · 5–10 m
        </text>
        <line x1="152" y1="166" x2="188" y2="134" stroke="#FF5638" strokeWidth="1.5" />

        <rect x="368" y="28" width="134" height="52" rx="8" fill="#2B2436" stroke="#C6E86B" strokeOpacity="0.6" />
        <text x="378" y="49" fill="#F5F0E8" fontSize="9.5" fontFamily="monospace">
          4× SG90 Servos
        </text>
        <text x="378" y="66" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          GPIO 13/14/27/26 · 0–180°
        </text>
        <line x1="332" y1="92" x2="368" y2="54" stroke="#C6E86B" strokeWidth="1.5" />

        <rect x="368" y="140" width="134" height="52" rx="8" fill="#2B2436" stroke="#F5F0E8" strokeOpacity="0.3" />
        <text x="378" y="161" fill="#F5F0E8" fontSize="9.5" fontFamily="monospace">
          0.96&quot; SSD1306 OLED
        </text>
        <text x="378" y="178" fill="#B7AEC4" fontSize="8.5" fontFamily="monospace">
          I2C 0x3C · 128×64
        </text>
        <line x1="332" y1="134" x2="368" y2="166" stroke="#C6E86B" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function ProjectVisual({
  kind,
  compact = false,
}: {
  kind: VisualKind;
  compact?: boolean;
}) {
  switch (kind) {
    case "xenon-qai":
      return <XenonQaiVisual compact={compact} />;
    case "synaps":
      return <SynapsVisual compact={compact} />;
    case "conflux":
      return <ConfluxVisual compact={compact} />;
    case "astroguard":
      return <AstroGuardVisual compact={compact} />;
    case "iqoo":
      return <IqooVisual compact={compact} />;
    case "medibot":
      return <MedibotVisual compact={compact} />;
  }
}
