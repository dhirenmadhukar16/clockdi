
import { InnovationHub } from "@/components/sections/InnovationHub";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Workflow, Microchip } from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/image-data";
import Image from "next/image";

export default function InnovationPage() {
  const caseImage = PlaceHolderImages.find(img => img.id === "innovation-lab");

  return (
    <div className="container mx-auto px-4 py-24 space-y-24">
      <div className="max-w-3xl space-y-6">
        <Badge className="bg-primary text-white">Innovation Center</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary">The Future of Medical <span className="text-secondary">Engineering.</span></h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          At ClockPulse Digital, we believe the intersection of robotics, AI, and modular design is where true clinical breakthroughs happen.
        </p>
      </div>

      <InnovationHub />

      <section className="space-y-12">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold text-primary">Case Study: The Apollo Wing</h2>
            <p className="text-muted-foreground">How we automated the diagnostic flow for a 500-bed facility.</p>
          </div>
          <Button variant="outline" className="hidden md:flex">Download Full Case Study</Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-[3rem] overflow-hidden border shadow-xl">
          <div className="p-12 md:p-16 space-y-8 flex flex-col justify-center">
            <div className="space-y-4">
              <div className="text-xs font-bold text-secondary uppercase tracking-widest">Efficiency Breakthrough</div>
              <h3 className="text-3xl font-headline font-bold text-primary">35% Reduction in Wait Times</h3>
              <p className="text-muted-foreground leading-relaxed">
                By integrating our Smart Sync AI with existing MRI units and the new Vantage Surgical Robot, Apollo Medical Center achieved unprecedented diagnostic speed without compromising data fidelity.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-2xl font-bold text-primary">400+</div>
                <div className="text-xs text-muted-foreground uppercase">Daily Scans</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">99.9%</div>
                <div className="text-xs text-muted-foreground uppercase">Diagnostic Accuracy</div>
              </div>
            </div>
            <Button className="w-fit" size="lg">Read Full Story</Button>
          </div>
          <div className="relative aspect-square lg:aspect-auto">
            <Image 
              src={caseImage?.imageUrl || "https://picsum.photos/seed/innovate/800/800"} 
              alt={caseImage?.description || "Innovation Case Study"} 
              fill
              className="object-cover"
              data-ai-hint={caseImage?.imageHint || "medical innovation"}
            />
          </div>
        </div>
      </section>

      <section className="py-24 grid grid-cols-1 md:grid-cols-3 gap-12 text-center border-y border-primary/10">
        <div className="space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-6">
            <Lightbulb className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-headline font-bold text-primary">Idea Incubator</h3>
          <p className="text-sm text-muted-foreground">Direct collaboration between surgeons and engineers to ideate new machinery modules.</p>
        </div>
        <div className="space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-6">
            <Workflow className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-headline font-bold text-primary">Workflow Mapping</h3>
          <p className="text-sm text-muted-foreground">Every machine is designed to fit into your existing hospital architecture seamlessly.</p>
        </div>
        <div className="space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-6">
            <Microchip className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-headline font-bold text-primary">Proprietary Tech</h3>
          <p className="text-sm text-muted-foreground">We develop our own specialized chips and sensors to ensure complete system control.</p>
        </div>
      </section>
    </div>
  );
}
