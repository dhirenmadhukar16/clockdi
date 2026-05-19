
import { Hero } from "@/components/sections/Hero";
import { EquipmentCatalog } from "@/components/sections/EquipmentCatalog";
import { ClinicalProof } from "@/components/sections/ClinicalProof";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ChevronRight, ShieldCheck, Award, Landmark, FileCheck, ShoppingBag, Microchip, Zap, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="space-y-0">
      <Hero />
      
      {/* Value Propositions */}
      <section className="bg-primary/5 py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-6">
            <Badge className="bg-secondary/10 text-secondary border-none px-4 py-1">Our Core Advantages</Badge>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Innovative Engineering, Global Trust</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We leverage decades of R&D and global partnerships to serve hospitals and clinics with high-quality, certified precision instruments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "End-to-End Quality",
                desc: "ISO 13485:2016, ISO 9001:2015 and GMP-certified manufacturing. Biocompatible materials meeting CDSCO/BIS standards.",
                icon: ShieldCheck,
                color: "text-blue-600",
                bg: "bg-blue-100"
              },
              {
                title: "Innovative Engineering",
                desc: "Cutting-edge R&D and ergonomic design using premium materials and the most advanced factory processes.",
                icon: Microchip,
                color: "text-purple-600",
                bg: "bg-purple-100"
              },
              {
                title: "Global Support",
                desc: "Trusted in 40+ countries. 24/7 local support and a vast inventory of 3,000+ SKUs for rapid maintenance.",
                icon: Globe,
                color: "text-emerald-600",
                bg: "bg-emerald-100"
              }
            ].map((v, i) => (
              <div key={i} className="bg-white p-10 rounded-[2rem] border shadow-sm space-y-6 hover:shadow-md transition-all group">
                <div className={`w-14 h-14 rounded-2xl ${v.bg} flex items-center justify-center ${v.color} group-hover:scale-110 transition-transform`}>
                  <v.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary">{v.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Catalog Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-6">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Precision Inventory Showroom</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore our comprehensive portfolio of endoscopy systems and surgical/medical devices.
            </p>
          </div>
          <EquipmentCatalog limit={4} />
          <div className="mt-16 text-center">
            <Button size="lg" className="h-14 px-10 text-md font-bold group bg-secondary hover:bg-secondary/90 text-white border-none" asChild>
              <Link href="/catalog">
                Browse Shop Inventory
                <ShoppingBag className="ml-2 w-5 h-5 transition-transform group-hover:scale-110" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 bg-primary text-primary-foreground overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="border-white/20 text-white px-4 py-1">Accredited & Verified</Badge>
            <h2 className="text-3xl md:text-5xl font-headline font-bold">Regulatory & Quality Compliance</h2>
            <p className="text-lg opacity-70 max-w-2xl mx-auto">
              Our facilities and machinery adhere to the highest international and Indian medical standards (NABL, CDSCO, BIS).
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "ISO 13485:2016", desc: "Certified quality management system for medical device manufacturing.", tag: "Global Standard" },
              { icon: Landmark, title: "DPIIT Approved", desc: "Recognized by the Department for Promotion of Industry and Internal Trade.", tag: "Govt. of India" },
              { icon: FileCheck, title: "CDSCO Licensed", desc: "Full manufacturing and distribution licenses from Central Drugs Standard Control.", tag: "Regulatory Compliant" },
              { icon: Award, title: "MAKE IN INDIA", desc: "Indigenous innovation in high-precision medical technology and robotics.", tag: "Self-Reliant" }
            ].map((c, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] space-y-4 hover:bg-white/10 transition-colors">
                <c.icon className="w-12 h-12 text-secondary" />
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="text-sm opacity-70">{c.desc}</p>
                <div className="text-[10px] font-bold uppercase tracking-widest text-secondary">{c.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Proof Center */}
      <section className="py-24 md:py-32 bg-[#fcfdfe]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-6">
            <Badge className="bg-emerald-50 text-emerald-600 border-none px-4 py-1">Clinical Trust</Badge>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Clinical Proof Center</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              MedTech Innovations machinery is trusted by thousands of clients globally for its clinical outcomes.
            </p>
          </div>
          <ClinicalProof />
        </div>
      </section>
    </div>
  );
}
