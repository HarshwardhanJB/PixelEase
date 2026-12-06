import Link from "next/link";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { SponsoredSlot } from "@/components/SponsoredSlot";
import { PixelEaseStudio } from "@/components/studio/PixelEaseStudio";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Free Online Image Converter — JPG, PNG & WebP",
  description:
    "Convert JPG, PNG, and WebP images locally in your browser. Preserves transparency for PNG and WebP, handles clean backdrop fills for JPEG, and supports batch ZIP.",
  path: "/image-converter",
  keywords: [
    "image converter",
    "webp to png",
    "png to jpg",
    "jpg to webp",
    "batch image converter",
  ],
});

export default function ImageConverterPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-10">
        <div className="max-w-3xl">
          <span className="inline-block rounded-md border border-[#E8D6C1] bg-[#FDEBD9] px-2.5 py-1 text-xs font-semibold text-[#D96A22]">
            Format Conversion
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#382313] sm:text-4xl">
            Image Converter (JPG, PNG, WebP)
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#72563F]">
            Convert single images or batches between JPEG, PNG, and WebP in one
            click. Transparency is preserved automatically for PNG and WebP, and
            cleanly filled with your chosen background color when exporting to
            JPEG.
          </p>
        </div>

        <div className="mt-8">
          <PixelEaseStudio mode="converter" />
        </div>

        <article className="mt-16 grid grid-cols-1 gap-8 border-t border-[#E8D6C1] pt-12 md:grid-cols-3">
          <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-5">
            <h2 className="font-serif text-lg font-semibold text-[#382313]">
              WebP to PNG or JPG
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#72563F]">
              Downloaded a WebP image that an older editor or CMS won&apos;t
              accept? Convert it to lossless PNG (keeping transparency) or
              universal JPG in milliseconds without uploading private assets.
            </p>
          </div>

          <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-5">
            <h2 className="font-serif text-lg font-semibold text-[#382313]">
              PNG to JPG with Safe Fill
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#72563F]">
              Naive converters turn transparent PNG backgrounds solid black
              when saving as JPEG. PixelEase detects alpha transparency and lets
              you pick a clean background color before encoding.
            </p>
          </div>

          <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-5">
            <h2 className="font-serif text-lg font-semibold text-[#382313]">
              JPG &amp; PNG to WebP
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#72563F]">
              Modernize website assets by converting legacy JPEGs and PNGs into
              compact WebP files. Need to resize or compress at the same time?
              Try the{" "}
              <Link
                href="/image-resizer"
                className="font-medium text-[#D96A22] hover:underline"
              >
                Image Resizer
              </Link>{" "}
              or{" "}
              <Link
                href="/image-compressor"
                className="font-medium text-[#D96A22] hover:underline"
              >
                Image Compressor
              </Link>
              .
            </p>
          </div>
        </article>

        <div className="mt-12">
          <SponsoredSlot variant="banner" slotId="converter-footer-banner" />
        </div>
      </div>

      <RelatedToolsSection currentPath="/image-converter" />
    </>
  );
}
