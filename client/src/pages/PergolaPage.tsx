import { Link } from "wouter";
import { useState, useRef } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle, ArrowRight, Phone, Sun, Wind, Settings, Star, Upload, X, FileImage, CheckCircle2 } from "lucide-react";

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

function PergolaForm() {
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: "", phone: "", email: "",
    length: "", width: "", height: "",
    installationType: "", panelType: "",
    color: "", mountingSurface: "",
    installation: "", comments: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const incoming = Array.from(e.target.files).filter((f) =>
      ["image/jpeg", "image/png", "application/pdf"].includes(f.type)
    );
    setFiles((prev) => [...prev, ...incoming].slice(0, 10));
    e.target.value = "";
  };

  const removeFile = (idx: number) =>
    setFiles((prev) => prev.filter((_, i) => i !== idx));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const labelClass = "block text-xs font-black uppercase tracking-widest text-gray-700 mb-1.5";
  const inputClass =
    "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-emerald-800 focus:ring-1 focus:ring-emerald-800 transition-colors bg-white";

  if (submitted) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-14">
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-5" />
            <h2 className="text-3xl font-black uppercase text-gray-900 mb-3">
              Form Submitted! / ¡Formulario Enviado!
            </h2>
            <p className="text-gray-500 text-base max-w-md mx-auto mb-8">
              Our Miami team will review your Pergola request and respond within 1 business day. /{" "}
              Nuestro equipo de Miami revisará su solicitud y responderá en 1 día hábil.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFiles([]);
                setForm({ name:"",phone:"",email:"",length:"",width:"",height:"",installationType:"",panelType:"",color:"",mountingSurface:"",installation:"",comments:"" });
              }}
              className="text-emerald-800 font-bold text-sm uppercase tracking-widest hover:text-secondary transition-colors"
            >
              Submit Another / Enviar Otro
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50" id="pergola-form">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-secondary text-primary font-black text-xs uppercase px-3 py-1.5 rounded tracking-widest mb-4">
            Formulario 2 — Pergola
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-black uppercase text-gray-900 mb-3">
            Request a Pergola Quote
          </h2>
          <p className="text-gray-500 text-base">
            Fill out the form below and our Miami team will respond within 1 business day. /{" "}
            <span className="italic">Complete el formulario y nuestro equipo responderá en 1 día hábil.</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          {/* ── SECTION 1: CONTACT ── */}
          <div className="bg-emerald-950 px-8 py-4">
            <h3 className="text-white font-black uppercase tracking-widest text-sm">
              Section 1 — Contact Information / Información de Contacto
            </h3>
          </div>

          <div className="px-8 py-8 space-y-5 border-b border-gray-100">
            {/* Name */}
            <div>
              <label className={labelClass}>
                Name / Nombre <span className="text-red-500">*</span>
              </label>
              <input
                type="text" name="name" required
                value={form.name} onChange={handleChange}
                placeholder="John Doe / Juan García"
                className={inputClass}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* Phone */}
              <div>
                <label className={labelClass}>
                  Phone / Teléfono <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel" name="phone" required
                  value={form.phone} onChange={handleChange}
                  placeholder="(305) 555-0000"
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label className={labelClass}>
                  E-mail / Correo Electrónico <span className="text-red-500">*</span>
                </label>
                <input
                  type="email" name="email" required
                  value={form.email} onChange={handleChange}
                  placeholder="correo@ejemplo.com"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* ── SECTION 2: PROJECT ── */}
          <div className="bg-emerald-950 px-8 py-4">
            <h3 className="text-white font-black uppercase tracking-widest text-sm">
              Section 2 — Project Information / Información del Proyecto
            </h3>
          </div>

          <div className="px-8 py-8 space-y-6">

            {/* Dimensions */}
            <div>
              <p className={labelClass}>Dimensions / Dimensiones (feet / pies)</p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: "length", label: "Length / Largo" },
                  { name: "width",  label: "Width / Ancho"  },
                  { name: "height", label: "Height / Alto"  },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5">
                      {field.label}
                    </label>
                    <div className="relative">
                      <input
                        type="number" min="0"
                        name={field.name}
                        value={form[field.name as keyof typeof form]}
                        onChange={handleChange}
                        placeholder="0"
                        className={`${inputClass} pr-12`}
                      />
                      <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-xs font-bold text-gray-400 pointer-events-none">
                        ft
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* Type of Installation */}
              <div>
                <label className={labelClass}>
                  Type of Installation / Tipo de Instalación
                </label>
                <select
                  name="installationType"
                  value={form.installationType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select / Seleccionar</option>
                  <option value="freestanding">Freestanding / Independiente</option>
                  <option value="attached">Attached / Adjunta</option>
                </select>
              </div>

              {/* Type of Panels */}
              <div>
                <label className={labelClass}>
                  Type of Panels / Tipo de Paneles
                </label>
                <select
                  name="panelType"
                  value={form.panelType}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select / Seleccionar</option>
                  <option value="interlocked">Interlocked</option>
                  <option value="connector">Connector</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* Color */}
              <div>
                <label className={labelClass}>Color / Color</label>
                <input
                  type="text" name="color"
                  value={form.color} onChange={handleChange}
                  placeholder="e.g. Bronze / Bronce"
                  className={inputClass}
                />
              </div>

              {/* Mounting Surface */}
              <div>
                <label className={labelClass}>
                  Mounting Surface / Superficie de Anclaje
                </label>
                <input
                  type="text" name="mountingSurface"
                  value={form.mountingSurface} onChange={handleChange}
                  placeholder="e.g. Concrete / Concrete"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Need Installation */}
            <div>
              <label className={labelClass}>
                Need Installation? / ¿Necesita Instalación?
              </label>
              <div className="flex gap-4 mt-1">
                {[
                  { value: "yes", label: "Yes / Sí" },
                  { value: "no",  label: "No"       },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-2.5 cursor-pointer px-5 py-3 rounded-lg border-2 transition-all font-bold text-sm flex-1 justify-center ${
                      form.installation === opt.value
                        ? "border-emerald-800 bg-emerald-50 text-emerald-900"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio" name="installation" value={opt.value}
                      checked={form.installation === opt.value}
                      onChange={handleChange}
                      className="accent-emerald-800"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div>
              <label className={labelClass}>Comments / Comentarios</label>
              <textarea
                name="comments" rows={4}
                value={form.comments} onChange={handleChange}
                placeholder="Any additional details about your project... / Detalles adicionales sobre su proyecto..."
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* File Upload */}
            <div>
              <label className={labelClass}>
                Upload Photos / Subir Fotos
                <span className="ml-2 text-gray-400 normal-case font-medium tracking-normal">
                  (JPG, PNG, PDF — optional / opcional)
                </span>
              </label>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="mt-1 border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-emerald-800 hover:bg-emerald-50/40 transition-all group"
              >
                <Upload className="h-8 w-8 text-gray-300 group-hover:text-emerald-800 mx-auto mb-3 transition-colors" />
                <p className="text-sm text-gray-500 font-medium">
                  Click to upload / Haz clic para subir
                </p>
                <p className="text-xs text-gray-400 mt-1">JPG, PNG, PDF — max 10 files</p>
                <input
                  ref={fileInputRef} type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  multiple onChange={handleFiles}
                  className="hidden"
                />
              </div>

              {files.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {files.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-lg px-4 py-2.5">
                      <FileImage className="h-4 w-4 text-emerald-800 shrink-0" />
                      <span className="text-sm text-gray-700 truncate flex-1">{f.name}</span>
                      <span className="text-xs text-gray-400 shrink-0">
                        {(f.size / 1024).toFixed(0)} KB
                      </span>
                      <button
                        type="button" onClick={() => removeFile(i)}
                        className="text-gray-400 hover:text-red-500 transition-colors ml-1"
                        aria-label="Remove file"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-emerald-950 text-white font-black uppercase px-8 py-4 rounded-xl text-sm tracking-widest hover:bg-emerald-900 transition-colors shadow-sm"
              >
                <CheckCircle className="h-5 w-5" />
                Submit Request / Enviar Solicitud
              </button>
              <p className="text-xs text-gray-400 text-center mt-3">
                Fields marked <span className="text-red-500 font-bold">*</span> are required. /{" "}
                Los campos marcados con <span className="text-red-500 font-bold">*</span> son obligatorios.
              </p>
            </div>

          </div>
        </form>
      </div>
    </section>
  );
}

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

      {/* Pergola Quote Form */}
      <PergolaForm />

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
