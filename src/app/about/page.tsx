import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Target, Rocket, Landmark, Award, ShieldCheck, Users } from "lucide-react";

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
            ClockPulse Digital (Clock Systems Pvt Ltd) is a mid-size Indian manufacturer of precision hospital equipment and replacement parts. We specialize in endoscopy systems and a broad range of surgical/medical devices. Our mission is to <strong>advance patient care</strong> with high-quality, certified products and outstanding service.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Leveraging decades of R&D and global partnerships, we serve hospitals and clinics in India and worldwide. Our team comprises skilled engineers, quality experts, and service professionals committed to improving healthcare efficiency.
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
          <p className="opacity-80 leading-relaxed text-lg">
            To be India’s leading medical equipment partner, enabling world-class patient care through innovation and quality. We combine precision engineering with a commitment to reliability, constantly upgrading our offerings to meet evolving healthcare needs.
          </p>
        </div>
        <div className="bg-secondary text-secondary-foreground p-12 rounded-[3rem] space-y-6">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-headline font-bold">Our Mission</h2>
          <p className="opacity-80 leading-relaxed text-lg">
            To design, manufacture, and deliver superior hospital machinery and device components that exceed customer expectations. We invest in state-of-the-art manufacturing using premium materials and advanced technology to ensure every product meets the highest safety standards.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">Core Values</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">The principles that guide every weld, every line of code, and every technical consultation.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Quality First",
              desc: "ISO 13485:2016 and ISO 9001:2015 certified. Every product is tested to meet global regulations like CE, FDA, and BIS/CDSCO.",
              icon: ShieldCheck
            },
            {
              title: "Integrity",
              desc: "Ethical business practices and transparent communication. We uphold strict compliance with Indian and international healthcare norms.",
              icon: Target
            },
            {
              title: "Innovation",
              desc: "Continual investment in R&D to lead the industry in modular design, diagnostic accuracy, and ergonomics.",
              icon: Rocket
            },
            {
              title: "Customer Commitment",
              desc: "End-to-end support with OEM/private-label options. Trusted by thousands of clients in 50+ countries.",
              icon: Users
            }
          ].map((v, i) => (
            <div key={i} className="p-10 rounded-3xl bg-white border shadow-sm space-y-6 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                <v.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-headline font-bold text-primary">{v.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
