import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CatalogGrid } from "@/components/sections/CatalogGrid";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { useState } from "react";
import { Product } from "@/data/products";

export interface QuoteItem {
  product: Product;
  quantity: number;
}

export default function Home() {
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);

  const addToQuote = (product: Product, quantity: number) => {
    setQuoteItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { product, quantity }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setQuoteItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const removeItem = (productId: string) => {
    setQuoteItems(prev => prev.filter(item => item.product.id !== productId));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      <Navbar quoteItemCount={quoteItems.reduce((acc, curr) => acc + curr.quantity, 0)} />
      <main className="flex-grow pt-10">
        <div className="container mx-auto px-4 md:px-6 mb-12">
          <h1 className="text-4xl md:text-6xl font-heading font-bold uppercase tracking-tighter text-foreground mb-4">
            Product <span className="text-secondary">Catalog</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Browse our comprehensive selection of architectural aluminum products. Add items to your quote to calculate material requirements based on your project measurements.
          </p>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 flex flex-col lg:flex-row gap-8 pb-24">
          <div className="lg:w-3/4">
            <CatalogGrid onAddToQuote={addToQuote} />
          </div>
          <div className="lg:w-1/4">
            <div className="sticky top-24">
              <QuoteCalculator 
                items={quoteItems} 
                onUpdateQuantity={updateQuantity} 
                onRemoveItem={removeItem} 
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}