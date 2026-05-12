
import { ClinicalProof } from "@/components/sections/ClinicalProof";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

export default function TestimonialsPage() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-24">
      <div className="max-w-3xl space-y-6">
        <Badge className="bg-secondary text-white">Trust & Verification</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary">Verified Clinical <span className="text-secondary">Outcomes.</span></h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          We don't just sell equipment; we deliver results. See how ClockPulse Digital machinery has performed in real-world, high-pressure medical environments.
        </p>
      </div>

      <ClinicalProof />

      <section className="bg-white rounded-[3rem] p-12 md:p-24 border shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-headline font-bold text-primary">Quantitative Impact</h2>
            <div className="space-y-6">
              {[
                { label: "Surgery Success Rate Increase", value: "+12%" },
                { label: "Radiology Workflow Efficiency", value: "+28%" },
                { label: "Equipment Maintenance Downtime", value: "-45%" },
                { label: "Patient Throughput Capacity", value: "+15%" }
              ].map((stat, i) => (
                <div key={i} className="flex justify-between items-end border-b pb-4">
                  <span className="text-muted-foreground font-medium">{stat.label}</span>
                  <span className="text-3xl font-headline font-bold text-secondary">{stat.value}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">*Based on data from 50+ hospital installations using the full ClockPulse Digital machinery suite over a 24-month period.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-video bg-muted rounded-2xl overflow-hidden">
               <img src="https://picsum.photos/seed/proof1/400/300" alt="Clinic Installation" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-video bg-muted rounded-2xl overflow-hidden translate-y-8">
               <img src="https://picsum.photos/seed/proof2/400/300" alt="Surgeon Using Robot" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-video bg-muted rounded-2xl overflow-hidden">
               <img src="https://picsum.photos/seed/proof3/400/300" alt="Tech Maintenance" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-video bg-muted rounded-2xl overflow-hidden translate-y-8">
               <img src="https://picsum.photos/seed/proof4/400/300" alt="Hospital Command Center" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <div className="text-center py-12">
        <div className="inline-flex items-center gap-2 mb-4">
          {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />)}
        </div>
        <h4 className="text-2xl font-headline font-bold text-primary mb-2">4.9/5 Average Rating</h4>
        <p className="text-muted-foreground">Across 500+ verified clinic and hospital installations globally.</p>
      </div>
    </div>
  );
}
