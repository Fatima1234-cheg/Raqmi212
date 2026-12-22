/**
 * Subtle Moroccan geometric influence: an eight-point star (khatam) grid.
 * Kept very low-opacity so it reads as texture, never as ornament.
 */
export function MoroccanPattern({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
    >
      <defs>
        <pattern id="khatam" width="96" height="96" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="rgba(168,199,213,0.5)" strokeWidth="0.75">
            <rect x="24" y="24" width="48" height="48" />
            <rect x="24" y="24" width="48" height="48" transform="rotate(45 48 48)" />
            <circle cx="48" cy="48" r="4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#khatam)" />
    </svg>
  );
}
