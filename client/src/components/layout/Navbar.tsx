import { Link } from "wouter";
import { Menu, X, Phone, Hammer } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/10 bg-primary text-primary-foreground backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Hammer className="h-8 w-8 text-secondary" />
            <span className="font-heading text-2xl font-bold tracking-tighter uppercase text-white">
              Steelpower <span className="text-secondary">USA</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#products" className="text-sm font-medium uppercase tracking-wide hover:text-secondary transition-colors">
              Products
            </a>
            <a href="#features" className="text-sm font-medium uppercase tracking-wide hover:text-secondary transition-colors">
              Why Us
            </a>
            <a href="#contact" className="text-sm font-medium uppercase tracking-wide hover:text-secondary transition-colors">
              Contact
            </a>
            <Button variant="secondary" className="gap-2 font-bold uppercase">
              <Phone className="h-4 w-4" /> Get a Quote
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-primary-foreground/10 bg-primary">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <a href="#products" className="text-sm font-medium uppercase hover:text-secondary" onClick={() => setIsOpen(false)}>
              Products
            </a>
            <a href="#features" className="text-sm font-medium uppercase hover:text-secondary" onClick={() => setIsOpen(false)}>
              Why Us
            </a>
            <a href="#contact" className="text-sm font-medium uppercase hover:text-secondary" onClick={() => setIsOpen(false)}>
              Contact
            </a>
            <Button variant="secondary" className="w-full gap-2 font-bold uppercase">
              <Phone className="h-4 w-4" /> Get a Quote
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}