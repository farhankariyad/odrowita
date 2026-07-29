import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Why Poland", href: "#why-poland" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="container-custom flex h-20 items-center justify-between">

        {/* Logo */}

        <a
          href="#home"
          className="text-xl md:text-2xl font-bold text-slate-800 leading-tight"
        >
          Odrowita
          <span className="block text-sm font-medium text-primary">
            Business Consultancy
          </span>
        </a>

        {/* Desktop Menu */}

        <nav className="hidden md:flex items-center gap-8">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-600 hover-text-primary font-medium transition"
            >
              {link.name}
            </a>
          ))}

          <a href="#contact" className="primary-btn">
            Contact Us
          </a>

        </nav>

        {/* Mobile Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-slate-700"
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">

          <div className="container-custom py-6 flex flex-col gap-5">

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-medium text-slate-700 hover-text-primary transition"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="primary-btn text-center"
            >
              Contact Us
            </a>

          </div>

        </div>
      )}
    </header>
  );
}

export default Navbar;