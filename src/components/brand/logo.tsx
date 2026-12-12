type SymbolProps = { className?: string; inverted?: boolean };

// Expancube symbol: one small peach piece that expands into growing blue pieces.
export function ExpancubeSymbol({ className, inverted }: SymbolProps) {
  const t = inverted
    ? ["#FFA078", "#A8BDF7", "#CAD7FF", "#E4EBFF", "#86A0EC"]
    : ["#FFA078", "#86A0EC", "#6681DB", "#3450B0", "#A8BDF7"];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect x="6" y="74" width="20" height="20" rx="6" fill={t[0]} />
      <rect x="30" y="42" width="28" height="28" rx="8" fill={t[2]} />
      <rect x="30" y="74" width="28" height="20" rx="6" fill={t[1]} />
      <rect x="62" y="6" width="32" height="32" rx="9" fill={t[4]} />
      <rect x="62" y="42" width="32" height="52" rx="9" fill={t[3]} />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <ExpancubeSymbol className="size-8" inverted={inverted} />
      <span
        className={`font-display text-[1.35rem] font-bold tracking-tight ${inverted ? "text-white" : "text-brand-900"}`}
      >
        Expancube
      </span>
    </span>
  );
}
