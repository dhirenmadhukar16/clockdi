"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Zap } from "lucide-react";
import Link from "next/link";

const products = [
  {
    id: "p1",
    name: "CP-X7000 MRI Scanner",
    category: "Imaging",
    description: "Wide-bore 3.0 Tesla diagnostic imaging with AI-enhanced denoising.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/mri/600/400",
    features: ["QuietBore Tech", "AI Auto-Scan", "3.0 Tesla"]
  },
  {
    id: "p2",
    name: "Vantage Surgical Robot",
    category: "Surgery",
    description: "4-arm multi-jointed robotic assistant with UHD 3D visualization.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/robot/600/400",
    features: ["Haptic Feedback", "3D Vision", "4-Arm System"]
  },
  {
    id: "p3",
    name: "BioCore Patient Monitor",
    category: "Diagnostics",
    description: "15-inch multi-touch UHD display with modular parameter ports.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/monitor/600/400",
    features: ["Multi-Lead ECG", "Cloud Sync", "Modular Ports"]
  },
  {
    id: "p4",
    name: "Breeze Flow Ventilator",
    category: "Respiratory",
    description: "Neonatal to adult high-performance ventilation with Auto-Flow.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/vent/600/400",
    features: ["Auto-Flow", "Pediatric Mode", "Battery Backup"]
  }
];

export function EquipmentCatalog({ limit }: { limit?: number }) {
  const displayProducts = limit ? products.slice(0, limit) : products;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {displayProducts.map((product) => (
        <Card key={product.id} className="group overflow-hidden border-border/50 bg-white hover:border-primary/30 hover:shadow-xl transition-all duration-500 rounded-3xl">
          <div className="relative aspect-video overflow-hidden">
            <img 
              src={product.imageUrl} 
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute top-4 left-4">
              <Badge variant="secondary" className="bg-white/90 text-primary border-none shadow-sm font-bold backdrop-blur-sm">{product.category}</Badge>
            </div>
          </div>
          <CardContent className="p-8">
            <h3 className="text-xl font-headline font-bold text-primary mb-3 line-clamp-1 group-hover:text-secondary transition-colors">{product.name}</h3>
            <p className="text-sm text-muted-foreground mb-6 line-clamp-2 leading-relaxed">{product.description}</p>
            <div className="flex flex-wrap gap-2 mb-2">
              {product.features.map(f => (
                <span key={f} className="text-[10px] font-bold uppercase tracking-wider text-secondary px-2 py-0.5 rounded-md bg-secondary/5 border border-secondary/10">
                  {f}
                </span>
              ))}
            </div>
          </CardContent>
          <CardFooter className="p-8 pt-0 flex gap-3">
            <Button size="lg" className="flex-1 rounded-xl h-12 text-xs font-bold uppercase tracking-widest bg-secondary text-white border-none shadow-lg shadow-secondary/20 hover:bg-secondary/90" asChild>
              <Link href="/contact">Request Quote</Link>
            </Button>
            <Button size="lg" variant="outline" className="px-4 rounded-xl h-12 group/btn" asChild>
              <Link href={`/catalog/${product.id}`}>
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
