import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { PLATFORM_PRESETS } from "@/lib/image/presets";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title:
    "Social Media Image Sizes Guide (Instagram, YouTube, Facebook, LinkedIn, WhatsApp)",
  description:
    "Complete pixel dimension reference for Instagram posts and stories, YouTube thumbnails and banners, Facebook covers, LinkedIn posts and covers, and WhatsApp status.",
  path: "/social-media-image-sizes",
  keywords: [
    "social media image sizes",
    "instagram post dimensions",
    "youtube thumbnail size",
    "linkedin cover size",
    "facebook cover dimensions",
    "whatsapp status dimensions",
  ],
});

export default function SocialMediaImageSizesPage() {
  const presets = PLATFORM_PRESETS.filter((p) => p.id !== "custom");

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-md border border-[#E8D6C1] bg-[#FDEBD9] px-2.5 py-1 text-xs font-semibold text-[#D96A22]">
            Dimension Reference
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#382313] sm:text-4xl">
            Social Media Image Sizes
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#72563F]">
            Keep every post, story, thumbnail, and profile banner sharp without
            unexpected platform cropping. Click any preset below to launch the
            PixelEase Editor pre-configured with those exact pixel dimensions.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] shadow-[0_6px_22px_-12px_rgba(56,35,19,0.12)]">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#E8D6C1] text-left text-sm">
              <thead className="bg-[#F5E7D4]/70 text-xs font-semibold tracking-wider text-[#72563F] uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3.5">
                    Platform
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Format
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Dimensions (px)
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Aspect Ratio
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Notes
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8D6C1] bg-[#FFF9F1]">
                {presets.map((preset) => (
                  <tr
                    key={preset.id}
                    className="transition-colors hover:bg-[#FFF5E8]"
                  >
                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#382313]">
                      {preset.platform}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-[#382313]">
                      {preset.name}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-semibold tabular-nums text-[#D96A22]">
                      {preset.width} × {preset.height}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="rounded-md border border-[#E8D6C1] bg-[#FFF5E8] px-2 py-0.5 font-mono text-xs text-[#72563F]">
                        {preset.aspectLabel}
                      </span>
                    </td>
                    <td className="max-w-xs px-5 py-4 text-xs text-[#72563F]">
                      {preset.description}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <Link
                        href={`/image-resizer?preset=${preset.id}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E8D6C1] bg-[#FDEBD9] px-3 py-1.5 text-xs font-semibold text-[#382313] transition-colors hover:border-[#D96A22] hover:bg-[#D96A22] hover:text-[#FFF9F1]"
                      >
                        <span>Resize to this</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-6">
            <h2 className="font-serif text-xl font-semibold text-[#382313]">
              Avoiding awkward platform crops
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#72563F]">
              When uploading a horizontal photo to a vertical format like
              Instagram Stories (1080 × 1920) or WhatsApp Status, cropping
              tightly often cuts off edges of the scene. Use PixelEase&apos;s{" "}
              <Link
                href="/image-resizer?preset=instagram-story"
                className="font-medium text-[#D96A22] hover:underline"
              >
                Blurred Background or Mirrored-Edge expansion
              </Link>{" "}
              to keep the full image intact while filling the vertical screen.
            </p>
          </div>

          <div className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-6">
            <h2 className="font-serif text-xl font-semibold text-[#382313]">
              Best export formats for social networks
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#72563F]">
              For photographs, export as JPEG at 85%–92% quality to prevent
              aggressive platform re-compression. For typography-heavy YouTube
              thumbnails or graphics with sharp vector edges, PNG or high-quality
              WebP keeps text crisp. Use the{" "}
              <Link
                href="/image-compressor"
                className="font-medium text-[#D96A22] hover:underline"
              >
                Image Compressor
              </Link>{" "}
              if your banner exceeds a platform&apos;s upload weight cap.
            </p>
          </div>
        </section>
      </div>

      <RelatedToolsSection currentPath="/social-media-image-sizes" />
    </>
  );
}
