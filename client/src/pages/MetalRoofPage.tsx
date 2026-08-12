import { Link } from "wouter";
import { useState, useRef } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle, ArrowRight, Phone, Shield, Zap, Droplets, Wind, Upload, X, FileImage, CheckCircle2 } from "lucide-react";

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

function RoofForm() {
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: "", phone: "", email: "",
    projectType: "", roofType: "",
    addrNumber: "", addrStreet: "", addrAvenue: "",
    addrCircle: "", addrDrive: "", addrCity: "", addrZip: "",
    comments: "",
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
    "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-colors bg-white";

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
              Our Miami team will review your roof request and respond within 1 business day. /{" "}
              Nuestro equipo revisará su solicitud de techo y responderá en 1 día hábil.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFiles([]);
                setForm({ name:"",phone:"",email:"",projectType:"",roofType:"",addrNumber:"",addrStreet:"",addrAvenue:"",addrCircle:"",addrDrive:"",addrCity:"",addrZip:"",comments:"" });
              }}
              className="text-blue-900 font-bold text-sm uppercase tracking-widest hover:text-secondary transition-colors"
            >
              Submit Another / Enviar Otro
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50" id="roof-form">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-secondary text-primary font-black text-xs uppercase px-3 py-1.5 rounded tracking-widest mb-4">
            Formulario 3 — Roofs / Techos
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-black uppercase text-gray-900 mb-3">
            Request a Roof Quote
          </h2>
          <p className="text-gray-500 text-base">
            Fill out the form below and our Miami team will respond within 1 business day. /{" "}
            <span className="italic">Complete el formulario y nuestro equipo responderá en 1 día hábil.</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          {/* ── SECTION 1: CONTACT ── */}
          <div className="bg-blue-950 px-8 py-4">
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
          <div className="bg-blue-950 px-8 py-4">
            <h3 className="text-white font-black uppercase tracking-widest text-sm">
              Section 2 — Project Information / Información del Proyecto
            </h3>
          </div>

          <div className="px-8 py-8 space-y-6">

            <div className="grid md:grid-cols-2 gap-5">
              {/* Type of Project */}
              <div>
                <label className={labelClass}>
                  Type of Project / Tipo de Proyecto
                </label>
                <select
                  name="projectType" value={form.projectType} onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select / Seleccionar</option>
                  <option value="full">Materials, Installation and Permits / Materiales, Instalación y Permisos</option>
                  <option value="materials">Only Materials / Solo Materiales</option>
                </select>
              </div>

              {/* Type of Roof */}
              <div>
                <label className={labelClass}>
                  Type of Roof / Tipo de Techo
                </label>
                <select
                  name="roofType" value={form.roofType} onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select / Seleccionar</option>
                  <option value="metal">Metal</option>
                  <option value="tile">Roof Tile / Teja</option>
                  <option value="shingles">Shingles / Tablillas</option>
                </select>
              </div>
            </div>

            {/* Property Address */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-gray-100" />
                <p className={`${labelClass} mb-0 whitespace-nowrap`}>
                  Property Address / Dirección de la Propiedad
                </p>
                <div className="flex-1 h-px bg-gray-100" />
              </div>

              {/* Row 1: Number + Street + Avenue */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1.5">
                    6.1 Number / Número
                  </label>
                  <input
                    type="text" name="addrNumber"
                    value={form.addrNumber} onChange={handleChange}
                    placeholder="e.g. 5300"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1.5">
                    6.2 Street / Calle
                  </label>
                  <input
                    type="text" name="addrStreet"
                    value={form.addrStreet} onChange={handleChange}
                    placeholder="e.g. NW 79th Ave"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1.5">
                    6.3 Avenue / Avenida
                  </label>
                  <input
                    type="text" name="addrAvenue"
                    value={form.addrAvenue} onChange={handleChange}
                    placeholder="e.g. Brickell Ave"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Row 2: Circle + Drive */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1.5">
                    6.4 Circle
                  </label>
                  <input
                    type="text" name="addrCircle"
                    value={form.addrCircle} onChange={handleChange}
                    placeholder="e.g. Coral Way Circle"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1.5">
                    6.5 Drive (Dr)
                  </label>
                  <input
                    type="text" name="addrDrive"
                    value={form.addrDrive} onChange={handleChange}
                    placeholder="e.g. Bird Rd Dr"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Row 3: City + Zip */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1.5">
                    6.6 City / Ciudad
                  </label>
                  <input
                    type="text" name="addrCity"
                    value={form.addrCity} onChange={handleChange}
                    placeholder="e.g. Miami, FL"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1.5">
                    6.7 Zip Code / Código Postal
                  </label>
                  <input
                    type="text" name="addrZip"
                    value={form.addrZip} onChange={handleChange}
                    placeholder="e.g. 33166"
                    pattern="[0-9]{5}(-[0-9]{4})?"
                    inputMode="numeric"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Comments */}
            <div>
              <label className={labelClass}>Comments / Comentarios</label>
              <textarea
                name="comments" rows={4}
                value={form.comments} onChange={handleChange}
                placeholder="Any additional details about your roof project... / Detalles adicionales sobre su proyecto de techo..."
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
                className="mt-1 border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-blue-900 hover:bg-blue-50/40 transition-all group"
              >
                <Upload className="h-8 w-8 text-gray-300 group-hover:text-blue-900 mx-auto mb-3 transition-colors" />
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
                      <FileImage className="h-4 w-4 text-blue-900 shrink-0" />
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
                className="w-full flex items-center justify-center gap-2 bg-blue-950 text-white font-black uppercase px-8 py-4 rounded-xl text-sm tracking-widest hover:bg-blue-900 transition-colors shadow-sm"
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

      {/* Roof Quote Form */}
      <RoofForm />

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
