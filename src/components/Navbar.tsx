"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/image-resizer", label: "Image Resizer" },
  { href: "/image-compressor", label: "Image Compressor" },
  { href: "/image-converter", label: "Image Converter" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8D6C1] bg-[#FFF5E8]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 text-[#382313] transition-opacity hover:opacity-85"
        >
          <BrandLogo className="h-7 w-7 shrink-0" />
          <span className="font-serif text-xl font-semibold tracking-tight">
            PixelEase
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#F5E7D4] text-[#382313]"
                    : "text-[#72563F] hover:bg-[#F5E7D4]/60 hover:text-[#382313]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/image-resizer"
            className="hidden items-center gap-1.5 rounded-lg bg-[#D96A22] px-4 py-2 text-sm font-medium text-[#FFF9F1] shadow-[0_1px_2px_rgba(56,35,19,0.12)] transition-colors hover:bg-[#C25A18] sm:inline-flex"
          >
            <span>Start Editing</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8D6C1] bg-[#FFF9F1] text-[#382313] transition-colors hover:bg-[#F5E7D4] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E8D6C1] bg-[#FFF9F1] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#F5E7D4] text-[#382313]"
                      : "text-[#72563F] hover:bg-[#FFF5E8] hover:text-[#382313]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/social-media-image-sizes"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === "/social-media-image-sizes"
                  ? "bg-[#F5E7D4] text-[#382313]"
                  : "text-[#72563F] hover:bg-[#FFF5E8] hover:text-[#382313]"
              }`}
            >
              Social Media Sizes
            </Link>
            <div className="mt-2 border-t border-[#E8D6C1] pt-2">
              <Link
                href="/image-resizer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#D96A22] px-3.5 py-2.5 text-sm font-medium text-[#FFF9F1] hover:bg-[#C25A18]"
              >
                <span>Start Editing</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
