import type { ImageFormat, ValidationResult } from "./types";

export const ACCEPTED_MIME_TYPES: ReadonlyArray<string> = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export const ACCEPTED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"] as const;

export const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB
export const MAX_BATCH_FILES = 20;
export const MIN_DIMENSION = 1;
export const MAX_DIMENSION = 10000;
export const MAX_CANVAS_PIXELS = 64_000_000; // ~8000x8000 safe browser canvas ceiling

export function validateImageFile(file: File): ValidationResult {
  if (!file) {
    return { valid: false, error: "No file was provided." };
  }

  if (file.size === 0) {
    return {
      valid: false,
      error: `"${file.name}" is empty (0 bytes). Please choose a valid image file.`,
    };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: `"${file.name}" is ${formatBytes(file.size)}, which exceeds the ${formatBytes(MAX_FILE_SIZE_BYTES)} local browser limit.`,
    };
  }

  const normalizedType = file.type.toLowerCase();
  const lowerName = file.name.toLowerCase();
  const hasAllowedExtension = ACCEPTED_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext)
  );
  const hasAllowedMime = ACCEPTED_MIME_TYPES.includes(normalizedType);

  if (!hasAllowedMime && !hasAllowedExtension) {
    return {
      valid: false,
      error: `"${file.name}" is not a supported format. Please upload a JPG, JPEG, PNG, or WebP image.`,
    };
  }

  if (normalizedType && !hasAllowedMime) {
    return {
      valid: false,
      error: `"${file.name}" has unsupported type (${file.type}). Only JPG, JPEG, PNG, and WebP are supported.`,
    };
  }

  return { valid: true };
}

export function validateTargetDimensions(
  width: number,
  height: number
): ValidationResult {
  if (!Number.isFinite(width) || !Number.isFinite(height)) {
    return { valid: false, error: "Width and height must be valid numbers." };
  }

  const w = Math.round(width);
  const h = Math.round(height);

  if (w < MIN_DIMENSION || h < MIN_DIMENSION) {
    return {
      valid: false,
      error: `Dimensions must be at least ${MIN_DIMENSION} x ${MIN_DIMENSION} pixels.`,
    };
  }

  if (w > MAX_DIMENSION || h > MAX_DIMENSION) {
    return {
      valid: false,
      error: `Dimensions cannot exceed ${MAX_DIMENSION.toLocaleString()} pixels per side.`,
    };
  }

  if (w * h > MAX_CANVAS_PIXELS) {
    return {
      valid: false,
      error: `Output canvas (${w.toLocaleString()} x ${h.toLocaleString()}) exceeds the browser memory safety limit of 64 megapixels.`,
    };
  }

  return { valid: true };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(mb >= 100 ? 0 : 2)} MB`;
}

export function formatSavings(originalBytes: number, outputBytes: number): {
  percentText: string;
  isSmaller: boolean;
  deltaBytes: number;
} {
  if (originalBytes <= 0) {
    return { percentText: "0%", isSmaller: false, deltaBytes: 0 };
  }
  const delta = originalBytes - outputBytes;
  const pct = Math.round((Math.abs(delta) / originalBytes) * 100);
  if (delta > 0) {
    return { percentText: `${pct}% smaller`, isSmaller: true, deltaBytes: delta };
  }
  if (delta < 0) {
    return { percentText: `${pct}% larger`, isSmaller: false, deltaBytes: delta };
  }
  return { percentText: "Same size", isSmaller: false, deltaBytes: 0 };
}

export function mimeToExtension(format: ImageFormat): string {
  switch (format) {
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
    case "image/jpeg":
    default:
      return "jpg";
  }
}

export function inferFormatFromFile(file: File): ImageFormat {
  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  if (type === "image/png" || name.endsWith(".png")) return "image/png";
  if (type === "image/webp" || name.endsWith(".webp")) return "image/webp";
  return "image/jpeg";
}

export function buildOutputFilename(
  originalName: string,
  width: number,
  height: number,
  format: ImageFormat,
  suffix?: string
): string {
  const dotIndex = originalName.lastIndexOf(".");
  const baseName =
    dotIndex > 0 ? originalName.slice(0, dotIndex) : originalName;
  const safeBase =
    baseName
      .trim()
      .replace(/[^a-zA-Z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "image";
  const ext = mimeToExtension(format);
  const tag = suffix ? `-${suffix}` : `-${Math.round(width)}x${Math.round(height)}`;
  return `${safeBase}${tag}.${ext}`;
}
