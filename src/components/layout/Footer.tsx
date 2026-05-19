
import Link from "next/link";
import { Activity, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Activity className="w-8 h-8 text-secondary" />
            <span className="font-headline text-xl font-bold tracking-tighter">MedTech Innovations</span>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            India’s leading medical equipment partner, enabling world-class patient care through innovation and quality.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-secondary transition-colors"><Twitter className="w-5 h-5" /></Link>
            <Link href="#" className="hover:text-secondary transition-colors"><Linkedin className="w-5 h-5" /></Link>
            <Link href="#" className="hover:text-secondary transition-colors"><Facebook className="w-5 h-5" /></Link>
          </div>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-6">Product Categories</h4>
          <ul className="space-y-4 text-sm text-primary-foreground/70">
            <li><Link href="/catalog" className="hover:text-secondary">Endoscopy Components</Link></li>
            <li><Link href="/catalog" className="hover:text-secondary">Surgical Instruments</Link></li>
            <li><Link href="/catalog" className="hover:text-secondary">Hospital Furniture</Link></li>
            <li><Link href="/catalog" className="hover:text-secondary">Maintenance Tools</Link></li>
            <li><Link href="/edc-difference" className="hover:text-secondary">EDC Difference</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-6">Expertise</h4>
          <ul className="space-y-4 text-sm text-primary-foreground/70">
            <li><Link href="/quality" className="hover:text-secondary">Compliance & Quality</Link></li>
            <li><Link href="/services" className="hover:text-secondary">After-Sales & AMCs</Link></li>
            <li><Link href="/services" className="hover:text-secondary">NABL Calibration</Link></li>
            <li><Link href="/about" className="hover:text-secondary">About Our R&D</Link></li>
            <li><Link href="/blog" className="hover:text-secondary">Medical Journal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm text-primary-foreground/70">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-secondary shrink-0" />
              <span>MedTech Plaza, Medical District, City 4001, India</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-secondary shrink-0" />
              <span>1800-MED-TECH (Toll-Free)</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-secondary shrink-0" />
              <span>support@medtechinnovations.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-primary-foreground/10 text-center text-xs text-primary-foreground/50">
        <p>© {new Date().getFullYear()} MedTech Innovations Pvt. Ltd. All rights reserved. ISO 13485:2016 Certified.</p>
      </div>
    </footer>
  );
}
