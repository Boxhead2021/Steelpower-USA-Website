import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <div className="relative h-[90vh] min-h-[600px] w-full overflow-hidden bg-slate-900">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/images/hero-home.png")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto h-full px-4 md:px-6 flex flex-col justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl space-y-6"
        >
          <div className="inline-block bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
            Precision Metal Fabrication
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold uppercase leading-tight text-white tracking-tighter">
            Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-500">Strength</span>.<br/>
            Designed for <span className="text-secondary">Life</span>.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 max-w-xl leading-relaxed border-l-4 border-secondary pl-4">
            Premium Durafence, metal roofing, and custom aluminum structures. Engineering excellence for your home or business.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-bold uppercase tracking-wider text-base h-12 px-8">
              Get a Free Quote
            </Button>
            <Button variant="outline" size="lg" className="border-white/20 bg-white/5 text-white hover:bg-white/10 font-bold uppercase tracking-wider text-base h-12 px-8 backdrop-blur-sm">
              View Our Work <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Bottom Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-secondary" />
    </div>
  );
}