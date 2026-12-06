export type ImageFormat = "image/png" | "image/jpeg" | "image/webp";

export type FittingMode =
  | "crop"
  | "fit"
  | "fill"
  | "blur"
  | "mirror"
  | "solid";

export type PresetCategory =
  | "instagram"
  | "youtube"
  | "facebook"
  | "linkedin"
  | "whatsapp"
  | "custom";

export interface PlatformPreset {
  id: string;
  name: string;
  platform: string;
  category: PresetCategory;
  width: number;
  height: number;
  aspectLabel: string;
  description: string;
}

export interface SubjectPosition {
  /** Horizontal alignment percentage: 0 (left) to 100 (right), 50 = center */
  x: number;
  /** Vertical alignment percentage: 0 (top) to 100 (bottom), 50 = center */
  y: number;
}

export interface ResizeOptions {
  width: number;
  height: number;
  fittingMode: FittingMode;
  format: ImageFormat;
  /** Quality between 0.1 and 1.0 for JPEG and WebP */
  quality: number;
  /** Hex color for solid background or JPEG fallback */
  backgroundColor: string;
  /** Keep transparent canvas on Fit mode for PNG/WebP */
  transparentFit: boolean;
  /** Blur intensity in pixels (8 to 60) for Blur expansion mode */
  blurRadius: number;
  /** Subject positioning percentage (0-100) */
  position: SubjectPosition;
}

export interface LoadedImageFile {
  id: string;
  file: File;
  name: string;
  type: string;
  size: number;
  width: number;
  height: number;
  previewUrl: string;
  hasTransparency?: boolean;
}

export interface ProcessedImageResult {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  size: number;
  format: ImageFormat;
  filename: string;
  durationMs: number;
}

export interface BatchItemState {
  id: string;
  source: LoadedImageFile;
  status: "idle" | "processing" | "done" | "error";
  result?: ProcessedImageResult;
  error?: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}
