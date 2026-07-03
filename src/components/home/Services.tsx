import { motion } from "framer-motion";
import { Wrench, Zap, Gauge } from "lucide-react";

const SERVICES = [
  {
    icon: Wrench,
    title: "Hand-Operated Crimping",
    body: "On-the-spot crimping for standard hose sizes — fast turnaround for routine repairs and made-to-length hoses.",
  },
  {
    icon: Zap,
    title: "Electrical Crimping",
    body: "High-pressure, high-volume crimping for larger bore hoses and fleet or industrial contracts.",
  },
  {
    icon: Gauge,
    title: "Pressure Testing",
    body: "Every repaired hose is pressure-tested before it leaves the workshop, so it holds up back on site.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-steel px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-xl">
          <p className="spec-label mb-4">What We Do</p>
          <h2 className="text-3xl text-offwhite sm:text-4xl">Repairs That Don't Wait</h2>
          <p className="mt-4 text-silver">
            A burst hose stops work. Our crimping bays handle both hand-operated and
            electrical crimping, so whatever broke, we can usually fix it the same day.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="clip-bolt border border-line bg-void p-8 transition-colors hover:border-hydraulic"
            >
              <service.icon className="text-hydraulic" size={28} />
              <h3 className="mt-6 text-lg text-offwhite">{service.title}</h3>
              <p className="mt-3 text-sm text-silver">{service.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
