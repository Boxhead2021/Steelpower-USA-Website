import { QuoteItem } from "@/pages/Home";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Calculator, ArrowRight, FileText } from "lucide-react";

interface QuoteCalculatorProps {
  items: QuoteItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
}

export function QuoteCalculator({ items, onUpdateQuantity, onRemoveItem }: QuoteCalculatorProps) {
  const estimatedTotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <Card className="border-2 border-primary shadow-xl bg-card">
      <CardHeader className="bg-primary text-primary-foreground p-4">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-secondary" />
          <h2 className="font-heading font-bold text-xl uppercase tracking-wider">Quote Builder</h2>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {items.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground flex flex-col items-center">
            <FileText className="w-12 h-12 mb-4 opacity-20" />
            <p>Your quote is empty.</p>
            <p className="text-sm mt-2">Add products to calculate measurements and request pricing.</p>
          </div>
        ) : (
          <div className="max-h-[50vh] overflow-y-auto p-4 space-y-4">
            {items.map((item) => (
              <div key={item.product.id} className="flex flex-col gap-2 p-3 bg-muted/50 rounded-lg border border-border/50">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-sm uppercase leading-tight pr-4">{item.product.name}</span>
                  <button onClick={() => onRemoveItem(item.product.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Input 
                    type="number" 
                    min="1"
                    value={item.quantity}
                    onChange={(e) => onUpdateQuantity(item.product.id, Number(e.target.value))}
                    className="h-8 w-20 text-sm bg-background"
                  />
                  <span className="text-xs text-muted-foreground uppercase">{item.product.unit}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
      
      {items.length > 0 && (
        <>
          <div className="h-px bg-border w-full" />
          <div className="p-4 bg-muted/30">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium uppercase text-muted-foreground">Est. Material Cost:</span>
              <span className="font-heading font-bold text-xl">${estimatedTotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              * Estimate only. Final pricing depends on project specifics, fabrication, and volume.
            </p>
            <Button className="w-full font-bold uppercase tracking-wider gap-2 group" size="lg">
              Request Formal Quote
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}