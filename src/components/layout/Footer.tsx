import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Clock, QrCode, Wrench, ShieldCheck, Stethoscope } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Clock className="w-8 h-8 text-secondary" />
            <span className="font-headline text-2xl font-bold tracking-tighter">ClockPulse Digital</span>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Leading manufacturer of precision hospital equipment and clinical engineering solutions. Certified ISO 13485:2016 for global healthcare excellence.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-secondary transition-colors"><Twitter className="w-5 h-5" /></Link>
            <Link href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-secondary transition-colors"><Linkedin className="w-5 h-5" /></Link>
            <Link href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-secondary transition-colors"><Facebook className="w-5 h-5" /></Link>
          </div>
        </div>

        <div>
          <h4 className="font-headline font-bold text-lg mb-6 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-secondary" /> Support Systems
          </h4>
          <ul className="space-y-4 text-sm text-primary-foreground/70">
            <li><Link href="/parts" className="hover:text-secondary transition-colors">Spare Parts Catalog</Link></li>
            <li><Link href="/tickets" className="hover:text-secondary transition-colors">Submit Service Ticket</Link></li>
            <li><Link href="/digital-passport" className="hover:text-secondary transition-colors">Digital Passport Portal</Link></li>
            <li><Link href="/repair" className="hover:text-secondary transition-colors">Endoscope Repair</Link></li>
            <li><Link href="/advisor" className="hover:text-secondary transition-colors">AI Equipment Advisor</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold text-lg mb-6 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-secondary" /> Solutions
          </h4>
          <ul className="space-y-4 text-sm text-primary-foreground/70">
            <li><Link href="/catalog" className="hover:text-secondary transition-colors">Machinery Catalog</Link></li>
            <li><Link href="/cabinets" className="hover:text-secondary transition-colors">Scope Storage Cabinets</Link></li>
            <li><Link href="/veterinary" className="hover:text-secondary transition-colors">Veterinary Endoscopy</Link></li>
            <li><Link href="/edc-difference" className="hover:text-secondary transition-colors">EDC Difference</Link></li>
            <li><Link href="/innovation" className="hover:text-secondary transition-colors">Innovation Hub</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold text-lg mb-6">Contact</h4>
          <ul className="space-y-4 text-sm text-primary-foreground/70">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-secondary shrink-0" />
              <span>Rame H.No 560 F/F, L.S., Near Talab Vill Ghitorni, Gadaipur, South West Delhi, Delhi 110030</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-secondary shrink-0" />
              <span>+1 (555) 000-CLOCK</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-secondary shrink-0" />
              <span>CLOCKMEDICALSYSTEM@GMAIL.COM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-primary-foreground/40 uppercase tracking-widest font-bold">
        <p>© {new Date().getFullYear()} Clock Systems Pvt Ltd. ClockPulse Digital is a registered trademark.</p>
        <div className="flex gap-6">
           <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
           <Link href="/terms" className="hover:text-white">Terms of Service</Link>
           <span className="flex items-center gap-2"><QrCode className="w-3 h-3" /> NABH Traceability</span>
        </div>
      </div>
    </footer>
  );
}
