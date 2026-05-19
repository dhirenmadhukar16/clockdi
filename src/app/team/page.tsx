
"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { User, Award, Settings, ShieldCheck, Stethoscope, Wrench, Linkedin, Mail, Quote } from "lucide-react";
import Image from "next/image";

const team = [
  {
    name: "Aakash Sharma",
    role: "Senior Operations Analyst",
    description: "Specializes in clinical workflow optimization and supply chain efficiency for large-scale hospital installations.",
    icon: Settings,
    image: "https://picsum.photos/seed/clockpulse-op-team/400/400"
  },
  {
    name: "Dr. Rajesh V.",
    role: "Head of Manufacturing",
    description: "Expert in precision medical engineering with over 15 years of experience in ISO 13485 compliant production.",
    icon: Wrench,
    image: "https://picsum.photos/seed/clockpulse-man-team/400/400"
  },
  {
    name: "Priya Malhotra",
    role: "Chief Quality Officer",
    description: "Oversees NABL traceability and CDSCO regulatory compliance across all machinery divisions.",
    icon: ShieldCheck,
    image: "https://picsum.photos/seed/clockpulse-qual-team/400/400"
  },
  {
    name: "Vikram Singh",
    role: "Senior Clinical Engineer",
    description: "Leads the endoscope repair and calibration division, ensuring OEM-equivalent performance for every unit.",
    icon: Stethoscope,
    image: "https://picsum.photos/seed/clockpulse-eng-team/400/400"
  }
];

export default function TeamPage() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-24">
      {/* Page Header */}
      <div className="max-w-3xl space-y-6">
        <Badge className="bg-primary text-white border-none px-4 py-1 uppercase tracking-widest text-[10px] font-bold">The Brains Behind the Pulse</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
          The Precision <span className="text-secondary">Engineers</span> Behind ClockPulse.
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Meet the experts dedicated to advancing patient care through high-fidelity medical technology and uncompromising quality standards.
        </p>
      </div>

      {/* Founder Section */}
      <section className="bg-white rounded-[3rem] p-8 md:p-16 border border-border/50 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-secondary/10 transition-colors duration-700" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0">
            <div className="absolute inset-0 border-2 border-primary/10 rounded-[2.5rem] rotate-3 scale-105 group-hover:rotate-0 transition-transform duration-700" />
            <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-muted border-4 border-white">
              <Image 
                src="https://picsum.photos/seed/founder-sudhakar-final/800/1000" 
                alt="Sudhakar - Founder & Managing Director" 
                fill
                className="object-cover"
                data-ai-hint="CEO portrait"
                priority
              />
            </div>
          </div>
          <div className="space-y-10 text-center lg:text-left">
            <div className="space-y-6">
              <div className="flex flex-col items-center lg:items-start gap-4">
                <Badge className="bg-secondary text-white border-none px-4 py-1">Founder & Managing Director</Badge>
                <h2 className="text-5xl md:text-7xl font-headline font-bold text-primary">Sudhakar</h2>
              </div>
              <div className="relative pt-6">
                <Quote className="absolute -top-2 -left-6 w-12 h-12 text-secondary/10" />
                <p className="text-2xl font-headline font-medium text-primary/80 leading-relaxed italic">
                  "Our mission is simple: to bring global precision standards to the Indian medical landscape. Every machine we manufacture is a commitment to a patient's life."
                </p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed text-lg max-w-xl">
              With decades of experience in clinical engineering and a vision for indigenous innovation, Sudhakar founded ClockPulse Digital to bridge the gap between high-cost global equipment and local accessibility. Under his leadership, the company has achieved ISO 13485 certification and served healthcare providers in over 50 countries.
            </p>
            <div className="flex justify-center lg:justify-start gap-4">
              <a href="#" className="p-4 bg-primary text-white rounded-2xl hover:bg-secondary transition-all hover:scale-110 shadow-lg shadow-primary/20">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:CLOCKMEDICALSYSTEM@GMAIL.COM" className="p-4 bg-primary text-white rounded-2xl hover:bg-secondary transition-all hover:scale-110 shadow-lg shadow-primary/20">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Experts Grid */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Technical & Operational Experts</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">The multi-disciplinary team ensuring every component meets the highest clinical benchmarks.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <Card key={i} className="group border-none shadow-sm hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] bg-white overflow-hidden">
              <div className="relative aspect-square overflow-hidden">
                <Image 
                  src={member.image} 
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  data-ai-hint="professional portrait"
                />
                <div className="absolute bottom-4 left-4">
                   <div className="p-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg">
                      <member.icon className="w-5 h-5 text-secondary" />
                   </div>
                </div>
              </div>
              <CardContent className="p-8 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-headline font-bold text-primary group-hover:text-secondary transition-colors">{member.name}</h3>
                  <p className="text-sm font-bold text-secondary uppercase tracking-widest">{member.role}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Culture Section */}
      <section className="bg-primary rounded-[3rem] p-12 md:p-24 text-center space-y-8 text-primary-foreground relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <h2 className="text-3xl md:text-5xl font-headline font-bold relative z-10">Join Our Precision Network</h2>
        <p className="opacity-80 max-w-xl mx-auto leading-relaxed text-lg relative z-10">
          We are always looking for skilled engineers, quality experts, and clinical analysts to join our mission of healthcare innovation.
        </p>
        <div className="pt-4 relative z-10">
          <button className="px-10 py-5 bg-secondary text-white rounded-2xl font-bold hover:bg-secondary/90 transition-all hover:scale-105 shadow-2xl shadow-secondary/30">
            View Career Opportunities
          </button>
        </div>
      </section>
    </div>
  );
}
