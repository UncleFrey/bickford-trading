interface SectionDividerProps {
  label?: string;
}

/** Hairline schematic divider between sections, with an optional spec-style label. */
export default function SectionDivider({ label }: SectionDividerProps) {
  return (
    <div className="relative flex items-center gap-4 px-6 py-2 lg:px-12">
      <div className="h-px flex-1 bg-line" />
      {label && <span className="spec-label whitespace-nowrap">{label}</span>}
      <div className="h-px flex-1 bg-line" />
    </div>
  );
}
