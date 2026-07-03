import { motion } from "framer-motion";
import ParallaxLayer from "../common/ParallaxLayer";

/**
 * Drop transparent PNGs of real components into /public/images/hero/ and
 * point these paths at them:
 *   - fitting-1.png  (a hex fitting or coupling, floating upper-right)
 *   - hose-coil.png  (a coiled hydraulic hose, lower-left)
 *   - gauge.png      (a pressure gauge, mid-ground)
 * Transparent backgrounds are what make the parallax layering read as
 * "components floating in the workshop", not stock photography.
 */
export default function Hero() {
  return (
    <section id="top" className="schematic-bg relative min-h-screen overflow-hidden bg-void">
      {/* background component — drifts slowest */}
      <ParallaxLayer speed={-0.1} className="absolute -right-20 top-24 w-[380px] opacity-70 lg:w-[520px]">
        <img src="/images/hero/gauge.png" alt="" className="w-full" aria-hidden="true" />
      </ParallaxLayer>

      {/* foreground component — drifts fastest, creates depth */}
      <ParallaxLayer speed={0.25} className="absolute -left-10 bottom-0 w-[300px] lg:w-[420px]">
        <img src="/images/hero/hose-coil.png" alt="" className="w-full" aria-hidden="true" />
      </ParallaxLayer>

      <div className="relative z-20 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 lg:px-12">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="spec-label mb-6"
        >
          Chiredzi, Zimbabwe — Est. 2007
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl text-5xl leading-[1.05] text-offwhite sm:text-6xl lg:text-7xl"
        >
          Built For <span className="text-hydraulic">Pressure.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-xl text-lg text-silver"
        >
          Three generations of hydraulics know-how. Pipes, fittings and couplings in
          stock, plus hand-operated and electrical crimping — for when a broken hose
          can't wait.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a href="#products" className="btn-primary">
            Browse Catalog
          </a>
          <a href="#services" className="btn-outline">
            Crimping Services
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-6 hidden items-center gap-3 lg:flex lg:left-12"
        >
          <div className="h-10 w-px animate-gaugePulse bg-hydraulic" />
          <span className="spec-label">Scroll</span>
        </motion.div>
      </div>
    </section>
  );
}
