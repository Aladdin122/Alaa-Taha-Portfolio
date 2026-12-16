interface AtLogoProps {
  variant?: "mark" | "compact" | "full";
  className?: string;
}

/**
 * Scalable SVG recreation of the approved AT monogram (italicized geometric A,
 * paired T, and orbital swoosh) using CSS theme variables so dark and light
 * modes stay crisp without image swaps or hydration mismatches.
 */
export function AtMonogramSvg({ className = "h-7 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 84"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Letter A: slanted geometric apex with open inner cavity */}
      <path
        d="M19 68 L41.5 16 C43 12.6 46 11 49.5 11 L53.5 11 C56 11 58 12.8 59.2 15.6 L71 43 L59.5 46 L50.5 24.5 L32 68 Z"
        fill="var(--text)"
      />
      <path
        d="M55.5 48.5 L67 45.5 L75.5 68 L63.2 68 Z"
        fill="var(--text)"
      />

      {/* Letter T: angled top bar and matching slanted stem */}
      <path
        d="M61 20.5 C62 15.5 66 13 71.5 13 L109 13 L102 24.5 L87 24.5 L75.5 68 L64.5 68 L75.5 24.5 L59.5 24.5 Z"
        fill="var(--accent)"
      />

      {/* Orbital swoosh cutting diagonally across the A toward the T */}
      <path
        d="M8 65 C6 51 22 40.5 46 37.5 C57 36.2 67 36.8 75 38.2 C62 39.8 49 41.8 36.5 46 C22 50.8 14 58.2 16.5 66.2 C13.5 68.5 9.2 68.5 8 65 Z"
        fill="var(--accent)"
      />
    </svg>
  );
}

export function AtLogo({ variant = "compact", className = "" }: AtLogoProps) {
  if (variant === "mark") {
    return <AtMonogramSvg className={className || "h-7 w-10"} />;
  }

  if (variant === "full") {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <AtMonogramSvg className="h-9 w-12 shrink-0" />
        <span className="flex flex-col leading-tight">
          <span className="text-base font-semibold tracking-tight text-text">
            Alaa Eldeen Taha
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
            AI Automation Engineer
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <AtMonogramSvg className="h-7 w-9 shrink-0" />
      <span className="text-sm font-semibold tracking-tight text-text">
        Alaa Eldeen Taha
      </span>
    </span>
  );
}
