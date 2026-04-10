import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { useState, useMemo } from "react";
import { categories, products } from "@/data/products";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { Link } from "wouter";

export default function Home() {
  const { quoteItems, isQuoteOpen, setIsQuoteOpen, updateQuantity, removeItem, addToQuote } = useQuote();
  const [searchQuery, setSearchQuery] = useState("");

  // Filter products based on search query
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const query = searchQuery.toLowerCase();
    return products.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      <Navbar 
        quoteItemCount={quoteItems.reduce((acc, curr) => acc + curr.quantity, 0)} 
        onQuoteClick={() => setIsQuoteOpen(true)}
      />
      <main className="flex-grow">
        {/* Main Hero Header with Background Image */}
        <div className="relative py-16 md:py-24 mb-8 md:mb-12 overflow-hidden border-b border-border">
          <div className="absolute inset-0">
            <img 
              src="/images/product-durafence.png" 
              alt="Steelpower USA Products" 
              className="w-full h-full object-cover object-center" 
            />
            <div className="absolute inset-0 bg-primary/90 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/95" />
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold uppercase tracking-tighter text-white mb-6 drop-shadow-md">
              Product <span className="text-secondary">Catalog</span>
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mb-10 font-medium drop-shadow">
              Browse our comprehensive selection of architectural aluminum products. Add items to your quote to calculate material requirements based on your project measurements.
            </p>
            
            {/* Search Bar */}
            <div className="w-full max-w-2xl relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="h-6 w-6 text-muted-foreground" />
              </div>
              <Input 
                type="text"
                placeholder="Search products by name or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-16 pl-14 pr-4 rounded-xl border-2 border-border/50 bg-background/95 backdrop-blur-md text-lg shadow-xl focus-visible:ring-secondary focus-visible:border-secondary transition-all"
              />
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 pb-24">
          <div className="max-w-7xl mx-auto">
            {filteredProducts ? (
              /* Search Results View */
              <section className="scroll-mt-28">
                <div className="flex items-center gap-4 mb-8 border-b border-border pb-4">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground uppercase tracking-wider">
                    Search Results
                  </h2>
                  <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm font-bold">
                    {filteredProducts.length} found
                  </span>
                </div>
                
                {filteredProducts.length > 0 ? (
                  <ProductGrid products={filteredProducts} onAddToQuote={addToQuote} />
                ) : (
                  <div className="text-center py-20 bg-muted/30 rounded-xl border border-border">
                    <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <h3 className="text-xl font-bold uppercase text-foreground mb-2">No products found</h3>
                    <p className="text-muted-foreground">We couldn't find any products matching "{searchQuery}"</p>
                  </div>
                )}
              </section>
            ) : (
              /* Default Category Grid View */
              <div className="space-y-8">
                <div className="flex flex-col items-center text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground uppercase tracking-wider mb-4">
                    Explore Categories
                  </h2>
                  <div className="h-1 w-24 bg-secondary" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {categories.map(cat => (
                    <Link key={cat.id} href={`/category/${cat.id}`}>
                      <div className="relative h-80 w-full overflow-hidden rounded-xl shadow-lg border border-border group cursor-pointer block">
                        <div className="absolute inset-0">
                          <img 
                            src={cat.image} 
                            alt={cat.name} 
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent" />
                        </div>
                        <div className="absolute inset-0 flex flex-col justify-end p-8">
                          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white uppercase tracking-wider mb-2 drop-shadow-md group-hover:text-secondary transition-colors">
                            {cat.name}
                          </h2>
                          <p className="text-white/90 text-base font-medium drop-shadow mb-6 line-clamp-2">
                            {cat.description}
                          </p>
                          <div className="flex items-center text-secondary font-bold uppercase tracking-wider text-sm">
                            Explore Products <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
      
      {/* Slide-out Quote Calculator */}
      <QuoteCalculator 
        items={quoteItems} 
        onUpdateQuantity={updateQuantity} 
        onRemoveItem={removeItem} 
        isOpen={isQuoteOpen}
        onOpenChange={setIsQuoteOpen}
      />
    </div>
  );
}