import { Link, useParams } from "wouter";
import { products, categories } from "@/data/products";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { useQuote } from "@/context/QuoteContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { ArrowLeft, Ruler, FileText, ChevronRight } from "lucide-react";
import NotFound from "./not-found";

export default function ProductDetails(props: { params?: { id?: string } }) {
  const hookParams = useParams<{ id: string }>();
  const id = props.params?.id || hookParams?.id;
  const { quoteItems, isQuoteOpen, setIsQuoteOpen, updateQuantity, removeItem, addToQuote } = useQuote();
  const [quantity, setQuantity] = useState<string>("1");

  const product = products.find(p => p.id === id);

  if (!product) {
    return <NotFound />;
  }

  const category = categories.find(c => c.id === product.categoryId);

  const handleAddToQuote = () => {
    if (quantity && Number(quantity) > 0) {
      addToQuote(product, Number(quantity));
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      <Navbar 
        quoteItemCount={quoteItems.reduce((acc, curr) => acc + curr.quantity, 0)} 
        onQuoteClick={() => setIsQuoteOpen(true)}
      />
      
      <main className="flex-grow pb-24">
        {/* Breadcrumbs & Navigation */}
        <div className="bg-muted/30 border-b border-border py-4">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Catalog
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href={`/category/${category?.id}`} className="hover:text-primary transition-colors">
                {category?.name}
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-primary truncate">{product.name}</span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 max-w-6xl mx-auto">
            {/* Product Image */}
            <div className="w-full lg:w-1/2">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted border border-border shadow-lg relative group">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-background/90 text-xs font-bold uppercase px-3 py-1.5 rounded shadow-sm backdrop-blur-sm">
                  {category?.name}
                </div>
              </div>
            </div>
            
            {/* Product Info */}
            <div className="w-full lg:w-1/2 flex flex-col">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-2 py-1 rounded">
                    ID: {product.id.toUpperCase()}
                  </span>
                  <span className="flex items-center text-sm font-medium text-secondary bg-secondary/10 px-3 py-1 rounded">
                    <Ruler className="w-4 h-4 mr-2" />
                    Priced per {product.unit}
                  </span>
                </div>
                
                <h1 className="font-heading font-bold text-4xl md:text-5xl uppercase tracking-tight text-foreground leading-tight mb-6">
                  {product.name}
                </h1>
                
                <div className="prose prose-lg text-muted-foreground">
                  <p>{product.description}</p>
                </div>
              </div>

              {/* Pricing & Action Area */}
              <div className="mt-auto bg-muted/20 p-8 rounded-xl border border-border shadow-sm">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between pb-6 border-b border-border/50">
                    <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Estimated Base Price</span>
                    <span className="text-4xl font-heading font-bold text-primary">
                      ${product.price.toFixed(2)} <span className="text-lg text-muted-foreground">/ {product.unit}</span>
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-end gap-4">
                    <div className="w-full sm:w-1/3">
                      <label className="text-xs font-bold uppercase text-muted-foreground mb-2 block">
                        Quantity Required
                      </label>
                      <div className="relative">
                        <Input 
                          type="number" 
                          min="1"
                          step="1"
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                          className="h-14 text-xl font-medium pr-16 focus-visible:ring-secondary focus-visible:border-secondary border-primary/20"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground uppercase pointer-events-none">
                          {product.unit === 'linear ft' ? 'FT' : product.unit === 'sq ft' ? 'SQFT' : 'PCS'}
                        </span>
                      </div>
                    </div>
                    <Button 
                      size="lg" 
                      className="w-full sm:w-2/3 h-14 text-lg font-bold uppercase tracking-wider gap-2 shadow-md hover:shadow-lg transition-all"
                      onClick={handleAddToQuote}
                      disabled={!quantity || Number(quantity) <= 0}
                    >
                      <FileText className="w-5 h-5" /> Add to Quote
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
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