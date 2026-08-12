import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle, ArrowRight, Phone, Package, Truck, Wrench, Layers } from "lucide-react";

const sampleProducts = [
  {
    name: "Square Tube 2x2",
    desc: "Versatile 2x2 inch hollow aluminum square tube used for fence frames, pergola components, handrails, and structural applications.",
    specs: ["Size: 2\" × 2\"", "Wall: 1/8\" (0.125\")", "Alloy: 6063-T5", "Stock lengths: 20 ft"],
    image: "/images/product-durafence.png",
  },
  {
    name: "Rectangular Tube 1x3",
    desc: "1x3 inch rectangular aluminum extrusion ideal for pergola louver support rails, fence capping, and decorative trim applications.",
    specs: ["Size: 1\" × 3\"", "Wall: 1/16\" (0.063\")", "Alloy: 6063-T5", "Custom cut available"],
    image: "/images/product-durafence.png",
  },
  {
    name: "L-Angle 2x2",
    desc: "Structural 2x2 inch equal-leg aluminum angle for framing, corner reinforcements, and bracket fabrication.",
    specs: ["Legs: 2\" × 2\"", "Thickness: 1/8\"", "Alloy: 6061-T6", "Stock: 20 ft"],
    image: "/images/product-durafence.png",
  },
  {
    name: "U-Channel 1x1",
    desc: "1x1 inch architectural aluminum U-channel used for glass glazing, panel edge trim, and screen framing applications.",
    specs: ["Size: 1\" × 1\"", "Wall: 1/16\"", "Alloy: 6063-T5", "Cut to length"],
    image: "/images/product-durafence.png",
  },
  {
    name: "Flat Bar 1/4\" × 2\"",
    desc: "Solid aluminum flat bar stock for gussets, mounting plates, welding blanks, and custom fabrication applications.",
    specs: ["Size: 1/4\" × 2\"", "Solid (no hollow)", "Alloy: 6061-T6", "Stock: 20 ft"],
    image: "/images/product-durafence.png",
  },
  {
    name: "Round Tube 2\" OD",
    desc: "2-inch outer diameter round aluminum tube for handrails, conduit chases, and cylindrical structural elements.",
    specs: ["OD: 2\" (outer)", "Wall: 1/8\"", "Alloy: 6063-T5", "Anodized option"],
    image: "/images/product-durafence.png",
  },
];

const features = [
  { icon: Package, title: "Full Stock in Miami", desc: "We warehouse thousands of linear feet of aluminum extrusions in Miami — tubes, angles, channels, and bars available for same-day pickup." },
  { icon: Truck, title: "Bulk Wholesale Pricing", desc: "As a manufacturer and distributor, we offer contractor volume pricing on all aluminum profiles with no minimum order on most items." },
  { icon: Wrench, title: "Cut-to-Length Service", desc: "Our Miami facility cuts any profile to your exact length, reducing jobsite waste and handling time for your crew." },
  { icon: Layers, title: "6005 & 6061 Alloy Stock", desc: "We stock structural-grade alloys — 6005-T5 and 6061-T6 — alongside standard 6063-T5 architectural profiles for demanding applications." },
];

export default function AluminumPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/images/aluminum-factory.png" alt="Miami Aluminum Extrusion Manufacturing" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/50" />
        </div>
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/" className="text-xs text-white/50 hover:text-white uppercase tracking-widest font-bold">Home</Link>
              <span className="text-white/30">/</span>
              <span className="text-xs text-secondary uppercase tracking-widest font-bold">Aluminum Profiles</span>
            </div>
            <span className="inline-block bg-secondary text-primary font-bold text-xs uppercase px-3 py-1.5 rounded mb-5 tracking-widest">
              Miami Manufacturer & Distributor
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tight leading-tight mb-5">
              Aluminum Profiles <br /><span className="text-secondary">Miami, FL</span>
            </h1>
            <p className="text-gray-200 text-lg leading-relaxed max-w-2xl mb-8">
              Steelpower USA stocks and distributes structural and architectural aluminum extrusions in Miami. Square tubes, rectangular tubes, angles, channels, and flat bars — available for same-day contractor pickup with wholesale pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-secondary text-primary font-black uppercase px-7 py-3.5 rounded text-sm tracking-widest hover:bg-secondary/90 transition-colors">
                Get Pricing <ArrowRight className="h-4 w-4" />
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
            Aluminum Extrusion Distributor in Miami
          </h2>
          <div className="text-gray-600 text-lg leading-relaxed space-y-4">
            <p>
              Steelpower USA is Miami's go-to source for aluminum extrusions used in construction, fabrication, and manufacturing. We stock a comprehensive inventory of standard profiles — square tubes, rectangular tubes, L-angles, U-channels, and flat bars — in multiple alloy grades and wall thicknesses, available for same-day pickup at our Miami facility.
            </p>
            <p>
              As both a manufacturer and distributor, we understand what South Florida contractors and fabricators need: consistent quality, local availability, and prices that make projects profitable. Our aluminum stock supports fence fabricators, pergola builders, screen enclosure contractors, sign fabricators, and general contractors throughout Miami-Dade, Broward, and Palm Beach counties.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mb-3">Why Miami Fabricators Buy From Us</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Local stock, wholesale pricing, and cut-to-length service — everything Miami contractors need.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-gray-900/10 rounded-lg flex items-center justify-center mb-4">
                  <f.icon className="h-6 w-6 text-gray-700" />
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
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mt-2 mb-3">Aluminum Profile Selection</h2>
            <p className="text-gray-500 max-w-2xl">A sample of our aluminum extrusion stock. Contact us for full profile catalog, alloy specs, and current wholesale pricing.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleProducts.map((p) => (
              <div key={p.name} className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-gray-700 transition-all">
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

      {/* Alloy Table */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl font-heading font-black uppercase text-gray-900 mb-6">Aluminum Alloy Guide</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-5 py-3 font-bold uppercase tracking-wider text-xs">Alloy</th>
                  <th className="text-left px-5 py-3 font-bold uppercase tracking-wider text-xs">Temper</th>
                  <th className="text-left px-5 py-3 font-bold uppercase tracking-wider text-xs">Best For</th>
                  <th className="text-left px-5 py-3 font-bold uppercase tracking-wider text-xs">Weldable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { alloy: "6063", temper: "T5", use: "Architectural trim, decorative extrusions, screen framing", weld: "Yes" },
                  { alloy: "6061", temper: "T6", use: "Structural members, heavy duty fence posts, marine applications", weld: "Yes" },
                  { alloy: "6005", temper: "T5", use: "High-strength structural beams, pergola main beams", weld: "Yes" },
                  { alloy: "3105", temper: "H25", use: "Roofing panels, siding, gutter coil", weld: "Limited" },
                ].map((row) => (
                  <tr key={row.alloy} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 font-bold text-primary">{row.alloy}</td>
                    <td className="px-5 py-4 text-gray-600">{row.temper}</td>
                    <td className="px-5 py-4 text-gray-600">{row.use}</td>
                    <td className="px-5 py-4"><span className="bg-green-100 text-green-700 font-bold text-xs px-2 py-1 rounded uppercase">{row.weld}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-heading font-black uppercase mb-4">Aluminum for Miami Fabricators & Contractors</h2>
              <p className="text-white/75 text-base leading-relaxed mb-6">Our aluminum profiles support a wide range of Miami construction and fabrication industries.</p>
              <ul className="space-y-3">
                {["Fence and gate fabricators in Miami-Dade", "Pergola and shade structure contractors", "Screen enclosure fabricators in Broward County", "Sign and awning manufacturers", "General contractors needing structural extrusions", "Architectural millwork and custom fabrication shops"].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/80 text-sm">
                    <CheckCircle className="h-4 w-4 text-secondary shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-black uppercase text-secondary mb-4">Request Aluminum Pricing</h3>
              <p className="text-white/70 text-sm mb-6">Tell us the profiles and quantities you need and our Miami team will provide wholesale pricing within 1 business day.</p>
              <Link href="/contact" className="block w-full text-center bg-secondary text-primary font-black uppercase px-6 py-4 rounded text-sm tracking-widest hover:bg-secondary/90 transition-colors mb-4">
                Contact Our Team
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
