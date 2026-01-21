export default function Hero() {
  return (
    <section
  id="home"
  className="
    relative min-h-screen
    flex items-center justify-center
    text-center
    px-4 sm:px-6
    pt-42 sm:pt-0
  "
>

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10">
        <div
          className="
            absolute top-20 left-1/2 -translate-x-1/2
            w-[320px] h-[320px]
            sm:w-[500px] sm:h-[500px]
            md:w-[700px] md:h-[700px]
            bg-green-500/25 blur-[160px] sm:blur-[180px] md:blur-[210px]
          "
        />
      </div>

      <div className="max-w-4xl fade-up">
        {/* HEADING */}
        <h1 className="
          text-3xl sm:text-4xl md:text-6xl
          font-semibold leading-[1.15] tracking-tight text-white
        ">
          Turning Visions into <br className="hidden sm:block" />
          <span className="text-green-400 font-bold">
            Iconic Brands
          </span>
        </h1>

        {/* SUBTEXT */}
        <p className="
          mt-5 sm:mt-6
          text-sm sm:text-[15px]
          text-gray-400 leading-relaxed
          max-w-md sm:max-w-xl mx-auto
        ">
          We help startups and businesses craft bold digital identities
          through strategy-driven design and execution.
        </p>

        {/* CTA BUTTONS */}
        <div className="
          mt-8
          flex flex-col sm:flex-row
          justify-center gap-4
        ">
          <a
            href="#contact"
            className="
              bg-green-500 text-black
              px-6 py-3 rounded-full font-semibold
              shadow-[0_8px_30px_rgba(34,197,94,0.25)]
              hover:shadow-[0_8px_40px_rgba(34,197,94,0.35)]
              transition
            "
          >
            Get Started
          </a>

          <a
            href="#work"
            className="
              border border-green-500/40 text-white
              px-6 py-3 rounded-full
              hover:bg-green-500/10 transition
            "
          >
            See Our Work
          </a>
        </div>

        {/* STATS */}
        <div className="
          mt-14 sm:mt-16
          grid grid-cols-1 sm:grid-cols-3
          gap-6 sm:gap-8
          text-sm text-gray-400
        ">
          <div>
            <span className="text-green-400 text-2xl font-bold">500+</span>
            <p>Projects</p>
          </div>

          <div>
            <span className="text-green-400 text-2xl font-bold">600+</span>
            <p>Clients</p>
          </div>

          <div>
            <span className="text-green-400 text-2xl font-bold">7+</span>
            <p>Awards</p>
          </div>
        </div>
      </div>
    </section>
  );
}
