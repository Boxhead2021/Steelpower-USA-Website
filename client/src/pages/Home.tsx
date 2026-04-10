import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { useState, useMemo } from "react";
import { categories, products, Product } from "@/data/products";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight, Truck, MapPin, Factory, ShieldCheck } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { useLocation, Link } from "wouter";

export default function Home() {
  const { quoteItems, isQuoteOpen, setIsQuoteOpen, updateQuantity, removeItem, addToQuote } = useQuote();
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  // Get two featured products from each category
  const featuredProducts = useMemo(() => {
    const featured: Product[] = [];
    categories.forEach(cat => {
      const catProducts = products.filter(p => p.categoryId === cat.id);
      if (catProducts.length > 0) featured.push(catProducts[0]);
      if (catProducts.length > 1) featured.push(catProducts[1]);
    });
    return featured;
  }, []);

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
              /* Default Home View */
              <div className="space-y-24">
                
                {/* Manufacturer & Delivery Info Section */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-muted/30 rounded-2xl p-8 md:p-12 border border-border/50 shadow-sm">
                  <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-3 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-2">
                      <Factory className="w-4 h-4" /> Direct from Manufacturer
                    </div>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground uppercase tracking-tight">
                      South Florida's Premier Steel & Aluminum Fabricator
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      At Steelpower USA, we control the entire manufacturing process to guarantee exceptional quality, precise tolerances, and competitive pricing for distributors and contractors. 
                    </p>
                    <ul className="space-y-4 pt-2">
                      <li className="flex items-start gap-3">
                        <ShieldCheck className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-foreground uppercase tracking-wider text-sm">Premium Materials</strong>
                          <span className="text-muted-foreground text-sm">Architectural grade aluminum built to withstand Florida's harsh climate.</span>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <MapPin className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-foreground uppercase tracking-wider text-sm">Local Manufacturing</strong>
                          <span className="text-muted-foreground text-sm">Proudly fabricated in South Florida for faster turnaround times.</span>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <Truck className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-foreground uppercase tracking-wider text-sm">South Florida Delivery</strong>
                          <span className="text-muted-foreground text-sm">We deliver directly to your job site or warehouse across the entire South Florida region.</span>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div className="relative h-[400px] rounded-xl overflow-hidden shadow-lg border border-border group">
                    <img 
                      src="/images/product-durafence.png" 
                      alt="Manufacturing Facility" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-8">
                      <div className="bg-background/95 backdrop-blur shadow-lg rounded-lg p-6 max-w-sm border-l-4 border-secondary">
                        <h3 className="font-heading font-bold text-xl uppercase mb-2">Fast Fulfillment</h3>
                        <p className="text-sm text-muted-foreground">Skip the middleman. Order direct from our South Florida facility for priority production and delivery.</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Featured Products Section */}
                <section>
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground uppercase tracking-wider mb-2">
                        Featured Products
                      </h2>
                      <p className="text-muted-foreground text-lg">Top-rated selections across our product lines</p>
                    </div>
                    <div className="h-1 w-24 md:w-32 bg-secondary rounded-full" />
                  </div>
                  <ProductGrid products={featuredProducts} onAddToQuote={addToQuote} />
                </section>

                {/* Category Grid Section */}
                <section>
                  <div className="flex flex-col items-center text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground uppercase tracking-wider mb-4">
                      Explore All Categories
                    </h2>
                    <div className="h-1 w-24 bg-secondary rounded-full" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {categories.map(cat => (
                      <Link 
                        key={cat.id} 
                        href={`/category/${cat.id}`}
                        className="relative h-80 w-full overflow-hidden rounded-xl shadow-lg border border-border group cursor-pointer block"
                      >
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
                      </Link>
                    ))}
                  </div>
                </section>
                
                {/* Delivery Promo Banner */}
                <section className="relative rounded-2xl overflow-hidden bg-primary py-16 px-8 text-center shadow-xl">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
                  <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
                    <Truck className="w-16 h-16 text-secondary mb-6" />
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-white uppercase tracking-tight mb-4">
                      We Deliver Across South Florida
                    </h2>
                    <p className="text-xl text-white/80 font-medium mb-8">
                      From Miami-Dade to Palm Beach and Broward counties. Fast, reliable delivery directly to your job site or facility.
                    </p>
                    <a 
                      href="#contact"
                      className="bg-secondary text-primary font-bold uppercase tracking-wider px-8 py-4 rounded-lg hover:bg-white hover:text-primary transition-all shadow-md"
                    >
                      Request a Delivery Quote
                    </a>
                  </div>
                </section>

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