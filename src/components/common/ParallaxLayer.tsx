import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";
import type { ReactNode } from "react";

interface ParallaxLayerProps {
  /** Negative = drifts up faster than scroll (background), positive = drifts down (foreground). */
  speed?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Wrap a PNG hydraulic component (fitting, coupling, gauge, hose) in this to
 * give it depth as the user scrolls. Designed to be layered: put slow
 * (small |speed|) pieces behind faster foreground pieces.
 */
export default function ParallaxLayer({ speed = 0.2, className = "", children }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y: MotionValue<string> = useTransform(scrollYProgress, [0, 1], ["0%", `${speed * 100}%`]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
