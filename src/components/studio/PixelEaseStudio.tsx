"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Archive,
  ArrowLeftRight,
  CheckCircle2,
  Download,
  Lock,
  RotateCcw,
  Trash2,
  Undo2,
  Unlock,
  X,
} from "lucide-react";
import {
  calculateAspectHeight,
  calculateAspectWidth,
  simplifyAspectRatio,
} from "@/lib/image/geometry";
import {
  FITTING_MODES,
  FORMAT_OPTIONS,
  PLATFORM_PRESETS,
  SOLID_COLOR_SWATCHES,
  getPresetById,
} from "@/lib/image/presets";
import {
  loadImageFile,
  processImage,
  triggerBlobDownload,
} from "@/lib/image/processor";
import type {
  BatchItemState,
  FittingMode,
  ImageFormat,
  ResizeOptions,
  SubjectPosition,
} from "@/lib/image/types";
import {
  MAX_BATCH_FILES,
  formatBytes,
  formatSavings,
  inferFormatFromFile,
  mimeToExtension,
  validateTargetDimensions,
} from "@/lib/image/validation";
import { createZipArchive } from "@/lib/image/zip";
import { PreviewStage } from "./PreviewStage";
import { UploadDropzone } from "./UploadDropzone";

export type StudioMode = "resizer" | "compressor" | "converter";

interface StudioSettings {
  presetId: string;
  width: number;
  height: number;
  lockAspect: boolean;
  fittingMode: FittingMode;
  format: ImageFormat;
  quality: number;
  backgroundColor: string;
  transparentFit: boolean;
  blurRadius: number;
  position: SubjectPosition;
  maxWidthCap: number | null;
}

const VALID_FITTING_MODES: ReadonlyArray<FittingMode> = [
  "crop",
  "fit",
  "fill",
  "blur",
  "mirror",
  "solid",
];

function isFittingMode(val: string | null): val is FittingMode {
  return Boolean(val && VALID_FITTING_MODES.includes(val as FittingMode));
}

function getDefaultSettings(mode: StudioMode): StudioSettings {
  if (mode === "compressor") {
    return {
      presetId: "custom",
      width: 1200,
      height: 1200,
      lockAspect: true,
      fittingMode: "fit",
      format: "image/jpeg",
      quality: 0.78,
      backgroundColor: "#FFFFFF",
      transparentFit: true,
      blurRadius: 28,
      position: { x: 50, y: 50 },
      maxWidthCap: null,
    };
  }
  if (mode === "converter") {
    return {
      presetId: "custom",
      width: 1200,
      height: 1200,
      lockAspect: true,
      fittingMode: "fit",
      format: "image/webp",
      quality: 0.9,
      backgroundColor: "#FFFFFF",
      transparentFit: true,
      blurRadius: 28,
      position: { x: 50, y: 50 },
      maxWidthCap: null,
    };
  }
  return {
    presetId: "instagram-square",
    width: 1080,
    height: 1080,
    lockAspect: false,
    fittingMode: "crop",
    format: "image/jpeg",
    quality: 0.9,
    backgroundColor: "#FFFFFF",
    transparentFit: true,
    blurRadius: 28,
    position: { x: 50, y: 50 },
    maxWidthCap: null,
  };
}

const POSITION_ANCHORS: Array<{ label: string; x: number; y: number }> = [
  { label: "Top Left", x: 0, y: 0 },
  { label: "Top Center", x: 50, y: 0 },
  { label: "Top Right", x: 100, y: 0 },
  { label: "Center Left", x: 0, y: 50 },
  { label: "Center", x: 50, y: 50 },
  { label: "Center Right", x: 100, y: 50 },
  { label: "Bottom Left", x: 0, y: 100 },
  { label: "Bottom Center", x: 50, y: 100 },
  { label: "Bottom Right", x: 100, y: 100 },
];

interface PixelEaseStudioProps {
  mode?: StudioMode;
  initialPresetId?: string;
}

function StudioInner({ mode = "resizer", initialPresetId }: PixelEaseStudioProps) {
  const searchParams = useSearchParams();
  const urlPresetParam = searchParams.get("preset") || initialPresetId;
  const urlFittingParam = searchParams.get("fitting");

  const initialSettings = useMemo(() => {
    const base = getDefaultSettings(mode);
    if (mode !== "resizer") return base;

    let next = { ...base };
    if (urlPresetParam) {
      const preset = getPresetById(urlPresetParam);
      if (preset) {
        next = {
          ...next,
          presetId: preset.id,
          width: preset.width,
          height: preset.height,
          lockAspect: false,
        };
      }
    }
    if (isFittingMode(urlFittingParam)) {
      next = {
        ...next,
        fittingMode: urlFittingParam,
      };
    }
    return next;
  }, [mode, urlPresetParam, urlFittingParam]);

  const [settings, setSettings] = useState<StudioSettings>(initialSettings);
  const [undoHistory, setUndoHistory] = useState<StudioSettings[]>([]);
  const [items, setItems] = useState<BatchItemState[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isBatchProcessing, setIsBatchProcessing] = useState(false);
  const [batchProgress, setBatchProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);
  const [isCreatingZip, setIsCreatingZip] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [presetFilter, setPresetFilter] = useState<string>("all");

  const itemsRef = useRef<BatchItemState[]>([]);
  const renderSeqRef = useRef<number>(0);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  const [trackedParams, setTrackedParams] = useState(
    `${urlPresetParam || ""}|${urlFittingParam || ""}`
  );
  const currentParamsKey = `${urlPresetParam || ""}|${urlFittingParam || ""}`;
  if (trackedParams !== currentParamsKey) {
    setTrackedParams(currentParamsKey);
    if (mode === "resizer") {
      setSettings((prev) => {
        let next = { ...prev };
        if (urlPresetParam) {
          const preset = getPresetById(urlPresetParam);
          if (preset) {
            next = {
              ...next,
              presetId: preset.id,
              width: preset.width,
              height: preset.height,
              lockAspect: false,
            };
          }
        }
        if (isFittingMode(urlFittingParam)) {
          next = { ...next, fittingMode: urlFittingParam };
        }
        return next;
      });
    }
  }

  useEffect(() => {
    return () => {
      for (const item of itemsRef.current) {
        URL.revokeObjectURL(item.source.previewUrl);
        if (item.result?.url) {
          URL.revokeObjectURL(item.result.url);
        }
      }
    };
  }, []);

  const activeItem = useMemo(
    () => items.find((item) => item.id === activeId) || items[0] || null,
    [items, activeId]
  );

  const commitSettings = useCallback(
    (updater: (prev: StudioSettings) => StudioSettings) => {
      setSettings((prev) => {
        const next = updater(prev);
        setUndoHistory((hist) => [...hist.slice(-14), prev]);
        return next;
      });
    },
    []
  );

  const handleUndo = useCallback(() => {
    setUndoHistory((hist) => {
      if (hist.length === 0) return hist;
      const previous = hist[hist.length - 1];
      setSettings(previous);
      return hist.slice(0, -1);
    });
  }, []);

  const handleResetSettings = useCallback(() => {
    commitSettings(() => {
      const base = getDefaultSettings(mode);
      if (activeItem && mode === "resizer" && base.presetId === "custom") {
        return {
          ...base,
          width: activeItem.source.width,
          height: activeItem.source.height,
        };
      }
      return base;
    });
    setStatusNotice("Settings reset to defaults.");
  }, [activeItem, commitSettings, mode]);

  const computeOptionsForItem = useCallback(
    (item: BatchItemState, currentSettings: StudioSettings): ResizeOptions => {
      let targetW = currentSettings.width;
      let targetH = currentSettings.height;

      if (mode === "compressor") {
        const cap = currentSettings.maxWidthCap;
        if (cap && item.source.width > cap) {
          targetW = cap;
          targetH = calculateAspectHeight(
            cap,
            item.source.width,
            item.source.height
          );
        } else {
          targetW = item.source.width;
          targetH = item.source.height;
        }
      } else if (mode === "converter") {
        targetW = item.source.width;
        targetH = item.source.height;
      }

      return {
        width: targetW,
        height: targetH,
        fittingMode: mode === "resizer" ? currentSettings.fittingMode : "fit",
        format: currentSettings.format,
        quality: currentSettings.quality,
        backgroundColor: currentSettings.backgroundColor,
        transparentFit: currentSettings.transparentFit,
        blurRadius: currentSettings.blurRadius,
        position: currentSettings.position,
      };
    },
    [mode]
  );

  useEffect(() => {
    if (!activeItem) return;

    const seq = ++renderSeqRef.current;
    const itemId = activeItem.id;
    const source = activeItem.source;
    const options = computeOptionsForItem(activeItem, settings);

    const timer = window.setTimeout(async () => {
      const validation = validateTargetDimensions(options.width, options.height);
      if (!validation.valid) {
        setItems((prev) =>
          prev.map((it) =>
            it.id === itemId
              ? { ...it, status: "error", error: validation.error }
              : it
          )
        );
        return;
      }

      setItems((prev) =>
        prev.map((it) =>
          it.id === itemId
            ? { ...it, status: "processing", error: undefined }
            : it
        )
      );

      try {
        const suffix =
          mode === "compressor"
            ? "compressed"
            : mode === "converter"
              ? "converted"
              : undefined;
        const result = await processImage(source, options, suffix);

        if (renderSeqRef.current !== seq) {
          URL.revokeObjectURL(result.url);
          return;
        }

        setItems((prev) =>
          prev.map((it) => {
            if (it.id !== itemId) return it;
            if (it.result?.url) {
              URL.revokeObjectURL(it.result.url);
            }
            return { ...it, status: "done", result, error: undefined };
          })
        );
      } catch (err) {
        if (renderSeqRef.current !== seq) return;
        const msg =
          err instanceof Error ? err.message : "Failed to process image.";
        setItems((prev) =>
          prev.map((it) =>
            it.id === itemId ? { ...it, status: "error", error: msg } : it
          )
        );
      }
    }, 120);

    return () => {
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeItem?.id, activeItem?.source, computeOptionsForItem, mode, settings]);

  const handleAddFiles = useCallback(
    async (fileList: FileList | File[], replaceAll = false) => {
      const incoming = Array.from(fileList);
      if (incoming.length === 0) return;

      setErrorMessage(null);
      setStatusNotice(null);
      setIsLoadingFiles(true);

      const currentCount = replaceAll ? 0 : itemsRef.current.length;
      const availableSlots = MAX_BATCH_FILES - currentCount;

      if (availableSlots <= 0) {
        setErrorMessage(
          `Batch limit reached (${MAX_BATCH_FILES} images). Remove an image or clear the queue before adding more.`
        );
        setIsLoadingFiles(false);
        return;
      }

      const filesToLoad = incoming.slice(0, availableSlots);
      const skippedOverflow = incoming.length - filesToLoad.length;

      const loaded: BatchItemState[] = [];
      const errors: string[] = [];

      for (const file of filesToLoad) {
        try {
          const source = await loadImageFile(file);
          loaded.push({
            id: source.id,
            source,
            status: "idle",
          });
        } catch (err) {
          errors.push(
            err instanceof Error ? err.message : `Could not load "${file.name}".`
          );
        }
      }

      if (skippedOverflow > 0) {
        errors.push(
          `${skippedOverflow} file(s) were skipped because the batch queue allows up to ${MAX_BATCH_FILES} images.`
        );
      }

      if (errors.length > 0) {
        setErrorMessage(errors.join(" "));
      }

      if (loaded.length > 0) {
        const firstLoaded = loaded[0].source;
        const hadNoImagesBefore = replaceAll || itemsRef.current.length === 0;

        if (replaceAll) {
          for (const old of itemsRef.current) {
            URL.revokeObjectURL(old.source.previewUrl);
            if (old.result?.url) URL.revokeObjectURL(old.result.url);
          }
          setItems(loaded);
          setActiveId(loaded[0].id);
        } else {
          setItems((prev) => [...prev, ...loaded]);
          if (!activeId) {
            setActiveId(loaded[0].id);
          }
        }

        if (hadNoImagesBefore) {
          setSettings((prev) => {
            const next = { ...prev };
            if (mode === "compressor") {
              next.format = inferFormatFromFile(firstLoaded.file);
              next.width = firstLoaded.width;
              next.height = firstLoaded.height;
            } else if (mode === "converter") {
              const sourceFmt = inferFormatFromFile(firstLoaded.file);
              next.format =
                sourceFmt === "image/webp" ? "image/png" : "image/webp";
              next.width = firstLoaded.width;
              next.height = firstLoaded.height;
            } else if (prev.presetId === "custom" && !urlPresetParam) {
              next.width = firstLoaded.width;
              next.height = firstLoaded.height;
            }
            return next;
          });
        }
      }

      setIsLoadingFiles(false);
    },
    [activeId, mode, urlPresetParam]
  );

  const handleRemoveItem = useCallback(
    (id: string) => {
      setItems((prev) => {
        const target = prev.find((it) => it.id === id);
        if (target) {
          URL.revokeObjectURL(target.source.previewUrl);
          if (target.result?.url) URL.revokeObjectURL(target.result.url);
        }
        const remaining = prev.filter((it) => it.id !== id);
        if (activeId === id) {
          setActiveId(remaining[0]?.id || null);
        }
        return remaining;
      });
    },
    [activeId]
  );

  const handleClearAll = useCallback(() => {
    for (const item of itemsRef.current) {
      URL.revokeObjectURL(item.source.previewUrl);
      if (item.result?.url) URL.revokeObjectURL(item.result.url);
    }
    setItems([]);
    setActiveId(null);
    setErrorMessage(null);
    setStatusNotice(null);
  }, []);

  const handleSelectPreset = (presetId: string) => {
    const preset = getPresetById(presetId);
    if (!preset) return;

    commitSettings((prev) => {
      if (preset.id === "custom" && activeItem) {
        return {
          ...prev,
          presetId: "custom",
          width: activeItem.source.width,
          height: activeItem.source.height,
          lockAspect: true,
        };
      }
      return {
        ...prev,
        presetId: preset.id,
        width: preset.width,
        height: preset.height,
        lockAspect: false,
      };
    });
  };

  const handleWidthChange = (rawValue: string) => {
    const parsed = Number.parseInt(rawValue, 10);
    const val = Number.isNaN(parsed) ? 0 : parsed;
    commitSettings((prev) => {
      let nextHeight = prev.height;
      if (prev.lockAspect && val > 0) {
        const refW = activeItem ? activeItem.source.width : prev.width;
        const refH = activeItem ? activeItem.source.height : prev.height;
        nextHeight = calculateAspectHeight(val, refW, refH);
      }
      return {
        ...prev,
        presetId: "custom",
        width: val,
        height: nextHeight,
      };
    });
  };

  const handleHeightChange = (rawValue: string) => {
    const parsed = Number.parseInt(rawValue, 10);
    const val = Number.isNaN(parsed) ? 0 : parsed;
    commitSettings((prev) => {
      let nextWidth = prev.width;
      if (prev.lockAspect && val > 0) {
        const refW = activeItem ? activeItem.source.width : prev.width;
        const refH = activeItem ? activeItem.source.height : prev.height;
        nextWidth = calculateAspectWidth(val, refW, refH);
      }
      return {
        ...prev,
        presetId: "custom",
        width: nextWidth,
        height: val,
      };
    });
  };

  const handleSwapDimensions = () => {
    commitSettings((prev) => ({
      ...prev,
      presetId: "custom",
      width: prev.height,
      height: prev.width,
    }));
  };

  const handleProcessAll = useCallback(async (): Promise<BatchItemState[]> => {
    const currentItems = itemsRef.current;
    if (currentItems.length === 0) return [];

    setIsBatchProcessing(true);
    setBatchProgress({ done: 0, total: currentItems.length });
    setErrorMessage(null);
    setStatusNotice(null);

    const updatedList: BatchItemState[] = [];

    for (let i = 0; i < currentItems.length; i++) {
      const item = currentItems[i];
      const options = computeOptionsForItem(item, settings);

      setItems((prev) =>
        prev.map((it) =>
          it.id === item.id
            ? { ...it, status: "processing", error: undefined }
            : it
        )
      );

      try {
        const suffix =
          mode === "compressor"
            ? "compressed"
            : mode === "converter"
              ? "converted"
              : undefined;
        const result = await processImage(item.source, options, suffix);
        const nextItem: BatchItemState = {
          ...item,
          status: "done",
          result,
          error: undefined,
        };
        updatedList.push(nextItem);
        setItems((prev) =>
          prev.map((it) => {
            if (it.id !== item.id) return it;
            if (it.result?.url) URL.revokeObjectURL(it.result.url);
            return nextItem;
          })
        );
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : "Failed to process image.";
        const nextItem: BatchItemState = {
          ...item,
          status: "error",
          error: msg,
        };
        updatedList.push(nextItem);
        setItems((prev) =>
          prev.map((it) => (it.id === item.id ? nextItem : it))
        );
      }

      setBatchProgress({ done: i + 1, total: currentItems.length });
    }

    setIsBatchProcessing(false);
    setBatchProgress(null);
    const successCount = updatedList.filter((i) => i.status === "done").length;
    setStatusNotice(
      `Processed ${successCount} of ${currentItems.length} image${
        currentItems.length === 1 ? "" : "s"
      }.`
    );
    return updatedList;
  }, [computeOptionsForItem, mode, settings]);

  const handleDownloadZip = useCallback(async () => {
    if (itemsRef.current.length === 0) return;
    setIsCreatingZip(true);
    setErrorMessage(null);

    try {
      const processed = await handleProcessAll();
      const ready = processed.filter(
        (
          it
        ): it is BatchItemState & {
          result: NonNullable<BatchItemState["result"]>;
        } => it.status === "done" && Boolean(it.result)
      );

      if (ready.length === 0) {
        setErrorMessage("No images succeeded during processing to export.");
        return;
      }

      const entries = await Promise.all(
        ready.map(async (it) => ({
          filename: it.result.filename,
          data: new Uint8Array(await it.result.blob.arrayBuffer()),
        }))
      );

      const zipBlob = createZipArchive(entries);
      triggerBlobDownload(zipBlob, `pixelease-${mode}-batch.zip`);
      setStatusNotice(`Downloaded ${ready.length} image(s) in ZIP archive.`);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to build ZIP archive."
      );
    } finally {
      setIsCreatingZip(false);
    }
  }, [handleProcessAll, mode]);

  const filteredPresets = useMemo(() => {
    if (presetFilter === "all") return PLATFORM_PRESETS;
    return PLATFORM_PRESETS.filter(
      (p) => p.category === presetFilter || p.category === "custom"
    );
  }, [presetFilter]);

  const currentFormatMeta = FORMAT_OPTIONS.find(
    (f) => f.value === settings.format
  );
  const dimensionValidation = validateTargetDimensions(
    settings.width,
    settings.height
  );

  const showTransparencyJpegWarning =
    activeItem?.source.hasTransparency && settings.format === "image/jpeg";

  return (
    <section id="studio" aria-label="PixelEase Image Editor" className="w-full">
      {/* Error / Status Alerts */}
      {errorMessage && (
        <div
          role="alert"
          className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            aria-label="Dismiss error"
            className="rounded-md p-0.5 text-red-600 hover:bg-red-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {statusNotice && !errorMessage && (
        <div
          role="status"
          className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{statusNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            aria-label="Dismiss notice"
            className="rounded-md p-0.5 text-emerald-700 hover:bg-emerald-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="space-y-5">
          <UploadDropzone
            onFilesSelected={(files) => handleAddFiles(files, false)}
            isLoading={isLoadingFiles}
            label={
              mode === "compressor"
                ? "Drop images to compress, or click to browse"
                : mode === "converter"
                  ? "Drop images to convert format, or click to browse"
                  : "Drop images to resize & extend, or click to browse"
            }
          />

          {mode === "resizer" && (
            <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-wider text-[#72563F] uppercase">
                  Pre-select a target preset before uploading
                </p>
                <span className="font-mono text-xs font-semibold text-[#D96A22]">
                  Selected: {settings.width} × {settings.height} px
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {PLATFORM_PRESETS.slice(0, 8).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      settings.presetId === preset.id
                        ? "border-[#D96A22]/50 bg-[#FDEBD9] text-[#382313]"
                        : "border-[#E8D6C1] bg-[#FFF5E8] text-[#72563F] hover:border-[#D6BEA2] hover:bg-[#F5E7D4] hover:text-[#382313]"
                    }`}
                  >
                    {preset.name} ({preset.width}×{preset.height})
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Active Warm Editorial 3-Column Editor Workspace */
        <div className="space-y-4">
          {/* Top Workspace Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] px-4 py-2.5 shadow-[0_2px_8px_-6px_rgba(56,35,19,0.12)]">
            <div className="flex flex-wrap items-center gap-2">
              <UploadDropzone
                compact
                multiple={false}
                isLoading={isLoadingFiles}
                onFilesSelected={(files) => handleAddFiles(files, true)}
                label="Replace"
              />
              <UploadDropzone
                compact
                multiple
                isLoading={isLoadingFiles}
                onFilesSelected={(files) => handleAddFiles(files, false)}
                label={`Add More (${items.length}/${MAX_BATCH_FILES})`}
              />
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8D6C1] bg-[#FFF9F1] px-3 py-1.5 text-xs font-medium text-[#72563F] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleUndo}
                disabled={undoHistory.length === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8D6C1] bg-[#FFF9F1] px-3 py-1.5 text-xs font-medium text-[#382313] transition-colors hover:bg-[#F5E7D4] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Undo2 className="h-3.5 w-3.5" />
                <span>Undo</span>
              </button>
              <button
                type="button"
                onClick={handleResetSettings}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8D6C1] bg-[#FFF9F1] px-3 py-1.5 text-xs font-medium text-[#382313] transition-colors hover:bg-[#F5E7D4]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* 3-Column Editor Layout */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* LEFT SIDEBAR: Queue, Presets & Fitting Tools */}
            <aside className="space-y-4 lg:col-span-3">
              {/* Queue Card */}
              <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-4 shadow-[0_2px_10px_-8px_rgba(56,35,19,0.12)]">
                <div className="flex items-center justify-between gap-2 border-b border-[#E8D6C1] pb-2.5">
                  <h2 className="text-xs font-semibold tracking-wider text-[#382313] uppercase">
                    Queue ({items.length})
                  </h2>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={handleProcessAll}
                      disabled={isBatchProcessing || isCreatingZip}
                      className="text-xs font-semibold text-[#D96A22] hover:text-[#C25A18] disabled:opacity-50"
                    >
                      {batchProgress
                        ? `${batchProgress.done}/${batchProgress.total}...`
                        : "Apply to All"}
                    </button>
                  )}
                </div>

                <div className="mt-3 max-h-56 space-y-2 overflow-y-auto pr-1">
                  {items.map((item) => {
                    const isSelected = activeItem?.id === item.id;
                    const itemSavings = item.result
                      ? formatSavings(item.source.size, item.result.size)
                      : null;

                    return (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between gap-2 rounded-lg border p-2 transition-colors ${
                          isSelected
                            ? "border-[#D96A22] bg-[#FDEBD9]/55"
                            : "border-[#E8D6C1] bg-[#FFF5E8] hover:border-[#D6BEA2]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveId(item.id)}
                          className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.result?.url || item.source.previewUrl}
                            alt={item.source.name}
                            className="h-9 w-9 shrink-0 rounded-md border border-[#E8D6C1] object-cover checkerboard-bg"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-medium text-[#382313]">
                              {item.source.name}
                            </p>
                            <p className="truncate text-[11px] tabular-nums text-[#72563F]">
                              {item.result
                                ? `${item.result.width}×${item.result.height} · ${formatBytes(
                                    item.result.size
                                  )}`
                                : `${item.source.width}×${item.source.height} · ${formatBytes(
                                    item.source.size
                                  )}`}
                            </p>
                            {itemSavings && itemSavings.isSmaller && (
                              <p className="text-[10px] font-medium text-emerald-800">
                                {itemSavings.percentText}
                              </p>
                            )}
                          </div>
                        </button>

                        <div className="flex shrink-0 items-center gap-1">
                          {item.result && (
                            <button
                              type="button"
                              onClick={() =>
                                triggerBlobDownload(
                                  item.result!.blob,
                                  item.result!.filename
                                )
                              }
                              aria-label={`Download ${item.result.filename}`}
                              title={`Download ${item.result.filename}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E8D6C1] bg-[#FFF9F1] text-[#382313] hover:border-[#D96A22]/50 hover:text-[#D96A22]"
                            >
                              <Download className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.id)}
                            aria-label={`Remove ${item.source.name}`}
                            title="Remove image"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E8D6C1] bg-[#FFF9F1] text-[#72563F] hover:border-red-200 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={handleDownloadZip}
                    disabled={isBatchProcessing || isCreatingZip}
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#D96A22]/35 bg-[#FDEBD9] px-3 py-2 text-xs font-semibold text-[#382313] transition-colors hover:bg-[#F7DEC5] disabled:opacity-50"
                  >
                    <Archive className="h-3.5 w-3.5 text-[#D96A22]" />
                    <span>
                      {isCreatingZip ? "Building ZIP..." : "Download All (.zip)"}
                    </span>
                  </button>
                )}
              </div>

              {/* Resizer Left Panel: Platform Presets + Fitting Mode */}
              {mode === "resizer" && (
                <>
                  <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-4 shadow-[0_2px_10px_-8px_rgba(56,35,19,0.12)]">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-xs font-semibold tracking-wider text-[#382313] uppercase">
                        Platform Presets
                      </h2>
                      <span className="font-mono text-[11px] text-[#72563F]">
                        {simplifyAspectRatio(settings.width, settings.height)}
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {[
                        { id: "all", label: "All" },
                        { id: "instagram", label: "IG" },
                        { id: "youtube", label: "YT" },
                        { id: "facebook", label: "FB" },
                        { id: "linkedin", label: "IN" },
                        { id: "whatsapp", label: "WA" },
                      ].map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setPresetFilter(cat.id)}
                          className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                            presetFilter === cat.id
                              ? "bg-[#382313] text-[#FFF9F1]"
                              : "bg-[#F5E7D4]/75 text-[#72563F] hover:bg-[#F5E7D4] hover:text-[#382313]"
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-3 max-h-56 space-y-1.5 overflow-y-auto pr-1">
                      {filteredPresets.map((preset) => {
                        const selected = settings.presetId === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => handleSelectPreset(preset.id)}
                            className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-2 text-left transition-colors ${
                              selected
                                ? "border-[#D96A22] bg-[#FDEBD9]/75"
                                : "border-[#E8D6C1] bg-[#FFF5E8]/60 hover:border-[#D6BEA2] hover:bg-[#FFF5E8]"
                            }`}
                          >
                            <span
                              className={`truncate pr-2 text-xs font-medium ${
                                selected ? "text-[#382313]" : "text-[#382313]"
                              }`}
                            >
                              {preset.name}
                            </span>
                            <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#72563F]">
                              {preset.id === "custom"
                                ? "Custom"
                                : `${preset.width}×${preset.height}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-4 shadow-[0_2px_10px_-8px_rgba(56,35,19,0.12)]">
                    <h2 className="text-xs font-semibold tracking-wider text-[#382313] uppercase">
                      Fitting &amp; Expansion
                    </h2>
                    <div className="mt-3 grid grid-cols-2 gap-1.5">
                      {FITTING_MODES.map((m) => {
                        const active = settings.fittingMode === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() =>
                              commitSettings((prev) => ({
                                ...prev,
                                fittingMode: m.id,
                              }))
                            }
                            className={`rounded-lg border px-2.5 py-2 text-left transition-colors ${
                              active
                                ? "border-[#D96A22] bg-[#FDEBD9]/80 text-[#382313]"
                                : "border-[#E8D6C1] bg-[#FFF5E8]/60 text-[#382313] hover:border-[#D6BEA2] hover:bg-[#FFF5E8]"
                            }`}
                          >
                            <span className="block text-xs font-semibold">
                              {m.shortLabel}
                            </span>
                            <span className="mt-0.5 block truncate text-[10px] text-[#72563F]">
                              {m.id === "crop"
                                ? "Fill & trim"
                                : m.id === "fit"
                                  ? "Contain whole"
                                  : m.id === "fill"
                                    ? "Adaptive edge"
                                    : m.id === "blur"
                                      ? "Soft backdrop"
                                      : m.id === "mirror"
                                        ? "Reflected edge"
                                        : "Color backdrop"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#72563F]">
                      {
                        FITTING_MODES.find((m) => m.id === settings.fittingMode)
                          ?.description
                      }
                    </p>
                  </div>
                </>
              )}

              {/* Compressor Left Info Card */}
              {mode === "compressor" && (
                <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-4 shadow-[0_2px_10px_-8px_rgba(56,35,19,0.12)]">
                  <h2 className="text-xs font-semibold tracking-wider text-[#382313] uppercase">
                    Max Width Cap
                  </h2>
                  <p className="mt-1 text-xs text-[#72563F]">
                    Keep original pixel dimensions or cap maximum width for
                    faster delivery.
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-1.5">
                    {[
                      { label: "Original Size", value: null },
                      { label: "Max 1920px", value: 1920 },
                      { label: "Max 1280px", value: 1280 },
                      { label: "Max 800px", value: 800 },
                    ].map((opt) => (
                      <button
                        key={String(opt.value)}
                        type="button"
                        onClick={() =>
                          commitSettings((prev) => ({
                            ...prev,
                            maxWidthCap: opt.value,
                          }))
                        }
                        className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                          settings.maxWidthCap === opt.value
                            ? "border-[#D96A22] bg-[#FDEBD9] text-[#382313]"
                            : "border-[#E8D6C1] bg-[#FFF5E8]/60 text-[#382313] hover:bg-[#FFF5E8]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </aside>

            {/* CENTRAL IMAGE CANVAS */}
            <div className="lg:col-span-6">
              {activeItem && (
                <PreviewStage
                  source={activeItem.source}
                  result={activeItem.result}
                  isProcessing={activeItem.status === "processing"}
                  error={activeItem.error}
                />
              )}
            </div>

            {/* RIGHT SIDEBAR: Dimensions, Aspect Ratio, Positioning, Format, Quality & Download */}
            <aside className="space-y-4 lg:col-span-3">
              {mode === "resizer" && (
                <>
                  {/* Dimensions & Aspect Ratio */}
                  <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-4 shadow-[0_2px_10px_-8px_rgba(56,35,19,0.12)]">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-xs font-semibold tracking-wider text-[#382313] uppercase">
                        Dimensions (px)
                      </h2>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={handleSwapDimensions}
                          title="Swap width and height"
                          className="inline-flex items-center gap-1 rounded-md border border-[#E8D6C1] bg-[#FFF5E8] px-2 py-1 text-[11px] font-medium text-[#382313] hover:bg-[#F5E7D4]"
                        >
                          <ArrowLeftRight className="h-3 w-3" />
                          <span>Swap</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            commitSettings((prev) => ({
                              ...prev,
                              lockAspect: !prev.lockAspect,
                            }))
                          }
                          aria-pressed={settings.lockAspect}
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                            settings.lockAspect
                              ? "border-[#D96A22]/50 bg-[#FDEBD9] text-[#382313]"
                              : "border-[#E8D6C1] bg-[#FFF5E8] text-[#72563F] hover:text-[#382313]"
                          }`}
                        >
                          {settings.lockAspect ? (
                            <Lock className="h-3 w-3 text-[#D96A22]" />
                          ) : (
                            <Unlock className="h-3 w-3" />
                          )}
                          <span>{settings.lockAspect ? "Locked" : "Free"}</span>
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      <label className="block">
                        <span className="text-xs font-medium text-[#72563F]">
                          Width
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={10000}
                          value={settings.width || ""}
                          onChange={(e) => handleWidthChange(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-[#E8D6C1] bg-[#FFF5E8] px-3 py-2 font-mono text-sm text-[#382313] focus:border-[#D96A22] focus:bg-[#FFF9F1] focus:ring-1 focus:ring-[#D96A22] focus:outline-none"
                        />
                      </label>

                      <label className="block">
                        <span className="text-xs font-medium text-[#72563F]">
                          Height
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={10000}
                          value={settings.height || ""}
                          onChange={(e) => handleHeightChange(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-[#E8D6C1] bg-[#FFF5E8] px-3 py-2 font-mono text-sm text-[#382313] focus:border-[#D96A22] focus:bg-[#FFF9F1] focus:ring-1 focus:ring-[#D96A22] focus:outline-none"
                        />
                      </label>
                    </div>

                    {!dimensionValidation.valid && (
                      <p className="mt-2 text-xs text-red-700">
                        {dimensionValidation.error}
                      </p>
                    )}
                  </div>

                  {/* Mode Options + Subject Framing */}
                  <div className="space-y-4 rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-4 shadow-[0_2px_10px_-8px_rgba(56,35,19,0.12)]">
                    {settings.fittingMode === "blur" && (
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#382313]">
                            Blur Intensity
                          </span>
                          <span className="font-mono text-[#72563F]">
                            {settings.blurRadius} px
                          </span>
                        </div>
                        <input
                          type="range"
                          min={8}
                          max={64}
                          step={2}
                          value={settings.blurRadius}
                          onChange={(e) =>
                            commitSettings((prev) => ({
                              ...prev,
                              blurRadius: Number(e.target.value),
                            }))
                          }
                          className="pe-slider mt-2 w-full"
                        />
                      </div>
                    )}

                    {settings.fittingMode === "fit" &&
                      settings.format !== "image/jpeg" && (
                        <label className="flex items-center justify-between text-xs font-medium text-[#382313]">
                          <span>Keep transparent margins</span>
                          <input
                            type="checkbox"
                            checked={settings.transparentFit}
                            onChange={(e) =>
                              commitSettings((prev) => ({
                                ...prev,
                                transparentFit: e.target.checked,
                              }))
                            }
                            className="h-4 w-4 rounded border-[#D6BEA2] text-[#D96A22] focus:ring-[#D96A22]"
                          />
                        </label>
                      )}

                    {(settings.fittingMode === "solid" ||
                      (settings.fittingMode === "fit" &&
                        (!settings.transparentFit ||
                          settings.format === "image/jpeg"))) && (
                      <div>
                        <span className="text-xs font-medium text-[#382313]">
                          Background Color
                        </span>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          {SOLID_COLOR_SWATCHES.map((hex) => (
                            <button
                              key={hex}
                              type="button"
                              onClick={() =>
                                commitSettings((prev) => ({
                                  ...prev,
                                  backgroundColor: hex,
                                }))
                              }
                              aria-label={`Select color ${hex}`}
                              style={{ backgroundColor: hex }}
                              className={`h-6 w-6 rounded-md border transition-transform ${
                                settings.backgroundColor.toUpperCase() === hex
                                  ? "scale-105 border-[#D96A22] ring-2 ring-[#D96A22]/30"
                                  : "border-[#D6BEA2]"
                              }`}
                            />
                          ))}
                          <input
                            type="color"
                            value={settings.backgroundColor}
                            onChange={(e) =>
                              commitSettings((prev) => ({
                                ...prev,
                                backgroundColor: e.target.value,
                              }))
                            }
                            aria-label="Custom background color"
                            className="h-6 w-8 cursor-pointer rounded-md border border-[#E8D6C1] bg-[#FFF9F1] p-0.5"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wider text-[#382313] uppercase">
                          Subject Position
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            commitSettings((prev) => ({
                              ...prev,
                              position: { x: 50, y: 50 },
                            }))
                          }
                          className="text-[11px] font-medium text-[#D96A22] hover:underline"
                        >
                          Center
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center gap-3">
                        <div
                          className="grid grid-cols-3 gap-1 rounded-lg border border-[#E8D6C1] bg-[#FFF5E8] p-1"
                          role="group"
                          aria-label="Subject anchor presets"
                        >
                          {POSITION_ANCHORS.map((anchor) => {
                            const selected =
                              settings.position.x === anchor.x &&
                              settings.position.y === anchor.y;
                            return (
                              <button
                                key={anchor.label}
                                type="button"
                                title={anchor.label}
                                aria-label={anchor.label}
                                onClick={() =>
                                  commitSettings((prev) => ({
                                    ...prev,
                                    position: { x: anchor.x, y: anchor.y },
                                  }))
                                }
                                className={`h-4 w-4 rounded-xs transition-colors ${
                                  selected
                                    ? "bg-[#D96A22]"
                                    : "bg-[#FFF9F1] hover:bg-[#F5E7D4]"
                                }`}
                              />
                            );
                          })}
                        </div>

                        <div className="flex-1 space-y-2">
                          <div>
                            <div className="flex justify-between text-[11px] text-[#72563F]">
                              <span>X</span>
                              <span className="font-mono">
                                {settings.position.x}%
                              </span>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={settings.position.x}
                              onChange={(e) =>
                                commitSettings((prev) => ({
                                  ...prev,
                                  position: {
                                    ...prev.position,
                                    x: Number(e.target.value),
                                  },
                                }))
                              }
                              className="pe-slider mt-1 w-full"
                            />
                          </div>
                          <div>
                            <div className="flex justify-between text-[11px] text-[#72563F]">
                              <span>Y</span>
                              <span className="font-mono">
                                {settings.position.y}%
                              </span>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={settings.position.y}
                              onChange={(e) =>
                                commitSettings((prev) => ({
                                  ...prev,
                                  position: {
                                    ...prev.position,
                                    y: Number(e.target.value),
                                  },
                                }))
                              }
                              className="pe-slider mt-1 w-full"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Output Format, Quality & Primary Burnt-Orange Download */}
              <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-4 shadow-[0_2px_10px_-8px_rgba(56,35,19,0.12)]">
                <h2 className="text-xs font-semibold tracking-wider text-[#382313] uppercase">
                  Export &amp; Quality
                </h2>

                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {FORMAT_OPTIONS.map((fmt) => {
                    const active = settings.format === fmt.value;
                    return (
                      <button
                        key={fmt.value}
                        type="button"
                        onClick={() =>
                          commitSettings((prev) => ({
                            ...prev,
                            format: fmt.value,
                          }))
                        }
                        className={`rounded-lg border px-2 py-2 text-center text-xs font-semibold transition-colors ${
                          active
                            ? "border-[#D96A22] bg-[#FDEBD9] text-[#382313]"
                            : "border-[#E8D6C1] bg-[#FFF5E8]/60 text-[#382313] hover:bg-[#FFF5E8]"
                        }`}
                      >
                        {fmt.extension.toUpperCase()}
                      </button>
                    );
                  })}
                </div>

                {currentFormatMeta && (
                  <p className="mt-2 text-xs leading-relaxed text-[#72563F]">
                    {currentFormatMeta.description}
                  </p>
                )}

                {showTransparencyJpegWarning && (
                  <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                    JPEG does not support transparency. Transparent pixels are
                    filled with{" "}
                    <span className="font-mono font-semibold">
                      {settings.backgroundColor}
                    </span>
                    . Choose PNG or WebP to keep alpha transparency.
                    {mode !== "resizer" && (
                      <div className="mt-2 flex items-center gap-2">
                        <span>Fill color:</span>
                        <input
                          type="color"
                          value={settings.backgroundColor}
                          onChange={(e) =>
                            commitSettings((prev) => ({
                              ...prev,
                              backgroundColor: e.target.value,
                            }))
                          }
                          aria-label="JPEG transparency fill color"
                          className="h-6 w-8 cursor-pointer rounded border border-amber-300 bg-white p-0.5"
                        />
                      </div>
                    )}
                  </div>
                )}

                {currentFormatMeta?.supportsQuality && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#382313]">
                        {settings.format === "image/jpeg"
                          ? "JPEG Quality"
                          : "WebP Quality"}
                      </span>
                      <span className="font-mono font-semibold text-[#382313]">
                        {Math.round(settings.quality * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      step={1}
                      value={Math.round(settings.quality * 100)}
                      onChange={(e) =>
                        commitSettings((prev) => ({
                          ...prev,
                          quality: Number(e.target.value) / 100,
                        }))
                      }
                      className="pe-slider mt-2 w-full"
                    />
                    <div className="mt-1 flex justify-between text-[11px] text-[#72563F]">
                      <span>Smaller file</span>
                      <span>Higher quality</span>
                    </div>
                  </div>
                )}

                <div className="mt-5 space-y-2 border-t border-[#E8D6C1] pt-4">
                  <button
                    type="button"
                    disabled={
                      !activeItem?.result || activeItem.status === "processing"
                    }
                    onClick={() => {
                      if (activeItem?.result) {
                        triggerBlobDownload(
                          activeItem.result.blob,
                          activeItem.result.filename
                        );
                      }
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D96A22] px-4 py-3 text-sm font-semibold text-[#FFF9F1] shadow-[0_4px_14px_-4px_rgba(217,106,34,0.45)] transition-colors hover:bg-[#C25A18] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {activeItem?.result
                        ? `Download ${mimeToExtension(
                            activeItem.result.format
                          ).toUpperCase()} (${formatBytes(
                            activeItem.result.size
                          )})`
                        : "Preparing Export..."}
                    </span>
                  </button>

                  {activeItem?.result && (
                    <p className="truncate text-center font-mono text-[11px] text-[#72563F]">
                      {activeItem.result.filename}
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}
    </section>
  );
}

export function PixelEaseStudio(props: PixelEaseStudioProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[260px] items-center justify-center rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] text-sm text-[#72563F]">
          Loading PixelEase Editor...
        </div>
      }
    >
      <StudioInner {...props} />
    </Suspense>
  );
}
