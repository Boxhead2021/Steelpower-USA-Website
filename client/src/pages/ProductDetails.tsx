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

          {/* Localized Miami SEO Sections based on Category */}
          {category?.id === 'durafence' && (
            <div className="mt-16 mb-8 w-full bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                <div className="w-full lg:w-2/5 relative min-h-[300px]">
                  <img 
                    src="/images/miami-durafence.png" 
                    alt={`Miami ${product.name} Installation`} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent lg:bg-gradient-to-r" />
                  <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                    <span className="bg-secondary text-primary font-bold text-xs uppercase px-2 py-1 rounded inline-block mb-2 shadow-sm">
                      Miami-Dade NOA Approved
                    </span>
                    <h3 className="text-2xl font-bold font-heading uppercase leading-tight drop-shadow-md">
                      Local Miami Manufacturer
                    </h3>
                  </div>
                </div>
                <div className="w-full lg:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 uppercase tracking-tight font-heading">
                    Premium Miami Metal Fence Products
                  </h2>
                  <div className="h-1 w-16 bg-secondary rounded-full mb-6" />
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    Steelpower USA is your trusted local source for <strong className="text-primary">DuraFence products</strong> in Miami and South Florida. By manufacturing our <strong className="text-primary">{product.name}</strong> directly at our Miami facility, we bypass the middleman to provide contractors and distributors with superior quality aluminum fencing at true wholesale prices.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Locally Manufactured</strong> in Miami, Florida</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Hurricane-Ready</strong> engineering for high-velocity zones</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Same-Day Pickup</strong> available for in-stock items</span>
                    </li>
                  </ul>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider py-6"
                      onClick={() => setIsQuoteOpen(true)}
                    >
                      Request Contractor Pricing
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {category?.id === 'metal-roof' && (
            <div className="mt-16 mb-8 w-full bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                <div className="w-full lg:w-2/5 relative min-h-[300px]">
                  <img 
                    src="/images/miami-metal-roof.png" 
                    alt={`Miami ${product.name} Installation`} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent lg:bg-gradient-to-r" />
                  <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                    <span className="bg-secondary text-primary font-bold text-xs uppercase px-2 py-1 rounded inline-block mb-2 shadow-sm">
                      Florida Product Approved
                    </span>
                    <h3 className="text-2xl font-bold font-heading uppercase leading-tight drop-shadow-md">
                      Miami Roll-Forming Facility
                    </h3>
                  </div>
                </div>
                <div className="w-full lg:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 uppercase tracking-tight font-heading">
                    Miami Metal Roofing Supplies
                  </h2>
                  <div className="h-1 w-16 bg-secondary rounded-full mb-6" />
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    Steelpower USA provides top-tier <strong className="text-primary">{product.name}</strong> solutions for Miami roofing contractors. We roll-form custom lengths directly at our South Florida manufacturing plant, ensuring rapid turnaround times and precision quality for standing seam and corrugated projects.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Custom Roll-Forming</strong> to exact project specifications</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>HVHZ Compliant</strong> for Miami-Dade building codes</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Direct-to-Site Delivery</strong> across South Florida</span>
                    </li>
                  </ul>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider py-6"
                      onClick={() => setIsQuoteOpen(true)}
                    >
                      Request Roof Takeoff Quote
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {category?.id === 'pergola' && (
            <div className="mt-16 mb-8 w-full bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                <div className="w-full lg:w-2/5 relative min-h-[300px]">
                  <img 
                    src="/images/miami-pergola.png" 
                    alt={`Miami ${product.name} Installation`} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent lg:bg-gradient-to-r" />
                  <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                    <span className="bg-secondary text-primary font-bold text-xs uppercase px-2 py-1 rounded inline-block mb-2 shadow-sm">
                      Architectural Grade
                    </span>
                    <h3 className="text-2xl font-bold font-heading uppercase leading-tight drop-shadow-md">
                      Miami Aluminum Extrusions
                    </h3>
                  </div>
                </div>
                <div className="w-full lg:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 uppercase tracking-tight font-heading">
                    Miami Aluminum Pergola Systems
                  </h2>
                  <div className="h-1 w-16 bg-secondary rounded-full mb-6" />
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    Elevate South Florida outdoor living spaces with Steelpower USA's architectural pergola systems. We supply Miami contractors with premium <strong className="text-primary">{product.name}</strong> components, engineered to withstand coastal weather while providing modern, luxurious shade solutions.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Heavy-Duty Extrusions</strong> manufactured locally</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Coastal Weather Resistant</strong> powder-coated finish</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Complete Hardware Kits</strong> for streamlined installation</span>
                    </li>
                  </ul>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider py-6"
                      onClick={() => setIsQuoteOpen(true)}
                    >
                      Request Project Quote
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {category?.id === 'gutters' && (
            <div className="mt-16 mb-8 w-full bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                <div className="w-full lg:w-2/5 relative min-h-[300px]">
                  <img 
                    src="/images/miami-gutters.png" 
                    alt={`Miami ${product.name} Installation`} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent lg:bg-gradient-to-r" />
                  <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                    <span className="bg-secondary text-primary font-bold text-xs uppercase px-2 py-1 rounded inline-block mb-2 shadow-sm">
                      Commercial Quality
                    </span>
                    <h3 className="text-2xl font-bold font-heading uppercase leading-tight drop-shadow-md">
                      Seamless Water Management
                    </h3>
                  </div>
                </div>
                <div className="w-full lg:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 uppercase tracking-tight font-heading">
                    Miami Seamless Gutter Supplies
                  </h2>
                  <div className="h-1 w-16 bg-secondary rounded-full mb-6" />
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    Protect Miami properties from tropical downpours with Steelpower USA's professional gutter systems. We supply installers with high-capacity <strong className="text-primary">{product.name}</strong> and comprehensive accessories, ensuring reliable water management for South Florida's extreme weather.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>High-Capacity Profiles</strong> designed for tropical rain</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Complete Accessory Line</strong> including downspouts & hangers</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Contractor Wholesale Pricing</strong> available</span>
                    </li>
                  </ul>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider py-6"
                      onClick={() => setIsQuoteOpen(true)}
                    >
                      View Wholesale Rates
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {category?.id === 'aluminum' && (
            <div className="mt-16 mb-8 w-full bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                <div className="w-full lg:w-2/5 relative min-h-[300px]">
                  <img 
                    src="/images/miami-aluminum.png" 
                    alt={`Miami ${product.name} Installation`} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent lg:bg-gradient-to-r" />
                  <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                    <span className="bg-secondary text-primary font-bold text-xs uppercase px-2 py-1 rounded inline-block mb-2 shadow-sm">
                      Structural Grade
                    </span>
                    <h3 className="text-2xl font-bold font-heading uppercase leading-tight drop-shadow-md">
                      Miami Extrusion Facility
                    </h3>
                  </div>
                </div>
                <div className="w-full lg:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 uppercase tracking-tight font-heading">
                    Miami Aluminum Extrusions & Profiles
                  </h2>
                  <div className="h-1 w-16 bg-secondary rounded-full mb-6" />
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    Steelpower USA is Miami's premier source for structural and architectural <strong className="text-primary">{product.name}</strong>. From custom fabricators to large-scale commercial contractors, we supply precision-extruded aluminum profiles designed to meet the rigorous demands of South Florida construction.
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Extensive Profile Catalog</strong> for diverse applications</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Precision Tolerances</strong> ensuring perfect fit and finish</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                      <span><strong>Local Stock Availability</strong> for rapid fulfillment</span>
                    </li>
                  </ul>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider py-6"
                      onClick={() => setIsQuoteOpen(true)}
                    >
                      Request Bulk Pricing
                    </Button>
                  </div>
                </div>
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