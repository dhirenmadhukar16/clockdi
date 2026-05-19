
import Link from "next/link";
import { Clock, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="w-8 h-8 text-secondary" />
            <span className="font-headline text-xl font-bold tracking-tighter">ClockPulse Digital</span>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Engineering excellence in medical machinery. We provide precision solutions for modern healthcare facilities worldwide.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-secondary transition-colors"><Twitter className="w-5 h-5" /></Link>
            <Link href="#" className="hover:text-secondary transition-colors"><Linkedin className="w-5 h-5" /></Link>
            <Link href="#" className="hover:text-secondary transition-colors"><Facebook className="w-5 h-5" /></Link>
          </div>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-primary-foreground/70">
            <li><Link href="/catalog" className="hover:text-secondary">Shop Inventory</Link></li>
            <li><Link href="/edc-difference" className="hover:text-secondary">EDC Difference</Link></li>
            <li><Link href="/repair" className="hover:text-secondary">Endoscope Repair</Link></li>
            <li><Link href="/cabinets" className="hover:text-secondary">Scope Cabinets</Link></li>
            <li><Link href="/veterinary" className="hover:text-secondary">Veterinary Endoscopy</Link></li>
            <li><Link href="/innovation" className="hover:text-secondary">Innovation Hub</Link></li>
            <li><Link href="/blog" className="hover:text-secondary">Medical Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-primary-foreground/70">
            <li><Link href="/contact" className="hover:text-secondary">Request a Quote</Link></li>
            <li><Link href="/contact" className="hover:text-secondary">Technical Inquiry</Link></li>
            <li><Link href="/repair" className="hover:text-secondary">Service & Maintenance</Link></li>
            <li><Link href="#" className="hover:text-secondary">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-secondary">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm text-primary-foreground/70">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-secondary shrink-0" />
              <span>123 Medical Tech Plaza, Healthcare District, City 4001</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-secondary shrink-0" />
              <span>+1 (555) 000-CLOCK</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-secondary shrink-0" />
              <span>precision@clockpulse.digital</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-primary-foreground/10 text-center text-xs text-primary-foreground/50">
        <p>© {new Date().getFullYear()} Clock Systems Pvt Ltd. All rights reserved. ClockPulse Digital is a registered trademark.</p>
      </div>
    </footer>
  );
}
