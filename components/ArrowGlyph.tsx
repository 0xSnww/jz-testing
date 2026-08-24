/* The system's single directional mark: a 35 × 14 horizontal arrow that sits
   20px after a CTA label. It inherits `color` so the surrounding rule decides
   the accent — orange on light and blue surfaces, white where a whole block is
   already inverted. */
export function ArrowGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`cta-arrow-glyph${className ? ` ${className}` : ""}`}
      width="35"
      height="14"
      viewBox="0 0 35 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 7h32.5M26.8 1.2 33 7l-6.2 5.8"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
