
"use client";

import { EquipmentCatalog } from "@/components/sections/EquipmentCatalog";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, ChevronRight, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const categories = [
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

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
  };

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div className="space-y-4 max-w-2xl">
          <Badge className="bg-secondary/10 text-secondary border-none px-4 py-1">Technical Inventory</Badge>
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Shop <span className="text-secondary">Inventory.</span></h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Browse our comprehensive database of precision medical machinery, replacement parts, and clinical support equipment.
          </p>
        </div>
        
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search catalog..." className="pl-10 h-12 bg-white" />
          </div>
          <Button variant="outline" className="h-12 w-12 p-0 md:hidden">
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filter */}
        <aside className="w-full lg:w-80 shrink-0 space-y-8">
          <Card className="rounded-3xl border border-border/50 shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-muted/30 border-b pb-4 pt-6">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" />
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary">Filter By Category</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <div 
                  className="flex items-center space-x-3 group cursor-pointer"
                  onClick={() => handleCategoryChange("All Inventory")}
                >
                  <Checkbox 
                    id="cat-all" 
                    checked={activeCategory === "All Inventory"}
                    className="h-5 w-5 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Label 
                    htmlFor="cat-all" 
                    className={`text-sm font-semibold cursor-pointer transition-colors ${activeCategory === "All Inventory" ? "text-primary" : "text-muted-foreground group-hover:text-primary"}`}
                  >
                    All Inventory
                  </Label>
                </div>

                <div className="h-px bg-border/50 my-4" />

                {categories.map((cat) => (
                  <div 
                    key={cat} 
                    className="flex items-center space-x-3 group cursor-pointer"
                    onClick={() => handleCategoryChange(cat)}
                  >
                    <Checkbox 
                      id={`cat-${cat}`} 
                      checked={activeCategory === cat}
                      className="h-5 w-5 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                    <Label 
                      htmlFor={`cat-${cat}`} 
                      className={`text-sm font-medium cursor-pointer transition-colors leading-tight ${activeCategory === cat ? "text-primary" : "text-muted-foreground group-hover:text-primary"}`}
                    >
                      {cat}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="p-8 rounded-[2rem] bg-primary text-primary-foreground space-y-4 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <h4 className="text-xl font-headline font-bold relative z-10">Can't find a part?</h4>
            <p className="text-sm opacity-80 relative z-10 leading-relaxed">Our clinical engineering team can source and calibrate custom components to your facility's exact requirements.</p>
            <Button variant="outline" className="w-full bg-white/10 border-white/20 text-white hover:bg-white hover:text-primary relative z-10" asChild>
              <a href="/contact">Inquire with Sales</a>
            </Button>
          </div>
        </aside>

        {/* Catalog Grid */}
        <div className="flex-1">
          <EquipmentCatalog activeCategory={activeCategory} />
        </div>
      </div>
    </div>
  );
}
