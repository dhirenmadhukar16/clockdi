
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Target, Users, Landmark, Rocket } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-32">
      {/* Brand Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <Badge className="bg-secondary/10 text-secondary border-none px-4 py-1">Pioneers of Precision</Badge>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
            We are <span className="text-secondary">MedTech Innovations.</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            MedTech Innovations Pvt. Ltd. is a mid-size Indian manufacturer of precision hospital equipment and replacement parts. We specialize in endoscopy systems and a broad range of surgical/medical devices. Our mission is to advance patient care with high-quality, certified products and outstanding service.
          </p>
          <div className="grid grid-cols-2 gap-6">
            {[
              "ISO 13485:2016 Certified",
              "DPIIT Govt. Recognized",
              "NABL Lab Traceability",
              "NABH/JCI Compliant",
              "Pan-India Service",
              "Global Export in 50+ Countries"
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <span className="font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <img src="https://picsum.photos/seed/medtech-about/800/800" alt="MedTech Facility" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl border max-w-xs">
            <p className="text-sm font-bold text-primary italic">"Engineering is not just our job; it's our contribution to human longevity."</p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-primary text-primary-foreground p-12 rounded-[3rem] space-y-6">
          <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
            <Rocket className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-headline font-bold">Our Vision</h2>
          <p className="opacity-80 leading-relaxed">
            To be India’s leading medical equipment partner, enabling world-class patient care through innovation and quality. We combine precision engineering with a commitment to reliability, focusing on products that improve clinical outcomes.
          </p>
        </div>
        <div className="bg-secondary text-secondary-foreground p-12 rounded-[3rem] space-y-6">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-headline font-bold">Our Mission</h2>
          <p className="opacity-80 leading-relaxed">
            To design, manufacture, and deliver superior hospital machinery and device components that exceed customer expectations. We invest in in-house R&D and state-of-the-art manufacturing to earn customer trust through consistent quality.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">Core Values</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">The principles that guide every weld, every line of code, and every technical consultation.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Quality First",
              desc: "ISO 13485:2016 certified. Every product is tested and validated to meet global medical-device regulations (CE, FDA, CDSCO).",
              icon: Landmark
            },
            {
              title: "Integrity",
              desc: "We adhere to ethical business practices and transparent communication. We uphold compliance with Indian and international norms.",
              icon: Target
            },
            {
              title: "Innovation",
              desc: "We continually improve our designs to enhance functionality, durability, and ease of use, setting benchmarks in ergonomics.",
              icon: Rocket
            }
          ].map((v, i) => (
            <div key={i} className="p-10 rounded-3xl bg-white border shadow-sm space-y-6 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                <v.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-headline font-bold text-primary">{v.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
