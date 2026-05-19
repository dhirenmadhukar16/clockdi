
"use client";

import { EquipmentCatalog } from "@/components/sections/EquipmentCatalog";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const categories = [
  "All Inventory",
  "Insertion Tubes & Light Guides",
  "Bending Sections & Angulation",
  "Air/Water Insufflation Parts",
  "Control Bodies & Knobs",
  "Distal Tips & C-Covers",
  "Biopsy Channels & Instruments",
  "Imaging & Illumination Components",
  "Surgical Endoscopy Instruments",
  "Hospital Furniture & Patient Support",
  "Maintenance Tools & Spare Parts"
];

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState("All Inventory");

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Shop Inventory</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Explore our 10 specialized categories of precision medical machinery, replacement parts, and clinical support equipment.
          </p>
        </div>
        
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search inventory..." className="pl-10 h-12 bg-white" />
          </div>
          <Button variant="outline" className="h-12 w-12 p-0">
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="mb-12 border-b">
        <div className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((cat) => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap text-sm font-bold uppercase tracking-widest transition-colors pb-1 border-b-2 ${activeCategory === cat ? "text-primary border-primary" : "text-muted-foreground border-transparent hover:text-primary"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <EquipmentCatalog />

      <div className="mt-24 p-12 bg-primary/5 rounded-3xl border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-md space-y-2">
          <h3 className="text-2xl font-headline font-bold text-primary">Custom Machinery Procurement</h3>
          <p className="text-muted-foreground">Looking for specific equipment not listed here? Our engineers can source and calibrate machinery to your facility's exact requirements.</p>
        </div>
        <Button size="lg" asChild>
          <a href="/contact">Inquire with Sales</a>
        </Button>
      </div>
    </div>
  );
}
