import { ContactForm } from "@/components/ContactForm";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact PixelEase",
  description:
    "Get in touch with PixelEase to suggest new platform presets, report browser issues, or ask privacy questions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#382313] sm:text-4xl">
        Contact PixelEase
      </h1>
      <p className="mt-3 text-base text-[#72563F]">
        Have a new social platform preset in mind, sponsorship inquiry, or
        browser edge case to report? Reach out below or email{" "}
        <a
          href="mailto:hello@pixelease.app"
          className="font-medium text-[#D96A22] hover:underline"
        >
          hello@pixelease.app
        </a>
        .
      </p>

      <div className="mt-8">
        <ContactForm />
      </div>
    </div>
  );
}
