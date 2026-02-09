import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Ruler, Sun } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: "durafence",
    title: "Durafence System",
    description: "Privacy meets modern aesthetics. Our aluminum slat fencing offers superior durability without the maintenance of wood.",
    image: "/images/product-durafence.png",
    icon: ShieldCheck,
  },
  {
    id: "roofing",
    title: "Metal Roofing",
    description: "Standing seam metal roofing that protects your investment for decades. Energy efficient and storm ready.",
    image: "/images/product-roof.png",
    icon: Sun,
  },
  {
    id: "pergolas",
    title: "Aluminum Pergolas",
    description: "Transform your outdoor living space with custom-designed aluminum pergolas. Shade and style in one structure.",
    image: "/images/product-pergola.png",
    icon: Ruler,
  },
  {
    id: "gutters",
    title: "Seamless Gutters",
    description: "Protect your foundation with precision-fit seamless gutters. Available in copper and aluminum finishes.",
    image: "/images/product-gutters.png",
    icon: ShieldCheck,
  }
];

export function ProductShowcase() {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-secondary text-sm font-bold uppercase tracking-widest mb-2">Our Capabilities</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-foreground uppercase tracking-tight">
              Engineered Solutions
            </h3>
            <div className="h-1 w-24 bg-secondary mt-4" />
          </div>
          <p className="text-muted-foreground max-w-md text-lg">
            We don't just bend metal; we craft architectural elements that define your property.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden border-0 bg-card shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 bg-primary text-white p-3 z-20">
                    <product.icon className="h-6 w-6" />
                  </div>
                </div>
                <CardHeader className="pt-6">
                  <h4 className="text-2xl font-bold uppercase tracking-wide group-hover:text-secondary transition-colors">
                    {product.title}
                  </h4>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                </CardContent>
                <CardFooter className="pb-6">
                  <Button variant="ghost" className="p-0 hover:bg-transparent text-primary hover:text-secondary font-bold uppercase tracking-wider group-hover:translate-x-2 transition-all">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}