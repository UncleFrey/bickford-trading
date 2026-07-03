import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

/**
 * The site's signature element: a vertical schematic hydraulic line that
 * "pressurizes" (fills red, top to bottom) as the visitor scrolls down the
 * page — literally depicting the subject matter (fluid under pressure)
 * rather than a decorative scroll-progress bar.
 *
 * Place once, absolutely positioned, spanning the sections it should thread
 * through (e.g. wrap Hero -> About -> Services in a relative container).
 */
export default function PressureLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.4 });

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-10 hidden md:block">
      <div className="sticky top-0 h-screen w-full">
        <svg
          className="absolute left-6 top-0 h-full w-6 lg:left-12"
          viewBox="0 0 24 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* casing / conduit */}
          <rect x="10" y="0" width="4" height="100" fill="#33393F" />
          {/* fluid fill, scales with scroll progress */}
          <motion.rect
            x="10"
            width="4"
            fill="#D62828"
            style={{ scaleY: smooth, transformOrigin: "top" }}
            height="100"
          />
          {/* bolt / union markers along the line */}
          {[8, 30, 52, 74, 96].map((y) => (
            <circle key={y} cx="12" cy={y} r="3.2" fill="#0B0C0E" stroke="#C8CDD3" strokeWidth="1" />
          ))}
        </svg>
      </div>
    </div>
  );
}
