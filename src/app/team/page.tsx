
"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { User, Award, Settings, ShieldCheck, Stethoscope, Wrench, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

const team = [
  {
    name: "Aakash Sharma",
    role: "Senior Operations Analyst",
    description: "Specializes in clinical workflow optimization and supply chain efficiency for large-scale hospital installations.",
    icon: Settings,
    image: "https://picsum.photos/seed/team1/400/400"
  },
  {
    name: "Dr. Rajesh V.",
    role: "Head of Manufacturing",
    description: "Expert in precision medical engineering with over 15 years of experience in ISO 13485 compliant production.",
    icon: Wrench,
    image: "https://picsum.photos/seed/team2/400/400"
  },
  {
    name: "Priya Malhotra",
    role: "Chief Quality Officer",
    description: "Oversees NABL traceability and CDSCO regulatory compliance across all machinery divisions.",
    icon: ShieldCheck,
    image: "https://picsum.photos/seed/team3/400/400"
  },
  {
    name: "Vikram Singh",
    role: "Senior Clinical Engineer",
    description: "Leads the endoscope repair and calibration division, ensuring OEM-equivalent performance for every unit.",
    icon: Stethoscope,
    image: "https://picsum.photos/seed/team4/400/400"
  }
];

export default function TeamPage() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-24">
      {/* Page Header */}
      <div className="max-w-3xl space-y-6">
        <Badge className="bg-primary text-white border-none px-4 py-1">Our Leadership</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
          The Precision <span className="text-secondary">Engineers</span> Behind ClockPulse.
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Meet the experts dedicated to advancing patient care through high-fidelity medical technology and uncompromising quality standards.
        </p>
      </div>

      {/* Founder Section */}
      <section className="bg-primary rounded-[3rem] p-8 md:p-16 text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
            {/* User: Replace the src with your uploaded photo path */}
            <div className="absolute inset-0 border-4 border-white/20 rounded-[2rem] rotate-3 scale-105" />
            <div className="relative h-full w-full rounded-[2rem] overflow-hidden shadow-2xl bg-white/10">
              <Image 
                src="https://picsum.photos/seed/sudhakar/800/800" 
                alt="Sudhakar - Founder" 
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <Badge className="bg-secondary text-white border-none">Founder & Managing Director</Badge>
              <h2 className="text-4xl md:text-5xl font-headline font-bold">Sudhakar</h2>
              <p className="text-lg opacity-80 leading-relaxed italic">
                "Our mission is simple: to bring global precision standards to the Indian medical landscape. Every machine we manufacture is a commitment to a patient's life."
              </p>
            </div>
            <p className="opacity-70 leading-relaxed text-sm md:text-base">
              With decades of experience in clinical engineering and a vision for indigenous innovation, Sudhakar founded ClockPulse Digital to bridge the gap between high-cost global equipment and local accessibility. Under his leadership, the company has achieved ISO 13485 certification and served healthcare providers in over 50 countries.
            </p>
            <div className="flex justify-center lg:justify-start gap-4">
              <a href="#" className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:CLOCKMEDICALSYSTEM@GMAIL.COM" className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                <Mail className="w-5 h-5" />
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
            <Card key={i} className="group border-none shadow-sm hover:shadow-xl transition-all duration-500 rounded-[2.5rem] bg-white overflow-hidden">
              <div className="relative aspect-square overflow-hidden">
                <Image 
                  src={member.image} 
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4">
                   <div className="p-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg">
                      <member.icon className="w-5 h-5 text-secondary" />
                   </div>
                </div>
              </div>
              <CardContent className="p-8 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-headline font-bold text-primary">{member.name}</h3>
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
      <section className="bg-primary/5 rounded-[3rem] p-12 md:p-24 text-center space-y-8">
        <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">Join Our Precision Network</h2>
        <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
          We are always looking for skilled engineers, quality experts, and clinical analysts to join our mission of healthcare innovation.
        </p>
        <div className="pt-4">
          <button className="px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
            View Career Opportunities
          </button>
        </div>
      </section>
    </div>
  );
}
