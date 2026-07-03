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
                <MapPin size={16} className="shrink-0 text-hydraulic" />
                Chiredzi, Zimbabwe
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-hydraulic" />
                <a href="tel:+263000000000" className="hover:text-hydraulic">
                  +263 00 000 0000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-hydraulic" />
                <a href="mailto:info@bickfordtrading.co.zw" className="hover:text-hydraulic">
                  info@bickfordtrading.co.zw
                </a>
              </li>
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
