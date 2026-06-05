
"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  PawPrint, 
  Stethoscope, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  Bird,
  CloudLightning,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/app/lib/image-data";

const advantages = [
  {
    title: "Industry-Leading Expertise",
    description: "Specialized technicians trained to meet or exceed OEM standards for veterinary applications.",
    icon: Stethoscope
  },
  {
    title: "50-Point Quality Control",
    description: "Every scope undergoes a rigorous 50-point inspection before delivery or resale.",
    icon: ShieldCheck
  },
  {
    title: "Fast, Reliable Repairs",
    description: "Quick turnaround times with free loaner endoscopes available to keep your practice running.",
    icon: Zap
  },
  {
    title: "Comprehensive Warranty",
    description: "Full warranty on all repairs and certified pre-owned sales for total peace of mind.",
    icon: ShieldCheck
  },
  {
    title: "Staff Training & Education",
    description: "We provide maintenance training to help your clinical team prevent scope damage.",
    icon: Sparkles
  },
  {
    title: "Customer-Centric Service",
    description: "Personalized service tailored to the unique needs of your veterinary practice.",
    icon: PawPrint
  }
];

export default function VeterinaryPage() {
  const vetImage = PlaceHolderImages?.find(img => img.id === "veterinary-scope");

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative py-24 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/vethero/1200/800')] opacity-10 bg-cover bg-center" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <Badge className="bg-secondary text-white border-none px-4 py-1 flex w-fit items-center gap-2">
                <PawPrint className="w-4 h-4" /> Specialized Animal Care
              </Badge>
              <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight">
                Veterinary <span className="text-secondary">Endoscopy</span> Equipment
              </h1>
              <p className="text-xl opacity-90 leading-relaxed max-w-xl">
                Vital diagnostic tools for small animals, equine, and large livestock. ClockPulse Digital provides precision fiber and video endoscopes engineered for the unique demands of veterinary medicine.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white h-14 px-8" asChild>
                  <Link href="/contact?service=veterinary">Shop Vet Inventory</Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 h-14 px-8 text-white">
                  Repair Inquiry
                </Button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/10">
                <Image 
                  src={vetImage?.imageUrl || "https://picsum.photos/seed/vet1/800/600"} 
                  alt="Veterinary Endoscopy" 
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border max-w-xs space-y-2">
                <div className="flex items-center gap-2 text-primary font-bold text-lg">
                  <Bird className="w-5 h-5 text-secondary" /> 
                  <span>Large & Small Animal</span>
                </div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Comprehensive Vet Portfolio</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animal Care Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-6">
              <h2 className="text-3xl font-headline font-bold text-primary">Large Animal Endoscopy</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                For horses and livestock, we offer robust, longer endoscopes designed to navigate larger body cavities. These instruments enable precise internal examinations of respiratory, gastrointestinal, and reproductive systems with minimal discomfort.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-headline font-bold text-primary">Small Animal Care</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our delicate scopes for dogs, cats, and rabbits feature shorter lengths and smaller diameters, ensuring high-fidelity visualization without causing undue stress to smaller patient anatomy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sales Section */}
      <section className="py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-8">
              <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">Certified Pre-Owned Scopes</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Save more than 50% compared to new equipment pricing with our wide selection of certified pre-owned and refurbished veterinary scopes. Brands include **Olympus, Storz, and Pentax**.
              </p>
              <div className="bg-white p-8 rounded-3xl border shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-secondary">
                  <CloudLightning className="w-6 h-6" />
                  <h3 className="text-xl font-bold">New: MAGIC VIEW Wireless</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  A truly portable multiple-scope system perfect for veterinarians in the field. High-definition wireless streaming for immediate clinical assessment.
                </p>
                <Button variant="link" className="p-0 text-primary font-bold group" asChild>
                  <Link href="/catalog">
                    Explore Inventory <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="order-1 lg:order-2">
               <div className="aspect-video rounded-[3rem] overflow-hidden shadow-xl border bg-muted">
                 <img src="https://picsum.photos/seed/vetstore/800/450" alt="Veterinary Scope Inventory" className="w-full h-full object-cover" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Repair Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[3rem] p-12 md:p-24 text-primary-foreground">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-3xl md:text-5xl font-headline font-bold">Veterinary Scope Repair</h2>
                <p className="text-lg opacity-80 leading-relaxed">
                  Maximize the life of your high-cost equipment with our specialized repair program. We use premium equivalent parts for major manufacturers and provide free loaner scopes during service.
                </p>
                <div className="flex flex-wrap gap-4">
                  {["Olympus", "Pentax", "Fujinon", "Storz", "Stryker"].map(brand => (
                    <span key={brand} className="px-4 py-2 bg-white/10 rounded-full text-sm font-bold">{brand}</span>
                  ))}
                </div>
                <button className="mt-6 px-10 py-5 bg-secondary text-white rounded-2xl font-bold hover:bg-secondary/90 transition-all hover:scale-105" onClick={() => window.location.href='/contact'}>
                  Request Repair Quote
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "OEM-Equivalent Parts",
                  "Fast 1-4 Day Turnaround",
                  "Free Loaner Availability",
                  "Unbeatable Warranty",
                  "50-Point Inspection",
                  "Global Shipping"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">The Pro Scope Advantage</h2>
            <p className="text-muted-foreground">Earning the trust of veterinary practitioners for over 20 years with technical mastery and personalized care.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((adv, i) => (
              <Card key={i} className="border-none shadow-sm hover:shadow-lg transition-all rounded-[2rem] bg-background/50">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <adv.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-lg text-primary">{adv.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{adv.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 container mx-auto px-4">
        <div className="bg-primary rounded-[3rem] p-8 md:p-20 text-center text-primary-foreground space-y-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 space-y-8">
            <h2 className="text-3xl md:text-5xl font-headline font-bold max-w-3xl mx-auto">Prioritize Animal Safety & Scope Quality</h2>
            <p className="text-lg opacity-80 max-w-xl mx-auto">
              Contact our specialists to discuss your veterinary endoscopy needs, inventory availability, or repair requests.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button className="px-10 py-5 bg-white text-primary rounded-2xl font-bold hover:bg-white/90 transition-all hover:scale-105" onClick={() => window.location.href='/contact'}>
                Get Instant Quote
              </button>
              <button className="px-10 py-5 bg-transparent border-2 border-white/20 text-white rounded-2xl font-bold hover:bg-white/10 transition-all">
                Call +91 9891124293
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
