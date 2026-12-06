import Link from "next/link";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { SponsoredSlot } from "@/components/SponsoredSlot";
import { PixelEaseStudio } from "@/components/studio/PixelEaseStudio";
import { FITTING_MODES } from "@/lib/image/presets";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Free Online Image Resizer & Canvas Expander",
  description:
    "Resize images to exact pixel dimensions or social presets without stretching. Expand tight frames with blurred, mirrored, adaptive, or solid backgrounds locally.",
  path: "/image-resizer",
  keywords: [
    "online image resizer",
    "resize image without stretching",
    "canvas expansion",
    "blur background photo resizer",
    "mirror edge expand image",
  ],
});

export default function ImageResizerPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-10">
        <div className="max-w-3xl">
          <span className="inline-block rounded-md border border-[#E8D6C1] bg-[#FDEBD9] px-2.5 py-1 text-xs font-semibold text-[#D96A22]">
            PixelEase Creative Studio
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#382313] sm:text-4xl">
            Image Resizer &amp; Canvas Expander
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#72563F]">
            Change pixel dimensions, lock aspect ratios, or fit photos into
            Instagram, YouTube, LinkedIn, Facebook, and WhatsApp frames using
            six non-distorting fitting modes.
          </p>
        </div>

        <div className="mt-8">
          <PixelEaseStudio mode="resizer" />
        </div>

        <article className="mt-16 grid grid-cols-1 gap-10 border-t border-[#E8D6C1] pt-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#382313]">
              How to resize images without stretching or losing key subjects
            </h2>
            <p className="text-sm leading-relaxed text-[#72563F]">
              Most online resizers force a mismatched photo into a target box by
              stretching pixels horizontally or vertically. PixelEase never
              distorts your source image. Instead, you choose how your original
              aspect ratio maps onto the new canvas:
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FITTING_MODES.map((mode) => (
                <div
                  key={mode.id}
                  className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-4"
                >
                  <h3 className="text-sm font-semibold text-[#382313]">
                    {mode.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#72563F]">
                    {mode.description}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="pt-2 font-serif text-xl font-semibold text-[#382313]">
              Stepped downsampling for crisp results
            </h3>
            <p className="text-sm leading-relaxed text-[#72563F]">
              When shrinking high-resolution camera photos or screenshots by
              more than 50%, a single-pass canvas draw can look jagged or soft.
              PixelEase automatically halves large images in stages before the
              final render, preserving fine edges and typography. Need smaller
              file weights after resizing? Try our{" "}
              <Link
                href="/image-compressor"
                className="font-medium text-[#D96A22] hover:underline"
              >
                Image Compressor
              </Link>{" "}
              or switch formats with the{" "}
              <Link
                href="/image-converter"
                className="font-medium text-[#D96A22] hover:underline"
              >
                Image Converter
              </Link>
              .
            </p>
          </div>

          <aside className="space-y-4 rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-6 lg:col-span-5">
            <h2 className="font-serif text-xl font-semibold text-[#382313]">
              Quick Resizing Tips
            </h2>
            <ul className="space-y-3 text-sm text-[#72563F]">
              <li>
                <strong className="text-[#382313]">
                  Portrait photo to landscape banner?
                </strong>{" "}
                Select <em>Blurred Background</em> or <em>Mirrored Edge</em> so
                your subject stays uncut while filling the 16:9 or 4:1 frame.
              </li>
              <li>
                <strong className="text-[#382313]">
                  Transparent product PNG?
                </strong>{" "}
                Keep <em>Fit</em> mode with transparent margins and export as
                PNG or WebP, or pick <em>Solid</em> to add a clean studio
                backdrop.
              </li>
              <li>
                <strong className="text-[#382313]">
                  Cropping off-center subjects?
                </strong>{" "}
                Use the 9-point anchor grid or X/Y sliders to reframe the focal
                area before downloading.
              </li>
              <li>
                <strong className="text-[#382313]">Need exact specs?</strong>{" "}
                Browse our{" "}
                <Link
                  href="/social-media-image-sizes"
                  className="font-medium text-[#D96A22] hover:underline"
                >
                  Social Media Image Sizes guide
                </Link>{" "}
                for all platform dimensions.
              </li>
            </ul>
          </aside>
        </article>

        <div className="mt-12">
          <SponsoredSlot variant="banner" slotId="resizer-footer-banner" />
        </div>
      </div>

      <RelatedToolsSection currentPath="/image-resizer" />
    </>
  );
}
