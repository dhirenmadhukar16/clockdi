
"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Wrench, 
  ShieldCheck, 
  Clock, 
  DollarSign, 
  Award, 
  Truck, 
  CheckCircle2, 
  ArrowRight,
  Settings,
  Zap,
  Microscope,
  Activity,
  Workflow,
  Search,
  Layout
} from "lucide-react";
import Link from "next/link";

const repairTypes = [
  {
    title: "Flexible Endoscope Repair",
    description: "Comprehensive service for gastroscopes, colonoscopes, and bronchoscopes. We handle insertion tube replacements, channel overhauls, and CCD repairs.",
    icon: Workflow,
    link: "/contact?service=flexible-repair"
  },
  {
    title: "Rigid Endoscope Repair",
    description: "Expert repair for laparoscopes, arthroscopes, and urology scopes. Precision rod lens replacement and objective lens alignment to restore HD clarity.",
    icon: ShieldCheck,
    link: "/contact?service=rigid-repair"
  },
  {
    title: "Olympus Endoscope Repair",
    description: "Specialized service for all Olympus series (160, 180, 190, 260, 290). We use OEM-equivalent components to maintain the signature Olympus clinical fidelity.",
    icon: Award,
    link: "/contact?service=olympus-repair"
  },
  {
    title: "Pentax Endoscope Repair",
    description: "Authorized-level technical support for Pentax K-series and i-series. Expert angulation system calibration and distal tip rebuilding.",
    icon: Settings,
    link: "/contact?service=pentax-repair"
  },
  {
    title: "Ultrasound Endoscope Repair",
    description: "Highly technical repair for EUS and EBVS scopes. We specialize in transducer array repair and acoustic lens replacement.",
    icon: Activity,
    link: "/contact?service=ultrasound-repair"
  },
  {
    title: "Cystoscope Repair Service",
    description: "Dedicated program for urology instruments. Ensuring leak-proof performance and precise fiberoptic light transmission for diagnostic accuracy.",
    icon: Search,
    link: "/contact?service=cystoscope-repair"
  }
];

const capabilities = [
  "Insertion tube replacement",
  "Light guide tube replacement",
  "Angulation system overhaul",
  "Biopsy channel replacement",
  "Blending section repair/replacement",
  "Removal of fluid invasion",
  "CCD repair/replacement",
  "Objective lens replacement",
  "Angulation adjustment",
  "Replace bending rubber",
  "Fiberoptic bundle replacement",
  "Fiberscope image bundle replacement",
  "Complete endoscopic overhauls",
  "Control knobs repair/replacement",
  "Switch / switch head replacement"
];

const advantages = [
  {
    title: "Industry-Leading Expertise",
    description: "Technicians trained to meet or exceed OEM standards for precision and reliability.",
    icon: Award
  },
  {
    title: "ISO 13485 Certified",
    description: "Rigorous quality control processes ensure every repair is documented and verified.",
    icon: ShieldCheck
  },
  {
    title: "60% Cost Savings",
    description: "Significantly lower costs than original manufacturers without compromising performance.",
    icon: DollarSign
  },
  {
    title: "Fast 1-4 Day Turnaround",
    description: "Minimized downtime with rapid service and free loaner scopes available.",
    icon: Clock
  },
  {
    title: "Free Pick-up & Delivery",
    description: "Complimentary logistics for facilities within a 4-hour radius of our hub.",
    icon: Truck
  },
  {
    title: "Comprehensive Warranty",
    description: "Every repair is backed by an industry-leading warranty for total peace of mind.",
    icon: ShieldCheck
  }
];

const manufacturers = [
  "Olympus", "Pentax", "Fujinon", "Storz", "Stryker"
];

export default function RepairPage() {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative py-24 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-black/20 z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl space-y-8">
            <Badge className="bg-secondary text-white border-none px-4 py-1">Technical Service Division</Badge>
            <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight">
              Precision <span className="text-secondary">Endoscope</span> Repair Services
            </h1>
            <p className="text-xl opacity-90 leading-relaxed">
              ClockPulse Digital provides industry-leading repair programs for hospitals and surgery centers worldwide. Reduce costs, minimize downtime, and extend the life of your high-value clinical assets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white h-14 px-8 border-none" asChild>
                <Link href="/contact?service=repair">Start Your Repair Inquiry</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 h-14 px-8 text-white">
                Call +91 9891124293
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Repair Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Specialized Repair Programs</h2>
            <p className="text-muted-foreground">Expert clinical engineering tailored to the specific requirements of your scope fleet.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {repairTypes.map((type, i) => (
              <Card key={i} className="group border-border/50 hover:border-secondary/50 hover:shadow-xl transition-all duration-300 rounded-[2rem] overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-4 group-hover:scale-110 transition-transform">
                    <type.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl text-primary">{type.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">{type.description}</p>
                  <Button variant="link" className="p-0 h-auto text-secondary font-bold group/link" asChild>
                    <Link href={type.link}>
                      Learn More <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Full Spectrum Repair Capabilities</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our ISO 13485–certified facility is equipped to handle everything from minor adjustments to complete scope rebuilds on both flexible and rigid instruments.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {capabilities.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                <img src="https://picsum.photos/seed/scope-repair/800/800" alt="Precision endoscope repair" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border max-w-xs space-y-2">
                <div className="flex items-center gap-2 text-secondary font-bold">
                  <Zap className="w-5 h-5" /> 
                  <span>Fast Turnaround</span>
                </div>
                <p className="text-xs text-muted-foreground">Most repairs completed within 1-4 business days.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Why Trust ClockPulse Repair?</h2>
            <p className="text-muted-foreground">We combine technical mastery with operational efficiency to support your clinical fleet.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((adv, i) => (
              <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow rounded-[2rem] bg-background/50">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                    <adv.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl text-primary">{adv.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{adv.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturers */}
      <section className="py-24 bg-white border-y">
        <div className="container mx-auto px-4 text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-headline font-bold text-primary">Multi-Vendor Repair Portfolio</h2>
            <p className="text-muted-foreground">We service a mixed fleet of scopes through a single trusted partnership.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {manufacturers.map((brand) => (
              <div key={brand} className="text-3xl font-headline font-bold text-muted-foreground/30 hover:text-primary transition-colors cursor-default">
                {brand}
              </div>
            ))}
          </div>
          <div className="pt-8">
            <p className="text-sm text-muted-foreground italic">Satisfaction Guaranteed — 100% satisfaction or full refund on service.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 container mx-auto px-4">
        <div className="bg-primary rounded-[3rem] p-8 md:p-20 text-center text-primary-foreground space-y-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <h2 className="text-3xl md:text-5xl font-headline font-bold max-w-3xl mx-auto">Ready to Reduce Your OEM Repair Costs?</h2>
          <p className="text-lg opacity-80 max-w-xl mx-auto">
            Contact our engineering team directly to discuss your scope service needs or request a loaner unit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="px-10 py-5 bg-white text-primary rounded-2xl font-bold hover:bg-white/90 transition-all hover:scale-105 shadow-2xl" onClick={() => window.location.href='/contact'}>
              Request Service Quote
            </button>
            <button className="px-10 py-5 bg-transparent border-2 border-white/20 text-white rounded-2xl font-bold hover:bg-white/10 transition-all">
              Technical Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
