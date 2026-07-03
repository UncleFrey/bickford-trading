import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

interface EmergencyButtonProps {
  onClick: () => void;
}

/** Persistent floating call-to-action — a breakdown can happen on any page/scroll position. */
export default function EmergencyButton({ onClick }: EmergencyButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 16 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-hydraulic px-5 py-4 font-display uppercase tracking-wide text-offwhite shadow-lg shadow-hydraulic/30 clip-bolt md:bottom-8 md:right-8"
      aria-label="Report a breakdown emergency"
    >
      <span className="absolute inset-0 -z-10 animate-ping bg-hydraulic/60 clip-bolt" />
      <AlertTriangle size={20} />
      <span className="hidden sm:inline">Breakdown?</span>
    </motion.button>
  );
}
