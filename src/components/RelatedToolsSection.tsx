import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ToolLink {
  href: string;
  title: string;
  description: string;
  badge: string;
}

const ALL_TOOLS: ToolLink[] = [
  {
    href: "/image-resizer",
    title: "Image Resizer & Canvas Expander",
    description:
      "Resize to exact pixels or social presets with crop, fit, blur, mirror, and solid background expansion.",
    badge: "Resize & Extend",
  },
  {
    href: "/image-compressor",
    title: "Image Compressor",
    description:
      "Reduce JPEG and WebP file sizes locally with real-time byte savings and batch ZIP export.",
    badge: "Optimize Size",
  },
  {
    href: "/image-converter",
    title: "Image Converter",
    description:
      "Convert between JPG, PNG, and WebP instantaneously with alpha transparency handling.",
    badge: "Format Switch",
  },
  {
    href: "/social-media-image-sizes",
    title: "Social Media Image Sizes",
    description:
      "Pixel reference for Instagram, YouTube, Facebook, LinkedIn, and WhatsApp with one-click presets.",
    badge: "Size Guide",
  },
];

export function RelatedToolsSection({ currentPath }: { currentPath: string }) {
  const tools = ALL_TOOLS.filter((t) => t.href !== currentPath);

  return (
    <section
      aria-labelledby="related-tools-heading"
      className="border-t border-[#E8D6C1] bg-[#F5E7D4]/45 py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              id="related-tools-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-[#382313]"
            >
              More PixelEase Tools
            </h2>
            <p className="mt-1 text-sm text-[#72563F]">
              Every tool runs privately in your browser with zero server uploads.
            </p>
          </div>
          <Link
            href="/image-resizer"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#D96A22] hover:text-[#C25A18]"
          >
            <span>Open Full Editor</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex flex-col justify-between rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-5 shadow-[0_2px_10px_-6px_rgba(56,35,19,0.1)] transition-all hover:border-[#D96A22]/50 hover:shadow-[0_10px_24px_-12px_rgba(56,35,19,0.16)]"
            >
              <div>
                <span className="inline-block rounded-md bg-[#FDEBD9] px-2.5 py-0.5 text-[11px] font-semibold text-[#D96A22]">
                  {tool.badge}
                </span>
                <h3 className="mt-3 font-serif text-lg font-semibold text-[#382313] group-hover:text-[#D96A22]">
                  {tool.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#72563F]">
                  {tool.description}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#D96A22]">
                <span>Launch tool</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
