import { Link } from "wouter";
import { Hammer, Facebook, Instagram, Mail, MapPin, Phone, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 border-t border-slate-800">
      <div className="container mx-auto px-4 py-14 md:py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">

          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Hammer className="h-6 w-6 text-secondary" />
              <span className="font-heading text-xl font-bold tracking-tighter uppercase text-white">
                Steelpower <span className="text-secondary">USA</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Miami's premier aluminum and metal manufacturer & distributor. Serving South Florida contractors since 2005 with hurricane-rated fence, roofing, pergola, gutter, and aluminum profile products.
            </p>
            <div className="flex gap-3 pt-1">
              <a href="#" className="bg-slate-800 p-2 rounded hover:bg-secondary hover:text-primary transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded hover:bg-secondary hover:text-primary transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-black uppercase tracking-widest">Products</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/metal-fence" className="hover:text-secondary transition-colors">Metal Fence Systems</Link></li>
              <li><Link href="/metal-roof" className="hover:text-secondary transition-colors">Metal Roof Panels</Link></li>
              <li><Link href="/pergola" className="hover:text-secondary transition-colors">Pergola Systems</Link></li>
              <li><Link href="/gutters" className="hover:text-secondary transition-colors">Seamless Gutters</Link></li>
              <li><Link href="/aluminum" className="hover:text-secondary transition-colors">Aluminum Profiles</Link></li>
            </ul>
            <h3 className="text-white text-sm font-black uppercase tracking-widest pt-2">Services</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/service/powder-coating" className="hover:text-secondary transition-colors">Powder Coating</Link></li>
              <li><Link href="/service/welding" className="hover:text-secondary transition-colors">Welding & Fabrication</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-black uppercase tracking-widest">Contact</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                <span>5300 NW 79th Ave, Suite 100<br />Doral, FL 33166<br />(Miami-Dade County)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-secondary shrink-0" />
                <a href="tel:+13055550100" className="hover:text-secondary transition-colors font-medium">(305) 555-0100</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-secondary shrink-0" />
                <a href="mailto:info@steelpowerusa.com" className="hover:text-secondary transition-colors">info@steelpowerusa.com</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                <span>Mon–Fri: 7am–5pm<br />Sat: 8am–12pm</span>
              </li>
            </ul>
          </div>

          {/* Service Area */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-black uppercase tracking-widest">Service Area</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              We serve contractors, builders, and developers across South Florida:
            </p>
            <div className="flex flex-wrap gap-2">
              {["Miami", "Hialeah", "Doral", "Coral Gables", "Kendall", "Homestead", "Fort Lauderdale", "Boca Raton", "West Palm Beach"].map((city) => (
                <span key={city} className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded font-medium">
                  {city}
                </span>
              ))}
            </div>
            <Link href="/contact" className="inline-block mt-2 bg-secondary text-primary font-black uppercase text-xs px-4 py-2.5 rounded tracking-widest hover:bg-secondary/90 transition-colors">
              Get a Free Quote
            </Link>
          </div>

        </div>
      </div>

      <div className="border-t border-slate-800 py-5">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-slate-500 uppercase tracking-widest">
          <span>© {new Date().getFullYear()} Steelpower USA. All Rights Reserved.</span>
          <span>Miami Metal Manufacturer & Distributor — Miami-Dade NOA Approved</span>
        </div>
      </div>
    </footer>
  );
}
