
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Speakers", href: "#speakers" },
    { name: "Schedule", href: "#schedule" },
    { name: "Sponsors", href: "#sponsors" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-[#fff9e9] border-b border-black/10">

      <div className="max-w-7xl mx-auto px-5 lg:px-10 h-20 flex items-center justify-between">

        {/* LOGO */}
        <a href="#home" className="flex items-center gap-2">

          <div className="w-10 h-10 rounded-lg bg-[#00677b] flex items-center justify-center">
            <span className="text-white font-black text-xl">
              N
            </span>
          </div>

          <div>
            <h2 className="font-black text-xl tracking-tight text-[#071316]">
              Northe<span className="text-[#00738a]">Hub</span>
            </h2>

            <p className="text-[9px] uppercase tracking-[3px] text-gray-500">
              Innovation Hub
            </p>
          </div>

        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-8">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-[#071316] hover:text-[#00738a] transition"
            >
              {link.name}
            </a>
          ))}

        </nav>

        {/* DESKTOP BUTTONS */}
        <div className="hidden lg:flex items-center gap-3">

          <a
            href="#sponsors"
            className="text-sm font-bold px-4 py-3 hover:text-[#00738a]"
          >
            Become a Sponsor
          </a>

          <a
            href="#register"
            className="bg-[#00677b] text-white rounded-full px-6 py-3 text-sm font-bold flex items-center gap-2 hover:bg-[#004c5c] transition"
          >
            Buy Tickets
            <ArrowUpRight size={16} />
          </a>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 text-[#071316]"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="lg:hidden bg-[#fff9e9] border-t border-black/10 px-5 py-6 space-y-5">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className="block font-semibold text-[#071316]"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#sponsors"
            onClick={closeMenu}
            className="block font-semibold text-[#00677b]"
          >
            Become a Sponsor
          </a>

          <a
            href="#register"
            onClick={closeMenu}
            className="block text-center bg-[#00677b] text-white rounded-full py-3 font-bold"
          >
            Buy Tickets
          </a>

        </div>
      )}

    </header>
  );
};

export default Navbar;
