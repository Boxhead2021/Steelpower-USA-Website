import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { useState, useMemo } from "react";
import { categories, products } from "@/data/products";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, Menu, Package, FileText, Wrench, Calculator } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { Link } from "wouter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Home() {
  const { quoteItems, isQuoteOpen, setIsQuoteOpen, addToQuote, updateQuantity, removeItem } = useQuote();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Filter products based on search query and active category
  const displayedProducts = useMemo(() => {
    let result = products;
    
    if (activeCategory) {
      result = result.filter(p => p.categoryId === activeCategory);
    }
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query)
      );
    }
    
    return result;
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <Navbar 
        quoteItemCount={quoteItems.reduce((acc, curr) => acc + curr.quantity, 0)} 
        onQuoteClick={() => setIsQuoteOpen(true)}
      />
      
      <main className="flex-grow flex flex-col">
        {/* Search & Banner Bar */}
        <div className="bg-primary text-white py-4 px-4 sticky top-16 z-30 shadow-md">
          <div className="container mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2 font-bold whitespace-nowrap hidden lg:flex">
              <span className="bg-secondary text-primary px-2 py-1 rounded text-xs uppercase">Pro</span>
              Contractor Supply Portal
            </div>
            
            <div className="w-full md:max-w-2xl relative">
              <Input 
                type="text"
                placeholder="Search by product name, ID, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded bg-white text-gray-900 font-medium text-lg border-2 border-transparent focus-visible:ring-0 focus-visible:border-secondary transition-all shadow-inner"
              />
              <div className="absolute inset-y-0 left-0 w-12 flex items-center justify-center bg-gray-100 rounded-l border-r border-gray-200">
                <Search className="h-5 w-5 text-gray-500" />
              </div>
            </div>
            
            <div className="flex gap-4 w-full md:w-auto justify-between md:justify-end">
              <button 
                onClick={() => setIsQuoteOpen(true)}
                className="flex items-center gap-2 font-bold hover:text-secondary transition-colors"
              >
                <FileText className="h-5 w-5" /> Quick Quote
              </button>
            </div>
          </div>
        </div>

        {/* Hero Factory Banner */}
        {!searchQuery && !activeCategory && (
          <div className="w-full relative h-64 md:h-96 lg:h-[400px] overflow-hidden bg-gray-900 border-b border-gray-200">
            <div className="absolute inset-0">
              <img 
                src="/images/home-hero-banner.png" 
                alt="Steelpower USA Manufacturing Facilities for Metal Fence, Roof, and Pergolas" 
                className="w-full h-full object-cover object-center opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent" />
            </div>
            <div className="absolute inset-0 flex flex-col justify-end container mx-auto px-4 md:px-6 pb-10 md:pb-16 z-10">
              <div className="max-w-3xl">
                <span className="inline-block bg-secondary text-primary font-bold text-xs md:text-sm uppercase px-3 py-1.5 rounded mb-4 tracking-wider shadow-sm">
                  Direct Manufacturer
                </span>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white uppercase tracking-tight leading-tight drop-shadow-lg mb-4">
                  Miami's Premier Metal Fabricator
                </h1>
                <p className="text-gray-200 text-lg md:text-xl font-medium drop-shadow-md max-w-2xl">
                  We roll-form and extrude metal fence systems, standing seam roofing, and architectural pergolas locally for South Florida contractors.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="container mx-auto px-4 py-6 flex-grow flex flex-col lg:flex-row gap-6">
          {/* Left Sidebar - Categories (Desktop) */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden sticky top-40">
              <div className="bg-gray-100 p-4 border-b border-gray-200 flex items-center gap-2">
                <Menu className="h-5 w-5 text-primary" />
                <h2 className="font-bold text-gray-800 uppercase tracking-wider text-sm">Shop Departments</h2>
              </div>
              <nav className="flex flex-col">
                <button
                  onClick={() => setActiveCategory(null)}
                  className={`text-left px-4 py-3 text-sm font-medium hover:bg-gray-50 transition-colors border-l-4 ${!activeCategory ? 'border-secondary bg-gray-50 text-primary font-bold' : 'border-transparent text-gray-600'}`}
                >
                  All Products
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`text-left px-4 py-3 text-sm font-medium hover:bg-gray-50 transition-colors border-l-4 flex justify-between items-center ${activeCategory === cat.id ? 'border-secondary bg-gray-50 text-primary font-bold' : 'border-transparent text-gray-600'}`}
                  >
                    <span className="truncate pr-2">{cat.name}</span>
                    <ChevronRight className="h-4 w-4 text-gray-400 shrink-0" />
                  </button>
                ))}
              </nav>
            </div>
            
            {/* Quick Links */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mt-6 p-4">
              <h3 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wider">Contractor Tools</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="flex items-center gap-2 text-sm text-primary hover:text-secondary hover:underline py-1">
                    <Calculator className="h-4 w-4" /> Material Estimator
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-2 text-sm text-primary hover:text-secondary hover:underline py-1">
                    <Package className="h-4 w-4" /> Volume Discounts
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-2 text-sm text-primary hover:text-secondary hover:underline py-1">
                    <Wrench className="h-4 w-4" /> Installation Guides
                  </a>
                </li>
              </ul>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-grow flex flex-col">
            
            {/* Mobile Category Select */}
            <div className="lg:hidden mb-6 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveCategory(null)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold border ${!activeCategory ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-300'}`}
                >
                  All Products
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold border ${activeCategory === cat.id ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-300'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Top Categories Grid (Only show when not searching and no active category) */}
            {!searchQuery && !activeCategory && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-800">Featured Categories</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {categories.map(cat => (
                    <Link 
                      key={cat.id} 
                      href={`/category/${cat.id}`}
                      className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group flex flex-col h-full"
                    >
                      <div className="aspect-square p-4 bg-gray-50 flex items-center justify-center border-b border-gray-100">
                        <img 
                          src={cat.image} 
                          alt={cat.name} 
                          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform" 
                        />
                      </div>
                      <div className="p-3 text-center flex-grow flex flex-col justify-center">
                        <h3 className="font-bold text-gray-800 text-sm group-hover:text-primary transition-colors line-clamp-2">
                          {cat.name}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Product Grid Area */}
            <div className="bg-white p-4 md:p-6 rounded-lg border border-gray-200 shadow-sm flex-grow">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">
                  {searchQuery 
                    ? `Search Results for "${searchQuery}"` 
                    : activeCategory 
                      ? categories.find(c => c.id === activeCategory)?.name 
                      : "Recommended Products"
                  }
                </h2>
                <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded">
                  {displayedProducts.length} Results
                </span>
              </div>

              {displayedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                  {displayedProducts.map(product => (
                    <div key={product.id} className="group relative flex flex-col bg-white border border-gray-200 rounded-lg hover:border-primary hover:shadow-lg transition-all h-full overflow-hidden">
                      <Link href={`/product/${product.id}`} className="absolute inset-0 z-0" aria-label={`View ${product.name}`} />
                      
                      {/* Product Image */}
                      <div className="aspect-square w-full p-4 bg-white flex items-center justify-center">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                        />
                      </div>
                      
                      {/* Product Details */}
                      <div className="p-4 flex flex-col flex-grow border-t border-gray-100">
                        <div className="text-xs font-bold text-gray-500 mb-1 tracking-wide uppercase">
                          Item #{product.id.toUpperCase()}
                        </div>
                        <h3 className="font-bold text-gray-800 text-lg leading-tight mb-2 line-clamp-2 group-hover:text-primary transition-colors relative z-10">
                          <Link href={`/product/${product.id}`}>{product.name}</Link>
                        </h3>
                        <p className="text-sm text-gray-500 line-clamp-2 mb-4 mt-auto">
                          {product.description}
                        </p>
                        
                        <div className="flex items-end justify-between mt-auto pt-4 border-t border-gray-100 relative z-10">
                          <div>
                            <div className="text-xs text-gray-500 font-medium mb-1">Your Price</div>
                            <div className="font-bold text-2xl text-primary leading-none">
                              ${product.price.toFixed(2)}
                              <span className="text-sm text-gray-500 font-normal ml-1">/ {product.unit}</span>
                            </div>
                          </div>
                          
                          <button 
                            onClick={(e) => {
                              e.preventDefault();
                              addToQuote(product, 1);
                            }}
                            className="bg-primary hover:bg-primary/90 text-white p-3 rounded shadow hover:shadow-md transition-all active:scale-95"
                            aria-label="Add to Quote"
                          >
                            <FileText className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-800 mb-2">No products found</h3>
                  <p className="text-gray-500">Try adjusting your search or category filter</p>
                  <button 
                    onClick={() => { setSearchQuery(""); setActiveCategory(null); }}
                    className="mt-6 text-primary font-bold hover:underline"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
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