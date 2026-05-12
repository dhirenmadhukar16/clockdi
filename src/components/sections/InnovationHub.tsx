
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Cpu, Database, Activity, Gauge, Zap } from "lucide-react";

const innovations = [
  {
    title: "Precision Engineering",
    description: "Our core manufacturing focus is on micron-level precision to ensure surgical accuracy. We utilize aerospace-grade alloys for critical movement modules.",
    icon: Gauge,
    color: "text-blue-500",
    bg: "bg-blue-50",
    size: "col-span-1 md:col-span-2",
  },
  {
    title: "Smart Sync AI",
    description: "Automated equipment calibration and real-time diagnostic reporting for high-throughput labs.",
    icon: Cpu,
    color: "text-purple-500",
    bg: "bg-purple-50",
    size: "col-span-1",
  },
  {
    title: "Clinical Safety",
    description: "Redundant systems built into every machine to protect patients and medical staff from errors.",
    icon: ShieldCheck,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
    size: "col-span-1",
  },
  {
    title: "Data Integrity",
    description: "Seamless integration with hospital EMR systems for secure data flow. Our protocols exceed global HIPAA and GDPR standards for medical data protection.",
    icon: Database,
    color: "text-orange-500",
    bg: "bg-orange-50",
    size: "col-span-1 md:col-span-2",
  },
  {
    title: "Uptime Analytics",
    description: "Predictive maintenance algorithms that reduce machinery downtime by 40% through remote diagnostics.",
    icon: Activity,
    color: "text-cyan-500",
    bg: "bg-cyan-50",
    size: "col-span-1",
  },
  {
    title: "Rapid Deployment",
    description: "Modular designs that allow for quick setup in emergency medical facilities or mobile field clinics.",
    icon: Zap,
    color: "text-amber-500",
    bg: "bg-amber-50",
    size: "col-span-1",
  }
];

export function InnovationHub() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {innovations.map((item, index) => (
        <Card key={index} className={`${item.size} border-none shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden group bg-white rounded-[2rem]`}>
          <CardContent className="p-10 h-full flex flex-col justify-between">
            <div className="space-y-6">
              <div className={`p-4 rounded-2xl ${item.bg} w-fit shadow-sm group-hover:rotate-12 transition-transform duration-500`}>
                <item.icon className={`w-8 h-8 ${item.color}`} />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-headline font-bold text-primary tracking-tight">{item.title}</h3>
                <p className="text-muted-foreground text-md leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">{item.description}</p>
              </div>
            </div>
            <div className="mt-8">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary cursor-pointer hover:underline">Learn about our protocol &rarr;</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
