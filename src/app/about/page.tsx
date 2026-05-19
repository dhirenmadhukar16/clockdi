import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Target, Rocket, Landmark } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-32">
      {/* Brand Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <Badge className="bg-secondary/10 text-secondary border-none px-4 py-1">Pioneers of Precision</Badge>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
            We are <span className="text-secondary">ClockPulse Digital.</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            ClockPulse Digital is a leading provider of modular medical equipment and precision hospital machinery. We combine advanced engineering with clinical insight to deliver solutions that empower healthcare providers and improve patient outcomes.
          </p>
          <div className="grid grid-cols-2 gap-6">
            {[
              "ISO 13485:2016 Certified",
              "DPIIT Govt. Recognized",
              "NABL Lab Traceability",
              "NABH/JCI Compliant",
              "24/7 Global Support",
              "Custom Engineering"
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
            <img src="https://picsum.photos/seed/clockpulse-about/800/800" alt="ClockPulse Facility" className="w-full h-full object-cover" />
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
            To be the world’s most trusted partner in medical machinery, enabling a future where every clinical facility has access to precision diagnostics and surgical automation.
          </p>
        </div>
        <div className="bg-secondary text-secondary-foreground p-12 rounded-[3rem] space-y-6">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-headline font-bold">Our Mission</h2>
          <p className="opacity-80 leading-relaxed">
            To design and manufacture modular hospital equipment that exceeds safety standards while maximizing facility efficiency through innovative IoT and AI integration.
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
              desc: "Uncompromising adherence to ISO and global medical device regulations to ensure patient safety.",
              icon: Landmark
            },
            {
              title: "Integrity",
              desc: "Transparent engineering processes and ethical business practices in every partnership.",
              icon: Target
            },
            {
              title: "Innovation",
              desc: "Continual investment in R&D to lead the industry in modular design and diagnostic accuracy.",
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
