"use client";

interface RatingProps {
  value: number | null;
}

export function RatingDisplay({ value }: RatingProps) {
  if (value === null) return <span style={{ color: "var(--text-muted)" }}>—</span>;

  const filled = Math.floor(value);
  const hasHalf = value - filled >= 0.3;
  const empty = 5 - filled - (hasHalf ? 1 : 0);

  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-flex gap-0.5">
        {Array.from({ length: filled }).map((_, i) => (
          <Star key={`f-${i}`} fill="full" />
        ))}
        {hasHalf && <Star fill="half" />}
        {Array.from({ length: empty }).map((_, i) => (
          <Star key={`e-${i}`} fill="empty" />
        ))}
      </span>
      <span style={{ color: "var(--text-secondary)", fontSize: "0.75rem", fontVariantNumeric: "tabular-nums" }}>
        {value.toFixed(1)}
      </span>
    </span>
  );
}

function Star({ fill }: { fill: "full" | "half" | "empty" }) {
  if (fill === "full") {
    return (
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
        <path d="M6 1l1.39 2.82L10.5 4.27l-2.25 2.19.53 3.09L6 8.02 3.22 9.55l.53-3.09L1.5 4.27l3.11-.45L6 1z"
          fill="var(--accent)" />
      </svg>
    );
  }
  if (fill === "half") {
    return (
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
        <defs>
          <linearGradient id="half-grad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="50%" stopColor="var(--accent)" />
            <stop offset="50%" stopColor="var(--border-strong)" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path d="M6 1l1.39 2.82L10.5 4.27l-2.25 2.19.53 3.09L6 8.02 3.22 9.55l.53-3.09L1.5 4.27l3.11-.45L6 1z"
          fill="url(#half-grad)" />
      </svg>
    );
  }
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
      <path d="M6 1l1.39 2.82L10.5 4.27l-2.25 2.19.53 3.09L6 8.02 3.22 9.55l.53-3.09L1.5 4.27l3.11-.45L6 1z"
        fill="var(--border-strong)" />
    </svg>
  );
}
