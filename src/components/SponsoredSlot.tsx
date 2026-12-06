import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface SponsoredSlotProps {
  variant: "card" | "banner";
  slotId?: string;
}

/**
 * Clearly labeled, non-intrusive placement reserved for future sponsorships.
 * Never rendered inside editor controls or adjacent to download actions.
 */
export function SponsoredSlot({
  variant,
  slotId = "pixelease-sponsor-slot",
}: SponsoredSlotProps) {
  if (variant === "card") {
    return (
      <aside
        aria-label="Sponsored placement"
        data-ad-slot={slotId}
        className="rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-6 shadow-[0_8px_24px_-16px_rgba(56,35,19,0.14)] sm:p-7"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="rounded-sm border border-[#E8D6C1] bg-[#F5E7D4] px-2 py-0.5 text-[10px] font-semibold tracking-widest text-[#72563F] uppercase">
                Sponsored Placement
              </span>
              <span className="text-xs text-[#72563F]">
                Dedicated partner showcase
              </span>
            </div>
            <h2 className="font-serif text-xl font-semibold tracking-tight text-[#382313]">
              Reserved space for creative &amp; photography partners
            </h2>
            <p className="text-sm leading-relaxed text-[#72563F]">
              PixelEase remains free to use without watermarks or accounts.
              This separated editorial card is reserved for vetted tools,
              typography foundries, and studio workflows.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8D6C1] bg-[#FFF5E8] px-4 py-2.5 text-xs font-semibold text-[#382313] transition-colors hover:border-[#D96A22]/50 hover:bg-[#F5E7D4]"
            >
              <span>Partner with PixelEase</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#D96A22]" />
            </Link>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Advertisement banner"
      data-ad-slot={slotId}
      className="rounded-xl border border-[#E8D6C1] bg-[#F5E7D4]/75 px-5 py-4 sm:px-6"
    >
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-sm border border-[#D6BEA2] bg-[#FFF9F1] px-2 py-0.5 text-[10px] font-semibold tracking-widest text-[#72563F] uppercase">
            Advertisement
          </span>
          <p className="text-sm text-[#382313]">
            Tasteful sponsor banner — cleanly separated from editing controls
            and export buttons.
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#D96A22] hover:text-[#C25A18]"
        >
          <span>Sponsorship info</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </aside>
  );
}
