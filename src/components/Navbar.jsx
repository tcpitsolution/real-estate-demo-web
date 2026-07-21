import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-all duration-200 pb-0.5 ${
      isActive
        ? "text-[#c9a84c] border-b border-[#c9a84c]"
        : "text-gray-300 hover:text-[#c9a84c]"
    }`;

  return (
    <nav className={`navbar-premium ${scrolled ? "navbar-scrolled" : "navbar-top"}`}>
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center">
            <span className="text-white font-bold text-sm">T</span>
          </div>
          <span className={`font-display font-bold text-lg tracking-tight text-white`}>
            TCP <span className="text-gold">Real State</span>
          </span>
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/properties" className={linkClass}>Properties</NavLink>
          <NavLink to="/inquiry" className={linkClass}>Inquiry</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          <NavLink
            to="/contact"
            className="btn-gold px-4 py-2 rounded-lg text-sm text-white font-semibold"
          >
            Book a Visit
          </NavLink>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-gray-300"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="w-5 h-0.5 bg-current mb-1 transition-all" />
          <div className="w-5 h-0.5 bg-current mb-1" />
          <div className="w-5 h-0.5 bg-current" />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0d1117]/95 backdrop-blur-xl border-t border-white/5 px-4 py-4 flex flex-col gap-3">
          {[["Home", "/", true], ["Properties", "/properties"], ["Inquiry", "/inquiry"], ["Contact", "/contact"]].map(
            ([label, path, end]) => (
              <NavLink
                key={path}
                to={path}
                end={end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-medium py-1 ${isActive ? "text-[#c9a84c]" : "text-gray-300"}`
                }
              >
                {label}
              </NavLink>
            )
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
