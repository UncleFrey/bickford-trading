import { motion } from "framer-motion";

const STEPS = [
  { n: "01", title: "Diagnose", body: "Bring in the failed hose or describe the breakdown — we identify size, thread and pressure rating." },
  { n: "02", title: "Select Fitting", body: "Matched from stock: pipe, fitting or coupling suited to the application." },
  { n: "03", title: "Crimp", body: "Hand-operated or electrical crimping, sized to the hose and fitting." },
  { n: "04", title: "Pressure Test", body: "Tested before it leaves the workshop — no guesswork back on site." },
];

export default function ProcessSteps() {
  return (
    <section className="bg-void px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="spec-label mb-4">Repair Sequence</p>
        <h2 className="mb-14 text-3xl text-offwhite sm:text-4xl">From Breakdown To Back On Site</h2>

        <div className="grid gap-0 md:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative border-t border-line py-8 pr-6 md:border-l md:border-t-0 md:pl-8 md:py-0"
            >
              <span className="font-mono text-sm text-hydraulic">{step.n}</span>
              <h3 className="mt-3 text-lg text-offwhite">{step.title}</h3>
              <p className="mt-2 text-sm text-silver">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
