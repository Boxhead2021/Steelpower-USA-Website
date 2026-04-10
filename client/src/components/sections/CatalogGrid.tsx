import { useState } from "react";
import { categories, products, Product } from "@/data/products";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Ruler } from "lucide-react";

export function CatalogGrid({ onAddToQuote }: { onAddToQuote: (product: Product, quantity: number) => void }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const filteredProducts = activeCategory === "all" 
    ? products 
    : products.filter(p => p.categoryId === activeCategory);

  const handleQuantityChange = (id: string, val: string) => {
    const num = parseFloat(val);
    setQuantities(prev => ({ ...prev, [id]: isNaN(num) ? 0 : num }));
  };

  return (
    <div className="space-y-8">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <Button 
          variant={activeCategory === "all" ? "default" : "outline"}
          onClick={() => setActiveCategory("all")}
          className="uppercase font-bold tracking-wide"
        >
          All Products
        </Button>
        {categories.map(cat => (
          <Button 
            key={cat.id}
            variant={activeCategory === cat.id ? "default" : "outline"}
            onClick={() => setActiveCategory(cat.id)}
            className="uppercase font-bold tracking-wide"
          >
            {cat.name}
          </Button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.map(product => {
          const qty = quantities[product.id] || "";
          return (
            <Card key={product.id} className="overflow-hidden border border-border/50 hover:border-secondary/50 transition-colors flex flex-col group">
              <div className="aspect-video overflow-hidden bg-muted relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 bg-background/90 backdrop-blur-sm px-2 py-1 text-xs font-bold uppercase rounded border border-border text-foreground">
                  {categories.find(c => c.id === product.categoryId)?.name}
                </div>
              </div>
              <CardHeader className="p-4 pb-2">
                <h3 className="font-heading font-bold text-xl uppercase tracking-tight line-clamp-2">
                  {product.name}
                </h3>
              </CardHeader>
              <CardContent className="p-4 pt-0 flex-grow">
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center text-sm font-medium text-secondary bg-secondary/10 px-3 py-1.5 rounded-sm inline-flex">
                  <Ruler className="w-4 h-4 mr-2" />
                  Priced per {product.unit}
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex flex-col gap-3">
                <div className="flex items-center gap-2 w-full">
                  <div className="flex-1 relative">
                    <Input 
                      type="number" 
                      min="0"
                      step="1"
                      placeholder={`Qty (${product.unit})`} 
                      value={qty}
                      onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                      className="pr-12 bg-background border-border/50"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground uppercase">
                      {product.unit === 'linear ft' ? 'ft' : product.unit === 'sq ft' ? 'sqft' : 'pcs'}
                    </span>
                  </div>
                  <Button 
                    onClick={() => {
                      if (qty && Number(qty) > 0) {
                        onAddToQuote(product, Number(qty));
                        setQuantities(prev => ({ ...prev, [product.id]: 0 }));
                      }
                    }}
                    className="shrink-0 uppercase font-bold"
                    variant="secondary"
                    disabled={!qty || Number(qty) <= 0}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}