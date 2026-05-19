
"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Zap, Boxes } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

const categories = [
  "All Inventory",
  "Insertion Tubes",
  "Bending Sections",
  "Air/Water Parts",
  "Control Bodies",
  "Distal Tips",
  "Biopsy Channels",
  "Imaging Components",
  "Surgical Instruments",
  "Hospital Furniture",
  "Maintenance Tools"
];

const products = [
  {
    id: "p1",
    name: "Insertion Tube – 9.35 mm OD",
    category: "Insertion Tubes",
    description: "Flexible PTFE-lined shaft for gastroscopes. Restores channels to OEM specs.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/itube/600/400",
    imageHint: "medical tubing",
    features: ["PTFE Lined", "9.35mm OD", "316L SS"]
  },
  {
    id: "p2",
    name: "Flexible Bending Section",
    category: "Bending Sections",
    description: "Complete assembly for Olympus GIF-HQ190. Restores full 180° range.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/bending/600/400",
    imageHint: "precision engineering",
    features: ["180° Flex", "Pre-stressed Cable", "IPX7 Rated"]
  },
  {
    id: "p3",
    name: "Air/Water Nozzle Pin",
    category: "Air/Water Parts",
    description: "Precision Ultem® spray pin for focused cleaning jet and aeration.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/nozzle/600/400",
    imageHint: "medical nozzle",
    features: ["Ultem® Plastic", "OEM Pattern", "Autoclavable"]
  },
  {
    id: "p4",
    name: "Biopsy Forceps Cap Valve",
    category: "Biopsy Channels",
    description: "Rubber biopsy replacement valve. Meets ISO 10993 biocompatibility.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/valve/600/400",
    imageHint: "medical valve",
    features: ["ISO 10993", "Heat Resistant", "Perfect Fit"]
  },
  {
    id: "p5",
    name: "Electric ICU Bed",
    category: "Hospital Furniture",
    description: "Motorized 3-section bed with CPR function and anti-bacterial finish.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/icubed/600/400",
    imageHint: "hospital bed",
    features: ["CPR Function", "NABH Compliant", "motorized"]
  },
  {
    id: "p6",
    name: "Light Guide Bundle",
    category: "Imaging Components",
    description: "Fiber-optic bundle delivering >40,000 lux illumination intensity.",
    price: "Inquire for Quote",
    imageUrl: "https://picsum.photos/seed/fiber/600/400",
    imageHint: "fiber optic",
    features: ["6000+ Fibers", "UL Cladding", "Ø3.0 mm"]
  }
];

export function EquipmentCatalog({ limit }: { limit?: number }) {
  const [activeCategory, setActiveCategory] = useState("All Inventory");
  
  const filteredProducts = activeCategory === "All Inventory" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const displayProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  return (
    <div className="space-y-12">
      {!limit && (
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide border-b mb-8">
          {categories.map((cat) => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeCategory === cat ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {displayProducts.map((product) => (
          <Card key={product.id} className="group overflow-hidden border-border/50 bg-white hover:border-primary/30 hover:shadow-xl transition-all duration-500 rounded-3xl">
            <div className="relative aspect-video overflow-hidden">
              <Image 
                src={product.imageUrl} 
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                data-ai-hint={product.imageHint}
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
                <Link href={`/contact?product=${product.id}`}>Request Quote</Link>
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

      {displayProducts.length === 0 && (
        <div className="text-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed border-muted">
          <Boxes className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-muted-foreground">No machinery found in this category</h3>
          <p className="text-sm text-muted-foreground">Contact our procurement team to source custom components.</p>
          <Button variant="outline" className="mt-6" onClick={() => setActiveCategory("All Inventory")}>Reset Filter</Button>
        </div>
      )}
    </div>
  );
}
