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
              src={category.image} 
              alt={category.name} 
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

          {/* Conditional SEO Section for Metal Fence Category */}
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

          {/* Conditional SEO Section for Metal Roof Category */}
          {showMetalRoofSeo && (
            <div className="mt-20 mb-12 bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
              <div className="relative h-64 md:h-80 w-full bg-gray-900 overflow-hidden">
                <div className="absolute inset-0">
                  <img 
                    src="/images/metal-roof-factory.png" 
                    alt="Metal Roof Fabricators Miami" 
                    className="w-full h-full object-cover object-center opacity-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40" />
                </div>
                <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12">
                  <span className="inline-block bg-secondary text-primary font-bold text-xs uppercase px-3 py-1 rounded w-fit mb-4 tracking-wider">
                    Direct Manufacturer
                  </span>
                  <h2 className="text-3xl md:text-5xl font-heading font-bold text-white uppercase tracking-tight max-w-2xl leading-tight">
                    Premium Metal Roof Fabricators & Suppliers in Miami
                  </h2>
                  <p className="text-white/90 mt-4 max-w-xl text-lg font-medium">
                    Cut out the middleman. We roll-form and fabricate standing seam and corrugated panels directly at our Miami facility.
                  </p>
                </div>
              </div>
              
              <div className="p-6 md:p-8 bg-gray-50 border-b border-gray-200">
                <div className="max-w-4xl mx-auto text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase">Custom Roof Fabrication Quote</h3>
                  <p className="text-gray-600 mb-8">
                    Send us your project details, square footage, or upload your blueprints, and our estimating team will provide a comprehensive material takeoff and wholesale pricing quote.
                  </p>
                  
                  <form className="bg-white p-8 rounded-xl shadow-md border border-gray-200 text-left max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Company Name</label>
                        <input type="text" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-3 bg-gray-50" placeholder="Contractor / Business Name" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Contact Person</label>
                        <input type="text" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-3 bg-gray-50" placeholder="Full Name" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Phone</label>
                        <input type="tel" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-3 bg-gray-50" placeholder="(305) 555-0123" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Email</label>
                        <input type="email" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-3 bg-gray-50" placeholder="email@company.com" />
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Project Details</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 mb-1">Total Square Footage</label>
                          <div className="relative">
                            <input type="number" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-3 bg-gray-50 pr-12" placeholder="e.g. 2500" />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm">SQFT</span>
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 mb-1">Panel Profile Needed</label>
                          <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-3 bg-gray-50">
                            <option>Standing Seam (Concealed Fastener)</option>
                            <option>5V Crimp</option>
                            <option>Corrugated Metal Panel</option>
                            <option>Not Sure / Need Recommendation</option>
                          </select>
                        </div>
                      </div>
                      
                      <label className="block text-xs font-bold text-gray-500 mb-1">Required Materials List (Check all that apply)</label>
                      <div className="grid grid-cols-2 gap-2 mb-4 bg-gray-50 p-4 rounded-md border border-gray-200">
                        <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary focus:ring-primary/20" defaultChecked /> Main Roof Panels</label>
                        <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary focus:ring-primary/20" defaultChecked /> Ridge Cap Flashing</label>
                        <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary focus:ring-primary/20" defaultChecked /> Eave Drip Edge</label>
                        <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary focus:ring-primary/20" defaultChecked /> Valley Flashing</label>
                        <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary focus:ring-primary/20" defaultChecked /> Z-Closures</label>
                        <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary focus:ring-primary/20" defaultChecked /> Fasteners & Sealants</label>
                      </div>
                      
                      <label className="block text-xs font-bold text-gray-500 mb-1">Upload Blueprints / Roof Sketch</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center hover:bg-gray-50 hover:border-primary transition-colors cursor-pointer bg-gray-50">
                        <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm font-medium text-gray-600">Click to upload or drag and drop</p>
                        <p className="text-xs text-gray-400 mt-1">PDF, JPG, PNG up to 10MB</p>
                      </div>
                    </div>
                    
                    <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider py-4 rounded-md shadow-md transition-colors">
                      Submit for Fabrication Quote
                    </button>
                  </form>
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