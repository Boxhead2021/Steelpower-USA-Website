import { Ruler, ShieldCheck, Clock, CheckCircle2 } from "lucide-react";

const features = [
  {
    title: "Precision Engineering",
    description: "CNC-driven fabrication ensures every cut and fold is exact to the millimeter.",
    icon: Ruler
  },
  {
    title: "Hurricane Ready",
    description: "Built to withstand the toughest Florida weather conditions and wind loads.",
    icon: ShieldCheck
  },
  {
    title: "Fast Turnaround",
    description: "Local manufacturing means faster delivery times for your custom projects.",
    icon: Clock
  },
  {
    title: "Lifetime Warranty",
    description: "We stand behind our craftsmanship with comprehensive warranty coverage.",
    icon: CheckCircle2
  }
];

export function WhyChooseUs() {
  return (
    <section id="features" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" 
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} 
      />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-secondary text-sm font-bold uppercase tracking-widest mb-2">Why Steelpower</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold uppercase tracking-tight mb-6">
              The Steelpower <br/>Standard
            </h3>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              In an industry full of shortcuts, we take the long road to perfection. 
              Our state-of-the-art facility utilizes the latest in metal fabrication technology 
              to deliver results that are not just structural, but architectural.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="bg-slate-800 p-3 rounded h-fit shrink-0 text-secondary">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-wide mb-1">{feature.title}</h4>
                    <p className="text-sm text-slate-400">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 border-2 border-secondary/30 translate-x-4 translate-y-4 rounded-sm" />
            <div className="bg-slate-800 aspect-square rounded-sm overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-transparent z-10 mix-blend-multiply" />
              <img 
                src="/images/product-durafence.png" 
                alt="Quality Craftsmanship" 
                className="w-full h-full object-cover grayscale contrast-125"
              />
              <div className="absolute bottom-8 left-8 right-8 z-20">
                <div className="text-5xl font-bold text-white mb-2">100%</div>
                <div className="text-sm uppercase tracking-widest text-secondary font-bold">Made in USA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}