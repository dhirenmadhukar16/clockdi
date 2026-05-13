
import { Hero } from "@/components/sections/Hero";
import { InnovationHub } from "@/components/sections/InnovationHub";
import { EquipmentCatalog } from "@/components/sections/EquipmentCatalog";
import { ClinicalProof } from "@/components/sections/ClinicalProof";
import { AIAdvisorCta } from "@/components/sections/AIAdvisorCta";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ChevronRight, Sparkles, ShieldCheck, Award, Landmark, FileCheck, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="space-y-0">
      <Hero />
      
      {/* Dynamic Innovation Hub Teaser */}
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
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Precision Inventory Showroom</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore our modular equipment catalog engineered for high-demand surgical and diagnostic environments.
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
              Our facilities and machinery adhere to the highest international and Indian medical standards to ensure patient safety.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] space-y-4 hover:bg-white/10 transition-colors">
              <ShieldCheck className="w-12 h-12 text-secondary" />
              <h3 className="text-xl font-bold">ISO 13485:2016</h3>
              <p className="text-sm opacity-70">International quality management standard for medical device manufacturing and precision engineering.</p>
              <div className="text-[10px] font-bold uppercase tracking-widest text-secondary">Certified Quality</div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] space-y-4 hover:bg-white/10 transition-colors">
              <Landmark className="w-12 h-12 text-secondary" />
              <h3 className="text-xl font-bold">DPIIT Approved</h3>
              <p className="text-sm opacity-70">Recognized by the Department for Promotion of Industry and Internal Trade, Ministry of Commerce & Industry.</p>
              <div className="text-[10px] font-bold uppercase tracking-widest text-secondary">Govt. of India Recognized</div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] space-y-4 hover:bg-white/10 transition-colors">
              <FileCheck className="w-12 h-12 text-secondary" />
              <h3 className="text-xl font-bold">CDSCO Licensed</h3>
              <p className="text-sm opacity-70">Full manufacturing and distribution licenses granted by the Central Drugs Standard Control Organisation.</p>
              <div className="text-[10px] font-bold uppercase tracking-widest text-secondary">Regulatory Compliant</div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] space-y-4 hover:bg-white/10 transition-colors">
              <Award className="w-12 h-12 text-secondary" />
              <h3 className="text-xl font-bold">MAKE IN INDIA</h3>
              <p className="text-sm opacity-70">Proudly contributing to India's self-reliance in high-precision medical technology and surgical robotics.</p>
              <div className="text-[10px] font-bold uppercase tracking-widest text-secondary">Indigenous Innovation</div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Advisor CTA */}
      <AIAdvisorCta />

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

      {/* Blog Teaser */}
      <section className="py-24 md:py-32 border-t bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
            <h2 className="text-4xl font-headline font-bold text-primary">Industry Intelligence</h2>
            <Button variant="ghost" className="text-secondary font-bold" asChild>
              <Link href="/blog">Read All Articles <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <Link href={`/blog/${i}`} key={i} className="group cursor-pointer block">
                <div className="aspect-[16/10] overflow-hidden rounded-[2rem] mb-6 bg-muted shadow-sm transition-shadow group-hover:shadow-xl">
                  <img 
                    src={`https://picsum.photos/seed/blog-${i}/800/500`} 
                    alt="Blog Post" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-3 px-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-widest">
                     <Sparkles className="w-3 h-3" />
                     {i === 1 ? "Technology" : i === 2 ? "Clinical" : "ESG"}
                  </div>
                  <h3 className="text-2xl font-headline font-bold text-primary group-hover:text-secondary transition-colors leading-tight">
                    {i === 1 ? "The Shift Towards Modular Surgical Units" : i === 2 ? "Integrating AI in Diagnostic Imaging" : "Sustainability in Hospital Machinery"}
                  </h3>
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
