import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Hammer, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [location] = useLocation();

  const navLinks = [
    { href: "/metal-fence", label: "Metal Fence" },
    { href: "/metal-roof", label: "Metal Roof" },
    { href: "/pergola", label: "Pergola Products" },
    { href: "/gutters", label: "Gutters" },
    { href: "/aluminum", label: "Aluminum" },
  ];

  const isActive = (href: string) => location === href;

  return (
    <nav className="bg-primary sticky top-0 z-50 shadow-lg">
      {/* Top bar */}
      <div className="bg-primary/90 border-b border-white/10 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center py-1.5">
          <div className="flex items-center gap-4">
            <a
              href="https://maps.google.com/?q=18555+SW+109th+Ave,+Cutler+Bay,+FL+33157"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors text-xs font-medium"
            >
              <MapPin className="h-3 w-3 shrink-0" />
              18555 SW 109th Ave, Cutler Bay, FL 33157
            </a>
          </div>
          <a href="tel:+13055550100" className="flex items-center gap-1.5 text-secondary font-bold text-xs hover:text-white transition-colors">
            <Phone className="h-3 w-3" /> (305) 555-0100
          </a>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <Hammer className="h-7 w-7 text-secondary" />
            <span className="font-heading text-xl font-bold tracking-tighter uppercase text-white leading-none">
              Steelpower <span className="text-secondary">USA</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-xs font-bold uppercase tracking-wider transition-colors rounded ${
                  isActive(link.href)
                    ? "text-secondary bg-white/10"
                    : "text-white hover:text-secondary hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Services Dropdown */}
            <div className="relative group">
              <span className="flex items-center gap-1 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white hover:text-secondary hover:bg-white/5 cursor-pointer rounded transition-colors">
                Services <ChevronDown className="h-3 w-3" />
              </span>
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-52 bg-white border border-gray-200 shadow-xl rounded-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link href="/service/powder-coating" className="block px-4 py-3 text-sm font-bold text-gray-800 hover:bg-gray-50 hover:text-primary border-b border-gray-100 transition-colors uppercase tracking-wide">
                  Powder Coating
                </Link>
                <Link href="/service/welding" className="block px-4 py-3 text-sm font-bold text-gray-800 hover:bg-gray-50 hover:text-primary transition-colors uppercase tracking-wide">
                  Welding & Fabrication
                </Link>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="hidden xl:flex items-center gap-3">
            <Link href="/contact" className="text-xs font-bold uppercase tracking-wider text-white hover:text-secondary transition-colors">
              Contact Us
            </Link>
            <Link href="/contact" className="bg-secondary text-primary text-xs font-bold uppercase px-4 py-2 rounded hover:bg-secondary/90 transition-colors tracking-wider">
              Get a Quote
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="xl:hidden p-2 text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="xl:hidden border-t border-white/10 bg-primary absolute w-full top-full shadow-xl z-40 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
            <div className="text-xs font-bold text-white/40 uppercase tracking-wider mb-2 mt-1 px-2">Products</div>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-sm font-bold uppercase tracking-wider py-3 border-b border-white/5 block px-2 transition-colors ${
                  isActive(link.href) ? "text-secondary" : "text-white hover:text-secondary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="text-xs font-bold text-white/40 uppercase tracking-wider mb-2 mt-4 px-2">Services</div>
            <Link href="/service/powder-coating" onClick={() => setIsOpen(false)} className="text-sm font-bold uppercase tracking-wider py-3 text-white hover:text-secondary border-b border-white/5 block pl-4 border-l-2 border-secondary transition-colors">
              Powder Coating
            </Link>
            <Link href="/service/welding" onClick={() => setIsOpen(false)} className="text-sm font-bold uppercase tracking-wider py-3 text-white hover:text-secondary border-b border-white/5 block pl-4 border-l-2 border-secondary transition-colors">
              Welding & Fabrication
            </Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="mt-4 bg-secondary text-primary text-sm font-bold uppercase text-center py-3 rounded tracking-wider">
              Contact Us / Get a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
