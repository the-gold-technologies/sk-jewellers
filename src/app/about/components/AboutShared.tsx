import React from "react";

/** Jaali (lattice) motif: diamond grid with a dot at each crossing, as an SVG data URI */
export const jaali = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><g fill='none' stroke='${color}' stroke-width='0.8'><path d='M32 0 64 32 32 64 0 32Z'/><path d='M32 14 50 32 32 50 14 32Z'/></g><g fill='${color}'><circle cx='32' cy='0' r='1.6'/><circle cx='32' cy='64' r='1.6'/><circle cx='0' cy='32' r='1.6'/><circle cx='64' cy='32' r='1.6'/><circle cx='32' cy='32' r='2'/></g></svg>`,
  )}`;

export const JAALI_PATTERN = jaali("#E5C378");
export const JAALI_PATTERN_DARK = jaali("#9E7518");

export function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`text-[11px] uppercase font-semibold tracking-[0.3em] ${
          light ? "text-[#E5C378]" : "text-[#9E7518]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}
