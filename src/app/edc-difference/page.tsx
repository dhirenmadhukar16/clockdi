
"use client";

import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { PlaceHolderImages } from "@/app/lib/image-data";
import Image from "next/image";
import { Search, ZoomIn, ShieldCheck, Zap } from "lucide-react";

const comparisons = [
  {
    title: "Image Bundles",
    subtitle: "(EDC, Competitor 1, Competitor 2)",
    code: "g3037",
    imageId: "edc-bundles",
    description: "Our EDC bundles use high-density fiber paths that minimize light loss and image distortion compared to leading competitors."
  },
  {
    title: "Coil Pipe Assemblies",
    subtitle: "(EDC, Competitor)",
    code: "g3064",
    imageId: "edc-coil",
    description: "Precision-wound EDC coils offer 40% higher tensile strength and superior flex life, reducing the risk of internal component failure."
  },
  {
    title: "Air/Water Nozzles",
    subtitle: "(OEM, EDC, Competitor)",
    code: "g3190",
    imageId: "edc-nozzles",
    description: "Our proprietary EDC nozzle design matches OEM flow dynamics while providing better chemical resistance than standard replacements."
  },
  {
    title: "C-Covers",
    subtitle: "(EDC, Competitor)",
    code: "g3090",
    imageId: "edc-covers",
    description: "EDC C-Covers feature a multi-layer polymer coating that resists fluid invasion more effectively than standard industry alternatives."
  }
];

export default function EDCDifferencePage() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-20">
      <div className="max-w-3xl space-y-6">
        <Badge className="bg-primary text-white border-none px-4 py-1">Quality Benchmark</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
          See the Difference <span className="text-secondary">EDC Quality</span> Can Make
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          In high-precision medical environments, the details matter. Our Engineering-Driven Components (EDC) are designed to exceed industry standards and OEM specifications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {comparisons.map((item) => {
          const img = PlaceHolderImages.find(p => p.id === item.imageId);
          return (
            <div key={item.code} className="group space-y-6 bg-white p-8 rounded-[2rem] border border-border/50 hover:shadow-xl transition-all duration-500">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-headline font-bold text-primary">{item.title}</h3>
                  <Badge variant="outline" className="text-[10px] font-mono">{item.code}</Badge>
                </div>
                <p className="text-sm font-bold text-secondary">{item.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted cursor-zoom-in group/img">
                    <Image 
                      src={img?.imageUrl || "https://picsum.photos/seed/placeholder/800/600"} 
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover/img:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/20 transition-colors flex items-center justify-center">
                      <div className="bg-white/90 p-3 rounded-full opacity-0 group-hover/img:opacity-100 scale-50 group-hover/img:scale-100 transition-all">
                        <ZoomIn className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none">
                  <div className="relative aspect-video w-full">
                    <Image 
                      src={img?.imageUrl || "https://picsum.photos/seed/placeholder/800/600"} 
                      alt={item.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </DialogContent>
              </Dialog>

              <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                <Search className="w-3 h-3" />
                (Click image to enlarge)
              </div>
            </div>
          );
        })}
      </div>

      <section className="bg-primary rounded-[3rem] p-12 md:p-24 text-primary-foreground text-center space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
          <ShieldCheck className="w-16 h-16 text-secondary mx-auto mb-4" />
          <h2 className="text-3xl md:text-5xl font-headline font-bold">Uncompromising Performance</h2>
          <p className="text-lg opacity-80 leading-relaxed">
            By choosing EDC components, you are investing in the longevity of your clinical assets and the safety of your patients.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
             <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-bold">
               <Zap className="w-4 h-4 text-secondary" />
               Lower Failure Rates
             </div>
             <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-bold">
               <Zap className="w-4 h-4 text-secondary" />
               OEM-Equivalent Dynamics
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
