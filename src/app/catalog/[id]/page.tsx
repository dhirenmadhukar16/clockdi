
"use client";

import { use } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, ShieldCheck, Zap, Activity, ChevronLeft, Download, Mail } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const products = [
  {
    id: "p1",
    name: "CP-X7000 MRI Scanner",
    category: "Imaging",
    description: "The CP-X7000 represents the pinnacle of diagnostic imaging. Featuring our proprietary QuietBore technology, it reduces acoustic noise by 70% while maintaining unmatched 3.0 Tesla field clarity.",
    fullSpecs: [
      { label: "Magnetic Strength", value: "3.0 Tesla" },
      { label: "Bore Size", value: "70cm Wide-Bore" },
      { label: "Scan Speed", value: "Up to 40% faster than standard units" },
      { label: "AI Integration", value: "Auto-Calibration & Real-time denoising" }
    ],
    features: ["QuietBore Tech", "AI Auto-Scan", "3.0 Tesla Field"],
    imageUrl: "https://picsum.photos/seed/mri/1200/800"
  },
  {
    id: "p2",
    name: "Vantage Surgical Robot",
    category: "Surgery",
    description: "A precision-engineered surgical assistant that extends the surgeon's reach with sub-millimeter accuracy. The Vantage system integrates real-time haptic feedback and 3D UHD visualization.",
    fullSpecs: [
      { label: "Arms", value: "4 Multi-jointed robotic arms" },
      { label: "Vision", value: "Dual 3D UHD Stereo-vision" },
      { label: "Haptics", value: "Force-reflecting tactile feedback" },
      { label: "Scaling", value: "1:10 Precision motion scaling" }
    ],
    features: ["4-Arm System", "3D Vision", "Precision Scaling"],
    imageUrl: "https://picsum.photos/seed/robot/1200/800"
  },
  {
    id: "p3",
    name: "BioCore Patient Monitor",
    category: "Diagnostics",
    description: "Universal bedside monitoring for critical care environments. The BioCore series provides high-fidelity waveform analysis and seamless cloud synchronization for remote nursing stations.",
    fullSpecs: [
      { label: "Display", value: "15-inch Multi-touch UHD" },
      { label: "Battery", value: "8-hour runtime" },
      { label: "Connectivity", value: "WiFi, Bluetooth, HL7 Integration" },
      { label: "Modules", value: "Interchangeable CO2, ECG, SpO2" }
    ],
    features: ["Multi-Lead ECG", "Cloud Sync", "Modular Ports"],
    imageUrl: "https://picsum.photos/seed/monitor/1200/800"
  },
  {
    id: "p4",
    name: "Breeze Flow Ventilator",
    category: "Respiratory",
    description: "Advanced ventilation for both pediatric and adult intensive care. Breeze Flow utilizes our proprietary Auto-Flow algorithm to adapt to patient lung compliance in real-time.",
    fullSpecs: [
      { label: "Patient Range", value: "Neonatal to Adult" },
      { label: "Modes", value: "AC, SIMV, PSV, Bi-Level" },
      { label: "Oxygen Control", value: "Precise O2/Air blending" },
      { label: "Monitoring", value: "Integrated Capnography" }
    ],
    features: ["Auto-Flow", "In-line Nebulizer", "Battery Backup"],
    imageUrl: "https://picsum.photos/seed/vent/1200/800"
  }
];

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Machinery Not Found</h1>
        <Button asChild className="mt-4"><Link href="/catalog">Return to Catalog</Link></Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      <Link href="/catalog" className="inline-flex items-center text-sm font-bold text-muted-foreground hover:text-primary mb-12 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Showroom
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border bg-white">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-6 left-6">
              <Badge className="bg-white/90 text-primary hover:bg-white text-md px-4 py-1 shadow-sm border-none">{product.category}</Badge>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden border bg-muted/20">
                <img src={`https://picsum.photos/seed/${product.id}${i}/400/400`} alt="Product angle" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">{product.name}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-headline font-bold text-primary flex items-center gap-2">
              <Activity className="w-5 h-5 text-secondary" />
              Technical Specifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.fullSpecs.map((spec, idx) => (
                <div key={idx} className="p-4 rounded-xl border bg-white shadow-sm flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{spec.label}</span>
                  <span className="font-bold text-primary">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-headline font-bold text-primary flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-secondary" />
              Core Advantages
            </h3>
            <ul className="space-y-3">
              {product.features.map((f, idx) => (
                <li key={idx} className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="font-medium">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="h-14 px-8 flex-1 group" asChild>
              <Link href={`/contact?product=${product.id}`}>
                Request Precision Quote
                <Zap className="ml-2 w-4 h-4 transition-transform group-hover:scale-125" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8">
              <Download className="mr-2 w-4 h-4" />
              Technical PDF
            </Button>
          </div>

          <Card className="bg-primary/5 border-primary/10 rounded-3xl">
            <CardContent className="p-8 flex gap-6 items-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-headline font-bold text-primary">Need customization?</h4>
                <p className="text-sm text-muted-foreground">Our engineers can adapt the {product.name} to your facility's specific layout requirements.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
