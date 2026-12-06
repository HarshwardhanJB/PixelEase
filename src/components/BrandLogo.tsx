import type { SVGProps } from "react";

export function BrandLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" {...props}>
      <rect width="28" height="28" rx="6" fill="#D96A22" />
      <path
        d="M8.5 11V8.5H11M17 8.5H19.5V11M19.5 17V19.5H17M11 19.5H8.5V17"
        stroke="#FFF9F1"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="10.75" y="10.75" width="6.5" height="6.5" rx="1" fill="#FFF9F1" />
    </svg>
  );
}
