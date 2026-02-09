import { Hammer, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 border-t border-slate-800">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Hammer className="h-6 w-6 text-secondary" />
              <span className="font-heading text-xl font-bold tracking-tighter uppercase text-white">
                Steelpower <span className="text-secondary">USA</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Premium metal fabrication services specializing in durability and precision. Built to withstand the elements, designed to impress.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold uppercase tracking-wider">Products</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-secondary transition-colors">Durafence</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Metal Roofs</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Seamless Gutters</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Aluminum Pergolas</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0" />
                <span>123 Industrial Park Dr,<br />Miami, FL 33101</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <span>info@steelpowerusa.com</span>
              </li>
            </ul>
          </div>

          {/* Social / Legal */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold uppercase tracking-wider">Connect</h3>
            <div className="flex gap-4">
              <a href="#" className="bg-slate-800 p-2 rounded hover:bg-secondary hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded hover:bg-secondary hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 uppercase tracking-widest">
          © {new Date().getFullYear()} Steelpower USA. All rights reserved.
        </div>
      </div>
    </footer>
  );
}