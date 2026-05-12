
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, History, Target, Users } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-32">
      {/* Vision Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <Badge className="bg-secondary/10 text-secondary border-none px-4 py-1">Legacy of Precision</Badge>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
            We are <span className="text-secondary">ClockPulse Digital.</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Founded as Clock Systems Pvt Ltd, we have spent two decades engineering high-precision instruments. Today, as ClockPulse Digital, we are the pulse of modern healthcare facilities, providing modular machinery that integrates seamlessly into clinical workflows.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-1" />
              <span className="font-medium">ISO 13485 Certified</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-1" />
              <span className="font-medium">20+ Years Excellence</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-1" />
              <span className="font-medium">Global Support Grid</span>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-1" />
              <span className="font-medium">Engineering-First DNA</span>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <img src="https://picsum.photos/seed/about1/800/800" alt="ClockPulse Facility" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl border max-w-xs">
            <p className="text-sm font-bold text-primary italic">"Engineering is not just our job; it's our contribution to human longevity."</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10" />
              <div>
                <div className="text-xs font-bold text-primary">Marcus Vane</div>
                <div className="text-[10px] text-muted-foreground">Chief Engineering Officer</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary rounded-[3rem] p-12 md:p-24 text-primary-foreground text-center">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-2">
            <div className="text-5xl md:text-6xl font-headline font-bold text-secondary">150+</div>
            <div className="text-sm font-bold uppercase tracking-widest opacity-70">Patents Filed</div>
          </div>
          <div className="space-y-2">
            <div className="text-5xl md:text-6xl font-headline font-bold text-secondary">42</div>
            <div className="text-sm font-bold uppercase tracking-widest opacity-70">Countries Served</div>
          </div>
          <div className="space-y-2">
            <div className="text-5xl md:text-6xl font-headline font-bold text-secondary">2.4k</div>
            <div className="text-sm font-bold uppercase tracking-widest opacity-70">Technicians Trained</div>
          </div>
          <div className="space-y-2">
            <div className="text-5xl md:text-6xl font-headline font-bold text-secondary">98%</div>
            <div className="text-sm font-bold uppercase tracking-widest opacity-70">Client Retention</div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">Our Operational Core</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">The principles that guide every weld, every line of code, and every technical consultation.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Absolute Reliability",
              desc: "In clinical environments, failure is not an option. We engineer systems with redundant backups for critical operations.",
              icon: History
            },
            {
              title: "Clinical Innovation",
              desc: "We don't just follow trends; we set them through intensive clinical research and collaborative engineering.",
              icon: Target
            },
            {
              title: "Global Partnership",
              desc: "We don't sell machines; we build partnerships with hospitals to ensure patient outcomes are prioritized.",
              icon: Users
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
