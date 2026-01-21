const services = [
  { tag: "Branding", title: "Brand Identity & Logo Design" },
  { tag: "Design", title: "Web @ App UI/UX Design" },
  { tag: "Motion", title: "Video Editing & Animation" },
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6">
      <h2 className="text-center text-white text-3xl font-semibold mb-16">
        Services we provide
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {services.map((s, i) => (
          <div
            key={i}
            className="glass rounded-2xl p-8 fade-up flex flex-col justify-between"
          >
            <div>
              <span className="text-xs uppercase tracking-widest text-green-400">
                {s.tag}
              </span>

              <h3 className="text-lg font-semibold mt-4 text-white">
                {s.title}
              </h3>

              <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                We create strategic design systems that scale with your business.
              </p>
            </div>

            {/* LEARN MORE BUTTON */}
            <a
              href="#contact"
              className="
                mt-6 inline-flex items-center gap-2
                text-sm font-medium text-green-400
                hover:text-green-300 transition
              "
            >
              Learn more
              <span className="text-lg">→</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
