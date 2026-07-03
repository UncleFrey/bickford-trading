import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Product } from "../../types";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-void/90 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="clip-bolt grid max-h-[85vh] w-full max-w-3xl grid-cols-1 overflow-y-auto border border-line bg-steel md:grid-cols-2"
          >
            <div className="schematic-bg flex items-center justify-center bg-void p-10">
              {product.image_url ? (
                <img src={product.image_url} alt={product.name} className="max-h-72 object-contain" />
              ) : (
                <span className="font-mono text-xs text-silver/50">No image available</span>
              )}
            </div>

            <div className="relative p-8">
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute right-6 top-6 text-silver hover:text-hydraulic"
              >
                <X size={22} />
              </button>

              <p className="spec-label">{product.category.replace("-", " ")}</p>
              <h2 className="mt-2 text-2xl text-offwhite">{product.name}</h2>

              <dl className="mt-6 space-y-3 border-t border-line pt-6">
                {product.spec_size && (
                  <div className="flex justify-between text-sm">
                    <dt className="text-silver">Size / Spec</dt>
                    <dd className="font-mono text-offwhite">{product.spec_size}</dd>
                  </div>
                )}
                {product.pressure_rating && (
                  <div className="flex justify-between text-sm">
                    <dt className="text-silver">Pressure Rating</dt>
                    <dd className="font-mono text-offwhite">{product.pressure_rating}</dd>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <dt className="text-silver">Availability</dt>
                  <dd className={`font-mono ${product.in_stock ? "text-offwhite" : "text-hydraulic"}`}>
                    {product.in_stock ? "In Stock" : "Out of Stock"}
                  </dd>
                </div>
              </dl>

              {product.description && (
                <p className="mt-6 text-sm text-silver">{product.description}</p>
              )}

              <a href="#contact" onClick={onClose} className="btn-primary mt-8 w-full justify-center">
                Enquire About This Item
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
