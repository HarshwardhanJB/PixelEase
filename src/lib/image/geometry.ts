import type { SubjectPosition } from "./types";

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes new height from width while preserving exact source aspect ratio.
 */
export function calculateAspectHeight(
  newWidth: number,
  sourceWidth: number,
  sourceHeight: number
): number {
  if (sourceWidth <= 0 || sourceHeight <= 0 || newWidth <= 0) return 1;
  return Math.max(1, Math.round((newWidth * sourceHeight) / sourceWidth));
}

/**
 * Computes new width from height while preserving exact source aspect ratio.
 */
export function calculateAspectWidth(
  newHeight: number,
  sourceWidth: number,
  sourceHeight: number
): number {
  if (sourceWidth <= 0 || sourceHeight <= 0 || newHeight <= 0) return 1;
  return Math.max(1, Math.round((newHeight * sourceWidth) / sourceHeight));
}

/**
 * Simplifies width/height into a readable ratio string (e.g. "16:9", "4:5").
 */
export function simplifyAspectRatio(width: number, height: number): string {
  const w = Math.round(width);
  const h = Math.round(height);
  if (w <= 0 || h <= 0) return "—";
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const divisor = gcd(w, h);
  const rw = w / divisor;
  const rh = h / divisor;
  if (rw > 32 || rh > 32) {
    return `${(w / h).toFixed(2)}:1`;
  }
  return `${rw}:${rh}`;
}

/**
 * Computes the destination rectangle for "cover" (crop) mode without distortion.
 * Returns a rect whose width >= targetWidth and height >= targetHeight.
 */
export function computeCoverRect(
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number,
  position: SubjectPosition = { x: 50, y: 50 }
): Rect {
  const scale = Math.max(targetWidth / sourceWidth, targetHeight / sourceHeight);
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  const px = clamp(position.x, 0, 100) / 100;
  const py = clamp(position.y, 0, 100) / 100;

  return {
    x: (targetWidth - drawWidth) * px || 0,
    y: (targetHeight - drawHeight) * py || 0,
    width: drawWidth,
    height: drawHeight,
  };
}

/**
 * Computes the destination rectangle for "contain" (fit/fill/blur/mirror/solid)
 * without distortion. Returns a rect fully enclosed within (0, 0, targetWidth, targetHeight).
 */
export function computeContainRect(
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number,
  position: SubjectPosition = { x: 50, y: 50 }
): Rect {
  const scale = Math.min(targetWidth / sourceWidth, targetHeight / sourceHeight);
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  const px = clamp(position.x, 0, 100) / 100;
  const py = clamp(position.y, 0, 100) / 100;

  return {
    x: (targetWidth - drawWidth) * px || 0,
    y: (targetHeight - drawHeight) * py || 0,
    width: drawWidth,
    height: drawHeight,
  };
}
