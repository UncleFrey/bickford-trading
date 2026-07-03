export default function ContactLocation() {
  return (
    <section className="bg-steel px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="spec-label mb-4">Find Us</p>
        <h2 className="mb-10 text-3xl text-offwhite sm:text-4xl">The Workshop</h2>

        <div className="clip-bolt overflow-hidden border border-line">
          <iframe
            title="Bickford Trading location"
            src="https://www.google.com/maps?q=Chiredzi,Zimbabwe&output=embed"
            width="100%"
            height="420"
            style={{ border: 0, filter: "grayscale(1) invert(0.92) contrast(0.9)" }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
