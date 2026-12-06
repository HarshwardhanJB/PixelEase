"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, MoveHorizontal, Sparkles } from "lucide-react";

const DEMO_PRESETS = [
  {
    id: "instagram-square",
    label: "Instagram Post",
    width: 1080,
    height: 1080,
    aspectClass: "aspect-square max-w-[232px]",
    estimatedSizes: { WEBP: "148 KB", JPG: "214 KB", PNG: "612 KB" },
  },
  {
    id: "youtube-thumbnail",
    label: "YouTube Thumbnail",
    width: 1280,
    height: 720,
    aspectClass: "aspect-video max-w-[300px]",
    estimatedSizes: { WEBP: "162 KB", JPG: "238 KB", PNG: "684 KB" },
  },
  {
    id: "instagram-story",
    label: "Instagram Story",
    width: 1080,
    height: 1920,
    aspectClass: "aspect-[9/16] max-w-[144px]",
    estimatedSizes: { WEBP: "184 KB", JPG: "268 KB", PNG: "742 KB" },
  },
] as const;

type DemoFormat = "WEBP" | "JPG" | "PNG";

function WarmStudioArtwork({ variant }: { variant: "before" | "after" }) {
  return (
    <svg
      viewBox="0 0 480 320"
      className="h-full w-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`warm-sky-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop
            offset="0%"
            stopColor={variant === "after" ? "#FFF5E8" : "#EDE3D5"}
          />
          <stop
            offset="100%"
            stopColor={variant === "after" ? "#F5E7D4" : "#DFD1BE"}
          />
        </linearGradient>
        <linearGradient id={`warm-dune-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor={variant === "after" ? "#E58A50" : "#9E846E"}
          />
          <stop
            offset="100%"
            stopColor={variant === "after" ? "#D96A22" : "#72563F"}
          />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill={`url(#warm-sky-${variant})`} />
      {/* Warm Sun */}
      <circle
        cx="352"
        cy="90"
        r="38"
        fill={variant === "after" ? "#E58A50" : "#B8A38F"}
        opacity={variant === "after" ? "0.9" : "0.75"}
      />
      {/* Terracotta hills */}
      <path
        d="M0 240 Q135 160 265 215 T480 182 L480 320 L0 320 Z"
        fill={`url(#warm-dune-${variant})`}
        opacity="0.92"
      />
      {/* Espresso foreground ridge */}
      <path
        d="M0 278 Q185 218 345 262 T480 245 L480 320 L0 320 Z"
        fill={variant === "after" ? "#382313" : "#4E3828"}
        opacity="0.9"
      />
      {/* Editorial framing crop marks */}
      <rect
        x="108"
        y="56"
        width="264"
        height="208"
        rx="6"
        fill="none"
        stroke={variant === "after" ? "#D96A22" : "#72563F"}
        strokeWidth="1.5"
        strokeDasharray="5 4"
        opacity="0.6"
      />
    </svg>
  );
}

export function HeroWorkspacePreview() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [format, setFormat] = useState<DemoFormat>("WEBP");
  const [splitPct, setSplitPct] = useState(52);

  const preset = DEMO_PRESETS[presetIdx];
  const outSize = preset.estimatedSizes[format];

  return (
    <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] shadow-[0_18px_44px_-18px_rgba(56,35,19,0.18)]">
      {/* Studio Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8D6C1] px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8D6C1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8D6C1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8D6C1]" />
          </div>
          <span className="ml-1 font-mono text-xs font-medium text-[#72563F]">
            warm-studio-print.png
          </span>
        </div>

        <div className="flex items-center gap-1">
          {(["WEBP", "JPG", "PNG"] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => setFormat(fmt)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                format === fmt
                  ? "bg-[#D96A22] text-[#FFF9F1]"
                  : "text-[#72563F] hover:bg-[#F5E7D4] hover:text-[#382313]"
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Preset Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8D6C1] bg-[#F5E7D4]/65 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {DEMO_PRESETS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPresetIdx(idx)}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                idx === presetIdx
                  ? "border-[#D96A22]/40 bg-[#FFF9F1] text-[#D96A22] shadow-2xs"
                  : "border-[#E8D6C1] bg-[#FFF5E8] text-[#72563F] hover:text-[#382313]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="hidden items-center gap-1 text-[11px] font-medium text-[#72563F] sm:inline-flex">
          <Sparkles className="h-3 w-3 text-[#D96A22]" />
          <span>Interactive Preview</span>
        </span>
      </div>

      {/* Before / After Split Stage */}
      <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden p-5 checkerboard-bg sm:min-h-[290px]">
        <div
          className={`relative w-full overflow-hidden rounded-lg border border-[#E8D6C1] bg-[#FFF9F1] shadow-[0_6px_20px_-8px_rgba(56,35,19,0.2)] transition-all duration-300 ${preset.aspectClass}`}
        >
          <div className="h-full w-full">
            <WarmStudioArtwork variant="after" />
          </div>

          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <WarmStudioArtwork variant="before" />
          </div>

          {/* Vertical Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#FFF9F1] shadow-[0_0_8px_rgba(56,35,19,0.4)]"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md border border-[#E8D6C1] bg-[#FFF9F1] text-[#382313] shadow-sm">
              <MoveHorizontal className="h-3.5 w-3.5" />
            </div>
          </div>

          <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-sm bg-[#382313]/80 px-2 py-0.5 text-[10px] font-medium text-[#FFF9F1]">
            Before
          </span>
          <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-sm bg-[#D96A22]/95 px-2 py-0.5 text-[10px] font-medium text-[#FFF9F1]">
            After
          </span>

          <input
            type="range"
            min={10}
            max={90}
            value={splitPct}
            onChange={(e) => setSplitPct(Number(e.target.value))}
            aria-label="Compare before and after preview"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>

      {/* Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8D6C1] bg-[#FFF9F1] px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <span className="block text-[10px] font-medium tracking-wider text-[#72563F] uppercase">
              Original
            </span>
            <span className="font-mono font-semibold tabular-nums text-[#382313]">
              1600 × 1066 px · 1.42 MB
            </span>
          </div>
          <div className="h-6 w-px bg-[#E8D6C1]" />
          <div>
            <span className="block text-[10px] font-medium tracking-wider text-[#D96A22] uppercase">
              Output ({format})
            </span>
            <span className="font-mono font-semibold tabular-nums text-[#382313]">
              {preset.width} × {preset.height} px · {outSize}
            </span>
          </div>
        </div>

        <Link
          href={`/image-resizer?preset=${preset.id}`}
          className="inline-flex items-center gap-1 rounded-lg border border-[#E8D6C1] bg-[#FFF5E8] px-3 py-1.5 text-xs font-medium text-[#382313] transition-colors hover:border-[#D96A22]/40 hover:bg-[#F5E7D4]"
        >
          <span>Open in Editor</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#D96A22]" />
        </Link>
      </div>
    </div>
  );
}
