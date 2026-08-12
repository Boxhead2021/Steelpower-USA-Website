import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Shield, Truck, Award, Phone, ArrowRight, CheckCircle, Star, MapPin } from "lucide-react";

const categories = [
  {
    id: "metal-fence",
    name: "Metal Fence",
    tagline: "Hurricane-Rated Privacy & Security Fencing",
    description: "Miami-Dade NOA approved aluminum fence systems engineered for South Florida's coastal environment. From residential privacy slats to commercial security panels.",
    image: "/images/product-durafence.png",
    bg: "from-slate-800 to-slate-900",
    features: ["Miami-Dade NOA Approved", "Powder Coated Finish", "Salt-Air Resistant"],
  },
  {
    id: "metal-roof",
    name: "Metal Roof",
    tagline: "Standing Seam & Corrugated Roofing Panels",
    description: "Energy-efficient, impact-resistant metal roofing for Miami homes and commercial buildings. Engineered to exceed Florida Building Code requirements.",
    image: "/images/product-roof.png",
    bg: "from-blue-900 to-blue-950",
    features: ["Florida Building Code", "Energy Star Rated", "50-Year Lifespan"],
  },
  {
    id: "pergola",
    name: "Pergola Products",
    tagline: "Architectural Aluminum Pergola Systems",
    description: "Motorized louvered pergolas and shade structures crafted from marine-grade aluminum — perfect for Miami's outdoor living and hospitality projects.",
    image: "/images/product-pergola.png",
    bg: "from-emerald-800 to-emerald-950",
    features: ["Motorized Louvers", "Marine-Grade Aluminum", "Custom Fabrication"],
  },
  {
    id: "gutters",
    name: "Gutters",
    tagline: "Seamless K-Style & Half-Round Gutters",
    description: "High-capacity seamless aluminum gutters formed on-site to your exact measurements — essential for managing South Florida's heavy tropical rainfall.",
    image: "/images/product-gutters.png",
    bg: "from-amber-800 to-amber-950",
    features: ["Seamless On-Site Forming", "High-Capacity 6\" Profile", "Custom Colors"],
  },
  {
    id: "aluminum",
    name: "Aluminum Profiles",
    tagline: "Structural & Architectural Extrusions",
    description: "A full stock of aluminum tubes, channels, angles, and flat bars for Miami contractors and fabricators. Available in standard and custom profiles.",
    image: "/images/product-durafence.png",
    bg: "from-gray-700 to-gray-900",
    features: ["6005-T5 Alloy Grade", "Cut-to-Length Available", "Bulk Wholesale Pricing"],
  },
];

const services = [
  { title: "Powder Coating", href: "/service/powder-coating", desc: "AAMA-certified, salt-spray resistant powder coat finishes applied in our Miami facility. 200+ colors available." },
  { title: "Welding & Fabrication", href: "/service/welding", desc: "Certified TIG & MIG aluminum welding for custom gates, frames, and structural components meeting Miami-Dade code." },
];

const stats = [
  { value: "20+", label: "Years in Miami" },
  { value: "5,000+", label: "Projects Completed" },
  { value: "Miami-Dade", label: "NOA Approved" },
  { value: "Same-Day", label: "Will Call Available" },
];

const whyUs = [
  { icon: Shield, title: "Local Miami Manufacturer", desc: "We roll-form, extrude, and fabricate everything in our Miami facility — no middlemen, no shipping delays from overseas." },
  { icon: Truck, title: "Direct Distributor Pricing", desc: "As a manufacturer and distributor, we offer wholesale pricing to South Florida contractors, developers, and builders." },
  { icon: Award, title: "Miami-Dade NOA Certified", desc: "Our products meet and exceed Miami-Dade County Notice of Acceptance (NOA) requirements for hurricane zones." },
  { icon: Star, title: "20+ Years Experience", desc: "Serving Miami-Dade, Broward, and Palm Beach County contractors since 2005 with the highest quality metal products." },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/home-hero-banner.png"
            alt="Steelpower USA Metal Manufacturing Facility in Miami Florida"
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/70 to-gray-900/30" />
        </div>
        <div className="relative container mx-auto px-4 py-24 md:py-36 lg:py-44">
          <div className="max-w-3xl">
            <span className="inline-block bg-secondary text-primary font-bold text-xs uppercase px-3 py-1.5 rounded mb-6 tracking-widest">
              Miami's #1 Metal Manufacturer & Distributor
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black text-white uppercase tracking-tight leading-tight mb-6">
              South Florida's Premier Metal{" "}
              <span className="text-secondary">Manufacturer</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-2xl mb-10">
              Steelpower USA manufactures and distributes hurricane-rated metal fence systems, standing seam roofing, aluminum pergolas, seamless gutters, and structural extrusions — all made in Miami for Miami contractors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-secondary text-primary font-black uppercase px-8 py-4 rounded text-sm tracking-widest hover:bg-secondary/90 transition-colors">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="tel:+13055550100" className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-bold uppercase px-8 py-4 rounded text-sm tracking-widest hover:bg-white hover:text-primary transition-colors">
                <Phone className="h-4 w-4" /> (305) 555-0100
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary text-white py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-black text-secondary">{stat.value}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-white/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-secondary font-bold text-xs uppercase tracking-widest">What We Make</span>
            <h2 className="text-4xl md:text-5xl font-heading font-black text-gray-900 uppercase mt-2 mb-4">
              Our Product Lines
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Manufactured in Miami, engineered for South Florida's hurricane climate and coastal conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/${cat.id}`}
                className={`group relative rounded-xl overflow-hidden bg-gradient-to-br ${cat.bg} text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 ${i === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover object-center mix-blend-luminosity" />
                </div>
                <div className="relative p-8">
                  <span className="inline-block bg-white/10 text-white/80 text-xs font-bold uppercase px-2 py-1 rounded tracking-widest mb-4">
                    {cat.tagline}
                  </span>
                  <h3 className="text-2xl font-black uppercase mb-3">{cat.name}</h3>
                  <p className="text-white/75 text-sm leading-relaxed mb-6">{cat.description}</p>
                  <ul className="space-y-1 mb-6">
                    {cat.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs font-bold text-secondary">
                        <CheckCircle className="h-3.5 w-3.5 shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-secondary group-hover:gap-4 transition-all">
                    View Products <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-secondary font-bold text-xs uppercase tracking-widest">Why Contractors Choose Us</span>
              <h2 className="text-4xl md:text-5xl font-heading font-black text-gray-900 uppercase mt-2 mb-6">
                Built in Miami. <br />Built for Miami.
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Steelpower USA is more than a supplier — we're a local Miami manufacturer that understands the unique demands of South Florida construction: hurricane codes, salt-air corrosion, intense UV exposure, and tight project timelines.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {whyUs.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="shrink-0 w-11 h-11 bg-primary/10 rounded-lg flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1 text-sm uppercase tracking-wide">{item.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/home-hero-banner.png"
                alt="Steelpower USA Miami Manufacturing Facility"
                className="w-full rounded-xl shadow-2xl object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-6 bg-secondary text-primary p-6 rounded-xl shadow-xl">
                <div className="text-4xl font-black">A+</div>
                <div className="text-xs font-bold uppercase tracking-widest mt-1">Miami-Dade Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-secondary font-bold text-xs uppercase tracking-widest">In-House Services</span>
            <h2 className="text-4xl font-heading font-black uppercase mt-2 mb-4">Manufacturing Services</h2>
            <p className="text-white/70 max-w-xl mx-auto">
              Beyond distribution, our Miami facility offers specialized finishing and fabrication services for contractors and developers.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {services.map((s) => (
              <Link key={s.href} href={s.href} className="group bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-8 transition-all hover:-translate-y-1">
                <h3 className="text-xl font-black uppercase text-secondary mb-3">{s.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-secondary group-hover:gap-4 transition-all">
                  Learn More <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area SEO */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <MapPin className="h-8 w-8 text-secondary mx-auto mb-4" />
          <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mb-4">
            Serving All of South Florida
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            Our Miami manufacturing facility supplies metal fence, roofing, pergola, gutter, and aluminum extrusion products to contractors, builders, and developers across Miami-Dade County, Broward County, Palm Beach County, and the Florida Keys.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Miami", "Hialeah", "Doral", "Coral Gables", "Kendall", "Homestead", "Fort Lauderdale", "Boca Raton", "West Palm Beach", "Florida Keys"].map((city) => (
              <span key={city} className="bg-white border border-gray-200 text-gray-600 font-bold text-xs uppercase px-4 py-2 rounded-full shadow-sm">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-black uppercase mb-4">
            Ready to Start Your <span className="text-secondary">Miami Project?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            Get a fast quote from our Miami team. We stock locally, form on-site, and deliver across South Florida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-secondary text-primary font-black uppercase px-10 py-4 rounded text-sm tracking-widest hover:bg-secondary/90 transition-colors">
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="tel:+13055550100" className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-bold uppercase px-10 py-4 rounded text-sm tracking-widest hover:border-white transition-colors">
              <Phone className="h-4 w-4" /> Call (305) 555-0100
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
