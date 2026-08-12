import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle, ArrowRight, Phone, Shield, Zap, Droplets, Wind } from "lucide-react";

const sampleProducts = [
  {
    name: "Standing Seam Panel 16\"",
    desc: "Concealed-fastener standing seam metal roof panel with snap-lock system. The gold standard for Florida hurricane zones.",
    specs: ["Width: 16 inches", "Gauge: 24 / 26 Ga", "Alloy: 3105-H25", "NOA: Miami-Dade"],
    image: "/images/product-roof.png",
  },
  {
    name: "Corrugated Metal Panel",
    desc: "Classic exposed-fastener corrugated panel for agricultural, industrial, and accent architectural applications.",
    specs: ["Width: 36 inches", "Gauge: 26 / 29 Ga", "Profiles: 7/8\" Corr", "Custom lengths"],
    image: "/images/product-roof.png",
  },
  {
    name: "Ridge Cap Flashing",
    desc: "Precision-formed ridge cap for protecting the peak of metal roofs. Factory-hemmed edges and pre-drilled fastener holes.",
    specs: ["Height: 10\" each side", "Gauge: 26 Ga", "Matches panel color", "Sealant-ready"],
    image: "/images/product-roof.png",
  },
  {
    name: "Eave Drip Edge",
    desc: "Aluminum drip edge flashing that directs water away from fascia boards, preventing rot and moisture damage.",
    specs: ["Leg: 2\" / 3\" drip", "Gauge: 26 Ga", "Cut lengths: 10 ft", "Powder coated"],
    image: "/images/product-roof.png",
  },
  {
    name: "Z-Closure Strip",
    desc: "Metal Z-closure used to weatherproof and seal the open ends of corrugated and ribbed metal roofing panels.",
    specs: ["Profile: Z-shaped", "Gauge: 26 Ga", "Custom widths", "Foam-backed option"],
    image: "/images/product-roof.png",
  },
  {
    name: "Gable Trim Flashing",
    desc: "Gable-end rake trim that seals and finishes the edge of metal roofing along the sloped perimeter of the structure.",
    specs: ["Width: 5\" / 7\" legs", "Gauge: 26 Ga", "Color-match available", "Pre-punched"],
    image: "/images/product-roof.png",
  },
];

const features = [
  { icon: Wind, title: "Hurricane Wind Rated", desc: "Our standing seam systems are tested and approved for Miami-Dade's extreme wind load requirements — up to 180 mph." },
  { icon: Zap, title: "Energy Star Rated", desc: "Reflective cool-roof finishes reduce heat absorption, lowering AC costs in Miami's intense subtropical climate." },
  { icon: Shield, title: "50-Year Lifespan", desc: "Quality aluminum panels resist rust, corrosion, and UV degradation far longer than asphalt or tile roofing alternatives." },
  { icon: Droplets, title: "Impact Resistant", desc: "Metal roofing withstands flying debris, hail, and impact events that damage conventional roofing materials." },
];

export default function MetalRoofPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/images/metal-roof-factory.png" alt="Miami Metal Roof Manufacturing" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 to-blue-950/50" />
        </div>
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/" className="text-xs text-white/50 hover:text-white uppercase tracking-widest font-bold">Home</Link>
              <span className="text-white/30">/</span>
              <span className="text-xs text-secondary uppercase tracking-widest font-bold">Metal Roof</span>
            </div>
            <span className="inline-block bg-secondary text-primary font-bold text-xs uppercase px-3 py-1.5 rounded mb-5 tracking-widest">
              Miami Manufacturer & Distributor
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tight leading-tight mb-5">
              Metal Roofing <br /><span className="text-secondary">Miami, FL</span>
            </h1>
            <p className="text-gray-200 text-lg leading-relaxed max-w-2xl mb-8">
              Steelpower USA manufactures and distributes standing seam and corrugated metal roofing panels in Miami. Our systems meet Florida Building Code requirements and are engineered for South Florida's hurricane climate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-secondary text-primary font-black uppercase px-7 py-3.5 rounded text-sm tracking-widest hover:bg-secondary/90 transition-colors">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="tel:+13055550100" className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-bold uppercase px-7 py-3.5 rounded text-sm tracking-widest hover:border-white transition-colors">
                <Phone className="h-4 w-4" /> (305) 555-0100
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Intro */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mb-5">
            Miami's Metal Roofing Manufacturer
          </h2>
          <div className="text-gray-600 text-lg leading-relaxed space-y-4">
            <p>
              Metal roofing is rapidly becoming the preferred choice for Miami homeowners and commercial builders who demand longevity, hurricane protection, and energy savings. Steelpower USA manufactures standing seam panels, corrugated sheets, and all associated flashing trim locally in Miami, ensuring product quality and fast delivery to South Florida jobsites.
            </p>
            <p>
              Unlike imported roofing products, our panels are produced using alloys and gauges specifically selected for Florida's coastal climate — resistant to salt air, tropical UV exposure, and high-humidity cycling. Every system we produce is tested to comply with Miami-Dade County building codes and Florida Product Approval standards.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mb-3">Why Metal Roofing for Miami Homes</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Built to survive hurricanes, heat, and humidity — the only roofing made for Florida.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-blue-950/10 rounded-lg flex items-center justify-center mb-4">
                  <f.icon className="h-6 w-6 text-blue-900" />
                </div>
                <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <span className="text-secondary font-bold text-xs uppercase tracking-widest">Sample Products</span>
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mt-2 mb-3">Metal Roof Panels & Trim</h2>
            <p className="text-gray-500 max-w-2xl">A sample of our standing seam and corrugated roofing product line. Contact us for specifications, panel profiles, and custom color availability.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleProducts.map((p) => (
              <div key={p.name} className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-blue-800 transition-all">
                <div className="bg-gray-50 aspect-video flex items-center justify-center p-6 border-b border-gray-100">
                  <img src={p.image} alt={p.name} className="h-32 object-contain group-hover:scale-105 transition-transform" />
                </div>
                <div className="p-6">
                  <h3 className="font-black text-gray-900 text-lg mb-2">{p.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{p.desc}</p>
                  <ul className="space-y-1">
                    {p.specs.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                        <CheckCircle className="h-3.5 w-3.5 text-secondary shrink-0" /> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-950 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-heading font-black uppercase mb-4">Metal Roofing Projects Across Miami</h2>
              <p className="text-white/75 text-base leading-relaxed mb-6">We supply roofing systems for residential reroof projects, new construction, commercial warehouses, and agricultural structures throughout South Florida.</p>
              <ul className="space-y-3">
                {["Residential re-roofing in Miami Beach, South Miami & Kendall", "Commercial & industrial roofing in Doral, Hialeah & Medley", "Condominium and multi-family rooftop systems", "Agricultural & barn metal roofing in Homestead", "Hurricane hardening and roof replacement after storm damage"].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/80 text-sm">
                    <CheckCircle className="h-4 w-4 text-secondary shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-black uppercase text-secondary mb-4">Get Metal Roof Pricing</h3>
              <p className="text-white/70 text-sm mb-6">Our Miami team provides fast quotes for standing seam and corrugated panels. Tell us your square footage and panel profile.</p>
              <Link href="/contact" className="block w-full text-center bg-secondary text-primary font-black uppercase px-6 py-4 rounded text-sm tracking-widest hover:bg-secondary/90 transition-colors mb-4">
                Request a Quote
              </Link>
              <a href="tel:+13055550100" className="block w-full text-center border border-white/20 text-white font-bold uppercase px-6 py-3.5 rounded text-sm tracking-widest hover:border-white transition-colors">
                <Phone className="h-4 w-4 inline mr-2" /> (305) 555-0100
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
