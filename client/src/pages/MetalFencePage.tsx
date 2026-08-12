import { Link } from "wouter";
import { useState, useRef } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle, ArrowRight, Phone, Shield, Award, Wrench, Upload, X, FileImage, CheckCircle2 } from "lucide-react";

const sampleProducts = [
  {
    name: "Durafence Privacy Slat 6\"",
    desc: "6-inch aluminum horizontal privacy slat for solid panel fencing systems. Interlocking design prevents gap formation over time.",
    specs: ["Alloy: 6063-T5", "Width: 6 inches", "Available Lengths: 4–20 ft", "Finish: Powder Coated"],
    image: "/images/product-durafence.png",
  },
  {
    name: "Structural Fence Post 3x3",
    desc: "Heavy-duty 3x3 inch aluminum square post designed to anchor Durafence slat systems in concrete footings.",
    specs: ["Wall: 1/8\"", "Height: 4 ft / 6 ft / 8 ft", "Alloy: 6061-T6", "Finish: Powder Coated"],
    image: "/images/product-durafence.png",
  },
  {
    name: "U-Channel Edge Trim",
    desc: "Aluminum U-channel used to cap and finish the top and bottom edges of fence slat panels for a clean, secure look.",
    specs: ["Profile: 1\" U-Channel", "Custom cut lengths", "Alloy: 6063-T5", "Finish: Powder Coated"],
    image: "/images/product-durafence.png",
  },
  {
    name: "Pedestrian Gate Kit",
    desc: "Complete gate hardware and frame kit for single pedestrian entry gates. Includes hinges, latch, and adjustable frame.",
    specs: ["Widths: 36\" / 48\" / 60\"", "Heights: 4 ft / 6 ft", "Self-closing option", "Miami-Dade Approved"],
    image: "/images/product-durafence.png",
  },
  {
    name: "Decorative Post Cap",
    desc: "Precision-cast aluminum post cap for 3x3 posts. Prevents water infiltration and provides a finished architectural look.",
    specs: ["Fits: 3x3 posts", "Style: Flat / Pyramid", "Material: Cast Aluminum", "Finish: Powder Coated"],
    image: "/images/product-durafence.png",
  },
  {
    name: "Security Panel 4x8",
    desc: "Pre-assembled 4x8 aluminum fence panel for commercial and perimeter security applications meeting Miami-Dade standards.",
    specs: ["Size: 4 ft H × 8 ft W", "Slat spacing options", "Miami-Dade NOA", "Commercial Grade"],
    image: "/images/product-durafence.png",
  },
];

const features = [
  { icon: Shield, title: "Miami-Dade NOA Approved", desc: "All fence systems carry Miami-Dade County Notice of Acceptance for hurricane wind load compliance." },
  { icon: Award, title: "Coastal Salt-Air Resistant", desc: "Marine-grade aluminum alloys with AAMA-certified powder coat finishes engineered for South Florida's coastal environment." },
  { icon: CheckCircle, title: "Local Stock — Same Day Pickup", desc: "We stock all fence components at our Miami facility. Will-call orders available same business day for contractors." },
  { icon: Wrench, title: "Custom Fabrication", desc: "Need a non-standard height, profile, or configuration? Our Miami fabrication team handles custom orders in 3–5 business days." },
];

function DuraFenceForm() {
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    linearFeet: "",
    numDoors: "",
    color: "",
    poleDist: "",
    numLines: "",
    installation: "",
    comments: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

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
    "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white";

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
              Our Miami team will review your Dura Fence request and respond within 1 business day. /{" "}
              Nuestro equipo de Miami revisará su solicitud y responderá en 1 día hábil.
            </p>
            <button
              onClick={() => { setSubmitted(false); setFiles([]); setForm({ name:"",phone:"",email:"",linearFeet:"",numDoors:"",color:"",poleDist:"",numLines:"",installation:"",comments:"" }); }}
              className="text-primary font-bold text-sm uppercase tracking-widest hover:text-secondary transition-colors"
            >
              Submit Another / Enviar Otro
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50" id="dura-fence-form">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-secondary text-primary font-black text-xs uppercase px-3 py-1.5 rounded tracking-widest mb-4">
            Formulario 1 — Dura Fence
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-black uppercase text-gray-900 mb-3">
            Request a Dura Fence Quote
          </h2>
          <p className="text-gray-500 text-base">
            Fill out the form below and our Miami team will respond within 1 business day. /{" "}
            <span className="italic">Complete el formulario y nuestro equipo responderá en 1 día hábil.</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          {/* ── SECTION 1: CONTACT ── */}
          <div className="bg-primary px-8 py-4">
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
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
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
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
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
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="correo@ejemplo.com"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* ── SECTION 2: PROJECT ── */}
          <div className="bg-primary px-8 py-4">
            <h3 className="text-white font-black uppercase tracking-widest text-sm">
              Section 2 — Project Information / Información del Proyecto
            </h3>
          </div>

          <div className="px-8 py-8 space-y-6">

            <div className="grid md:grid-cols-2 gap-5">
              {/* Linear Feet */}
              <div>
                <label className={labelClass}>
                  Linear Feet / Pies Lineales
                </label>
                <input
                  type="number"
                  name="linearFeet"
                  min="0"
                  value={form.linearFeet}
                  onChange={handleChange}
                  placeholder="e.g. 150"
                  className={inputClass}
                />
              </div>

              {/* Number of Doors */}
              <div>
                <label className={labelClass}>
                  Number of Doors / Número de Puertas
                </label>
                <select
                  name="numDoors"
                  value={form.numDoors}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select / Seleccionar</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="3+">More than 3 / Más de 3</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* Color */}
              <div>
                <label className={labelClass}>Color / Color</label>
                <input
                  type="text"
                  name="color"
                  value={form.color}
                  onChange={handleChange}
                  placeholder="e.g. Black / Negro"
                  className={inputClass}
                />
              </div>

              {/* Distance Between Poles */}
              <div>
                <label className={labelClass}>
                  Distance Between Poles / Distancia Entre Postes
                </label>
                <select
                  name="poleDist"
                  value={form.poleDist}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select / Seleccionar</option>
                  <option value="4ft">4 feet</option>
                  <option value="6ft">6 feet</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* Number of Lines */}
              <div>
                <label className={labelClass}>
                  Number of Lines / Número de Líneas
                </label>
                <select
                  name="numLines"
                  value={form.numLines}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select / Seleccionar</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                </select>
              </div>

              {/* Need Installation */}
              <div>
                <label className={labelClass}>
                  Need Installation? / ¿Necesita Instalación?
                </label>
                <div className="flex gap-6 mt-3">
                  {[
                    { value: "yes", label: "Yes / Sí" },
                    { value: "no", label: "No" },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-2.5 cursor-pointer px-5 py-3 rounded-lg border-2 transition-all font-bold text-sm flex-1 justify-center ${
                        form.installation === opt.value
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="installation"
                        value={opt.value}
                        checked={form.installation === opt.value}
                        onChange={handleChange}
                        className="accent-primary"
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Comments */}
            <div>
              <label className={labelClass}>
                Comments / Comentarios
              </label>
              <textarea
                name="comments"
                rows={4}
                value={form.comments}
                onChange={handleChange}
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

              {/* Drop Zone */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="mt-1 border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-all group"
              >
                <Upload className="h-8 w-8 text-gray-300 group-hover:text-primary mx-auto mb-3 transition-colors" />
                <p className="text-sm text-gray-500 font-medium">
                  Click to upload / Haz clic para subir
                </p>
                <p className="text-xs text-gray-400 mt-1">JPG, PNG, PDF — max 10 files</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  multiple
                  onChange={handleFiles}
                  className="hidden"
                />
              </div>

              {/* File List */}
              {files.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {files.map((f, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-lg px-4 py-2.5"
                    >
                      <FileImage className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-sm text-gray-700 truncate flex-1">{f.name}</span>
                      <span className="text-xs text-gray-400 shrink-0">
                        {(f.size / 1024).toFixed(0)} KB
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFile(i)}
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
                className="w-full flex items-center justify-center gap-2 bg-primary text-white font-black uppercase px-8 py-4 rounded-xl text-sm tracking-widest hover:bg-primary/90 transition-colors shadow-sm"
              >
                <CheckCircle className="h-5 w-5" />
                Submit Request / Enviar Solicitud
              </button>
              <p className="text-xs text-gray-400 text-center mt-3">
                Fields marked <span className="text-red-500 font-bold">*</span> are required. /
                Los campos marcados con <span className="text-red-500 font-bold">*</span> son obligatorios.
              </p>
            </div>

          </div>
        </form>
      </div>
    </section>
  );
}

export default function MetalFencePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src="/images/fence-factory.png" alt="Miami Metal Fence Manufacturing" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50" />
        </div>
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/" className="text-xs text-white/50 hover:text-white uppercase tracking-widest font-bold">Home</Link>
              <span className="text-white/30">/</span>
              <span className="text-xs text-secondary uppercase tracking-widest font-bold">Metal Fence</span>
            </div>
            <span className="inline-block bg-secondary text-primary font-bold text-xs uppercase px-3 py-1.5 rounded mb-5 tracking-widest">
              Miami Manufacturer & Distributor
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tight leading-tight mb-5">
              Metal Fence <br /><span className="text-secondary">Miami, FL</span>
            </h1>
            <p className="text-gray-200 text-lg leading-relaxed max-w-2xl mb-8">
              Steelpower USA manufactures hurricane-rated aluminum fence systems directly in Miami. We supply residential privacy fences, commercial security panels, and custom gate systems to South Florida contractors at wholesale prices.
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
            Miami's Top Aluminum Fence Manufacturer
          </h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p>
              When Miami-Dade contractors need aluminum fencing that meets Florida's toughest wind-load standards, they come to Steelpower USA. As a direct local manufacturer, we produce every fence profile — from 6-inch privacy slats to commercial security panels — in our Miami facility, ensuring consistent quality and fast turnaround without the delays of importing overseas products.
            </p>
            <p className="mt-4">
              Our metal fence systems are engineered specifically for South Florida's environment: marine-grade alloys resist coastal salt air, AAMA powder coat finishes stand up to intense UV and tropical humidity, and every system is tested to comply with Miami-Dade's rigorous Notice of Acceptance (NOA) requirements for hurricane wind zones.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mb-3">Why Miami Contractors Choose Our Fence Systems</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Manufactured in Miami. Approved for Miami. Delivered to your jobsite.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <f.icon className="h-6 w-6 text-primary" />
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
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mt-2 mb-3">Metal Fence Components</h2>
            <p className="text-gray-500 max-w-2xl">A sample of our aluminum fence product line. Contact us for full specifications, custom profiles, and current stock availability.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleProducts.map((p) => (
              <div key={p.name} className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-primary transition-all">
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

      {/* Dura Fence Quote Form */}
      <DuraFenceForm />

      {/* SEO Applications */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-heading font-black uppercase mb-5">
                Aluminum Fence Applications in Miami
              </h2>
              <p className="text-white/75 text-base leading-relaxed mb-6">
                Our metal fence systems are installed across Miami-Dade, Broward, and Palm Beach counties for a wide range of residential and commercial applications:
              </p>
              <ul className="space-y-3">
                {[
                  "Residential privacy fencing in Coral Gables, Pinecrest & Palmetto Bay",
                  "Commercial perimeter security for industrial parks in Doral & Medley",
                  "Pool enclosure fencing compliant with Miami-Dade code",
                  "HOA community entrance and perimeter systems",
                  "Custom driveway gates and pedestrian entries",
                  "Coastal waterfront property fencing (salt-air rated)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/80 text-sm">
                    <CheckCircle className="h-4 w-4 text-secondary shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-8">
              <h3 className="text-xl font-black uppercase text-secondary mb-6">Request a Fence Quote</h3>
              <p className="text-white/70 text-sm mb-6">Tell us your project details and our Miami team will respond within 1 business day with pricing and lead time.</p>
              <Link href="/contact" className="block w-full text-center bg-secondary text-primary font-black uppercase px-6 py-4 rounded text-sm tracking-widest hover:bg-secondary/90 transition-colors">
                Contact Us Today
              </Link>
              <div className="mt-4 pt-4 border-t border-white/10 text-center">
                <a href="tel:+13055550100" className="text-white/60 text-sm hover:text-white transition-colors">
                  Or call us: <span className="font-bold text-white">(305) 555-0100</span>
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
