export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 bg-black/30">
      <h2 className="text-center text-3xl font-semibold mb-16">
        Featured Projects
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        <div className="glass rounded-2xl p-8 fade-up">
          <h3 className="text-lg font-semibold">NovaTech — Brand Identity</h3>
          <p className="text-sm text-gray-400 mt-3">
            Complete SaaS rebrand focused on clarity, trust, and scalability.
          </p>
        </div>

        <div className="glass rounded-2xl p-8 fade-up">
          <h3 className="text-lg font-semibold">LuxeHome — UI/UX Design</h3>
          <p className="text-sm text-gray-400 mt-3">
            E-commerce experience redesign to improve engagement and conversions.
          </p>
        </div>
      </div>
    </section>
  );
}
