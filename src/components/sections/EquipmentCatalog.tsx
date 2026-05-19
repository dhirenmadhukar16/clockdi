
"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, QrCode } from "lucide-react";
import Link from "next/link";

const products = [
  {
    id: "p1",
    name: "Insertion Tube (9.35mm x 1970mm)",
    category: "Insertion Tubes & Light Guides",
    description: "Flexible PTFE-lined shafts compatible with Olympus CFH/PCF series colonoscopes.",
    sku: "INT-9.35-1970",
    imageUrl: "https://picsum.photos/seed/tube/600/400",
    features: ["PTFE Lined", "316L SS Shaft", "Autoclavable"]
  },
  {
    id: "p2",
    name: "Air/Water Nozzle Pin (Ultem®)",
    category: "Air/Water Insufflation Parts",
    description: "OEM-grade nozzle Pin for focused cleaning jet. Resists autoclave temperatures.",
    sku: "AW-131200",
    imageUrl: "https://picsum.photos/seed/nozzle/600/400",
    features: ["Ultem Material", "OEM Spray Pattern", "Polyurethane Seal"]
  },
  {
    id: "p3",
    name: "Flexible Bending Section",
    category: "Bending Sections & Angulation",
    description: "Complete bending joint unit for GIFHQ190 gastroscope. Replaces worn drums.",
    sku: "BS-OHQ190-STD",
    imageUrl: "https://picsum.photos/seed/bending/600/400",
    features: ["Nylon Reinforced", "180° Flex", "Pre-stressed Cables"]
  },
  {
    id: "p4",
    name: "Fully-Electric ICU Bed",
    category: "Hospital Furniture & Patient Support",
    description: "Motorized 3-section bed with CPR function and anti-bacterial finish.",
    sku: "FURN-ICU-E3",
    imageUrl: "https://picsum.photos/seed/bed/600/400",
    features: ["Motorized", "CPR Function", "NABH Compliant"]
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
              <Badge variant="secondary" className="bg-white/95 text-primary border-none shadow-sm font-bold backdrop-blur-sm text-[10px]">{product.category}</Badge>
            </div>
            <div className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-lg shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
              <QrCode className="w-4 h-4 text-primary" />
            </div>
          </div>
          <CardContent className="p-8">
            <div className="text-[10px] font-mono text-muted-foreground mb-2">SKU: {product.sku}</div>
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
            <Button size="lg" className="flex-1 rounded-xl h-12 text-xs font-bold uppercase tracking-widest" asChild>
              <Link href={`/contact?sku=${product.sku}`}>Request Quote</Link>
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
