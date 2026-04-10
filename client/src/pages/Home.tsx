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

  // Get exactly 8 featured products to perfectly fill a 4-column grid (2 rows)
  const featuredProducts = useMemo(() => {
    // We can just pick the first 8 products, or select specific ones
    return products.slice(0, 8);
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
                <section className="bg-muted/10 py-16 px-4 md:px-8 rounded-3xl border border-border shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 max-w-7xl mx-auto">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground uppercase tracking-wider mb-2">
                        Featured Products
                      </h2>
                      <p className="text-muted-foreground text-lg">Top-rated selections across our product lines</p>
                    </div>
                    <div className="h-1 w-24 md:w-32 bg-secondary rounded-full" />
                  </div>
                  <div className="max-w-7xl mx-auto">
                    <ProductGrid products={featuredProducts} onAddToQuote={addToQuote} />
                  </div>
                </section>

                {/* Category Grid Section */}
                <section className="py-8 max-w-7xl mx-auto w-full">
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

                {/* Map Location & Service Area Section */}
                <section className="bg-primary text-primary-foreground rounded-2xl overflow-hidden shadow-xl border border-border/20">
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                      <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6 w-fit">
                        <MapPin className="w-4 h-4" /> Service Area
                      </div>
                      <h2 className="text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight mb-4">
                        Headquartered in Miami, Serving All of South Florida
                      </h2>
                      <p className="text-lg text-white/80 leading-relaxed mb-8">
                        Our state-of-the-art manufacturing facility is strategically located to provide rapid fulfillment to construction sites and distributor warehouses across the tri-county area.
                      </p>
                      
                      <div className="space-y-6 mb-8">
                        <div className="flex items-start gap-4">
                          <div className="bg-white/10 p-3 rounded-lg shrink-0">
                            <MapPin className="w-6 h-6 text-secondary" />
                          </div>
                          <div>
                            <h4 className="font-bold text-lg uppercase tracking-wider">Manufacturing Facility</h4>
                            <p className="text-white/70">1234 Steelpower Way<br/>Miami, FL 33142</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <div className="bg-white/10 p-3 rounded-lg shrink-0">
                            <Truck className="w-6 h-6 text-secondary" />
                          </div>
                          <div>
                            <h4 className="font-bold text-lg uppercase tracking-wider">Daily Delivery Routes</h4>
                            <p className="text-white/70">Miami-Dade • Broward • Palm Beach</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Map Visual Representation */}
                    <div className="bg-muted relative min-h-[400px] lg:min-h-full w-full overflow-hidden border-t lg:border-t-0 lg:border-l border-white/10">
                      <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10" />
                      {/* Stylized Map Background */}
                      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale" />
                      
                      {/* Map Pins */}
                      <div className="absolute z-20 inset-0 flex items-center justify-center">
                        <div className="relative w-full max-w-sm aspect-square">
                          {/* Miami HQ */}
                          <div className="absolute bottom-[20%] left-[30%] flex flex-col items-center animate-pulse">
                            <div className="bg-secondary text-primary font-bold text-xs uppercase px-2 py-1 rounded shadow-lg mb-1 whitespace-nowrap">HQ Facility</div>
                            <MapPin className="w-10 h-10 text-secondary fill-secondary/20" />
                            <div className="w-4 h-1 bg-black/50 blur-sm rounded-full mt-1" />
                          </div>
                          {/* Delivery Nodes */}
                          <MapPin className="absolute top-[40%] left-[45%] w-6 h-6 text-white drop-shadow-lg" />
                          <MapPin className="absolute top-[20%] right-[30%] w-6 h-6 text-white drop-shadow-lg" />
                          <MapPin className="absolute bottom-[40%] right-[40%] w-6 h-6 text-white drop-shadow-lg" />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Reviews Carousel Section */}
                <section className="py-12 relative">
                  <div className="absolute inset-0 bg-secondary/5 rounded-3xl -skew-y-2 transform origin-bottom-left" />
                  <div className="relative z-10">
                    <div className="flex flex-col items-center text-center mb-12">
                      <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-2">
                        Client Success
                      </div>
                      <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground uppercase tracking-wider mb-4">
                        Trusted by Local Contractors
                      </h2>
                      <div className="h-1 w-24 bg-secondary rounded-full mb-6" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-0">
                      {/* Review 1 */}
                      <div className="bg-background rounded-xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow relative">
                        <div className="text-secondary text-4xl font-heading absolute top-6 right-6 opacity-30">"</div>
                        <div className="flex gap-1 text-secondary mb-4">
                          {[1,2,3,4,5].map(star => <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                        </div>
                        <p className="text-muted-foreground italic mb-6 min-h-[100px]">
                          "Steelpower's Durafence extrusions are perfectly straight and the powder coating is flawless. Their delivery times have kept my residential projects running ahead of schedule."
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl uppercase">MR</div>
                          <div>
                            <h4 className="font-bold text-foreground">Mark Ramirez</h4>
                            <p className="text-sm text-muted-foreground">Premier Fencing & Gates</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Review 2 */}
                      <div className="bg-background rounded-xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow relative">
                        <div className="text-secondary text-4xl font-heading absolute top-6 right-6 opacity-30">"</div>
                        <div className="flex gap-1 text-secondary mb-4">
                          {[1,2,3,4,5].map(star => <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                        </div>
                        <p className="text-muted-foreground italic mb-6 min-h-[100px]">
                          "The precision of their metal roofing panels makes installation a breeze. The quote calculator on their site is incredibly accurate for estimating our material needs."
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl uppercase">DT</div>
                          <div>
                            <h4 className="font-bold text-foreground">David Thompson</h4>
                            <p className="text-sm text-muted-foreground">Coastal Roofing Solutions</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Review 3 */}
                      <div className="bg-background rounded-xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow relative">
                        <div className="text-secondary text-4xl font-heading absolute top-6 right-6 opacity-30">"</div>
                        <div className="flex gap-1 text-secondary mb-4">
                          {[1,2,3,4,5].map(star => <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                        </div>
                        <p className="text-muted-foreground italic mb-6 min-h-[100px]">
                          "We've shifted all our aluminum extrusion sourcing to Steelpower USA. The quality matches national brands but with local support and zero freight delays."
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl uppercase">SJ</div>
                          <div>
                            <h4 className="font-bold text-foreground">Sarah Jenkins</h4>
                            <p className="text-sm text-muted-foreground">Architectural Metals Inc.</p>
                          </div>
                        </div>
                      </div>
                    </div>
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