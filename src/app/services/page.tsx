"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, Wrench, ShieldCheck, QrCode, PhoneCall, Clock, CheckCircle2, HardDrive, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-24">
      <div className="max-w-3xl space-y-6">
        <Badge className="bg-secondary text-white border-none px-4 py-1">Lifecycle Support</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
          After-Sales & <span className="text-secondary">Clinical Services.</span>
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Comprehensive post-sale support to ensure maximum uptime for your facility. We combine precision engineering with responsive care to keep your equipment running at OEM specifications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { title: "Installation & Commissioning", desc: "On-site deployment by trained engineers. Includes full assembly, leak testing, and initial calibration.", icon: Settings },
          { title: "Annual Maintenance (AMCs)", desc: "Flexible preventive plans to reduce downtime. Includes scheduled inspections and spare-part discounts.", icon: Clock },
          { title: "Spare Parts Supply", desc: "Vast local inventory of 3,000+ SKUs. Typical turnaround is 3-5 days nationwide for wear parts.", icon: Wrench },
          { title: "Calibration & Testing", icon: ShieldCheck, desc: "NABL-accredited in-house lab meets ISO/IEC 17025 standards for precise measurement output." },
          { title: "Digital Service Passport", icon: QrCode, desc: "Unique QR codes for instant access to serial #, warranty, manuals, and maintenance history." },
          { title: "Training & Education", icon: GraduationCap, desc: "Ongoing training for clinical staff on scope maintenance and best practices to minimize downtime." }
        ].map((s, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow rounded-[2rem] bg-white">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                <s.icon className="w-6 h-6" />
              </div>
              <CardTitle className="text-xl text-primary">{s.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="bg-primary text-primary-foreground rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-headline font-bold">Uptime Guarantee</h2>
            <p className="text-lg opacity-80">Whether it's an urgent repair or a routine query, you reach real product experts who coordinate solutions immediately.</p>
            <div className="space-y-4">
              {[
                "24h Technical Brief Response",
                "Direct Access to Field Engineers",
                "Custom AMC Quote within 48 Hours",
                "ISO 13485 Service Documentation"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                  <span className="font-medium opacity-90">{item}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-xl shadow-white/10" asChild>
                <Link href="/contact">Request AMC Quote</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10" asChild>
                <Link href="/contact">Book Technician</Link>
              </Button>
            </div>
          </div>
          <div className="bg-white/10 p-10 rounded-[2rem] border border-white/20 space-y-6">
            <QrCode className="w-16 h-16 text-secondary" />
            <h3 className="text-2xl font-bold">Digital Passport Portal</h3>
            <p className="opacity-70 text-sm">Scan your machine's QR code to view the device’s digital record – including specifications, installation date, warranty info, and next-service due date.</p>
            <div className="inline-block px-4 py-2 bg-secondary text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Scan for Digital Passport</div>
          </div>
        </div>
      </section>
    </div>
  );
}
