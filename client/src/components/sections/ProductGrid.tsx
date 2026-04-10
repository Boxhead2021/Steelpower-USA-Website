import { useState } from "react";
import { products as allProducts, Product } from "@/data/products";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Ruler } from "lucide-react";

interface ProductGridProps {
  categoryId?: string;
  products?: Product[];
  onAddToQuote: (product: Product, quantity: number) => void;
}

export function ProductGrid({ categoryId, products: providedProducts, onAddToQuote }: ProductGridProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  // Use provided products (for search results) or filter by category
  const displayProducts = providedProducts || allProducts.filter(p => p.categoryId === categoryId);

  const handleQuantityChange = (id: string, val: string) => {
    const num = parseFloat(val);
    setQuantities(prev => ({ ...prev, [id]: isNaN(num) ? 0 : num }));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {displayProducts.map(product => {
        const qty = quantities[product.id] || "";
        return (
          <Card key={product.id} className="overflow-hidden border border-border/50 hover:border-primary/30 shadow-sm hover:shadow-md transition-all flex flex-col group">
            <div className="aspect-[4/3] overflow-hidden bg-muted relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <CardHeader className="p-4 pb-2">
              <h3 className="font-heading font-bold text-lg uppercase tracking-tight line-clamp-2 leading-tight">
                {product.name}
              </h3>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-grow flex flex-col">
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-grow">
                {product.description}
              </p>
              <div className="flex items-center text-xs font-medium text-secondary bg-secondary/10 px-2.5 py-1 rounded inline-flex self-start">
                <Ruler className="w-3 h-3 mr-1.5" />
                per {product.unit}
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 bg-muted/10 border-t border-border/30 mt-auto flex flex-col gap-3">
              <div className="w-full pt-3 flex items-center gap-2">
                <div className="flex-1 relative">
                  <Input 
                    type="number" 
                    min="0"
                    step="1"
                    placeholder="Qty" 
                    value={qty}
                    onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                    className="pr-12 bg-background border-border/50 h-9 text-sm"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-muted-foreground uppercase">
                    {product.unit === 'linear ft' ? 'FT' : product.unit === 'sq ft' ? 'SQFT' : 'PCS'}
                  </span>
                </div>
                <Button 
                  onClick={() => {
                    if (qty && Number(qty) > 0) {
                      onAddToQuote(product, Number(qty));
                      setQuantities(prev => ({ ...prev, [product.id]: 0 }));
                    }
                  }}
                  className="shrink-0 uppercase font-bold h-9 w-9 p-0"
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
  );
}