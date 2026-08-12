import { Link } from "wouter";
import { useState, useRef } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  CheckCircle, ArrowRight, Phone, Shield, Zap, Palette,
  ThumbsUp, Clock, Upload, X, FileImage, CheckCircle2, Layers
} from "lucide-react";

// ─── SEO DATA ────────────────────────────────────────────────────────────────

const features = [
  {
    icon: Shield,
    title: "AAMA 2604 & 2605 Certified",
    desc: "Our coatings meet the highest Architectural Aluminum Manufacturers Association standards — mandatory for Miami's coastal corrosion environment.",
  },
  {
    icon: Palette,
    title: "200+ Custom Colors",
    desc: "RAL, Pantone, and custom color-matched finishes available. Match any architectural spec, HOA requirement, or brand palette.",
  },
  {
    icon: Zap,
    title: "Salt-Spray Resistant",
    desc: "Engineered for Miami-Dade's coastal salt air. Our pre-treatment and topcoat process creates a barrier that outlasts liquid paint 3–5×.",
  },
  {
    icon: ThumbsUp,
    title: "High-Volume Capacity",
    desc: "Large batch capability for commercial and industrial projects — fence panels, pergola systems, storefront frames, and more.",
  },
  {
    icon: Clock,
    title: "Fast Miami Turnaround",
    desc: "Our in-house Miami facility means no shipping to out-of-state coaters. Most jobs completed within 3–5 business days.",
  },
  {
    icon: Layers,
    title: "Multi-Stage Pre-Treatment",
    desc: "Every part goes through a 5-stage chemical wash and phosphate conversion before coating — guaranteeing adhesion and long-term performance.",
  },
];

const processSteps = [
  { num: "01", title: "Intake & Inspection", desc: "We inspect all parts for surface defects, oil, and contamination before processing begins." },
  { num: "02", title: "Surface Pre-Treatment", desc: "5-stage chemical wash — alkaline clean, rinse, iron phosphate conversion, DI rinse, and seal." },
  { num: "03", title: "Masking & Hang", desc: "Parts are masked per customer spec and hung on conveyor racks for uniform coating coverage." },
  { num: "04", title: "Electrostatic Application", desc: "Powder is electrostatically charged and sprayed — achieving 95%+ transfer efficiency and even film build." },
  { num: "05", title: "Cure Oven", desc: "Parts pass through our industrial cure oven at 375–400°F — cross-linking the polymer for a hard, durable finish." },
  { num: "06", title: "QC Inspection & Release", desc: "Thickness, adhesion, and appearance are checked before parts are packaged and released to the customer." },
];

const applications = [
  "Aluminum fence slats, posts, gates, and hardware",
  "Pergola beams, columns, louver blades, and brackets",
  "Structural aluminum extrusions and profiles",
  "Commercial storefront frames and curtain wall trim",
  "Seamless gutter systems and downspouts",
  "Custom steel and aluminum fabrications",
  "Architectural millwork and railings",
  "Outdoor furniture and recreational equipment",
];

// ─── FORM ────────────────────────────────────────────────────────────────────

function ServicesForm() {
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: "", phone: "", email: "",
    description: "", comments: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
    "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white";

  if (submitted) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-14">
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-5" />
            <h2 className="text-3xl font-black uppercase text-gray-900 mb-3">
              Request Submitted! / ¡Solicitud Enviada!
            </h2>
            <p className="text-gray-500 text-base max-w-md mx-auto mb-8">
              Our Miami team will review your service request and respond within 1 business day. /{" "}
              Nuestro equipo revisará su solicitud y responderá en 1 día hábil.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFiles([]);
                setForm({ name: "", phone: "", email: "", description: "", comments: "" });
              }}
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
    <section className="py-20 bg-gray-50" id="services-form">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-secondary text-primary font-black text-xs uppercase px-3 py-1.5 rounded tracking-widest mb-4">
            Formulario 5
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-black uppercase text-gray-900 mb-3">
            Powder Coating, Welding & Plasma Cutting
          </h2>
          <p className="text-gray-500 text-base">
            Describe your project and our Miami team will respond within 1 business day with pricing. /{" "}
            <span className="italic">Describa su proyecto y nuestro equipo responderá en 1 día hábil con precios.</span>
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
          <div className="bg-primary px-8 py-4">
            <h3 className="text-white font-black uppercase tracking-widest text-sm">
              Section 2 — Project Information / Información del Proyecto
            </h3>
          </div>

          <div className="px-8 py-8 space-y-6">

            {/* Description — required */}
            <div>
              <label className={labelClass}>
                Description of Requested Service or Project / Descripción del Servicio o Proyecto Requerido{" "}
                <span className="text-red-500">*</span>
              </label>
              <textarea
                name="description" rows={6} required
                value={form.description} onChange={handleChange}
                placeholder={
                  "Describe the service you need in detail:\n" +
                  "— Powder Coating: material type, dimensions, quantity, color\n" +
                  "— Welding: material, joint type, drawings attached?\n" +
                  "— Plasma Cutting: thickness, shape, DXF file available?\n\n" +
                  "Describa el servicio que necesita en detalle..."
                }
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* File Upload */}
            <div>
              <label className={labelClass}>
                Upload Images, Drawings or Specifications / Subir Imágenes, Planos o Especificaciones
                <span className="ml-2 text-gray-400 normal-case font-medium tracking-normal">
                  (JPG, PNG, PDF — max 10 files / archivos — optional / opcional)
                </span>
              </label>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="mt-1 border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-all group"
              >
                <Upload className="h-8 w-8 text-gray-300 group-hover:text-primary mx-auto mb-3 transition-colors" />
                <p className="text-sm text-gray-500 font-medium">
                  Click to upload files / Haz clic para subir archivos
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  JPG, JPEG, PNG, PDF — up to 10 files / hasta 10 archivos
                </p>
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
                      <FileImage className="h-4 w-4 text-primary shrink-0" />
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

              {/* File count badge */}
              {files.length > 0 && (
                <p className="text-xs text-gray-400 mt-2 text-right">
                  {files.length} / 10 files uploaded / archivos subidos
                </p>
              )}
            </div>

            {/* Additional Comments — optional */}
            <div>
              <label className={labelClass}>
                Additional Comments / Comentarios Adicionales
                <span className="ml-2 text-gray-400 normal-case font-medium tracking-normal">(optional / opcional)</span>
              </label>
              <textarea
                name="comments" rows={3}
                value={form.comments} onChange={handleChange}
                placeholder="Any other details, timeline requirements, or questions... / Otros detalles, plazos u observaciones..."
                className={`${inputClass} resize-none`}
              />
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

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default function PowderCoatingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/powder-coating.png"
            alt="Powder Coating Miami — Steelpower USA"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/70 to-gray-900/20" />
        </div>
        <div className="relative container mx-auto px-4 py-20 md:py-36">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/" className="text-xs text-white/50 hover:text-white uppercase tracking-widest font-bold">Home</Link>
              <span className="text-white/30">/</span>
              <span className="text-xs text-white/50 hover:text-white uppercase tracking-widest font-bold">Services</span>
              <span className="text-white/30">/</span>
              <span className="text-xs text-secondary uppercase tracking-widest font-bold">Powder Coating</span>
            </div>
            <span className="inline-block bg-secondary text-primary font-bold text-xs uppercase px-3 py-1.5 rounded mb-5 tracking-widest">
              Miami In-House Service
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tight leading-tight mb-5">
              Powder Coating <br />
              <span className="text-secondary">Miami, FL</span>
            </h1>
            <p className="text-gray-200 text-lg leading-relaxed max-w-2xl mb-10">
              Steelpower USA operates a full-service powder coating facility in Miami, delivering AAMA-certified, salt-spray resistant finishes for aluminum fence, pergola, storefront, and structural metal products — all processed in-house with 3–5 day turnaround.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#services-form"
                className="inline-flex items-center justify-center gap-2 bg-secondary text-primary font-black uppercase px-7 py-3.5 rounded text-sm tracking-widest hover:bg-secondary/90 transition-colors"
              >
                Request a Quote <ArrowRight className="h-4 w-4" />
              </a>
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

      {/* SEO Intro */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mb-5">
            Miami's Premier Powder Coating Shop
          </h2>
          <div className="text-gray-600 text-lg leading-relaxed space-y-4">
            <p>
              Powder coating is the superior finishing solution for aluminum and steel products in South Florida's demanding climate. Unlike liquid paint, powder coating is applied electrostatically as a dry powder and then cured under heat — creating a finish that is far harder, more flexible, and more corrosion-resistant than any brush or spray-applied alternative.
            </p>
            <p>
              At Steelpower USA's Miami powder coating facility, we process aluminum fence components, pergola systems, structural extrusions, commercial storefronts, and custom fabricated parts daily. As a local Miami manufacturer and coater, we eliminate the weeks-long lead times of shipping to out-of-state coating shops — most production orders are completed in 3 to 5 business days right here in Doral.
            </p>
            <p>
              Our coatings meet AAMA 2604 and AAMA 2605 certification standards — the architectural industry benchmark for durability, UV resistance, and salt-spray resistance. This is especially critical for South Florida properties within 1,000 feet of the ocean, where salt-air corrosion can destroy inferior finishes within months.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-secondary font-bold text-xs uppercase tracking-widest">Why Choose Us</span>
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mt-2 mb-3">
              Miami's Most Capable Powder Coater
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              In-house facility, AAMA-certified finishes, fast turnaround — purpose-built for South Florida's construction and fabrication industry.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-1.5">{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-secondary font-bold text-xs uppercase tracking-widest">How It Works</span>
            <h2 className="text-3xl font-heading font-black uppercase text-gray-900 mt-2 mb-3">
              Our 6-Step Powder Coating Process
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Every part processed at our Miami facility goes through the same rigorous 6-step procedure for guaranteed adhesion and durability.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {processSteps.map((step) => (
              <div key={step.num} className="relative bg-gray-50 rounded-xl p-6 border border-gray-100">
                <div className="text-5xl font-black text-primary/10 absolute top-4 right-5 leading-none select-none">
                  {step.num}
                </div>
                <div className="relative">
                  <div className="text-xs font-black text-secondary uppercase tracking-widest mb-2">Step {step.num}</div>
                  <h3 className="font-black text-gray-900 text-base mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications + SEO */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-heading font-black uppercase mb-5">
                What We Powder Coat in Miami
              </h2>
              <p className="text-white/75 text-base leading-relaxed mb-7">
                Our Miami facility processes a wide range of aluminum and steel products for contractors, fabricators, and manufacturers throughout South Florida:
              </p>
              <ul className="space-y-3">
                {applications.map((app) => (
                  <li key={app} className="flex items-start gap-3 text-white/85 text-sm">
                    <CheckCircle className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                    {app}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              {/* Miami SEO text block */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-7">
                <h3 className="font-black uppercase text-secondary text-sm tracking-widest mb-4">
                  Serving Miami-Dade & Broward Contractors
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                  We are conveniently located in Doral, Miami-Dade County — minutes from Miami International Airport and the major construction supply corridors of NW 79th Avenue and the Palmetto Expressway.
                </p>
                <p className="text-white/70 text-sm leading-relaxed">
                  General contractors, fence installers, pergola fabricators, and aluminum distributors throughout Hialeah, Medley, Opa-locka, Sweetwater, Kendall, and Fort Lauderdale use Steelpower USA as their primary Miami powder coating partner.
                </p>
              </div>

              {/* Also offer */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-7">
                <h3 className="font-black uppercase text-secondary text-sm tracking-widest mb-4">
                  Also Available
                </h3>
                <ul className="space-y-3">
                  {[
                    { label: "Welding & Fabrication", href: "/service/welding", desc: "Certified TIG & MIG aluminum welding for custom gates and structural components." },
                    { label: "Custom Plasma Cutting", href: "/contact", desc: "CNC plasma cutting for decorative panels, grates, and custom profiles." },
                  ].map((s) => (
                    <li key={s.label}>
                      <Link href={s.href} className="font-bold text-white hover:text-secondary transition-colors text-sm">
                        → {s.label}
                      </Link>
                      <p className="text-white/60 text-xs mt-0.5 ml-4">{s.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Powder Coating vs Paint — SEO content */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl font-heading font-black uppercase text-gray-900 mb-8">
            Powder Coating vs. Liquid Paint in Miami
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-5 py-3 font-bold uppercase tracking-wider text-xs">Property</th>
                  <th className="text-left px-5 py-3 font-bold uppercase tracking-wider text-xs">Powder Coating</th>
                  <th className="text-left px-5 py-3 font-bold uppercase tracking-wider text-xs">Liquid Paint</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { prop: "Lifespan (Miami climate)", pc: "15–25+ years", lp: "3–7 years" },
                  { prop: "Salt-air corrosion resistance", pc: "Excellent (AAMA certified)", lp: "Moderate" },
                  { prop: "UV fade resistance", pc: "Very high", lp: "Moderate to low" },
                  { prop: "Impact / chip resistance", pc: "Superior (flexible bond)", lp: "Susceptible to chipping" },
                  { prop: "VOC emissions", pc: "Near zero", lp: "High (solvent-based)" },
                  { prop: "Color consistency", pc: "Uniform, no runs or sags", lp: "Variable, prone to runs" },
                ].map((row) => (
                  <tr key={row.prop} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-gray-800">{row.prop}</td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-1.5 text-green-700 font-bold text-xs">
                        <CheckCircle className="h-3.5 w-3.5" /> {row.pc}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500">{row.lp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Formulario 5 */}
      <ServicesForm />

      <Footer />
    </div>
  );
}
