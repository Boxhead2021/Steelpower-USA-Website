import { Link, useParams } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import NotFound from "./not-found";

const services = {
  "powder-coating": {
    name: "Miami Powder Coating Services",
    shortName: "Powder Coating",
    description:
      "Industrial-grade architectural powder coating for aluminum and steel products. Custom color matching, high-durability finishes, and rapid turnaround for South Florida contractors.",
    image: "/images/powder-coating.png",
    features: [
      "AAMA 2604 & 2605 Certified Finishes",
      "Custom Color Matching Available",
      "Salt-Spray Resistant Coastal Coatings",
      "Large Batch Capacity for Commercial Projects",
    ],
    content:
      "Steelpower USA operates a state-of-the-art powder coating facility right here in Miami. We specialize in coating metal fence products, architectural aluminum profiles, and pergola components to withstand the harsh South Florida coastal environment. Our advanced pre-treatment process ensures maximum adhesion and corrosion resistance — essential for Miami-Dade's salt air and UV intensity.",
    applications: [
      "Aluminum fence slats, posts, and gates",
      "Pergola beams, columns, and louver blades",
      "Structural aluminum extrusions",
      "Commercial storefront and architectural trim",
      "Custom fabricated steel and aluminum components",
    ],
  },
  welding: {
    name: "Miami Aluminum Welding & Fabrication",
    shortName: "Welding & Fabrication",
    description:
      "Expert aluminum and steel welding services in Miami. Custom gate fabrication, structural modifications, and precision TIG/MIG welding for commercial and residential applications.",
    image: "/images/welding-service.png",
    features: [
      "Certified TIG & MIG Welders",
      "Custom Driveway Gate Fabrication",
      "Structural Aluminum Modifications",
      "On-site & In-shop Service Available",
    ],
    content:
      "Our Miami fabrication shop features a dedicated welding department staffed by certified professionals. Whether you need custom Durafence gates assembled, specialized aluminum pergola brackets welded, or structural metal modifications, Steelpower USA delivers precision and strength. We understand Miami-Dade building codes and fabricate to meet permit requirements.",
    applications: [
      "Custom aluminum driveway and pedestrian gates",
      "Pergola bracket and connection fabrication",
      "Fence post base plates and structural anchors",
      "Aluminum handrails and guardrails",
      "Commercial storefront frames and canopies",
    ],
  },
};

export default function ServiceDetails() {
  const params = useParams<{ id: string }>();
  const id = params?.id as keyof typeof services;
  const service = services[id];

  if (!service) return <NotFound />;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/70 to-gray-900/30" />
        </div>
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/" className="text-xs text-white/50 hover:text-white uppercase tracking-widest font-bold">Home</Link>
              <span className="text-white/30">/</span>
              <span className="text-xs text-secondary uppercase tracking-widest font-bold">Services</span>
              <span className="text-white/30">/</span>
              <span className="text-xs text-white/70 uppercase tracking-widest font-bold">{service.shortName}</span>
            </div>
            <span className="inline-block bg-secondary text-primary font-bold text-xs uppercase px-3 py-1.5 rounded mb-5 tracking-widest">
              Miami Local Service
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tight leading-tight mb-5">
              {service.name}
            </h1>
            <p className="text-gray-200 text-lg leading-relaxed max-w-2xl mb-8">
              {service.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-secondary text-primary font-black uppercase px-7 py-3.5 rounded text-sm tracking-widest hover:bg-secondary/90 transition-colors"
              >
                Get a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="tel:+13055550100"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-bold uppercase px-7 py-3.5 rounded text-sm tracking-widest hover:border-white transition-colors"
              >
                <Phone className="h-4 w-4" /> (305) 555-0100
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: About + Features */}
            <div>
              <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mb-5">
                Why Choose Our {service.shortName}?
              </h2>
              <div className="h-1 w-14 bg-secondary rounded-full mb-7" />
              <p className="text-gray-600 text-lg leading-relaxed mb-10">
                {service.content}
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100"
                  >
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <span className="font-medium text-gray-800 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Applications + CTA */}
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h3 className="font-black uppercase text-gray-900 tracking-wide mb-5">
                  Common Applications
                </h3>
                <ul className="space-y-3">
                  {service.applications.map((app) => (
                    <li key={app} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                      {app}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-primary rounded-2xl p-8 text-white">
                <h3 className="font-black uppercase text-xl text-secondary mb-3">
                  Request a Custom Quote
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  Tell us about your project and our Miami team will respond within 1 business day with pricing and lead time.
                </p>
                <Link
                  href="/contact"
                  className="block w-full text-center bg-secondary text-primary font-black uppercase px-6 py-4 rounded-xl text-sm tracking-widest hover:bg-secondary/90 transition-colors mb-4"
                >
                  Contact Us Today
                </Link>
                <a
                  href="tel:+13055550100"
                  className="block w-full text-center border border-white/20 text-white font-bold uppercase px-6 py-3.5 rounded-xl text-sm tracking-widest hover:border-white transition-colors"
                >
                  <Phone className="h-4 w-4 inline mr-2" /> (305) 555-0100
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
