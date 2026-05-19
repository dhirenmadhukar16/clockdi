
"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Filter, Wrench, Settings, Package, ArrowRight, Zap } from "lucide-react";
import Link from "next/link";

const parts = [
  { id: "sp1", name: "O-Ring Kit (Universal)", code: "EDC#191440", category: "Consumables", compat: ["Olympus", "Pentax"], desc: "Set of medical-grade O-rings, USP Class VI rubber." },
  { id: "sp2", name: "Air/Water Nozzle Pin", code: "EDC#131200", category: "Insufflation", compat: ["GIF-H180", "GIF-Q160"], desc: "Ultem® tip for Olympus colonoscopes. Maintains OEM spray pattern." },
  { id: "sp3", name: "Biopsy Valve (Reusable)", code: "EDC#270003", category: "Valves", compat: ["Karl Storz", "Stryker"], desc: "Luer-lock female connector, autoclavable polymer." },
  { id: "sp4", name: "Insertion Tube (Pediatric)", code: "EDC#381450", category: "Tubes", compat: ["Pentax 11101SK2"], desc: "Ultra-slim 2.45 mm pediatric endoscope tube." },
  { id: "sp5", name: "Angulation Cable Spool", code: "EDC#161228", category: "Cables", compat: ["Multi-brand"], desc: "7x3 stainless steel cable for precise tip control." },
  { id: "sp6", name: "Control Body Housing", code: "EDC#381365", category: "Housing", compat: ["Olympus CF-260"], desc: "Ergonomic handpiece with tension adjustment screws." }
];

export default function SparePartsPage() {
  const [search, setSearch] = useState("");

  const filtered = parts.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.code.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div className="max-w-2xl space-y-4">
          <Badge className="bg-secondary/10 text-secondary border-none px-4 py-1">Inventory Portal</Badge>
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Spare Parts <span className="text-secondary">Warehouse.</span></h1>
          <p className="text-lg text-muted-foreground">3,000+ SKUs of precision medical components available for immediate dispatch.</p>
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search by part # or name..." 
            className="pl-10 h-14 bg-white shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((part) => (
          <Card key={part.id} className="group border-border/50 hover:border-secondary/50 hover:shadow-xl transition-all duration-300 rounded-[2.5rem] overflow-hidden">
            <CardHeader className="bg-muted/30 pb-4">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                  <Package className="w-6 h-6" />
                </div>
                <Badge variant="outline" className="text-[10px] font-mono tracking-tighter">{part.code}</Badge>
              </div>
              <CardTitle className="text-xl text-primary">{part.name}</CardTitle>
              <div className="text-xs font-bold text-secondary uppercase tracking-widest">{part.category}</div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed h-[3rem] line-clamp-2">{part.desc}</p>
              <div className="space-y-2">
                <div className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Compatibility</div>
                <div className="flex flex-wrap gap-2">
                  {part.compat.map((c, i) => (
                    <span key={i} className="px-2 py-1 bg-primary/5 rounded border text-[10px] font-medium text-primary">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-6 pt-0">
              <Button className="w-full h-12 group bg-primary text-white" asChild>
                <Link href={`/contact?part=${part.code}`}>
                  Request Quote
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-32 border-2 border-dashed rounded-[3rem] bg-muted/10">
          <Settings className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
          <h3 className="text-2xl font-headline font-bold text-muted-foreground">Part Not Found</h3>
          <p className="text-muted-foreground max-w-sm mx-auto">Our engineers can custom source or manufacture specialty components. Contact us directly.</p>
          <Button variant="link" className="mt-4 text-secondary font-bold" asChild>
            <Link href="/contact">Inquire with Engineering &rarr;</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
