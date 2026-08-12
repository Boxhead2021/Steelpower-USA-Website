import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle, ArrowRight, Phone, Sun, Wind, Settings, Star } from "lucide-react";

const sampleProducts = [
  {
    name: "Main Beam 2x6",
    desc: "Structural 2x6 inch aluminum main beam for pergola framework spanning. Hollow-core design reduces weight without sacrificing strength.",
    specs: ["Size: 2\" × 6\"", "Alloy: 6063-T5", "Wall: 1/8\"", "Custom cut lengths"],
    image: "/images/product-pergola.png",
  },
  {
    name: "Column Post 4x4",
    desc: "Sturdy 4x4 inch hollow aluminum column for pergola support. Pre-drilled for base plate and beam connections.",
    specs: ["Size: 4\" × 4\"", "Alloy: 6061-T6", "Height: 8 ft / 10 ft", "Wall: 3/16\""],
    image: "/images/product-pergola.png",
  },
  {
    name: "Motorized Louver Blade 1x3",
    desc: "Aerodynamic 1x3 inch aluminum louver blade engineered for motorized rotation pergola roofs. Curved for optimal rain runoff.",
    specs: ["Size: 1\" × 3\"", "Rotation: 0–135°", "Motor-ready channel", "Alloy: 6063-T5"],
    image: "/images/product-pergola.png",
  },
  {
    name: "Motorized Drive Kit",
    desc: "Complete motor and bracket hardware kit for converting fixed louver blades to motorized rotation with remote or smartphone control.",
    specs: ["Voltage: 110V / 12VDC", "Remote + Wi-Fi", "Covers up to 50 blades", "Weatherproof IP65"],
    image: "/images/product-pergola.png",
  },
  {
    name: "Base Mount Plate",
    desc: "Heavy-duty aluminum base plate for anchoring 4x4 pergola columns to concrete slabs and elevated deck surfaces.",
    specs: ["Fits: 4x4 columns", "Thickness: 1/4\"", "Anchor bolts included", "Powder coated"],
    image: "/images/product-pergola.png",
  },
  {
    name: "Gutter Channel Integration",
    desc: "Integrated beam with built-in gutter channel for louvered pergola roofs — channels water from louver blades directly into downspouts.",
    specs: ["Size: 3\" × 6\" beam", "Integrated drain slot", "Downspout connectors", "Custom cut"],
    image: "/images/product-pergola.png",
  },
];

const features = [
  { icon: Sun, title: "Motorized Shade Control", desc: "Automated louver systems let you adjust shade levels from open sky to full coverage — perfect for Miami's mixed sun and rain." },
  { icon: Wind, title: "Hurricane Rated", desc: "Engineered to withstand South Florida's hurricane-force winds. Structures comply with Miami-Dade permitting requirements." },
  { icon: Settings, title: "Smart Home Integration", desc: "Connect motorized pergola systems to Alexa, Google Home, or your smartphone for automated weather-responsive shade control." },
  { icon: Star, title: "Custom Fabrication", desc: "Every pergola project is unique. Our Miami team custom-cuts, fabricates, and powder coats to your exact dimensions and color spec." },
];

export default function PergolaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-emerald-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/images/pergola-factory.png" alt="Miami Aluminum Pergola Manufacturing" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 to-emerald-950/50" />
        </div>
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/" className="text-xs text-white/50 hover:text-white uppercase tracking-widest font-bold">Home</Link>
              <span className="text-white/30">/</span>
              <span className="text-xs text-secondary uppercase tracking-widest font-bold">Pergola Products</span>
            </div>
            <span className="inline-block bg-secondary text-primary font-bold text-xs uppercase px-3 py-1.5 rounded mb-5 tracking-widest">
              Miami Manufacturer & Distributor
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tight leading-tight mb-5">
              Aluminum Pergola <br /><span className="text-secondary">Miami, FL</span>
            </h1>
            <p className="text-gray-200 text-lg leading-relaxed max-w-2xl mb-8">
              Steelpower USA supplies motorized louvered pergola systems and architectural aluminum structures to Miami contractors and developers. From backyard patios to large commercial outdoor spaces — fabricated locally in South Florida.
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
            Aluminum Pergola Systems for Miami's Outdoor Lifestyle
          </h2>
          <div className="text-gray-600 text-lg leading-relaxed space-y-4">
            <p>
              Miami's year-round outdoor living culture demands shade structures that are as functional as they are beautiful. Steelpower USA's aluminum pergola systems combine architectural elegance with South Florida engineering — motorized louvers that close before a tropical storm, marine-grade finishes that resist coastal salt air, and modular components that simplify installation for Miami contractors.
            </p>
            <p>
              We manufacture beams, columns, louver blades, and drive systems in our Miami facility and supply to residential pergola contractors, commercial landscape architects, hospitality venues, and restaurant operators across Miami-Dade and Broward counties.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mb-3">Why Miami Loves Our Pergola Systems</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Engineered for South Florida's sun, rain, and hurricane seasons.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-emerald-900/10 rounded-lg flex items-center justify-center mb-4">
                  <f.icon className="h-6 w-6 text-emerald-800" />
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
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mt-2 mb-3">Pergola Components</h2>
            <p className="text-gray-500 max-w-2xl">A sample of our aluminum pergola component line. Contact us for complete system specs, motor options, and color finishes.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleProducts.map((p) => (
              <div key={p.name} className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-emerald-800 transition-all">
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
      <section className="py-16 bg-emerald-950 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-heading font-black uppercase mb-4">Pergola Projects Across South Florida</h2>
              <p className="text-white/75 text-base leading-relaxed mb-6">We supply aluminum pergola components to contractors and designers working on residential and commercial projects throughout Miami-Dade and Broward counties.</p>
              <ul className="space-y-3">
                {["Backyard louvered pergolas in Pinecrest, Coral Gables & Palmetto Bay", "Restaurant and hospitality outdoor dining shade structures", "Hotel pool deck and cabana systems in Miami Beach", "Commercial shopping center and plaza shade systems", "Residential new construction outdoor living spaces", "HOA community amenity structures and pavilions"].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/80 text-sm">
                    <CheckCircle className="h-4 w-4 text-secondary shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-black uppercase text-secondary mb-4">Request Pergola Quote</h3>
              <p className="text-white/70 text-sm mb-6">Share your dimensions, layout, and motor preferences and our Miami team will put together a full component list and pricing.</p>
              <Link href="/contact" className="block w-full text-center bg-secondary text-primary font-black uppercase px-6 py-4 rounded text-sm tracking-widest hover:bg-secondary/90 transition-colors mb-4">
                Contact Us Today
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
