import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Services from "../components/home/Services";
import ProcessSteps from "../components/home/ProcessSteps";
import ContactLocation from "../components/home/ContactLocation";
import ProductCatalog from "../components/products/ProductCatalog";
import EmergencyButton from "../components/emergency/EmergencyButton";
import EmergencyModal from "../components/emergency/EmergencyModal";
import PressureLine from "../components/common/PressureLine";
import SectionDivider from "../components/common/SectionDivider";

export default function HomePage() {
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  return (
    <div className="relative">
      <Navbar onEmergencyClick={() => setEmergencyOpen(true)} />

      {/* PressureLine threads through the opening sections as a scroll-driven signature element */}
      <div className="relative">
        <PressureLine />
        <Hero />
        <SectionDivider label="Spec-01 // About" />
        <About />
      </div>

      <SectionDivider label="Spec-02 // Services" />
      <Services />
      <ProcessSteps />

      <SectionDivider label="Spec-03 // Catalog" />
      <ProductCatalog />

      <ContactLocation />
      <Footer />

      <EmergencyButton onClick={() => setEmergencyOpen(true)} />
      <EmergencyModal open={emergencyOpen} onClose={() => setEmergencyOpen(false)} />
    </div>
  );
}
