import { useState } from "react";
import { useProducts } from "../../hooks/useProducts";
import type { Product, ProductCategory } from "../../types";
import CategoryFilter from "./CategoryFilter";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";

export default function ProductCatalog() {
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [selected, setSelected] = useState<Product | null>(null);
  const { products, loading, error } = useProducts({ category });

  return (
    <section id="products" className="bg-void px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="spec-label mb-4">Catalog</p>
            <h2 className="text-3xl text-offwhite sm:text-4xl">Pipes, Fittings & Couplings</h2>
          </div>
          <CategoryFilter active={category} onChange={setCategory} />
        </div>

        {loading && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="clip-bolt aspect-square animate-pulse border border-line bg-steel" />
            ))}
          </div>
        )}

        {error && (
          <p className="border border-hydraulic/40 bg-hydraulic/10 p-4 text-sm text-hydraulic">
            Couldn't load products right now. {error}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="py-12 text-center text-sm text-silver">
            No items listed in this category yet — check back soon.
          </p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onClick={() => setSelected(product)} />
            ))}
          </div>
        )}
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
