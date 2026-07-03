import { motion } from "framer-motion";
import type { Product } from "../../types";

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4 }}
      className="group clip-bolt flex flex-col border border-line bg-steel text-left transition-colors hover:border-hydraulic"
    >
      <div className="schematic-bg relative flex aspect-square items-center justify-center overflow-hidden bg-void p-6">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="font-mono text-xs text-silver/50">No image</span>
        )}
        {!product.in_stock && (
          <span className="absolute right-3 top-3 bg-hydraulic/90 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-offwhite">
            Out of stock
          </span>
        )}
      </div>

      <div className="p-5">
        <p className="font-mono text-[10px] uppercase tracking-widest text-hydraulic">
          {product.category.replace("-", " ")}
        </p>
        <h3 className="mt-1 text-base text-offwhite">{product.name}</h3>
        {product.spec_size && (
          <p className="mt-1 font-mono text-xs text-silver">{product.spec_size}</p>
        )}
      </div>
    </motion.button>
  );
}
