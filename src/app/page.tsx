import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Crop,
  Download,
  Expand,
  LayoutGrid,
  Maximize2,
  Minimize2,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  UploadCloud,
  UserCheck,
} from "lucide-react";
import { HeroWorkspacePreview } from "@/components/HeroWorkspacePreview";
import { SponsoredSlot } from "@/components/SponsoredSlot";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "PixelEase — Every image. Perfectly sized.",
  description:
    "Resize, crop, compress, expand backgrounds, and convert JPG, PNG, and WebP images into platform-ready formats right inside your browser.",
  path: "/",
  keywords: [
    "image resizer",
    "image compressor",
    "image converter",
    "social media image sizes",
    "background expander",
    "browser image editor",
  ],
});

const TRUST_ITEMS = [
  {
    icon: Cpu,
    title: "100% browser-based processing",
    description:
      "Every resize, crop, and export runs locally using HTML5 Canvas—zero server queues.",
  },
  {
    icon: UserCheck,
    title: "No account required",
    description:
      "Open the studio and start processing single photos or batches immediately.",
  },
  {
    icon: ShieldCheck,
    title: "Your images stay on your device",
    description:
      "Files are decoded in local memory and never uploaded to external servers.",
  },
];

const TOOL_CARDS = [
  {
    href: "/image-resizer",
    icon: Maximize2,
    title: "Image Resizer",
    description:
      "Scale photos to exact pixel dimensions with aspect-ratio lock and stepped sharpening.",
    cta: "Open Resizer",
  },
  {
    href: "/image-compressor",
    icon: Minimize2,
    title: "Image Compressor",
    description:
      "Reduce JPEG, WebP, and PNG file sizes with live byte-savings previews and batch ZIP.",
    cta: "Compress Images",
  },
  {
    href: "/image-converter",
    icon: RefreshCw,
    title: "Image Converter",
    description:
      "Convert seamlessly between JPG, PNG, and WebP with clean transparency handling.",
    cta: "Convert Formats",
  },
  {
    href: "/social-media-image-sizes",
    icon: LayoutGrid,
    title: "Social Media Resizer",
    description:
      "Jump straight into verified presets for Instagram, YouTube, Facebook, LinkedIn, and WhatsApp.",
    cta: "Browse Presets",
  },
  {
    href: "/image-resizer?fitting=crop",
    icon: Crop,
    title: "Image Cropper",
    description:
      "Fill exact aspect ratios cleanly while trimming excess margins with 9-point subject framing.",
    cta: "Launch Cropper",
  },
  {
    href: "/image-resizer?fitting=blur",
    icon: Expand,
    title: "Background Expander",
    description:
      "Extend tight images into wide or vertical frames using blurred, mirrored, adaptive, or solid backdrops.",
    cta: "Expand Canvas",
  },
];

const FEATURED_PRESETS = [
  {
    id: "instagram-square",
    name: "Instagram Post",
    platform: "Instagram",
    dimensions: "1080 × 1080",
    ratio: "1:1",
    thumbClass: "aspect-square w-20",
    tone: "#D96A22",
    backdrop: "#FDEBD9",
  },
  {
    id: "instagram-story",
    name: "Instagram Story",
    platform: "Instagram",
    dimensions: "1080 × 1920",
    ratio: "9:16",
    thumbClass: "aspect-[9/16] w-12",
    tone: "#E58A50",
    backdrop: "#F5E7D4",
  },
  {
    id: "youtube-thumbnail",
    name: "YouTube Thumbnail",
    platform: "YouTube",
    dimensions: "1280 × 720",
    ratio: "16:9",
    thumbClass: "aspect-video w-28",
    tone: "#382313",
    backdrop: "#F5E7D4",
  },
  {
    id: "facebook-cover",
    name: "Facebook Cover",
    platform: "Facebook",
    dimensions: "820 × 312",
    ratio: "2.63:1",
    thumbClass: "aspect-[2.6/1] w-32",
    tone: "#72563F",
    backdrop: "#FDEBD9",
  },
  {
    id: "linkedin-post",
    name: "LinkedIn Post",
    platform: "LinkedIn",
    dimensions: "1200 × 627",
    ratio: "1.91:1",
    thumbClass: "aspect-[1.91/1] w-28",
    tone: "#D96A22",
    backdrop: "#F5E7D4",
  },
  {
    id: "whatsapp-status",
    name: "WhatsApp Status",
    platform: "WhatsApp",
    dimensions: "1080 × 1920",
    ratio: "9:16",
    thumbClass: "aspect-[9/16] w-12",
    tone: "#382313",
    backdrop: "#FDEBD9",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    icon: UploadCloud,
    title: "Upload",
    description:
      "Drag and drop JPG, PNG, or WebP files—single photos or batches up to 20 images.",
  },
  {
    step: "02",
    icon: SlidersHorizontal,
    title: "Customize",
    description:
      "Pick a social preset or custom dimensions, choose Crop, Fit, Blur, or Mirror, and adjust quality.",
  },
  {
    step: "03",
    icon: Download,
    title: "Download",
    description:
      "Inspect your live before-and-after preview, then export individual files or a single ZIP.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#FFF5E8]">
      {/* 1. HERO SECTION */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#E8D6C1] bg-[#FFF9F1] px-3 py-1 text-xs font-medium tracking-wide text-[#72563F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D96A22]" />
              <span>Resize. Extend. Perfect.</span>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-[#382313] sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              Every image. Perfectly sized.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[#72563F] sm:text-lg">
              Resize, crop, compress and transform your images into
              platform-ready formats. All in one place, right inside your
              browser.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/image-resizer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D96A22] px-5 py-3 text-sm font-medium text-[#FFF9F1] shadow-[0_4px_14px_-4px_rgba(217,106,34,0.45)] transition-colors hover:bg-[#C25A18]"
              >
                <span>Start Editing</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#tools"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E8D6C1] bg-[#FFF9F1] px-5 py-3 text-sm font-medium text-[#382313] transition-colors hover:border-[#D6BEA2] hover:bg-[#F5E7D4]"
              >
                <span>Explore Tools</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E8D6C1] pt-5 text-xs text-[#72563F]">
              <span className="font-semibold text-[#382313]">Formats:</span>
              <span>JPG / JPEG</span>
              <span>PNG (Alpha)</span>
              <span>WebP</span>
              <span>Batch ZIP</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <HeroWorkspacePreview />
          </div>
        </div>
      </section>

      {/* 2. TRUST / VALUE SECTION */}
      <section
        aria-label="Core privacy and performance guarantees"
        className="border-y border-[#E8D6C1] bg-[#F5E7D4]/65"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8D6C1] bg-[#FFF9F1] text-[#D96A22]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-[#382313]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#72563F]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SEPARATE SPONSORED-CONTENT CARD */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <SponsoredSlot variant="card" slotId="home-sponsored-card" />
      </section>

      {/* 4. TOOL CARDS SECTION */}
      <section
        id="tools"
        aria-labelledby="tools-heading"
        className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#D96A22] uppercase">
            Creative Studio Toolkit
          </p>
          <h2
            id="tools-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#382313] sm:text-4xl"
          >
            Focused utilities for every stage of image preparation
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#72563F]">
            Every tool below runs locally in your browser with instant canvas
            previews and zero upload delays.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOL_CARDS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.title}
                href={tool.href}
                className="group flex h-full flex-col justify-between rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-6 shadow-[0_2px_10px_-6px_rgba(56,35,19,0.08)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#D96A22]/50 hover:shadow-[0_14px_30px_-16px_rgba(56,35,19,0.18)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8D6C1] bg-[#FDEBD9] text-[#D96A22] transition-colors group-hover:bg-[#D96A22] group-hover:text-[#FFF9F1]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-md border border-[#E8D6C1] bg-[#FFF5E8] px-2 py-0.5 text-[11px] font-medium text-[#72563F]">
                      Available
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#382313]">
                    {tool.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#72563F]">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D96A22]">
                  <span>{tool.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. IMAGE-LED SOCIAL MEDIA PRESETS */}
      <section
        aria-labelledby="presets-heading"
        className="border-y border-[#E8D6C1] bg-[#F5E7D4]/55 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#D96A22] uppercase">
                Platform Presets
              </p>
              <h2
                id="presets-heading"
                className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#382313] sm:text-4xl"
              >
                Exact pixel specs for every social canvas
              </h2>
              <p className="mt-2 text-sm text-[#72563F]">
                Select any card to open the PixelEase editor pre-configured with
                exact dimensions.
              </p>
            </div>

            <Link
              href="/social-media-image-sizes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D96A22] hover:text-[#C25A18]"
            >
              <span>View all 12 presets</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PRESETS.map((preset) => (
              <Link
                key={preset.id}
                href={`/image-resizer?preset=${preset.id}`}
                className="group overflow-hidden rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] shadow-[0_2px_10px_-6px_rgba(56,35,19,0.08)] transition-all hover:-translate-y-0.5 hover:border-[#D96A22]/50 hover:shadow-[0_14px_30px_-16px_rgba(56,35,19,0.18)]"
              >
                {/* Image-led visual frame preview */}
                <div
                  className="flex h-36 items-center justify-center border-b border-[#E8D6C1] p-4"
                  style={{ backgroundColor: preset.backdrop }}
                >
                  <div
                    className={`relative overflow-hidden rounded-md border border-[#E8D6C1] bg-[#FFF9F1] shadow-sm transition-transform duration-200 group-hover:scale-[1.03] ${preset.thumbClass}`}
                  >
                    <svg
                      viewBox="0 0 120 120"
                      preserveAspectRatio="xMidYMid slice"
                      className="h-full w-full"
                      aria-hidden="true"
                    >
                      <rect width="120" height="120" fill="#FFF5E8" />
                      <circle cx="84" cy="34" r="14" fill="#E58A50" opacity="0.85" />
                      <path
                        d="M0 90 Q36 56 68 78 T120 68 L120 120 L0 120 Z"
                        fill={preset.tone}
                        opacity="0.9"
                      />
                      <path
                        d="M0 105 Q50 82 90 98 T120 92 L120 120 L0 120 Z"
                        fill="#382313"
                        opacity="0.85"
                      />
                    </svg>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <span className="text-[11px] font-medium text-[#72563F]">
                      {preset.platform} · {preset.ratio}
                    </span>
                    <h3 className="mt-0.5 font-serif text-lg font-semibold text-[#382313] group-hover:text-[#D96A22]">
                      {preset.name}
                    </h3>
                  </div>
                  <span className="rounded-md border border-[#E8D6C1] bg-[#FFF5E8] px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-[#382313]">
                    {preset.dimensions}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TASTEFUL SPONSORED BANNER */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <SponsoredSlot variant="banner" slotId="home-sponsored-banner" />
      </section>

      {/* 7. HOW IT WORKS */}
      <section
        aria-labelledby="how-it-works-heading"
        className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8"
      >
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wider text-[#D96A22] uppercase">
            How It Works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#382313] sm:text-4xl"
          >
            From raw photo to finished asset in three steps
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {WORKFLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8D6C1] bg-[#FDEBD9] text-[#D96A22]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#72563F]">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#382313]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#72563F]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-6 shadow-[0_8px_24px_-16px_rgba(56,35,19,0.14)] sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#382313]">
              Ready to resize or extend your images?
            </h3>
            <p className="mt-1 text-sm text-[#72563F]">
              Open the browser studio—no signup, no watermarks, no file uploads.
            </p>
          </div>
          <Link
            href="/image-resizer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#D96A22] px-5 py-3 text-sm font-medium text-[#FFF9F1] shadow-[0_4px_14px_-4px_rgba(217,106,34,0.45)] transition-colors hover:bg-[#C25A18]"
          >
            <span>Start Editing</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
