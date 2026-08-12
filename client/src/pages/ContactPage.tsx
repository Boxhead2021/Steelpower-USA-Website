import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Link } from "wouter";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const productOptions = [
  "Metal Fence / Durafence",
  "Metal Roof Panels",
  "Pergola Systems",
  "Seamless Gutters",
  "Aluminum Profiles / Extrusions",
  "Powder Coating Service",
  "Welding & Fabrication",
  "Multiple Products",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "",
    projectType: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-4">
            <Link href="/" className="text-xs text-white/50 hover:text-white uppercase tracking-widest font-bold">Home</Link>
            <span className="text-white/30">/</span>
            <span className="text-xs text-secondary uppercase tracking-widest font-bold">Contact Us</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tight text-white mb-4">
            Contact <span className="text-secondary">Steelpower USA</span>
          </h1>
          <p className="text-white/75 text-lg max-w-2xl">
            Get pricing, request samples, or discuss your Miami project with our team. We respond within 1 business day and offer same-day will-call pickup at our Miami facility.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-gray-50 flex-grow">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">

            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-xl font-black uppercase text-gray-900 mb-6">Our Miami Office</h2>
                <ul className="space-y-5">
                  <li className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-1">Address</div>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        5300 NW 79th Ave, Suite 100<br />
                        Doral, FL 33166<br />
                        (Miami-Dade County)
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-1">Phone</div>
                      <a href="tel:+13055550100" className="text-primary font-bold hover:text-secondary transition-colors">
                        (305) 555-0100
                      </a>
                      <p className="text-gray-400 text-xs mt-0.5">Mon–Fri: 7am–5pm EST</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-1">Email</div>
                      <a href="mailto:info@steelpowerusa.com" className="text-primary font-bold hover:text-secondary transition-colors text-sm">
                        info@steelpowerusa.com
                      </a>
                      <p className="text-gray-400 text-xs mt-0.5">Response within 1 business day</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-1">Hours</div>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        Mon – Fri: 7:00 AM – 5:00 PM<br />
                        Saturday: 8:00 AM – 12:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Quick Links */}
              <div className="bg-primary text-white rounded-xl p-8">
                <h3 className="font-black uppercase text-sm tracking-widest mb-5">Explore Our Products</h3>
                <ul className="space-y-2">
                  {[
                    { label: "Metal Fence", href: "/metal-fence" },
                    { label: "Metal Roof", href: "/metal-roof" },
                    { label: "Pergola Systems", href: "/pergola" },
                    { label: "Seamless Gutters", href: "/gutters" },
                    { label: "Aluminum Profiles", href: "/aluminum" },
                    { label: "Powder Coating", href: "/service/powder-coating" },
                    { label: "Welding & Fabrication", href: "/service/welding" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-white/70 hover:text-secondary transition-colors font-medium flex items-center gap-2">
                        <span className="text-secondary">→</span> {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 md:p-10">
                {submitted ? (
                  <div className="text-center py-16">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-5" />
                    <h2 className="text-3xl font-black uppercase text-gray-900 mb-3">Message Sent!</h2>
                    <p className="text-gray-500 text-lg max-w-md mx-auto">
                      Thank you for reaching out to Steelpower USA. Our Miami team will contact you within 1 business day.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-8 text-primary font-bold text-sm uppercase tracking-widest hover:text-secondary transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-black uppercase text-gray-900 mb-2">Request a Quote or Info</h2>
                    <p className="text-gray-500 text-sm mb-8">Fill out the form below and our Miami team will follow up within 1 business day.</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-gray-700 mb-1.5">Full Name *</label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={form.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-gray-700 mb-1.5">Company Name</label>
                          <input
                            type="text"
                            name="company"
                            value={form.company}
                            onChange={handleChange}
                            placeholder="ABC Contractors LLC"
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-gray-700 mb-1.5">Email Address *</label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            placeholder="john@abccontractors.com"
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-gray-700 mb-1.5">Phone Number *</label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="(305) 555-0000"
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-gray-700 mb-1.5">Product Interest *</label>
                          <select
                            name="product"
                            required
                            value={form.product}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white"
                          >
                            <option value="">Select a product...</option>
                            {productOptions.map((opt) => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-gray-700 mb-1.5">Project Type</label>
                          <select
                            name="projectType"
                            value={form.projectType}
                            onChange={handleChange}
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white"
                          >
                            <option value="">Select type...</option>
                            <option>Residential</option>
                            <option>Commercial</option>
                            <option>Industrial</option>
                            <option>Government / Municipal</option>
                            <option>HOA / Community</option>
                            <option>Hospitality</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-700 mb-1.5">Project Details / Message *</label>
                        <textarea
                          name="message"
                          required
                          rows={6}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Describe your project: dimensions, quantities, colors, location in South Florida, timeline, and any other details..."
                          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-primary text-white font-black uppercase px-8 py-4 rounded-lg text-sm tracking-widest hover:bg-primary/90 transition-colors shadow-sm"
                      >
                        <Send className="h-4 w-4" /> Send Quote Request
                      </button>

                      <p className="text-xs text-gray-400 text-center">
                        By submitting this form you agree to be contacted by Steelpower USA regarding your project inquiry. We respect your privacy and do not share your information.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-heading font-black uppercase mb-4">Serving All of South Florida</h2>
          <p className="text-white/60 text-sm mb-6 max-w-xl mx-auto">
            Our Miami manufacturing facility supplies contractors across the entire South Florida region.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Miami", "Hialeah", "Doral", "Coral Gables", "Kendall", "Homestead", "Miami Beach", "Aventura", "Fort Lauderdale", "Pompano Beach", "Boca Raton", "West Palm Beach", "Florida Keys"].map((city) => (
              <span key={city} className="bg-white/5 border border-white/10 text-white/70 font-bold text-xs uppercase px-3 py-1.5 rounded-full">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
