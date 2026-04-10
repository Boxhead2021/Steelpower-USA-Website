import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { useState, useMemo } from "react";
import { Product, categories, products } from "@/data/products";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export interface QuoteItem {
  product: Product;
  quantity: number;
}

export default function Home() {
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const addToQuote = (product: Product, quantity: number) => {
    setQuoteItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { product, quantity }];
    });
    setIsQuoteOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setQuoteItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const removeItem = (productId: string) => {
    setQuoteItems(prev => prev.filter(item => item.product.id !== productId));
  };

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
          <div className="space-y-16 md:space-y-20 max-w-7xl mx-auto">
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
              /* Default Category View */
              categories.map(cat => (
                <section key={cat.id} id={`category-${cat.id}`} className="scroll-mt-28">
                  {/* Skinny Category Banner */}
                  <div className="flex items-center gap-6 mb-8 border-b-2 border-primary pb-4">
                    <h2 className="text-2xl md:text-4xl font-heading font-bold text-primary uppercase tracking-wider whitespace-nowrap">
                      {cat.name}
                    </h2>
                    <div className="h-0.5 w-full bg-border hidden sm:block opacity-50" />
                    <p className="text-muted-foreground text-sm font-medium hidden md:block whitespace-nowrap">
                      {cat.description}
                    </p>
                  </div>
                  
                  {/* Product Grid */}
                  <ProductGrid categoryId={cat.id} onAddToQuote={addToQuote} />
                </section>
              ))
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