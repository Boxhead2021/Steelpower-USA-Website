import { Link, useLocation } from "wouter";
import { Menu, X, Hammer, FileText, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/products";

export function Navbar({ quoteItemCount = 0, onQuoteClick }: { quoteItemCount?: number, onQuoteClick?: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/10 bg-primary text-primary-foreground backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity shrink-0">
            <Hammer className="h-8 w-8 text-secondary" />
            <span className="font-heading text-xl md:text-2xl font-bold tracking-tighter uppercase text-white hidden lg:inline-block">
              Steelpower <span className="text-secondary">USA</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-6 flex-wrap justify-center flex-1 px-4">
            {/* Products Dropdown */}
            <div className="relative group py-6">
              <span className="text-xs font-bold uppercase tracking-wider hover:text-secondary transition-colors text-white whitespace-nowrap cursor-pointer flex items-center gap-1">
                Products <ChevronDown className="h-3 w-3" />
              </span>
              <div className="absolute left-1/2 -translate-x-1/2 top-[70%] mt-2 w-64 bg-white border border-gray-200 shadow-xl rounded-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                {categories.map(cat => (
                  <Link 
                    key={cat.id} 
                    href={`/category/${cat.id}`}
                    className="block px-4 py-3 text-sm font-bold text-gray-800 hover:bg-gray-50 hover:text-primary border-b border-gray-100 transition-colors uppercase"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Services Dropdown */}
            <div className="relative group py-6">
              <span className="text-xs font-bold uppercase tracking-wider hover:text-secondary transition-colors text-white whitespace-nowrap cursor-pointer flex items-center gap-1">
                Services <ChevronDown className="h-3 w-3" />
              </span>
              <div className="absolute left-1/2 -translate-x-1/2 top-[70%] mt-2 w-56 bg-white border border-gray-200 shadow-xl rounded-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link href="/service/powder-coating" className="block px-4 py-3 text-sm font-bold text-gray-800 hover:bg-gray-50 hover:text-primary border-b border-gray-100 transition-colors uppercase">
                  Powder Coating
                </Link>
                <Link href="/service/welding" className="block px-4 py-3 text-sm font-bold text-gray-800 hover:bg-gray-50 hover:text-primary transition-colors uppercase">
                  Welding & Fabrication
                </Link>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a href="#contact" className="text-xs font-bold uppercase tracking-wider hover:text-secondary transition-colors text-white mr-4">
              Contact
            </a>
            <Button 
              variant="secondary" 
              className="gap-2 font-bold uppercase relative text-primary"
              onClick={onQuoteClick}
            >
              <FileText className="h-4 w-4" /> 
              My Quote
              {quoteItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shadow-sm">
                  {quoteItemCount}
                </span>
              )}
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 xl:hidden">
            <Button 
              variant="secondary" 
              size="icon" 
              className="relative text-primary"
              onClick={onQuoteClick}
            >
              <FileText className="h-4 w-4" />
              {quoteItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">
                  {quoteItemCount}
                </span>
              )}
            </Button>
            <button className="p-2 text-white" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="xl:hidden border-t border-primary-foreground/10 bg-primary absolute w-full top-20 shadow-xl z-40 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 mt-2">Products</div>
            {categories.map(cat => (
              <Link 
                key={cat.id} 
                href={`/category/${cat.id}`}
                onClick={() => setIsOpen(false)}
                className="text-sm font-bold uppercase tracking-wider hover:text-secondary py-3 text-white border-b border-white/5 block cursor-pointer" 
              >
                {cat.name}
              </Link>
            ))}
            
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 mt-4">Services</div>
            <Link 
              href="/service/powder-coating"
              onClick={() => setIsOpen(false)}
              className="text-sm font-bold uppercase tracking-wider hover:text-secondary py-3 text-white border-b border-white/5 block cursor-pointer pl-4 border-l-2 border-secondary" 
            >
              Powder Coating
            </Link>
            <Link 
              href="/service/welding"
              onClick={() => setIsOpen(false)}
              className="text-sm font-bold uppercase tracking-wider hover:text-secondary py-3 text-white border-b border-white/5 block cursor-pointer pl-4 border-l-2 border-secondary" 
            >
              Welding & Fabrication
            </Link>

            <a href="#contact" className="text-sm font-bold uppercase tracking-wider hover:text-secondary py-4 text-white mt-2" onClick={() => setIsOpen(false)}>
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}