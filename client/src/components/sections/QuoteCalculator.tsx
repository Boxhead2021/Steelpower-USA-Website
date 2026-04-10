import { QuoteItem } from "@/pages/Home";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Calculator, ArrowRight, FileText, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface QuoteCalculatorProps {
  items: QuoteItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuoteCalculator({ items, onUpdateQuantity, onRemoveItem, isOpen, onOpenChange }: QuoteCalculatorProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const estimatedTotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleRequestQuote = () => {
    if (items.length === 0) return;
    
    setIsSubmitting(true);
    
    // Simulate API call for formal quote request
    setTimeout(() => {
      setIsSubmitting(false);
      onOpenChange(false);
      
      // Clear items after successful submission (in a real app this would clear the context state)
      // For this mockup, we'll just show the success toast
      toast({
        title: "Quote Request Sent Successfully!",
        description: "A Steelpower USA representative will contact you within 24 hours with your formal pricing.",
        duration: 5000,
        className: "bg-green-50 border-green-200",
      });
    }, 1500);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md p-0 flex flex-col bg-background border-l-2 border-primary">
        <SheetHeader className="bg-primary text-primary-foreground p-6">
          <div className="flex items-center gap-3">
            <Calculator className="w-6 h-6 text-secondary" />
            <SheetTitle className="font-heading font-bold text-2xl uppercase tracking-wider text-white m-0">
              Quote Builder
            </SheetTitle>
          </div>
        </SheetHeader>

        <div className="flex-grow overflow-y-auto bg-muted/10">
          {items.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground flex flex-col items-center h-full justify-center">
              <FileText className="w-16 h-16 mb-6 opacity-20" />
              <p className="text-lg font-medium">Your quote is empty.</p>
              <p className="text-sm mt-2 max-w-[250px]">Add products from the catalog to calculate measurements and request pricing.</p>
            </div>
          ) : (
            <div className="p-6 space-y-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex flex-col gap-3 p-4 bg-card rounded-lg border border-border shadow-sm">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-sm uppercase leading-tight pr-4">{item.product.name}</span>
                    <button onClick={() => onRemoveItem(item.product.id)} className="text-muted-foreground hover:text-destructive transition-colors shrink-0">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <Input 
                      type="number" 
                      min="1"
                      value={item.quantity}
                      onChange={(e) => onUpdateQuantity(item.product.id, Number(e.target.value))}
                      className="h-10 w-24 font-medium"
                    />
                    <span className="text-sm text-muted-foreground uppercase font-medium bg-muted px-2 py-1 rounded">{item.product.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 bg-card border-t border-border shadow-[0_-4px_15px_-3px_rgba(0,0,0,0.1)] z-10">
            <div className="flex justify-between items-end mb-3">
              <span className="text-sm font-bold uppercase text-muted-foreground tracking-wider">Est. Material Cost</span>
              <span className="font-heading font-bold text-3xl text-primary leading-none">${estimatedTotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-6 bg-muted p-2 rounded">
              * Estimate only. Final pricing depends on project specifics, fabrication, and volume.
            </p>
            <Button 
              className="w-full font-bold uppercase tracking-wider gap-2 group h-14 text-base" 
              size="lg"
              onClick={handleRequestQuote}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>Processing...</>
              ) : (
                <>
                  Request Formal Quote
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}