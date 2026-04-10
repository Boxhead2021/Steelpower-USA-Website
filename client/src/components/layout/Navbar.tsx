import { Link } from "wouter";
import { Menu, X, Hammer, FileText, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/products";

export function Navbar({ quoteItemCount = 0 }: { quoteItemCount?: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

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
            <div 
              className="relative group"
              onMouseEnter={() => setIsProductsOpen(true)}
              onMouseLeave={() => setIsProductsOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-medium uppercase tracking-wide hover:text-secondary transition-colors h-20 text-white">
                Catalog <ChevronDown className="w-4 h-4" />
              </button>
              
              {isProductsOpen && (
                <div className="absolute top-20 left-0 w-64 bg-card text-card-foreground border border-border shadow-xl rounded-b-md overflow-hidden flex flex-col z-50">
                  <div className="bg-primary/5 px-4 py-2 border-b border-border">
                    <span className="text-xs font-bold uppercase text-muted-foreground tracking-wider">Categories</span>
                  </div>
                  {categories.map(cat => (
                    <a key={cat.id} href="#" className="px-4 py-3 text-sm font-medium uppercase hover:bg-secondary/10 hover:text-secondary transition-colors border-b border-border/50 last:border-0 flex items-center justify-between">
                      {cat.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a href="#" className="text-sm font-medium uppercase tracking-wide hover:text-secondary transition-colors text-white">
              Projects
            </a>
            <a href="#" className="text-sm font-medium uppercase tracking-wide hover:text-secondary transition-colors text-white">
              About Us
            </a>
            <a href="#" className="text-sm font-medium uppercase tracking-wide hover:text-secondary transition-colors text-white">
              Contact
            </a>
            
            <Button variant="secondary" className="gap-2 font-bold uppercase relative text-primary">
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
          <div className="flex items-center gap-4 md:hidden">
            <Button variant="secondary" size="icon" className="relative text-primary">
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
        <div className="md:hidden border-t border-primary-foreground/10 bg-primary absolute w-full top-20 shadow-xl z-40">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
            <div className="py-2 border-b border-white/10">
              <span className="text-xs font-bold text-secondary uppercase tracking-widest mb-2 block">Categories</span>
              <div className="flex flex-col gap-2 pl-2">
                {categories.map(cat => (
                  <a key={cat.id} href="#" className="text-sm font-medium uppercase hover:text-secondary py-1 text-white" onClick={() => setIsOpen(false)}>
                    {cat.name}
                  </a>
                ))}
              </div>
            </div>
            <a href="#" className="text-sm font-medium uppercase hover:text-secondary py-2 text-white" onClick={() => setIsOpen(false)}>
              Projects
            </a>
            <a href="#" className="text-sm font-medium uppercase hover:text-secondary py-2 text-white" onClick={() => setIsOpen(false)}>
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}