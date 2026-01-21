export default function About() {
    return (
      <section id="about" className="py-32 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          
          {/* LEFT: TEXT CONTENT */}
          <div>
            <span className="text-xs uppercase tracking-widest text-green-400">
              About Us
            </span>
  
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold leading-tight text-white/90">
              We design digital experiences that
              <span className="text-green-400 font-bold"> create real impact</span>
            </h2>
  
            <p className="mt-6 text-sm text-gray-400 leading-relaxed max-w-lg">
              PIXEL is a creative digital agency focused on building meaningful
              brand identities and intuitive digital products. We combine
              strategy, design, and technology to help businesses stand out
              in competitive markets.
            </p>
  
            <p className="mt-4 text-sm text-gray-400 leading-relaxed max-w-lg">
              From early-stage startups to growing companies, we partner with
              ambitious teams to turn ideas into polished, scalable solutions
              that users love.
            </p>
  
            <div className="mt-8">
              <button className="
                bg-green-500 text-black px-6 py-3 rounded-full font-semibold
                shadow-[0_8px_30px_rgba(34,197,94,0.25)]
                hover:shadow-[0_8px_40px_rgba(34,197,94,0.35)]
                transition
                cursor-pointer
              ">
                Learn More
              </button>
            </div>
          </div>
  
          {/* RIGHT: STATS / VALUES */}
          <div className="grid grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-green-400">5+ Years</h3>
              <p className="text-sm text-gray-400 mt-2">
                Experience delivering digital solutions
              </p>
            </div>
  
            <div className="glass rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-green-400">100%</h3>
              <p className="text-sm text-gray-400 mt-2">
                Client-focused & collaborative approach
              </p>
            </div>
  
            <div className="glass rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-green-400">Global</h3>
              <p className="text-sm text-gray-400 mt-2">
                Working with teams across industries
              </p>
            </div>
  
            <div className="glass rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-green-400">Premium</h3>
              <p className="text-sm text-gray-400 mt-2">
                Design-first, quality-driven mindset
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }
  