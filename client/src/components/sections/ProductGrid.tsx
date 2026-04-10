import { useState } from "react";
import { products as allProducts, Product, categories } from "@/data/products";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Ruler, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ProductGridProps {
  categoryId?: string;
  products?: Product[];
  onAddToQuote: (product: Product, quantity: number) => void;
}

export function ProductGrid({ categoryId, products: providedProducts, onAddToQuote }: ProductGridProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalQuantity, setModalQuantity] = useState<string>("1");

  // Use provided products (for search results) or filter by category
  const displayProducts = providedProducts || allProducts.filter(p => p.categoryId === categoryId);

  const handleQuantityChange = (id: string, val: string) => {
    const num = parseFloat(val);
    setQuantities(prev => ({ ...prev, [id]: isNaN(num) ? 0 : num }));
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setModalQuantity(quantities[product.id]?.toString() || "1");
  };

  const handleModalAddToQuote = () => {
    if (selectedProduct && modalQuantity && Number(modalQuantity) > 0) {
      onAddToQuote(selectedProduct, Number(modalQuantity));
      setQuantities(prev => ({ ...prev, [selectedProduct.id]: 0 }));
      setSelectedProduct(null);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayProducts.map(product => {
          const qty = quantities[product.id] || "";
          return (
            <Card key={product.id} className="overflow-hidden border border-border/50 hover:border-primary/30 shadow-sm hover:shadow-md transition-all flex flex-col group cursor-pointer" onClick={() => handleProductClick(product)}>
              <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 bg-background/90 text-foreground text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full transition-opacity backdrop-blur-sm shadow-lg transform translate-y-4 group-hover:translate-y-0 duration-300">
                    View Details
                  </div>
                </div>
              </div>
              <CardHeader className="p-4 pb-2">
                <h3 className="font-heading font-bold text-lg uppercase tracking-tight line-clamp-2 leading-tight group-hover:text-secondary transition-colors">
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
              <CardFooter className="p-4 pt-0 bg-muted/10 border-t border-border/30 mt-auto flex flex-col gap-3" onClick={(e) => e.stopPropagation()}>
                <div className="w-full pt-3 flex items-center gap-2">
                  <div className="flex-1 relative">
                    <Input 
                      type="number" 
                      min="0"
                      step="1"
                      placeholder="Qty" 
                      value={qty}
                      onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                      className="pr-12 bg-background border-border/50 h-9 text-sm focus-visible:ring-secondary"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-muted-foreground uppercase pointer-events-none">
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
                    className="shrink-0 uppercase font-bold h-9 w-9 p-0 hover:bg-secondary hover:text-secondary-foreground"
                    variant="default"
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

      {/* Product Details Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={(open) => !open && setSelectedProduct(null)}>
        <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden border-2 border-primary/20">
          {selectedProduct && (
            <div className="flex flex-col sm:flex-row h-full max-h-[90vh]">
              {/* Image Section */}
              <div className="w-full sm:w-2/5 bg-muted relative min-h-[250px] sm:min-h-0">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-background/90 text-xs font-bold uppercase px-2.5 py-1 rounded shadow-sm backdrop-blur-sm">
                  {categories.find(c => c.id === selectedProduct.categoryId)?.name}
                </div>
              </div>
              
              {/* Details Section */}
              <div className="w-full sm:w-3/5 p-6 md:p-8 flex flex-col overflow-y-auto">
                <DialogHeader className="text-left mb-6">
                  <DialogTitle className="font-heading font-bold text-2xl md:text-3xl uppercase tracking-tight text-foreground leading-tight">
                    {selectedProduct.name}
                  </DialogTitle>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-2 py-1 rounded">
                      ID: {selectedProduct.id.toUpperCase()}
                    </span>
                    <span className="flex items-center text-sm font-medium text-secondary">
                      <Ruler className="w-4 h-4 mr-1.5" />
                      Priced per {selectedProduct.unit}
                    </span>
                  </div>
                </DialogHeader>

                <div className="mb-8">
                  <h4 className="text-sm font-bold uppercase text-muted-foreground mb-2">Product Description</h4>
                  <DialogDescription className="text-base text-foreground/90 leading-relaxed">
                    {selectedProduct.description}
                  </DialogDescription>
                </div>

                <div className="mt-auto bg-muted/30 p-5 rounded-lg border border-border">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Estimated Base Price</span>
                      <span className="text-2xl font-heading font-bold text-primary">
                        ${selectedProduct.price.toFixed(2)} <span className="text-sm text-muted-foreground">/ {selectedProduct.unit}</span>
                      </span>
                    </div>
                    
                    <div className="h-px bg-border/60 w-full" />
                    
                    <div className="flex items-end gap-3">
                      <div className="flex-1">
                        <label className="text-xs font-bold uppercase text-muted-foreground mb-1.5 block">
                          Quantity Required
                        </label>
                        <div className="relative">
                          <Input 
                            type="number" 
                            min="1"
                            step="1"
                            value={modalQuantity}
                            onChange={(e) => setModalQuantity(e.target.value)}
                            className="h-12 text-lg font-medium pr-16 focus-visible:ring-secondary focus-visible:border-secondary border-primary/20"
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground uppercase pointer-events-none">
                            {selectedProduct.unit === 'linear ft' ? 'FT' : selectedProduct.unit === 'sq ft' ? 'SQFT' : 'PCS'}
                          </span>
                        </div>
                      </div>
                      <Button 
                        size="lg" 
                        className="h-12 font-bold uppercase tracking-wider gap-2 shadow-md hover:shadow-lg transition-all"
                        onClick={handleModalAddToQuote}
                        disabled={!modalQuantity || Number(modalQuantity) <= 0}
                      >
                        <FileText className="w-4 h-4" /> Add to Quote
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}