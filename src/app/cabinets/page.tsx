
"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Wind, 
  ShieldCheck, 
  Layout, 
  Award, 
  Zap, 
  CheckCircle2, 
  Lock, 
  Clock, 
  Box,
  ArrowRight,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/app/lib/image-data";

const customizations = [
  "Customizable cabinet height and width",
  "Stationary or mobile configurations",
  "Integrated LED lighting options",
  "Disposable connector systems",
  "Specialized hooks for Fuji, Olympus, Pentax, and Storz",
  "Industry-leading 12-year warranty",
  "Made in the USA engineering",
  "Easy-access HEPA filtration",
  "Keyed or keyless electronic locks",
  "Compliant with Joint Commission & SGNA guidelines"
];

const advantages = [
  {
    title: "Lifecycle Expertise",
    description: "We understand the entire endoscope lifecycle—not just storage, but repair and clinical usage.",
    icon: Clock
  },
  {
    title: "Tailored Recommendations",
    description: "Our engineers recommend drying solutions based on your specific scope models and usage patterns.",
    icon: Layout
  },
  {
    title: "Single Source Provider",
    description: "Source your cabinets, scopes, and repairs from a single trusted partner for simpler procurement.",
    icon: Box
  },
  {
    title: "Bundle Savings",
    description: "Benefit from significant cost reductions when bundling cabinets with service agreements or scopes.",
    icon: Zap
  }
];

export default function CabinetsPage() {
  const cabImage = PlaceHolderImages?.find(img => img.id === "scope-cabinets");

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative py-24 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-black/20 z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <Badge className="bg-secondary text-white border-none px-4 py-1">In Partnership with Harloff</Badge>
              <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight">
                Endoscope <span className="text-secondary">Drying & Storage</span> Solutions
              </h1>
              <p className="text-xl opacity-90 leading-relaxed max-w-xl">
                Maintain patient safety and extend the lifespan of your clinical assets with our industry-leading drying cabinets. Engineered to prevent microbial growth through precision HEPA-filtered airflow.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white h-14 px-8" asChild>
                  <Link href="/contact?service=cabinets">Customize Your Solution</Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 h-14 px-8 text-white">
                  Technical Brief
                </Button>
              </div>
            </div>
            <div className="relative flex justify-center lg:block">
              <div className="relative aspect-[3/5] w-[300px] lg:w-[350px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10 bg-white">
                <Image 
                  src={cabImage?.imageUrl || "https://picsum.photos/seed/cabinets/800/1000"} 
                  alt="Endoscope Drying Cabinet" 
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>
              <div className="absolute -top-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border max-w-xs space-y-2 hidden md:block">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <ShieldCheck className="w-5 h-5 text-secondary" /> 
                  <span>12-Year Warranty</span>
                </div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Longest in the Industry</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Drying Matters */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl space-y-6">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Why Invest in a Drying Cabinet?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Proper drying after cleaning and disinfection is critical for maintaining patient safety. Stagnant moisture is a primary driver for microbial growth. Our cabinets ensure a consistent flow of HEPA-filtered air to eliminate moisture from every channel.
            </p>
          </div>
        </div>
      </section>

      {/* Customization Section */}
      <section className="py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {customizations.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <div className="inline-flex items-center gap-2 text-secondary font-bold text-sm uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                Fully Customizable
              </div>
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Engineered for Your Workflow</h2>
              <p className="text-muted-foreground leading-relaxed">
                From extra-tall mobile units to high-capacity stationary banks, our partnering with Harloff allows us to provide solutions that meet the exact layout of your facility while exceeding Joint Commission and SGNA guidelines.
              </p>
              <Button variant="link" className="p-0 h-auto text-primary font-bold group" asChild>
                <Link href="/contact">
                  Request a customization brief <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* The ClockPulse Advantage */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">The ClockPulse Advantage</h2>
            <p className="text-muted-foreground">Buying storage from an engineering and repair partner ensures your cabinets protect your most valuable assets.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
            <h2 className="text-3xl md:text-5xl font-headline font-bold max-w-3xl mx-auto">Ready to Optimize Your Scope Storage?</h2>
            <p className="text-lg opacity-80 max-w-xl mx-auto">
              Contact our specialists to discuss cabinet configurations, lead times, and bundle opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 h-14 px-10 font-bold" asChild>
                <Link href="/contact">Request Cabinet Quote</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white h-14 px-10">
                Consult an Engineer
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
