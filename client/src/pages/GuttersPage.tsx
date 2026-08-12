import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle, ArrowRight, Phone, Droplets, Ruler, Palette, Zap } from "lucide-react";

const sampleProducts = [
  {
    name: "6\" K-Style Seamless Gutter",
    desc: "High-capacity 6-inch K-style aluminum gutter formed seamlessly on-site to custom lengths. The industry standard for South Florida's tropical rainfall volumes.",
    specs: ["Profile: 6\" K-Style", "Material: .032\" Aluminum", "Seamless on-site formed", "Custom lengths up to 200 ft"],
    image: "/images/product-gutters.png",
  },
  {
    name: "5\" K-Style Seamless Gutter",
    desc: "Standard 5-inch K-style gutter for residential applications with moderate roof areas and conventional drainage needs.",
    specs: ["Profile: 5\" K-Style", "Material: .027\" Aluminum", "Seamless on-site formed", "30+ color options"],
    image: "/images/product-gutters.png",
  },
  {
    name: "3x4 Rectangular Downspout",
    desc: "Large-capacity 3x4 inch rectangular aluminum downspout for high-volume drainage from 6-inch gutter systems.",
    specs: ["Size: 3\" × 4\"", "Length: 10 ft sections", "Material: .019\" Aluminum", "Powder coated"],
    image: "/images/product-gutters.png",
  },
  {
    name: "Hidden Gutter Hanger",
    desc: "Heavy-duty hidden hanger with integral screw for secure gutter mounting. Eliminates visible spike-and-ferrule fasteners.",
    specs: ["Fits: 5\" and 6\" K-Style", "Screw: #10 × 1.75\"", "Material: Aluminum", "24\" on-center spacing"],
    image: "/images/product-gutters.png",
  },
  {
    name: "A/B Elbow 3x4",
    desc: "Directional elbows for routing 3x4 inch downspouts around building corners and directing water away from foundation.",
    specs: ["A-elbow: Front offset", "B-elbow: Side offset", "Fits: 3x4 downspout", "Painted match available"],
    image: "/images/product-gutters.png",
  },
  {
    name: "Gutter End Cap Set",
    desc: "Left and right aluminum end caps for K-style seamless gutters. Factory-mitered for a weather-tight seal with silicone.",
    specs: ["Fits: 5\" and 6\" K-Style", "Left + Right included", "Pre-painted", "Silicone-ready"],
    image: "/images/product-gutters.png",
  },
];

const features = [
  { icon: Droplets, title: "Seamless On-Site Forming", desc: "We form seamless gutters on-site with our mobile machines, eliminating leak-prone joints across the entire run length." },
  { icon: Ruler, title: "High-Capacity 6\" Profile", desc: "Miami's heavy tropical downpours demand 6-inch gutters. Our systems handle 3x more water volume than standard 4-inch gutters." },
  { icon: Palette, title: "30+ Custom Colors", desc: "Match any fascia or trim color with our powder coat and painted aluminum gutter selections. Pantone color matching available." },
  { icon: Zap, title: "Same-Day Contractor Supply", desc: "We stock gutter coils, hangers, downspouts, and accessories in Miami. Contractors pick up same-day for active jobs." },
];

export default function GuttersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-amber-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/images/gutter-factory.png" alt="Miami Seamless Gutter Manufacturing" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-950/90 to-amber-950/50" />
        </div>
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/" className="text-xs text-white/50 hover:text-white uppercase tracking-widest font-bold">Home</Link>
              <span className="text-white/30">/</span>
              <span className="text-xs text-secondary uppercase tracking-widest font-bold">Gutters</span>
            </div>
            <span className="inline-block bg-secondary text-primary font-bold text-xs uppercase px-3 py-1.5 rounded mb-5 tracking-widest">
              Miami Manufacturer & Distributor
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tight leading-tight mb-5">
              Seamless Gutters <br /><span className="text-secondary">Miami, FL</span>
            </h1>
            <p className="text-gray-200 text-lg leading-relaxed max-w-2xl mb-8">
              Steelpower USA manufactures and distributes seamless aluminum gutters in Miami for South Florida contractors. High-capacity 5" and 6" K-style systems formed on-site for a perfect fit with zero joint leaks.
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
            Miami's Seamless Aluminum Gutter Supplier
          </h2>
          <div className="text-gray-600 text-lg leading-relaxed space-y-4">
            <p>
              Miami receives over 61 inches of rainfall per year — one of the highest in the continental United States. Proper gutter systems aren't just a convenience in South Florida, they're essential infrastructure protecting foundations, landscaping, and building envelopes from water damage.
            </p>
            <p>
              Steelpower USA supplies aluminum gutter coils, hangers, downspouts, and accessories to gutter contractors throughout Miami-Dade, Broward, and Palm Beach counties. As a local manufacturer and distributor, we stock high volumes of .032-gauge aluminum coil and all related fittings, enabling same-day contractor pickup and bulk wholesale pricing that imported products can't match.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mb-3">Why Miami Contractors Choose Our Gutters</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">High-capacity, seamless, and locally stocked for South Florida's extreme rainfall seasons.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-amber-900/10 rounded-lg flex items-center justify-center mb-4">
                  <f.icon className="h-6 w-6 text-amber-800" />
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
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mt-2 mb-3">Gutter Systems & Accessories</h2>
            <p className="text-gray-500 max-w-2xl">A sample of our aluminum gutter product line. Contact us for coil pricing, bulk contractor discounts, and current color availability.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleProducts.map((p) => (
              <div key={p.name} className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-amber-800 transition-all">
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
      <section className="py-16 bg-amber-950 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-heading font-black uppercase mb-4">Serving Miami Gutter Contractors</h2>
              <p className="text-white/75 text-base leading-relaxed mb-6">We supply aluminum gutter systems to residential and commercial gutter contractors across all of South Florida.</p>
              <ul className="space-y-3">
                {["Residential gutter installation in Miami-Dade, Broward & Palm Beach", "Commercial building gutter systems for shopping centers and warehouses", "Townhome and condominium complex gutter systems", "Post-hurricane gutter replacement and upgrade projects", "New construction gutter supply for tract home builders", "Fascia-mounted and hanger systems for all roof types"].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/80 text-sm">
                    <CheckCircle className="h-4 w-4 text-secondary shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-black uppercase text-secondary mb-4">Get Gutter Pricing</h3>
              <p className="text-white/70 text-sm mb-6">Reach our Miami team for bulk coil pricing, contractor accounts, and same-day pickup availability.</p>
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
