import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#E8D6C1] bg-[#F5E7D4]/55">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#382313]"
            >
              <BrandLogo className="h-6 w-6" />
              <span className="font-serif text-lg font-semibold tracking-tight">
                PixelEase
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#72563F]">
              Resize. Extend. Perfect. Warm, browser-native image resizing,
              cropping, canvas expansion, compression, and format conversion.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-md border border-[#E8D6C1] bg-[#FFF9F1] px-2.5 py-1 text-xs font-medium text-[#382313]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D96A22]" />
              <span>Your images stay on your device</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#382313] uppercase">
              Tools
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/image-resizer"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  Image Resizer
                </Link>
              </li>
              <li>
                <Link
                  href="/image-compressor"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  Image Compressor
                </Link>
              </li>
              <li>
                <Link
                  href="/image-converter"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  Image Converter
                </Link>
              </li>
              <li>
                <Link
                  href="/social-media-image-sizes"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  Social Media Image Sizes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#382313] uppercase">
              Platform Presets
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/image-resizer?preset=instagram-square"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  Instagram Post (1080×1080)
                </Link>
              </li>
              <li>
                <Link
                  href="/image-resizer?preset=instagram-story"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  Instagram Story (1080×1920)
                </Link>
              </li>
              <li>
                <Link
                  href="/image-resizer?preset=youtube-thumbnail"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  YouTube Thumbnail (1280×720)
                </Link>
              </li>
              <li>
                <Link
                  href="/image-resizer?preset=linkedin-post"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  LinkedIn Post (1200×627)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#382313] uppercase">
              Company &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="text-[#72563F] transition-colors hover:text-[#382313]"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E8D6C1] pt-6 text-xs text-[#72563F] sm:flex-row sm:items-center">
          <p>© 2026 PixelEase. All rights reserved.</p>
          <p>100% browser-based processing using HTML5 Canvas &amp; File API.</p>
        </div>
      </div>
    </footer>
  );
}
