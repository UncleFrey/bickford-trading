import { motion } from "framer-motion";
import { useSiteContent } from "../../hooks/useSiteContent";

export default function About() {
  const { content } = useSiteContent("about");

  return (
    <section id="about" className="relative bg-void px-6 py-24 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="spec-label mb-4">Who We Are</p>
          <h2 className="text-3xl text-offwhite sm:text-4xl">
            {content?.heading ?? "A Family Business, Est. 2007"}
          </h2>
          <p className="mt-6 text-silver">
            {content?.body ??
              "Bickford Trading is a family-run hydraulics workshop serving Chiredzi and the surrounding estates."}
          </p>
          <p className="mt-4 text-silver">
            What started as a small counter selling fittings has grown into Chiredzi's
            go-to workshop for hydraulic hose, pipe and coupling work — still run by the
            same family, still fixing the same kind of breakdowns that put a farm,
            mine or fleet out of action.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { value: "17+", label: "Years Trading" },
            { value: "1000s", label: "Hoses Crimped" },
            { value: "3", label: "Generations" },
            { value: "24/7", label: "Emergency Line" },
          ].map((stat) => (
            <div key={stat.label} className="clip-bolt border border-line bg-steel p-6">
              <span className="font-display text-3xl text-hydraulic">{stat.value}</span>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-silver">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
