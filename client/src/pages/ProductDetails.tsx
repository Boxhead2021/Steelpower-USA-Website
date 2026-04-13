import { Link, useParams } from "wouter";
import { products, categories } from "@/data/products";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { useQuote } from "@/context/QuoteContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useMemo } from "react";
import { ArrowLeft, Ruler, FileText, ChevronRight, CheckCircle2, ShieldCheck, Truck, Package } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import NotFound from "./not-found";

export default function ProductDetails(props: { params?: { id?: string } }) {
  const hookParams = useParams<{ id: string }>();
  const id = props.params?.id || hookParams?.id;
  const { quoteItems, isQuoteOpen, setIsQuoteOpen, updateQuantity, removeItem, addToQuote } = useQuote();
  const [quantity, setQuantity] = useState<string>("1");

  const product = products.find(p => p.id === id);

  const recommendedProducts = useMemo(() => {
    if (!product) return [];
    // Get up to 4 other products from the same category
    return products
      .filter(p => p.categoryId === product.categoryId && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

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
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <Navbar 
        quoteItemCount={quoteItems.reduce((acc, curr) => acc + curr.quantity, 0)} 
        onQuoteClick={() => setIsQuoteOpen(true)}
      />
      
      {/* Search & Banner Bar (Consistent with Home) */}
      <div className="bg-primary text-white py-3 px-4 shadow-md sticky top-16 z-30">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold whitespace-nowrap">
            <span className="bg-secondary text-primary px-2 py-0.5 rounded text-xs uppercase">Pro</span>
            Contractor Supply Portal
          </div>
          <button 
            onClick={() => setIsQuoteOpen(true)}
            className="flex items-center gap-2 font-bold hover:text-secondary transition-colors text-sm"
          >
            <FileText className="h-4 w-4" /> Quick Quote
          </button>
        </div>
      </div>

      <main className="flex-grow pb-24">
        {/* Breadcrumbs */}
        <div className="bg-white border-b border-gray-200 py-3 mb-6 shadow-sm">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500 overflow-x-auto whitespace-nowrap">
              <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
                <ArrowLeft className="w-3 h-3 mr-1" /> Home
              </Link>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <Link href="/" className="hover:text-primary transition-colors">
                Catalog
              </Link>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <Link href={`/category/${category?.id}`} className="hover:text-primary transition-colors">
                {category?.name}
              </Link>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <span className="text-primary truncate font-black">{product.name}</span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-12">
            <div className="flex flex-col lg:flex-row">
              {/* Product Image Section */}
              <div className="w-full lg:w-1/2 p-8 border-b lg:border-b-0 lg:border-r border-gray-200 bg-gray-50 flex items-center justify-center">
                <div className="relative w-full max-w-md aspect-square bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-center group">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-green-100 text-green-800 text-xs font-bold uppercase px-2 py-1 rounded border border-green-200 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> In Stock
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Product Info Section */}
              <div className="w-full lg:w-1/2 p-8 flex flex-col">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-500 text-sm font-bold uppercase tracking-wider">
                      Item #{product.id.toUpperCase()}
                    </span>
                    <div className="flex gap-2">
                      <span className="flex items-center text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        <Truck className="w-3 h-3 mr-1" /> Delivery Available
                      </span>
                      <span className="flex items-center text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        <Package className="w-3 h-3 mr-1" /> Pickup Today
                      </span>
                    </div>
                  </div>
                  
                  <h1 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 leading-tight mb-4">
                    {product.name}
                  </h1>
                  
                  <div className="flex items-end gap-3 mb-6 pb-6 border-b border-gray-200">
                    <div className="text-4xl font-bold text-primary leading-none">
                      ${product.price.toFixed(2)}
                    </div>
                    <div className="text-gray-500 font-medium pb-1">
                      / {product.unit}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-lg mb-8">
                    {product.description}
                  </p>
                </div>

                {/* Purchase Action Area */}
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mt-auto">
                  <label className="text-sm font-bold uppercase text-gray-700 mb-2 flex justify-between">
                    <span>Order Quantity</span>
                    <span className="text-gray-500 font-normal">Measurement: {product.unit}</span>
                  </label>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="w-full sm:w-32 relative">
                      <Input 
                        type="number" 
                        min="1"
                        step="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="h-14 text-xl font-bold text-center border-gray-300 focus-visible:ring-secondary focus-visible:border-secondary shadow-inner"
                      />
                    </div>
                    <Button 
                      size="lg" 
                      className="w-full h-14 text-lg font-bold uppercase tracking-wider gap-2 shadow-md hover:shadow-lg transition-all flex-grow"
                      onClick={handleAddToQuote}
                      disabled={!quantity || Number(quantity) <= 0}
                    >
                      <FileText className="w-5 h-5" /> Add to Quote
                    </Button>
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-4 text-center">
                    Need volume pricing? Add to quote and a rep will apply contractor discounts.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Product Details Tabs */}
            <div className="border-t border-gray-200">
              <Tabs defaultValue="specifications" className="w-full">
                <div className="bg-gray-50 px-8 pt-4 border-b border-gray-200">
                  <TabsList className="bg-transparent h-auto p-0 flex gap-6">
                    <TabsTrigger 
                      value="specifications" 
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3 px-1 font-bold text-base uppercase tracking-wider text-gray-500 data-[state=active]:text-primary"
                    >
                      Specifications
                    </TabsTrigger>
                    <TabsTrigger 
                      value="features" 
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3 px-1 font-bold text-base uppercase tracking-wider text-gray-500 data-[state=active]:text-primary"
                    >
                      Key Features
                    </TabsTrigger>
                    <TabsTrigger 
                      value="installation" 
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none py-3 px-1 font-bold text-base uppercase tracking-wider text-gray-500 data-[state=active]:text-primary"
                    >
                      Installation
                    </TabsTrigger>
                  </TabsList>
                </div>
                
                <div className="p-8">
                  <TabsContent value="specifications" className="mt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-500 font-medium">Material</span>
                        <span className="font-bold text-gray-900">Architectural Grade Aluminum</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-500 font-medium">Finish</span>
                        <span className="font-bold text-gray-900">Powder Coated / Mill Finish</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-500 font-medium">Unit of Measure</span>
                        <span className="font-bold text-gray-900 capitalize">{product.unit}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-500 font-medium">Origin</span>
                        <span className="font-bold text-gray-900">Manufactured in USA</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-500 font-medium">Category</span>
                        <span className="font-bold text-gray-900">{category?.name}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-100">
                        <span className="text-gray-500 font-medium">Warranty</span>
                        <span className="font-bold text-gray-900">10-Year Limited</span>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="features" className="mt-0">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <li className="flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-gray-900 mb-1">Corrosion Resistant</strong>
                          <span className="text-gray-600 text-sm">Engineered to withstand harsh coastal environments and salt air.</span>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-gray-900 mb-1">High Strength-to-Weight Ratio</strong>
                          <span className="text-gray-600 text-sm">Provides exceptional durability while remaining easy to handle on site.</span>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-gray-900 mb-1">Precision Extruded</strong>
                          <span className="text-gray-600 text-sm">Strict manufacturing tolerances ensure perfect fit and straightness.</span>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-gray-900 mb-1">Low Maintenance</strong>
                          <span className="text-gray-600 text-sm">Requires no painting or sealing after installation.</span>
                        </div>
                      </li>
                    </ul>
                  </TabsContent>
                  
                  <TabsContent value="installation" className="mt-0">
                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-6 flex gap-4">
                      <FileText className="w-8 h-8 text-blue-500 shrink-0" />
                      <div>
                        <h4 className="font-bold text-blue-900 mb-2">Pro Installation Resources</h4>
                        <p className="text-blue-800 text-sm mb-4">
                          Looking for engineering specs, CAD drawings, or installation guides for your project submittals?
                        </p>
                        <Button variant="outline" className="bg-white border-blue-200 text-blue-700 hover:bg-blue-100">
                          Download Tech Specs (PDF)
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </div>

          {/* Recommended Products Section */}
          {recommendedProducts.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-300">
                <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-tight">Frequently Bought Together</h2>
                <Link href={`/category/${category?.id}`} className="text-primary font-bold text-sm hover:underline flex items-center">
                  View All {category?.name} <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {recommendedProducts.map(recProduct => (
                  <div key={recProduct.id} className="group relative flex flex-col bg-white border border-gray-200 rounded-lg hover:border-primary hover:shadow-lg transition-all h-full overflow-hidden">
                    <Link href={`/product/${recProduct.id}`} className="absolute inset-0 z-0" aria-label={`View ${recProduct.name}`} />
                    
                    <div className="aspect-square w-full p-4 bg-white flex items-center justify-center border-b border-gray-100">
                      <img 
                        src={recProduct.image} 
                        alt={recProduct.name} 
                        className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform"
                      />
                    </div>
                    
                    <div className="p-4 flex flex-col flex-grow">
                      <div className="text-xs font-bold text-gray-500 mb-1">
                        ITEM #{recProduct.id.toUpperCase()}
                      </div>
                      <h3 className="font-bold text-gray-800 text-sm leading-tight mb-2 line-clamp-2 group-hover:text-primary transition-colors relative z-10">
                        <Link href={`/product/${recProduct.id}`}>{recProduct.name}</Link>
                      </h3>
                      
                      <div className="flex items-end justify-between mt-auto pt-4 relative z-10">
                        <div className="font-bold text-lg text-primary leading-none">
                          ${recProduct.price.toFixed(2)}
                          <span className="text-xs text-gray-500 font-normal ml-1">/{recProduct.unit}</span>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            addToQuote(recProduct, 1);
                          }}
                          className="text-primary hover:text-secondary hover:bg-gray-50 p-2 rounded transition-all active:scale-95 border border-transparent hover:border-gray-200"
                          aria-label="Add to Quote"
                        >
                          <FileText className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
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