import React, { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/data/products";

export interface QuoteItem {
  product: Product;
  quantity: number;
}

interface QuoteContextType {
  quoteItems: QuoteItem[];
  isQuoteOpen: boolean;
  setIsQuoteOpen: (isOpen: boolean) => void;
  addToQuote: (product: Product, quantity: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function QuoteProvider({ children }: { children: ReactNode }) {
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
    setIsQuoteOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setQuoteItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const removeItem = (productId: string) => {
    setQuoteItems(prev => prev.filter(item => item.product.id !== productId));
  };

  return (
    <QuoteContext.Provider value={{ quoteItems, isQuoteOpen, setIsQuoteOpen, addToQuote, updateQuantity, removeItem }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (context === undefined) {
    throw new Error("useQuote must be used within a QuoteProvider");
  }
  return context;
}
