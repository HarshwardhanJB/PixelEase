import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About PixelEase — Private Browser-First Image Toolkit",
  description:
    "Learn how PixelEase processes images locally using the HTML5 Canvas and File APIs without uploading user files to remote servers.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="inline-flex items-center gap-2 rounded-md border border-[#E8D6C1] bg-[#FDEBD9] px-2.5 py-1 text-xs font-semibold text-[#D96A22]">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Built around local privacy</span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#382313] sm:text-4xl">
          About PixelEase
        </h1>
        <p className="mt-3 text-lg text-[#72563F]">
          Resize. Extend. Perfect. PixelEase is a browser-first creative image
          toolkit designed for fast, distortion-free resizing, canvas expansion,
          compression, and format conversion—without ever sending your files
          to a server.
        </p>

        <div className="mt-10 space-y-8 border-t border-[#E8D6C1] pt-8 text-sm leading-relaxed text-[#72563F]">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#382313]">
              Why we built PixelEase
            </h2>
            <p>
              Preparing images for social platforms, portfolios, and websites
              often requires either opening heavy desktop software or uploading
              private photos to ad-filled web converters with arbitrary limits
              and watermarks.
            </p>
            <p>
              PixelEase eliminates both hurdles. Modern web browsers include
              fast, hardware-accelerated image decoding and rendering through the
              HTML5 Canvas and File APIs. By keeping every pixel operation
              inside your browser tab, PixelEase delivers instant previews,
              accurate aspect-ratio math, and complete confidentiality.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#382313]">
              Core engineering principles
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-[#382313]">Zero stretching:</strong>{" "}
                Aspect ratios are always respected. When source and target
                proportions differ, you choose between Crop, Fit, Adaptive Fill,
                Blurred Background, Mirrored-Edge Expansion, or Solid Backdrop.
              </li>
              <li>
                <strong className="text-[#382313]">
                  Stepped downsampling:
                </strong>{" "}
                Large images are progressively scaled down in stages so
                thumbnails and resized banners stay sharp.
              </li>
              <li>
                <strong className="text-[#382313]">
                  Clean memory lifecycle:
                </strong>{" "}
                Object URLs and offscreen canvases are released promptly after
                rendering so batch workflows stay responsive.
              </li>
            </ul>
          </section>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/image-resizer"
              className="rounded-lg bg-[#D96A22] px-5 py-2.5 text-sm font-medium text-[#FFF9F1] hover:bg-[#C25A18]"
            >
              Open Image Resizer
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-[#E8D6C1] bg-[#FFF9F1] px-5 py-2.5 text-sm font-medium text-[#382313] hover:bg-[#F5E7D4]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <RelatedToolsSection currentPath="/about" />
    </>
  );
}
