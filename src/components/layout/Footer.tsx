import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t border-line bg-steel">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h3 className="font-display text-lg text-offwhite">
              BICKFORD <span className="text-hydraulic">TRADING</span>
            </h3>
            <p className="mt-3 max-w-xs text-sm text-silver">
              Family-run hydraulics workshop in Chiredzi, Zimbabwe — pipes, fittings,
              couplings and crimping services since 2007.
            </p>
          </div>

          <div>
            <p className="spec-label mb-4">Contact</p>
            <ul className="space-y-3 text-sm text-silver">
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-hydraulic" />
                <a href="tel:+263772272556" className="hover:text-hydraulic">
                  +263 77-227-2556
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-hydraulic" />
                <a href="mailto:bickfordtrading@gmail.com" className="hover:text-hydraulic">
                  bickfordtrading@gmail.com
                </a>
              </li>
                <iframe
                  title="Bickford Trading location"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1044.9308088118353!2d31.680124716148548!3d-21.044285720428253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2szw!4v1783123180567!5m2!1sen!2szw"
                  width="100%"
                  height="420"
                  style={{ border: 0, filter: "grayscale(1) invert(0.92) contrast(0.9)" }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
            </ul>
          </div>

          <div>
            <p className="spec-label mb-4">Workshop Hours</p>
            <ul className="space-y-2 text-sm text-silver">
              <li className="flex justify-between gap-8">
                <span>Mon – Fri</span>
                <span className="font-mono">08:00 – 17:00</span>
              </li>
              <li className="flex justify-between gap-8">
                <span>Saturday</span>
                <span className="font-mono">08:00 – 13:00</span>
              </li>
              <li className="flex justify-between gap-8">
                <span>Sunday</span>
                <span className="font-mono">Emergency Only</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-silver/60 md:flex-row">
          <span>© {year} Bickford Trading. All rights reserved.</span>
          {/* Understated, unlabeled admin entry point — not linked in main nav */}
          <Link to="/bt-admin" className="tracking-widest opacity-40 hover:opacity-80">
            •
          </Link>
        </div>
      </div>
    </footer>
  );
}
