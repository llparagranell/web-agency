export default function Contact() {
    return (
      <section id="contact" className="py-32 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          
          {/* LEFT: TEXT */}
          <div>
            <span className="text-xs uppercase tracking-widest text-green-400">
              Contact Us
            </span>
  
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold leading-tight text-white/90">
              Let’s build something
              <span className="text-green-400 font-bold"> great together</span>
            </h2>
  
            <p className="mt-6 text-sm text-gray-400 leading-relaxed max-w-lg">
              Have a project in mind or want to discuss how we can help your
              business grow? Send us a message and we’ll get back to you
              within 24 hours.
            </p>
  
            <div className="mt-10 space-y-4 text-sm text-gray-400">
              <p>
                <span className="text-white/80">Email:</span>{" "}
                hello@pstudio.com
              </p>
              <p>
                <span className="text-white/80">Location:</span>{" "}
                Working remotely worldwide
              </p>
            </div>
          </div>
  
          {/* RIGHT: FORM */}
          <div className="glass rounded-2xl p-8">
            <form className="space-y-5">
              
              <div>
                <label className="text-xs text-gray-400">Name</label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="mt-2 w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-green-400"
                />
              </div>
  
              <div>
                <label className="text-xs text-gray-400">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-green-400"
                />
              </div>
  
              <div>
                <label className="text-xs text-gray-400">Message</label>
                <textarea
                  rows="4"
                  placeholder="Tell us about your project..."
                  className="mt-2 w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-green-400 resize-none"
                ></textarea>
              </div>
  
              <button
                type="submit"
                className="
                  w-full bg-green-500 text-black py-3 rounded-full font-semibold
                  shadow-[0_8px_30px_rgba(34,197,94,0.25)]
                  hover:shadow-[0_8px_40px_rgba(34,197,94,0.35)]
                  transition
                "
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }
  