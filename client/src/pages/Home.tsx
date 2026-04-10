import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { useState } from "react";
import { Product, categories } from "@/data/products";

export interface QuoteItem {
  product: Product;
  quantity: number;
}

export default function Home() {
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const addToQuote = (product: Product, quantity: number) => {
    setQuoteItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { product, quantity }];
    });
    // Automatically open the quote builder when an item is added
    setIsQuoteOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setQuoteItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const removeItem = (productId: string) => {
    setQuoteItems(prev => prev.filter(item => item.product.id !== productId));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      <Navbar 
        quoteItemCount={quoteItems.reduce((acc, curr) => acc + curr.quantity, 0)} 
        onQuoteClick={() => setIsQuoteOpen(true)}
      />
      <main className="flex-grow">
        {/* Main Hero Header */}
        <div className="bg-primary py-12 md:py-16 mb-8 md:mb-16">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-4xl md:text-6xl font-heading font-bold uppercase tracking-tighter text-white mb-4">
              Product <span className="text-secondary">Catalog</span>
            </h1>
            <p className="text-xl text-white/80 max-w-3xl">
              Browse our comprehensive selection of architectural aluminum products. Add items to your quote to calculate material requirements based on your project measurements.
            </p>
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 pb-24">
          <div className="space-y-16 md:space-y-24 max-w-7xl mx-auto">
            {categories.map(cat => (
              <section key={cat.id} id={`category-${cat.id}`} className="scroll-mt-28">
                {/* Category Banner */}
                <div className="relative h-64 md:h-80 w-full mb-8 overflow-hidden rounded-xl shadow-lg border border-border group">
                  <div className="absolute inset-0">
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40" />
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-white uppercase tracking-wider mb-4 drop-shadow-md">
                      {cat.name}
                    </h2>
                    <p className="text-white/90 text-lg max-w-2xl font-medium drop-shadow">
                      {cat.description}
                    </p>
                    <div className="mt-8">
                      <div className="h-1.5 w-24 bg-secondary rounded-full" />
                    </div>
                  </div>
                </div>
                
                {/* Product Grid */}
                <ProductGrid categoryId={cat.id} onAddToQuote={addToQuote} />
              </section>
            ))}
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