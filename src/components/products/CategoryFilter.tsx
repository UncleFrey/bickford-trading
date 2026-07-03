import type { ProductCategory } from "../../types";

const CATEGORIES: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pipes", label: "Pipes" },
  { value: "fittings", label: "Fittings" },
  { value: "couplings", label: "Couplings" },
  { value: "crimping-machinery", label: "Crimping Machinery" },
];

interface CategoryFilterProps {
  active: ProductCategory | "all";
  onChange: (category: ProductCategory | "all") => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.value}
          onClick={() => onChange(cat.value)}
          className={`font-mono text-xs uppercase tracking-widest px-4 py-2 border transition-colors ${
            active === cat.value
              ? "border-hydraulic bg-hydraulic text-offwhite"
              : "border-line text-silver hover:border-silver"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
