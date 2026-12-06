"use client";

import { useState } from "react";
import { Image as ImageIcon, Loader2 } from "lucide-react";
import { simplifyAspectRatio } from "@/lib/image/geometry";
import type { LoadedImageFile, ProcessedImageResult } from "@/lib/image/types";
import {
  formatBytes,
  formatSavings,
  mimeToExtension,
} from "@/lib/image/validation";

type PreviewTab = "after" | "before" | "compare";

interface PreviewStageProps {
  source: LoadedImageFile;
  result?: ProcessedImageResult;
  isProcessing: boolean;
  error?: string;
}

export function PreviewStage({
  source,
  result,
  isProcessing,
  error,
}: PreviewStageProps) {
  const [tab, setTab] = useState<PreviewTab>("after");

  const savings = result
    ? formatSavings(source.size, result.size)
    : undefined;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] shadow-[0_6px_22px_-12px_rgba(56,35,19,0.14)]">
      {/* Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8D6C1] bg-[#FFF9F1] px-4 py-2.5">
        <div
          role="tablist"
          aria-label="Preview mode"
          className="inline-flex rounded-lg border border-[#E8D6C1] bg-[#F5E7D4]/65 p-0.5"
        >
          {(
            [
              { id: "after", label: "After" },
              { id: "before", label: "Before" },
              { id: "compare", label: "Side-by-Side" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                tab === item.id
                  ? "bg-[#FFF9F1] text-[#382313] shadow-2xs"
                  : "text-[#72563F] hover:text-[#382313]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#72563F]">
          <span
            className="max-w-[180px] truncate font-medium text-[#382313]"
            title={source.name}
          >
            {source.name}
          </span>
          {result && (
            <span className="rounded-md border border-[#E8D6C1] bg-[#FFF5E8] px-2 py-0.5 font-mono text-[11px] text-[#72563F]">
              {result.durationMs} ms
            </span>
          )}
        </div>
      </div>

      {/* Central Image Canvas */}
      <div className="relative flex min-h-[320px] items-center justify-center p-4 sm:min-h-[440px] sm:p-6 checkerboard-bg">
        {isProcessing && (
          <div
            aria-live="polite"
            className="absolute inset-0 z-10 flex items-center justify-center bg-[#FFF5E8]/80 backdrop-blur-[1px]"
          >
            <div className="flex items-center gap-2.5 rounded-lg border border-[#E8D6C1] bg-[#FFF9F1] px-4 py-2.5 text-sm font-medium text-[#382313] shadow-sm">
              <Loader2 className="h-4 w-4 animate-spin text-[#D96A22]" />
              <span>Rendering output...</span>
            </div>
          </div>
        )}

        {error ? (
          <div className="max-w-md rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm text-red-700">
            {error}
          </div>
        ) : tab === "compare" ? (
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col items-center rounded-xl border border-[#E8D6C1] bg-[#FFF9F1]/95 p-3">
              <span className="mb-2 text-[11px] font-semibold tracking-wide text-[#72563F] uppercase">
                Before ({source.width} × {source.height})
              </span>
              <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-lg checkerboard-bg sm:h-72">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={source.previewUrl}
                  alt={`Original ${source.name}`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col items-center rounded-xl border border-[#D96A22]/40 bg-[#FFF9F1]/95 p-3">
              <span className="mb-2 text-[11px] font-semibold tracking-wide text-[#D96A22] uppercase">
                After ({result ? `${result.width} × ${result.height}` : "—"})
              </span>
              <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-lg checkerboard-bg sm:h-72">
                {result ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={result.url}
                    alt={`Processed ${result.filename}`}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-xs text-[#72563F]">
                    <ImageIcon className="h-6 w-6" />
                    <span>Preparing preview</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : tab === "before" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={source.previewUrl}
            alt={`Original ${source.name}`}
            className="max-h-[460px] max-w-full rounded-lg border border-[#E8D6C1] object-contain shadow-xs"
          />
        ) : result ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={result.url}
            alt={`Resized ${result.filename}`}
            className="max-h-[460px] max-w-full rounded-lg border border-[#E8D6C1] object-contain shadow-xs"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={source.previewUrl}
            alt={`Original ${source.name}`}
            className="max-h-[460px] max-w-full rounded-lg border border-[#E8D6C1] object-contain opacity-60 shadow-xs"
          />
        )}
      </div>

      {/* Metadata Comparison Strip */}
      <div className="grid grid-cols-1 divide-y divide-[#E8D6C1] border-t border-[#E8D6C1] bg-[#F5E7D4]/45 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="px-4 py-3">
          <p className="text-[11px] font-semibold tracking-wider text-[#72563F] uppercase">
            Original Image
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
            <span className="font-mono font-semibold tabular-nums text-[#382313]">
              {source.width} × {source.height} px
            </span>
            <span className="tabular-nums text-[#72563F]">
              {formatBytes(source.size)}
            </span>
            <span className="rounded-md border border-[#E8D6C1] bg-[#FFF9F1] px-1.5 py-0.5 text-[11px] font-medium text-[#72563F]">
              {simplifyAspectRatio(source.width, source.height)}
            </span>
          </div>
        </div>

        <div className="px-4 py-3">
          <p className="text-[11px] font-semibold tracking-wider text-[#D96A22] uppercase">
            Output Estimate
          </p>
          {result ? (
            <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
              <span className="font-mono font-semibold tabular-nums text-[#382313]">
                {result.width} × {result.height} px
              </span>
              <span className="font-medium tabular-nums text-[#382313]">
                {formatBytes(result.size)}
              </span>
              <span className="rounded-md bg-[#FDEBD9] px-1.5 py-0.5 text-[11px] font-semibold uppercase text-[#D96A22]">
                {mimeToExtension(result.format)}
              </span>
              {savings && savings.deltaBytes !== 0 && (
                <span
                  className={`text-xs font-medium ${
                    savings.isSmaller ? "text-emerald-800" : "text-amber-800"
                  }`}
                >
                  {savings.percentText}
                </span>
              )}
            </div>
          ) : (
            <p className="mt-1 text-sm text-[#72563F]">Waiting for render...</p>
          )}
        </div>
      </div>
    </div>
  );
}
