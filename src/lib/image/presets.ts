import type { FittingMode, ImageFormat, PlatformPreset } from "./types";

export const PLATFORM_PRESETS: PlatformPreset[] = [
  {
    id: "instagram-square",
    name: "Instagram Square Post",
    platform: "Instagram",
    category: "instagram",
    width: 1080,
    height: 1080,
    aspectLabel: "1:1",
    description: "Standard square feed post with crisp 1:1 framing.",
  },
  {
    id: "instagram-portrait",
    name: "Instagram Portrait Post",
    platform: "Instagram",
    category: "instagram",
    width: 1080,
    height: 1350,
    aspectLabel: "4:5",
    description: "Tall feed format that maximizes vertical screen space.",
  },
  {
    id: "instagram-story",
    name: "Instagram Story",
    platform: "Instagram",
    category: "instagram",
    width: 1080,
    height: 1920,
    aspectLabel: "9:16",
    description: "Full-screen vertical format for Stories and Reels covers.",
  },
  {
    id: "instagram-landscape",
    name: "Instagram Landscape Post",
    platform: "Instagram",
    category: "instagram",
    width: 1080,
    height: 566,
    aspectLabel: "1.91:1",
    description: "Wide horizontal feed format for panoramic photography.",
  },
  {
    id: "youtube-thumbnail",
    name: "YouTube Thumbnail",
    platform: "YouTube",
    category: "youtube",
    width: 1280,
    height: 720,
    aspectLabel: "16:9",
    description: "High-definition 16:9 video preview thumbnail.",
  },
  {
    id: "youtube-banner",
    name: "YouTube Channel Banner",
    platform: "YouTube",
    category: "youtube",
    width: 2560,
    height: 1440,
    aspectLabel: "16:9",
    description: "Full channel art sized for TV, desktop, and mobile headers.",
  },
  {
    id: "facebook-cover",
    name: "Facebook Cover",
    platform: "Facebook",
    category: "facebook",
    width: 820,
    height: 312,
    aspectLabel: "2.63:1",
    description: "Desktop and mobile page header cover dimension.",
  },
  {
    id: "facebook-post",
    name: "Facebook Post",
    platform: "Facebook",
    category: "facebook",
    width: 1200,
    height: 630,
    aspectLabel: "1.91:1",
    description: "Recommended landscape feed post and link preview size.",
  },
  {
    id: "linkedin-post",
    name: "LinkedIn Post",
    platform: "LinkedIn",
    category: "linkedin",
    width: 1200,
    height: 627,
    aspectLabel: "1.91:1",
    description: "Standard shared image and article preview dimensions.",
  },
  {
    id: "linkedin-cover",
    name: "LinkedIn Cover",
    platform: "LinkedIn",
    category: "linkedin",
    width: 1584,
    height: 396,
    aspectLabel: "4:1",
    description: "Wide personal profile background banner.",
  },
  {
    id: "whatsapp-status",
    name: "WhatsApp Status",
    platform: "WhatsApp",
    category: "whatsapp",
    width: 1080,
    height: 1920,
    aspectLabel: "9:16",
    description: "Full-height mobile portrait canvas for Status updates.",
  },
  {
    id: "custom",
    name: "Custom Dimensions",
    platform: "Custom",
    category: "custom",
    width: 1200,
    height: 1200,
    aspectLabel: "Custom",
    description: "Enter any exact pixel width and height up to 10,000 px.",
  },
];

export interface FittingModeInfo {
  id: FittingMode;
  label: string;
  shortLabel: string;
  description: string;
}

export const FITTING_MODES: FittingModeInfo[] = [
  {
    id: "crop",
    label: "Crop (Fill & Trim)",
    shortLabel: "Crop",
    description:
      "Fills the target dimensions completely while trimming excess edges without stretching.",
  },
  {
    id: "fit",
    label: "Fit (Contain)",
    shortLabel: "Fit",
    description:
      "Fits the entire image inside the target dimensions with transparent or clean margins.",
  },
  {
    id: "fill",
    label: "Fill (Adaptive Canvas)",
    shortLabel: "Fill",
    description:
      "Fills the entire canvas using sampled ambient edge colors without distorting the original.",
  },
  {
    id: "blur",
    label: "Blurred Background",
    shortLabel: "Blur",
    description:
      "Expands the canvas with a soft, blurred version of your image behind the sharp original.",
  },
  {
    id: "mirror",
    label: "Mirrored-Edge Expansion",
    shortLabel: "Mirror",
    description:
      "Extends the outer edges by reflecting your image seamlessly outward.",
  },
  {
    id: "solid",
    label: "Solid-Color Background",
    shortLabel: "Solid",
    description:
      "Centers or positions your full image over a chosen solid background color.",
  },
];

export interface FormatOption {
  value: ImageFormat;
  label: string;
  extension: string;
  supportsTransparency: boolean;
  supportsQuality: boolean;
  description: string;
}

export const FORMAT_OPTIONS: FormatOption[] = [
  {
    value: "image/jpeg",
    label: "JPEG (.jpg)",
    extension: "jpg",
    supportsTransparency: false,
    supportsQuality: true,
    description: "Compact file sizes, ideal for photographs and social sharing.",
  },
  {
    value: "image/png",
    label: "PNG (.png)",
    extension: "png",
    supportsTransparency: true,
    supportsQuality: false,
    description: "Lossless quality with full alpha transparency support.",
  },
  {
    value: "image/webp",
    label: "WebP (.webp)",
    extension: "webp",
    supportsTransparency: true,
    supportsQuality: true,
    description: "Modern web format combining transparency and small file sizes.",
  },
];

export const SOLID_COLOR_SWATCHES = [
  "#FFFFFF",
  "#F8FAFC",
  "#E2E8F0",
  "#0F172A",
  "#000000",
  "#EFF6FF",
  "#FEF3C7",
  "#ECFDF5",
];

export function getPresetById(id: string | null | undefined): PlatformPreset | undefined {
  if (!id) return undefined;
  return PLATFORM_PRESETS.find((preset) => preset.id === id);
}
