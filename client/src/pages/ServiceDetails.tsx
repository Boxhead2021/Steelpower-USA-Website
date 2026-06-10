import { Link, useParams } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { useQuote } from "@/context/QuoteContext";
import { ArrowLeft, ChevronRight, CheckCircle2, PhoneCall, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import NotFound from "./not-found";

const services = {
  'powder-coating': {
    name: 'Miami Powder Coating Services',
    shortName: 'Powder Coating',
    description: 'Industrial-grade architectural powder coating for aluminum and steel products. We provide custom color matching, high-durability finishes, and rapid turnaround for South Florida contractors.',
    image: '/images/powder-coating.png',
    seoTitle: 'Miami Powder Coating Services | Steelpower USA',
    features: [
      'AAMA 2604 & 2605 Certified Finishes',
      'Custom Color Matching Available',
      'Salt-Spray Resistant Coastal Coatings',
      'Large Batch Capacity for Commercial Projects'
    ],
    content: 'Steelpower USA operates a state-of-the-art powder coating facility right here in Miami. We specialize in coating metal fence products, architectural aluminum profiles, and pergola components to withstand the harsh South Florida coastal environment. Our advanced pre-treatment process ensures maximum adhesion and corrosion resistance.'
  },
  'welding': {
    name: 'Miami Aluminum Welding & Fabrication',
    shortName: 'Welding Service',
    description: 'Expert aluminum and steel welding services in Miami. Custom gate fabrication, structural modifications, and precision TIG/MIG welding for commercial and residential applications.',
    image: '/images/welding-service.png',
    seoTitle: 'Miami Aluminum Welding Services | Steelpower USA',
    features: [
      'Certified TIG & MIG Welders',
      'Custom Driveway Gate Fabrication',
      'Structural Aluminum Modifications',
      'On-site & In-shop Service Available'
    ],
    content: 'Our Miami fabrication shop features a dedicated welding department staffed by certified professionals. Whether you need custom Durafence gates assembled, specialized aluminum pergola brackets welded, or structural metal modifications, Steelpower USA delivers precision and strength. We understand Miami-Dade building codes and fabricate accordingly.'
  }
};

export default function ServiceDetails() {
  const params = useParams<{ id: string }>();
  const id = params?.id as keyof typeof services;
  const { quoteItems, isQuoteOpen, setIsQuoteOpen, updateQuantity, removeItem } = useQuote();

  const service = services[id];

  if (!service) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      <Navbar 
        quoteItemCount={quoteItems.reduce((acc, curr) => acc + curr.quantity, 0)} 
        onQuoteClick={() => setIsQuoteOpen(true)}
      />
      
      <main className="flex-grow pb-24">
        <div className="bg-muted/30 border-b border-border py-4">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
                <ArrowLeft className="w-4 h-4 mr-1" /> Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-primary">{service.shortName}</span>
            </div>
          </div>
        </div>

        <div className="relative h-64 md:h-[450px] w-full mb-12 overflow-hidden bg-gray-900 group">
          <div className="absolute inset-0">
            <img 
              src={service.image} 
              alt={service.name} 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-50 mix-blend-overlay" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 container mx-auto z-10">
            <span className="inline-block bg-secondary text-primary font-bold text-sm uppercase px-4 py-1.5 rounded w-fit mb-6 tracking-wider shadow-sm">
              Miami Local Service
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white uppercase tracking-tight mb-6 drop-shadow-lg">
              {service.name}
            </h1>
            <p className="text-gray-200 text-xl md:text-2xl max-w-3xl font-medium drop-shadow-md">
              {service.description}
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              <div className="w-full lg:w-1/2 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-gray-200">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 font-heading uppercase tracking-tight">
                  Why Choose Our {service.shortName}?
                </h2>
                <div className="h-1 w-16 bg-secondary rounded-full mb-8" />
                
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  {service.content}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100 shadow-sm">
                      <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                      <span className="font-medium text-gray-800">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full lg:w-1/2 p-8 md:p-12 bg-gray-50 flex flex-col justify-center">
                <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-gray-200 text-left">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wider text-center">
                    Request a Custom Quote
                  </h3>
                  <p className="text-gray-600 mb-8 text-lg text-center">
                    Need pricing for your specific project? Fill out the form below and our estimating team will contact you.
                  </p>
                  
                  <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Quote request submitted!"); }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Company Name</label>
                        <input type="text" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-3 bg-gray-50" placeholder="Business Name" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Contact Name</label>
                        <input type="text" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-3 bg-gray-50" placeholder="Full Name" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Phone</label>
                        <input type="tel" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-3 bg-gray-50" placeholder="(305) 555-0123" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Email</label>
                        <input type="email" className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-3 bg-gray-50" placeholder="email@company.com" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Project Details & Scope</label>
                      <textarea 
                        className="w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring focus:ring-primary/20 p-3 bg-gray-50 min-h-[120px]" 
                        placeholder="Please describe your project, timeline, and any specific requirements..."
                      ></textarea>
                    </div>
                    
                    <Button 
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-lg uppercase tracking-wider py-6 mt-4 shadow-md transition-transform hover:-translate-y-0.5"
                    >
                      Submit Quote Request
                    </Button>
                  </form>
                </div>
              </div>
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