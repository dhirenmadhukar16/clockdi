import { Hero } from "@/components/sections/Hero";
import { EquipmentCatalog } from "@/components/sections/EquipmentCatalog";
import { ClinicalProof } from "@/components/sections/ClinicalProof";
import { InnovationHub } from "@/components/sections/InnovationHub";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ChevronRight, ShieldCheck, Award, Landmark, FileCheck, ShoppingBag, Microchip, Zap, Globe, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AIAdvisorCta } from "@/components/sections/AIAdvisorCta";

export default function Home() {
  return (
    <div className="space-y-0">
      <Hero />
      
      {/* Value Propositions */}
      <section className="bg-primary/5 py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl space-y-6">
              <Badge className="bg-secondary/10 text-secondary border-none px-4 py-1">Engineering Excellence</Badge>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary leading-tight">Innovation That Saves Lives</h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Our R&D centers work tirelessly to push the boundaries of clinical care. We don't just build machines; we engineer precision workflows.
              </p>
            </div>
            <Button variant="link" className="text-primary font-bold text-lg group p-0 h-auto" asChild>
              <Link href="/innovation">
                View Innovation Hub <ChevronRight className="ml-1 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <InnovationHub />
        </div>
      </section>

      {/* Equipment Catalog Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-6">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Precision Machinery Showroom</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore our modular equipment catalog engineered for high-demand surgical and diagnostic environments.
            </p>
          </div>
          <EquipmentCatalog limit={6} />
          <div className="mt-16 text-center">
            <Button size="lg" className="h-14 px-10 text-md font-bold group" asChild>
              <Link href="/catalog">
                Browse Full Catalog
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* AI Advisor CTA */}
      <AIAdvisorCta />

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
              ClockPulse Digital machinery is trusted by over 500+ clinics worldwide for its absolute reliability and clinical fidelity.
            </p>
          </div>
          <ClinicalProof />
          <div className="mt-16 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/testimonials">View Global Impact Study</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Industry Intelligence */}
      <section className="py-24 md:py-32 border-t bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
            <h2 className="text-4xl font-headline font-bold text-primary">Industry Intelligence</h2>
            <Button variant="ghost" className="text-secondary font-bold" asChild>
              <Link href="/blog">
                Read All Articles <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { id: 1, title: "The Shift Towards Modular Surgical Units", cat: "Technology", image: "blog-1" },
              { id: 2, title: "Integrating AI in Diagnostic Imaging", cat: "Clinical", image: "blog-2" },
              { id: 3, title: "Sustainability in Hospital Machinery", cat: "ESG", image: "blog-3" },
            ].map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`} className="group cursor-pointer block">
                <div className="aspect-[16/10] overflow-hidden rounded-[2rem] mb-6 bg-muted shadow-sm transition-shadow group-hover:shadow-xl">
                  <img src={`https://picsum.photos/seed/${post.image}/800/500`} alt="Blog Post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="space-y-3 px-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-widest">
                    <Sparkles className="w-3 h-3" />
                    {post.cat}
                  </div>
                  <h3 className="text-2xl font-headline font-bold text-primary group-hover:text-secondary transition-colors leading-tight">{post.title}</h3>
                  <p className="text-muted-foreground line-clamp-2 leading-relaxed">
                    Exploring the latest advancements in medical technology and how they impact patient outcomes and facility efficiency across global networks.
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
