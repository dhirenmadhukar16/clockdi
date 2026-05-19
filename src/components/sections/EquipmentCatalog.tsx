
"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Zap, Boxes } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const products = [
  {
    id: "p1",
    name: "Insertion Tube – 9.35 mm OD",
    category: "Insertion Tubes & Light Guides",
    description: "Flexible endoscope shafts and fiber-optic cables that transmit images and light. Made from PTFE-lined stainless assemblies for smooth articulation.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/itube/600/400",
    imageHint: "medical tubing",
    features: ["PTFE Lined", "9.35mm OD", "316L SS"]
  },
  {
    id: "p2",
    name: "Flexible Bending Section",
    category: "Bending Sections & Angulation",
    description: "Mechanical assemblies enabling tip flexing. Precision-engineered for uniform bend and long life, controlling deflection angles up to 210°.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/bending/600/400",
    imageHint: "precision engineering",
    features: ["180° Flex", "Pre-stressed Cable", "IPX7 Rated"]
  },
  {
    id: "p3",
    name: "Air/Water Nozzle Pin",
    category: "Air/Water Insufflation Parts",
    description: "Nozzles and connectors managing irrigation and suction. Ensures clear lens cleaning and controlled insufflation in endoscopy.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/nozzle/600/400",
    imageHint: "medical nozzle",
    features: ["Ultem® Plastic", "OEM Pattern", "Autoclavable"]
  },
  {
    id: "p4",
    name: "Left Control Body Assembly",
    category: "Control Bodies & Knobs",
    description: "Ergonomic handpieces and thumb wheels for scope operation. High-grade plastic or alloy knobs provide reliable grip and tactile feedback.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/controlbody/600/400",
    imageHint: "medical device control",
    features: ["Ergonomic Design", "PEEK Material", "Custom Branding"]
  },
  {
    id: "p5",
    name: "C-Cover Distal Cap",
    category: "Distal Tips & C-Covers",
    description: "Removable tip caps for endoscope distal ends. Machined from engineered plastics to protect optics and maintain image quality.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/distaltip/600/400",
    imageHint: "distal tip",
    features: ["Engineered Plastic", "Model Specific", "Optical Grade"]
  },
  {
    id: "p6",
    name: "Biopsy Forceps (Reusable)",
    category: "Biopsy Channels & Instruments",
    description: "Durable polymer valves and stainless steel forceps for tissue sampling. All meet ISO 10993 biocompatibility standards.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/forceps/600/400",
    imageHint: "biopsy forceps",
    features: ["ISO 10993", "Stainless Steel", "Reusable"]
  },
  {
    id: "p7",
    name: "High-Intensity Light Bundle",
    category: "Imaging & Illumination Components",
    description: "Fiber-optic bundles of thousands of filaments ensuring high-intensity transmission and distortion-free visuals.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/imaging/600/400",
    imageHint: "fiber optic bundle",
    features: ["6000+ Fibers", "HD Compatible", "Low Loss"]
  },
  {
    id: "p8",
    name: "5mm Rigid Laparoscope",
    category: "Surgical Endoscopy Instruments",
    description: "Rigid and semi-rigid instruments for minimally invasive surgery. Made to meet EN ISO 13485 material and safety norms.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/laparoscope/600/400",
    imageHint: "rigid endoscope",
    features: ["EN ISO 13485", "Autoclavable", "High Contrast"]
  },
  {
    id: "p9",
    name: "Electric ICU Bed (Model X)",
    category: "Hospital Furniture & Patient Support",
    description: "Adjustable electric ICU beds and ergonomic surgical chairs. Powder-coated steel frames with anti-bacterial finish.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/hospitalbed/600/400",
    imageHint: "hospital bed",
    features: ["NABH Compliant", "Anti-bacterial", "Motorized"]
  },
  {
    id: "p10",
    name: "Universal O-Ring Service Kit",
    category: "Maintenance Tools & Spare Parts",
    description: "Essential service tools and consumables including O-ring sets, calibration jigs, and specialty cleaning brushes.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/tools/600/400",
    imageHint: "medical tools",
    features: ["USP Class VI", "Comprehensive Set", "NABL Traceable"]
  }
];

interface EquipmentCatalogProps {
  limit?: number;
  activeCategory?: string;
}

export function EquipmentCatalog({ limit, activeCategory = "All Inventory" }: EquipmentCatalogProps) {
  const filteredProducts = activeCategory === "All Inventory" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const displayProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {displayProducts.map((product) => (
          <Card key={product.id} className="group overflow-hidden border-border/50 bg-white hover:border-primary/30 hover:shadow-xl transition-all duration-500 rounded-3xl">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image 
                src={product.imageUrl} 
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                data-ai-hint={product.imageHint}
              />
              <div className="absolute top-3 left-3">
                <Badge variant="secondary" className="bg-white/95 text-primary border-none shadow-sm font-bold backdrop-blur-sm text-[10px] uppercase tracking-wider">
                  {product.category}
                </Badge>
              </div>
            </div>
            <CardContent className="p-6">
              <h3 className="text-lg font-headline font-bold text-primary mb-2 line-clamp-1 group-hover:text-secondary transition-colors">{product.name}</h3>
              <p className="text-xs text-muted-foreground mb-4 line-clamp-2 leading-relaxed h-[2.5rem]">{product.description}</p>
              <div className="flex flex-wrap gap-2">
                {product.features.map(f => (
                  <span key={f} className="text-[9px] font-bold uppercase tracking-wider text-secondary px-2 py-0.5 rounded-md bg-secondary/5 border border-secondary/10">
                    {f}
                  </span>
                ))}
              </div>
            </CardContent>
            <CardFooter className="p-6 pt-0 flex gap-3">
              <Button size="sm" className="flex-1 rounded-xl h-10 text-[10px] font-bold uppercase tracking-widest bg-primary text-white hover:bg-primary/90" asChild>
                <Link href={`/contact?product=${product.id}`}>Quote</Link>
              </Button>
              <Button size="sm" variant="outline" className="px-3 rounded-xl h-10 group/btn" asChild>
                <Link href={`/catalog/${product.id}`}>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {displayProducts.length === 0 && (
        <div className="text-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed border-muted">
          <Boxes className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-muted-foreground">No machinery found</h3>
          <p className="text-sm text-muted-foreground">Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
}
