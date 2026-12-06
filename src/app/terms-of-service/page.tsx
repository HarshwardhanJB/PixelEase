import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms of Service for using PixelEase, a free browser-based image resizing, canvas expansion, compression, and conversion toolkit.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#382313] sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-[#72563F]">
        Effective date: December 2026
      </p>

      <div className="mt-8 space-y-6 border-t border-[#E8D6C1] pt-8 text-sm leading-relaxed text-[#72563F]">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#382313]">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using PixelEase, you agree to be bound by these
            Terms of Service. PixelEase provides browser-based image processing
            utilities free of charge.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#382313]">
            2. User Content &amp; Responsibility
          </h2>
          <p>
            You retain all ownership and rights to the images you process with
            PixelEase. Because processing occurs entirely in your browser, you
            are solely responsible for backing up your original files and
            ensuring you have the rights to edit any images you load.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#382313]">
            3. Browser Limitations &amp; Disclaimer
          </h2>
          <p>
            PixelEase is provided &ldquo;as is&rdquo; without warranties of any
            kind. Maximum supported dimensions and image encoding capabilities
            depend on your device&apos;s available memory and browser Canvas
            implementation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-[#382313]">
            4. Changes to Terms
          </h2>
          <p>
            We may update these terms as PixelEase evolves. Continued use of the
            toolkit after updates constitutes acceptance of the revised terms.
          </p>
        </section>
      </div>
    </div>
  );
}
