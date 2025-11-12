import { useState } from "react";
import { NavLink } from "./NavLink";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/products", label: "Products" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-gold/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          {/* Logo Section */}
      <NavLink to="/" className="flex items-center gap-3 group">
        {/* Logo Image */}
        <img
          src="/public/shining logo.png" // <-- replace with your actual logo path (e.g. /assets/logo.png)
          alt="Shining Star Logo"
          className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
        />

        {/* Company Name */}
        <div className="flex flex-col leading-tight">
          <span className="text-2xl font-extrabold text-gold tracking-wide">
            SHINING STAR
          </span>
          <span className="text-xs text-white/70 tracking-[0.2em] uppercase">
            Diesel Trading
          </span>
        </div>
      </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="text-foreground hover:text-gold transition-colors duration-300 font-medium"
                activeClassName="text-gold"
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground hover:text-gold transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className="text-foreground hover:text-gold transition-colors duration-300 font-medium py-2 border-b border-gold/10"
                  activeClassName="text-gold"
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
