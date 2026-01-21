export default function Footer() {
    return (
      <footer className="relative mt-32 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">
          
          {/* BRAND */}
          <div>
            <h2 className="text-xl font-bold text-green-400">PIXEL</h2>
            <p className="mt-4 text-sm text-gray-400 leading-relaxed">
              A creative digital agency focused on building meaningful brand
              identities and high-quality digital experiences.
            </p>
          </div>
  
          {/* COMPANY */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#about" className="hover:text-green-400 transition">About</a></li>
              <li><a href="#services" className="hover:text-green-400 transition">Services</a></li>
              <li><a href="#work" className="hover:text-green-400 transition">Work</a></li>
              <li><a href="#contact" className="hover:text-green-400 transition">Contact</a></li>
            </ul>
          </div>
  
          {/* SERVICES */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Brand Identity</li>
              <li>UI/UX Design</li>
              <li>Web Development</li>
              <li>Motion & Animation</li>
            </ul>
          </div>
  
          {/* CONTACT */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>hello@pstudio.com</li>
              <li>Remote — Worldwide</li>
            </ul>
          </div>
        </div>
  
        {/* BOTTOM BAR */}
        <div className="border-t border-white/5">
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} All rights reserved.</p>
            <p>Designed & built with care.</p>
          </div>
        </div>
      </footer>
    );
  }
  