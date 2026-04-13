import { Link, useParams } from "wouter";
import { categories, products } from "@/data/products";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { useQuote } from "@/context/QuoteContext";
import { ArrowLeft, ChevronRight, FileText, Package } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import NotFound from "./not-found";

export default function CategoryDetails() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const { quoteItems, isQuoteOpen, setIsQuoteOpen, updateQuantity, removeItem, addToQuote } = useQuote();

  const category = categories.find(c => c.id === id);

  if (!category) {
    return <NotFound />;
  }

  // Check if this is the Durafence / Metal Fence category to show SEO content
  const showMetalFenceSeo = category.id === 'durafence';
  const showMetalRoofSeo = category.id === 'metal-roof';

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      <Navbar 
        quoteItemCount={quoteItems.reduce((acc, curr) => acc + curr.quantity, 0)} 
        onQuoteClick={() => setIsQuoteOpen(true)}
      />
      
      <main className="flex-grow pb-24">
        {/* Breadcrumbs */}
        <div className="bg-muted/30 border-b border-border py-4">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
                <ArrowLeft className="w-4 h-4 mr-1" /> Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-primary">{category.name}</span>
            </div>
          </div>
        </div>

        {/* Category Banner */}
        <div className="relative h-64 md:h-80 w-full mb-12 overflow-hidden bg-primary group">
          <div className="absolute inset-0">
            <img 
              src={category.factoryImage || category.image} 
              alt={`${category.name} Factory`} 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-60 mix-blend-overlay" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 container mx-auto">
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground uppercase tracking-wider mb-4 drop-shadow-md">
              {category.name}
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl font-medium drop-shadow">
              {category.description}
            </p>
            <div className="mt-8">
              <div className="h-1.5 w-24 bg-secondary rounded-full" />
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6">
          <ProductGrid categoryId={category.id} onAddToQuote={addToQuote} />
        </div>

        {/* Conditional SEO Section for Metal Fence Category */}
        <div className="container mx-auto px-4 md:px-6">
          {showMetalFenceSeo && (
            <div className="mt-20 mb-12 bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-primary text-white p-6">
                <h2 className="text-2xl font-bold uppercase tracking-tight">Metal Fence Supplies Miami & Wholesale Products</h2>
                <p className="text-primary-foreground/80 mt-2 max-w-3xl">
                  Your premier source for commercial and residential metal fencing materials in South Florida. We manufacture and distribute high-quality aluminum and steel products directly to contractors.
                </p>
              </div>
              
              <div className="p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {/* Industry Blog / News */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-secondary" /> Industry Insights
                    </h3>
                    <div className="space-y-6">
                      <article className="group cursor-pointer">
                        <span className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 block">New Product</span>
                        <h4 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors mb-2 leading-tight">
                          Why South Florida Contractors are Switching to Aluminum Privacy Fences
                        </h4>
                        <p className="text-gray-600 text-sm line-clamp-2">
                          Discover the longevity and low-maintenance benefits that make powder-coated aluminum the top choice for coastal properties.
                        </p>
                        <span className="text-primary text-sm font-bold mt-2 inline-flex items-center group-hover:underline">
                          Read Article <ChevronRight className="w-4 h-4 ml-1" />
                        </span>
                      </article>
                      
                      <div className="h-px w-full bg-gray-100" />
                      
                      <article className="group cursor-pointer">
                        <span className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 block">Installation Guide</span>
                        <h4 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors mb-2 leading-tight">
                          Best Practices for Anchoring Metal Posts in High-Velocity Hurricane Zones
                        </h4>
                        <p className="text-gray-600 text-sm line-clamp-2">
                          A contractor's guide to meeting Miami-Dade county code requirements for freestanding aluminum structures and fences.
                        </p>
                        <span className="text-primary text-sm font-bold mt-2 inline-flex items-center group-hover:underline">
                          Read Article <ChevronRight className="w-4 h-4 ml-1" />
                        </span>
                      </article>
                    </div>
                  </div>

                  {/* FAQ Section */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <Package className="w-5 h-5 text-secondary" /> Contractor FAQ
                    </h3>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="faq-1" className="border-gray-200">
                        <AccordionTrigger className="text-left font-bold text-gray-800 hover:text-primary hover:no-underline">
                          Do you offer wholesale pricing for Metal Fence Products?
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                          Yes. We offer tiered wholesale pricing for licensed contractors and distributors in Miami and across South Florida. Simply add items to your quote, and our sales team will apply your professional discount based on volume.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="faq-2" className="border-gray-200">
                        <AccordionTrigger className="text-left font-bold text-gray-800 hover:text-primary hover:no-underline">
                          What is the lead time for custom aluminum extrusions?
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                          Because we manufacture locally in Miami, standard in-stock items can be picked up the same day. Custom lengths or specific powder-coat colors typically have a lead time of 3-5 business days.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="faq-3" className="border-gray-200">
                        <AccordionTrigger className="text-left font-bold text-gray-800 hover:text-primary hover:no-underline">
                          Do you deliver Metal Fence Supplies directly to job sites?
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                          Absolutely. We run daily delivery routes throughout Miami-Dade, Broward, and Palm Beach counties using our own fleet of flatbed trucks equipped to handle 24-foot extrusions safely.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="faq-4" className="border-gray-200 border-b-0">
                        <AccordionTrigger className="text-left font-bold text-gray-800 hover:text-primary hover:no-underline">
                          Are your products Miami-Dade NOA approved?
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                          Many of our structural components and complete systems carry Miami-Dade Notice of Acceptance (NOA) or Florida Product Approval for use in High Velocity Hurricane Zones (HVHZ). Check individual product specifications for exact engineering details.
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Conditional SEO Section for Metal Roof Category */}
        {showMetalRoofSeo && (
          <div className="mt-20 w-full bg-white shadow-sm overflow-hidden border-t border-gray-200">
            <div className="relative w-full py-24 md:py-32 bg-gray-900 overflow-hidden">
              <div className="absolute inset-0">
                <img 
                  src="/images/metal-roof-factory.png" 
                  alt="Metal Roof Fabricators Miami" 
                  className="w-full h-full object-cover object-center opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/60" />
              </div>
              <div className="relative z-10 flex flex-col justify-center container mx-auto px-4 md:px-6">
                <span className="inline-block bg-secondary text-primary font-bold text-sm uppercase px-4 py-1.5 rounded w-fit mb-6 tracking-wider shadow-sm">
                  Direct Manufacturer
                </span>
                <h2 className="text-4xl md:text-6xl font-heading font-bold text-white uppercase tracking-tight max-w-3xl leading-tight">
                  Premium Metal Roof Fabricators & Suppliers in Miami
                </h2>
                <p className="text-white/90 mt-6 max-w-2xl text-xl font-medium drop-shadow-md">
                  Cut out the middleman. We roll-form and fabricate standing seam and corrugated panels directly at our Miami facility for contractors and distributors.
                </p>
              </div>
            </div>
            
            <div className="w-full bg-white border-b border-gray-200">
              <div className="w-full py-16 px-4 md:px-8 lg:px-12 bg-gray-50 border-b border-gray-200 text-center">
                <h3 className="text-3xl font-heading font-bold text-gray-900 mb-4 uppercase tracking-wider">Custom Roof Fabrication Quote</h3>
                <div className="h-1 w-24 bg-secondary rounded-full mx-auto mb-6" />
                <p className="text-gray-600 text-lg max-w-4xl mx-auto">
                  Send us your project details, square footage, or upload your blueprints, and our estimating team will provide a comprehensive material takeoff and wholesale pricing quote.
                </p>
              </div>
              
              <form className="w-full p-6 md:p-12 lg:p-16 text-left" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                  
                  {/* Left Column: Contact Info */}
                  <div className="lg:col-span-4 space-y-6 bg-gray-50 p-8 rounded-xl border border-gray-200 h-fit">
                    <h4 className="text-xl font-bold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-4 mb-6">1. Contact Information</h4>
                    
                    <div>
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Company Name</label>
                      <input type="text" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-4 bg-white text-lg" placeholder="Contractor / Business Name" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Contact Person</label>
                      <input type="text" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-4 bg-white text-lg" placeholder="Full Name" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Phone</label>
                      <input type="tel" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-4 bg-white text-lg" placeholder="(305) 555-0123" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Email</label>
                      <input type="email" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-4 bg-white text-lg" placeholder="email@company.com" />
                    </div>
                  </div>
                  
                  {/* Right Column: Project Details & Upload */}
                  <div className="lg:col-span-8 space-y-8">
                    <h4 className="text-xl font-bold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-4 mb-6">2. Project Details</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-sm font-bold text-gray-500 mb-2">Total Square Footage</label>
                        <div className="relative">
                          <input type="number" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-4 bg-white pr-16 text-lg border-2" placeholder="e.g. 2500" />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">SQFT</span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-500 mb-2">Panel Profile Needed</label>
                        <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-4 bg-white text-lg border-2">
                          <option>Standing Seam (Concealed Fastener)</option>
                          <option>5V Crimp</option>
                          <option>Corrugated Metal Panel</option>
                          <option>Not Sure / Need Recommendation</option>
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-bold text-gray-500 mb-3">Required Materials List (Check all that apply)</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-gray-50 p-6 rounded-lg border border-gray-200">
                        <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-white rounded transition-colors"><input type="checkbox" className="rounded text-primary focus:ring-primary/20 w-6 h-6" defaultChecked /> <span className="text-gray-800 font-medium text-lg">Main Roof Panels</span></label>
                        <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-white rounded transition-colors"><input type="checkbox" className="rounded text-primary focus:ring-primary/20 w-6 h-6" defaultChecked /> <span className="text-gray-800 font-medium text-lg">Ridge Cap Flashing</span></label>
                        <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-white rounded transition-colors"><input type="checkbox" className="rounded text-primary focus:ring-primary/20 w-6 h-6" defaultChecked /> <span className="text-gray-800 font-medium text-lg">Eave Drip Edge</span></label>
                        <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-white rounded transition-colors"><input type="checkbox" className="rounded text-primary focus:ring-primary/20 w-6 h-6" defaultChecked /> <span className="text-gray-800 font-medium text-lg">Valley Flashing</span></label>
                        <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-white rounded transition-colors"><input type="checkbox" className="rounded text-primary focus:ring-primary/20 w-6 h-6" defaultChecked /> <span className="text-gray-800 font-medium text-lg">Z-Closures</span></label>
                        <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-white rounded transition-colors"><input type="checkbox" className="rounded text-primary focus:ring-primary/20 w-6 h-6" defaultChecked /> <span className="text-gray-800 font-medium text-lg">Fasteners & Sealants</span></label>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                      <div>
                        <label className="block text-sm font-bold text-gray-500 mb-3">Upload Blueprints / Roof Sketch</label>
                        <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:bg-primary/5 hover:border-primary transition-colors cursor-pointer bg-gray-50">
                          <FileText className="w-12 h-12 text-primary/50 mx-auto mb-4" />
                          <p className="text-lg font-bold text-gray-700">Click to upload or drag and drop</p>
                          <p className="text-sm text-gray-500 mt-2">PDF, JPG, PNG up to 10MB</p>
                        </div>
                      </div>
                      
                      <button className="w-full bg-primary hover:bg-primary/90 text-white text-xl font-bold uppercase tracking-wider py-6 rounded-lg shadow-lg transition-transform hover:-translate-y-0.5 h-fit">
                        Submit for Fabrication Quote
                      </button>
                    </div>
                  </div>
                  
                </div>
              </form>
            </div>
          </div>
        )}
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