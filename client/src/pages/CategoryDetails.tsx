import { Link, useParams } from "wouter";
import { categories, products } from "@/data/products";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { useQuote } from "@/context/QuoteContext";
import { ArrowLeft, ChevronRight } from "lucide-react";
import NotFound from "./not-found";

export default function CategoryDetails() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const { quoteItems, isQuoteOpen, setIsQuoteOpen, updateQuantity, removeItem, addToQuote } = useQuote();

  const category = categories.find(c => c.id === id);

  if (!category) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      <Navbar 
        quoteItemCount={quoteItems.reduce((acc, curr) => acc + curr.quantity, 0)} 
        onQuoteClick={() => setIsQuoteOpen(true)}
      />
      
      <main className="flex-grow pb-24">
        {/* Breadcrumbs */}
        <div className="bg-muted/30 border-b border-border py-4">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
                <ArrowLeft className="w-4 h-4 mr-1" /> Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-primary">{category.name}</span>
            </div>
          </div>
        </div>

        {/* Category Banner */}
        <div className="relative h-64 md:h-80 w-full mb-12 overflow-hidden bg-primary group">
          <div className="absolute inset-0">
            <img 
              src={category.image} 
              alt={category.name} 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-60 mix-blend-overlay" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 container mx-auto">
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground uppercase tracking-wider mb-4 drop-shadow-md">
              {category.name}
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl font-medium drop-shadow">
              {category.description}
            </p>
            <div className="mt-8">
              <div className="h-1.5 w-24 bg-secondary rounded-full" />
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6">
          <ProductGrid categoryId={category.id} onAddToQuote={addToQuote} />
        </div>
      </main>
      
      <Footer />
      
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