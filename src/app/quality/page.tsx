
"use client";

import { Badge } from "@/components/ui/badge";
import { ShieldCheck, FileCheck, Landmark, CheckCircle2, Microscope, Award, ClipboardCheck } from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/image-data";
import Image from "next/image";

export default function QualityPage() {
  const labImage = PlaceHolderImages.find(img => img.id === "innovation-lab");

  return (
    <div className="container mx-auto px-4 py-24 space-y-24">
      <div className="max-w-3xl space-y-6">
        <Badge className="bg-primary text-white border-none px-4 py-1">Benchmark Standards</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
          Compliance & <span className="text-secondary">Quality Assurance.</span>
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Quality is ingrained in every process at ClockPulse Digital. We adhere to global standards to ensure patient safety and clinical reliability, supporting hospitals’ NABH and JCI accreditation requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          {
            title: "Global Certifications",
            desc: "ISO 13485:2016 and ISO 9001:2015 certified. Many products carry CE marking and comply with FDA 21 CFR for export.",
            icon: ShieldCheck
          },
          {
            title: "Regulatory Standards",
            desc: "Products meet Indian MDR (CDSCO) requirements and carry BIS/IS stamps for electrical safety (IS 13450). We follow WHO-GMP practices.",
            icon: Landmark
          },
          {
            title: "Testing & Traceability",
            desc: "Mechanical and electrical safety tests on every lot. NABL-accredited calibration ensures precise measurement and traceable batch records.",
            icon: FileCheck
          }
        ].map((v, i) => (
          <div key={i} className="bg-white p-10 rounded-[3rem] border shadow-sm space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
              <v.icon className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-headline font-bold text-primary">{v.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>

      <section className="bg-primary rounded-[3rem] p-12 md:p-24 text-primary-foreground">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-headline font-bold">Uncompromising Testing</h2>
            <p className="text-lg opacity-80 leading-relaxed">
              Our Quality Management System includes regular internal audits and reviews, following Lean/6S for continuous improvement. Every component is validated to meet global medical-device regulations.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "USP Class VI Biocompatibility",
                "ISO 10993 Certified Materials",
                "NABL Traceable Calibration",
                "Traceable Batch Records (SOR/CoA)",
                "Rigorous Incoming Inspection",
                "IPX7 Leak-Testing Protocols",
                "Autoclave Temperature Resilience",
                "EN ISO 13485 Compliance"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                  <span className="font-medium text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
             <div className="relative aspect-video bg-white/10 rounded-2xl overflow-hidden border border-white/20">
                <Image 
                  src={labImage?.imageUrl || "https://picsum.photos/seed/quality-lab/800/600"} 
                  alt={labImage?.description || "MedTech Quality Lab"} 
                  fill
                  className="object-cover opacity-80"
                  data-ai-hint={labImage?.imageHint || "medical lab"}
                />
             </div>
             <div className="absolute -top-8 -right-8 bg-secondary p-6 rounded-2xl shadow-xl space-y-2">
                <Microscope className="w-8 h-8 text-white" />
                <p className="text-xs font-bold uppercase tracking-wider text-white text-center">NABL Accredited Testing</p>
             </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white p-12 rounded-[3rem] border space-y-6">
          <ClipboardCheck className="w-12 h-12 text-secondary" />
          <h3 className="text-2xl font-bold text-primary">Supplier Audits</h3>
          <p className="text-muted-foreground leading-relaxed">
            Raw materials come only from vetted, high-tier suppliers. We enforce strict incoming inspection protocols to ensure every gram of plastic or steel meets medical-grade specifications before entering our production line.
          </p>
        </div>
        <div className="bg-white p-12 rounded-[3rem] border space-y-6">
          <Award className="w-12 h-12 text-secondary" />
          <h3 className="text-2xl font-bold text-primary">Warranty & Complaints</h3>
          <p className="text-muted-foreground leading-relaxed">
            We offer a standard 1-year warranty on all precision machinery. Nonconforming issues invoke a formal quality complaint review with corrective actions communicated transparently to our clinical partners.
          </p>
        </div>
      </div>
    </div>
  );
}
