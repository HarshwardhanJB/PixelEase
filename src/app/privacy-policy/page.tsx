import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "PixelEase processes all images locally inside your browser using HTML5 Canvas and File APIs. User images are never uploaded to any server.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#382313] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-[#72563F]">
        Effective date: December 2026
      </p>

      <div className="mt-8 space-y-6 border-t border-[#E8D6C1] pt-8 text-sm leading-relaxed text-[#72563F]">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#382313]">
            1. Local-Only Image Processing
          </h2>
          <p>
            PixelEase performs all image decoding, resizing, cropping, canvas
            expansion, compression, format conversion, and ZIP packaging
            exclusively on your own device using standard browser APIs (HTML5
            Canvas and File API).
          </p>
          <p>
            Your images are never transmitted over the network, uploaded to a
            PixelEase server, stored in cloud buckets, or shared with any
            third-party AI or image-processing service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#382313]">
            2. Memory &amp; Temporary Object URLs
          </h2>
          <p>
            When you select an image, your browser creates temporary in-memory
            object URLs solely to display previews and trigger file downloads.
            These references are revoked when you remove an image, replace it,
            or close the browser tab.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#382313]">
            3. Account-Free Usage
          </h2>
          <p>
            PixelEase does not require user accounts, login credentials, or
            personal profiles to use any tool.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#382313]">
            4. Contact
          </h2>
          <p>
            If you have questions about this Privacy Policy, please contact{" "}
            <a
              href="mailto:hello@pixelease.app"
              className="font-medium text-[#D96A22] hover:underline"
            >
              hello@pixelease.app
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
