import Link from "next/link";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { SponsoredSlot } from "@/components/SponsoredSlot";
import { PixelEaseStudio } from "@/components/studio/PixelEaseStudio";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Free Online Image Compressor — Reduce JPG, PNG & WebP Size",
  description:
    "Compress JPEG, WebP, and PNG images directly in your browser. Inspect before-and-after previews, compare byte savings, and batch export as a ZIP.",
  path: "/image-compressor",
  keywords: [
    "image compressor",
    "reduce image file size",
    "compress jpg online",
    "compress webp browser",
    "batch image compression",
  ],
});

export default function ImageCompressorPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-10">
        <div className="max-w-3xl">
          <span className="inline-block rounded-md border border-[#E8D6C1] bg-[#FDEBD9] px-2.5 py-1 text-xs font-semibold text-[#D96A22]">
            Optimize File Size
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#382313] sm:text-4xl">
            Image Compressor
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#72563F]">
            Shrink image file weights for faster websites, emails, and uploads.
            Adjust quality interactively, cap maximum width if needed, and
            verify visual sharpness side-by-side before downloading.
          </p>
        </div>

        <div className="mt-8">
          <PixelEaseStudio mode="compressor" />
        </div>

        <article className="mt-16 grid grid-cols-1 gap-8 border-t border-[#E8D6C1] pt-12 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#382313]">
              Smart browser-side compression without quality guesswork
            </h2>
            <p className="text-sm leading-relaxed text-[#72563F]">
              Many upload portals have strict file-size caps—2 MB for profile
              pictures, 5 MB for job applications, or under 200 KB for fast
              Core Web Vitals on web pages. With PixelEase, every adjustment to
              the quality slider immediately recalculates the real encoded byte
              size using your browser&apos;s native image encoder.
            </p>
            <p className="text-sm leading-relaxed text-[#72563F]">
              Switching a large PNG photograph to JPEG or WebP at 78%–85%
              quality routinely cuts file size by 60%–85% with virtually no
              visible difference. If you also need exact platform dimensions,
              jump over to the{" "}
              <Link
                href="/image-resizer"
                className="font-medium text-[#D96A22] hover:underline"
              >
                Image Resizer
              </Link>
              .
            </p>
          </div>

          <div className="space-y-4 rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-6">
            <h2 className="font-serif text-xl font-semibold text-[#382313]">
              Choosing the right compression format
            </h2>
            <ul className="space-y-2.5 text-sm text-[#72563F]">
              <li>
                <strong className="text-[#382313]">WebP (Recommended):</strong>{" "}
                Produces 25%–35% smaller files than JPEG at equivalent visual
                quality and retains alpha transparency.
              </li>
              <li>
                <strong className="text-[#382313]">JPEG:</strong> Universally
                compatible across legacy apps and email clients; best for
                photographs between 75% and 88% quality.
              </li>
              <li>
                <strong className="text-[#382313]">PNG:</strong> Lossless
                compression for crisp screenshots, UI icons, and transparent
                logos. For smaller dimensions, pair with the{" "}
                <Link
                  href="/image-converter"
                  className="font-medium text-[#D96A22] hover:underline"
                >
                  Image Converter
                </Link>
                .
              </li>
            </ul>
          </div>
        </article>

        <div className="mt-12">
          <SponsoredSlot variant="banner" slotId="compressor-footer-banner" />
        </div>
      </div>

      <RelatedToolsSection currentPath="/image-compressor" />
    </>
  );
}
