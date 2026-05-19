
"use client";

import { Badge } from "@/components/ui/badge";
import { ShieldCheck, FileCheck, Landmark, CheckCircle2, History, Microscope } from "lucide-react";

export default function QualityPage() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-24">
      <div className="max-w-3xl space-y-6">
        <Badge className="bg-primary text-white border-none px-4 py-1">Benchmark Standards</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
          Compliance & <span className="text-secondary">Quality Assurance.</span>
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Quality is ingrained in every process. We adhere to global standards to ensure patient safety and clinical reliability.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          {
            title: "Global Certifications",
            desc: "ISO 13485:2016 and ISO 9001:2015 certified. We follow WHO-GMP practices and carry CE markings for export.",
            icon: ShieldCheck
          },
          {
            title: "Regulatory Standards",
            desc: "Products meet Indian MDR (CDSCO) requirements and BIS/IS stamps for electrical safety (IS 13450).",
            icon: Landmark
          },
          {
            title: "Testing & Traceability",
            desc: "Mechanical and electrical safety tests on every lot. NABL-accredited calibration ensures precise measurement.",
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
            <p className="text-lg opacity-80">
              Each product undergoes multiple quality checks before release, ensuring it meets the highest safety standards for NABH and JCI accreditation requirements.
            </p>
            <ul className="space-y-4">
              {[
                "USP Class VI Biocompatibility",
                "ISO 10993 Certified Materials",
                "NABL Traceable Calibration",
                "Traceable Batch Records (SOR/CoA)",
                "Rigorous Incoming Inspection"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
             <div className="aspect-video bg-white/10 rounded-2xl overflow-hidden border border-white/20">
                <img src="https://picsum.photos/seed/quality-lab/800/600" alt="MedTech Quality Lab" className="w-full h-full object-cover opacity-80" />
             </div>
             <div className="absolute -top-8 -right-8 bg-secondary p-6 rounded-2xl shadow-xl space-y-2">
                <Microscope className="w-8 h-8 text-white" />
                <p className="text-xs font-bold uppercase tracking-wider text-white">NABL Accredited Testing</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
