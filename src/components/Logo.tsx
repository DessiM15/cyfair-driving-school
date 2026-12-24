/**
 * The Marlow Lane wordmark (demo brand, original artwork).
 *
 * A winding lane with a dashed centre line, set beside the name in the site's
 * own typefaces. Kept as a component (rather than an <img>) so the two brand
 * colours can be driven per-context: the header needs a light mark over the
 * video hero and a navy one once the page scrolls, without a second asset or a
 * flash on swap. A standalone copy lives in assets/marlow-lane-logo.svg.
 */
type LogoProps = {
  /** Lane edges + "Marlow Lane". Defaults to the brand navy. */
  primary?: string;
  /** Centre line + "DRIVING SCHOOL" subtitle. Defaults to the brand sky blue. */
  secondary?: string;
  className?: string;
  title?: string;
};

export function Logo({
  primary = "#25459a",
  secondary = "#4585c5",
  className,
  title = "Marlow Lane Driving School",
}: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 236 52"
      role="img"
      aria-label={title}
      className={className}
    >
      {/* Lane: two edges narrowing into the distance, dashed centre line. */}
      <g fill="none" strokeLinecap="round">
        <path d="M4 48C4 28 33 30 33 5" stroke={primary} strokeWidth="3.6" />
        <path d="M24 48C24 33 46 30 46 5" stroke={primary} strokeWidth="3.6" />
        <path d="M14 47C14 30 39.5 30 39.5 7" stroke={secondary} strokeWidth="2.4" strokeDasharray="5 5.5" />
      </g>
      <text
        x="60"
        y="27"
        fill={primary}
        fontSize="27"
        fontWeight="600"
        letterSpacing="-0.4"
        style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
      >
        Marlow Lane
      </text>
      <text
        x="61"
        y="46"
        fill={secondary}
        fontSize="11.5"
        fontWeight="600"
        letterSpacing="3.1"
        style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
      >
        DRIVING SCHOOL
      </text>
    </svg>
  );
}
