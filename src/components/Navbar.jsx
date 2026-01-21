import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl">
      <div className="glass rounded-full px-6 py-3 flex items-center justify-between">
        
        {/* LOGO */}
        <a
          href="#home"
          className="text-xl font-bold text-green-400"
        >
          PIXEL
        </a>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-8 text-sm text-gray-300">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="hover:text-green-400 transition"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* DESKTOP CTA */}
        <a
          href="#contact"
          className="hidden md:inline-block bg-green-500 text-black px-5 py-2 rounded-full text-sm font-semibold"
        >
          Contact Us
        </a>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden mt-4 glass rounded-2xl px-6 py-6 space-y-4 text-sm text-gray-300">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block hover:text-green-400 transition"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="block mt-4 bg-green-500 text-black text-center py-3 rounded-full font-semibold"
          >
            Contact Us
          </a>
        </div>
      )}
    </nav>
  );
}
