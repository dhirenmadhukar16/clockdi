
"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { QrCode, Search, ShieldCheck, History, Wrench, Info, Zap, Calendar, FileText, Loader2 } from "lucide-react";

export default function DigitalPassportPage() {
  const [serial, setSerial] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serial) return;
    
    setLoading(true);
    // Simulate real database lookup
    setTimeout(() => {
      setLoading(false);
      setData({
        model: "CP-X7000 MRI Scanner",
        serial: serial,
        installed: "2023-01-15",
        lastService: "2023-07-10",
        warrantyExpires: "2025-01-15",
        amcStatus: "Active - Gold Plan",
        history: [
          { date: "2023-07-10", event: "Routine Calibration", tech: "V. Singh" },
          { date: "2023-01-15", event: "Initial Installation", tech: "R. Sharma" },
        ]
      });
    }, 800);
  };

  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <div className="text-center space-y-6 mb-16">
        <Badge className="bg-secondary/10 text-secondary border-none px-4 py-1">Life-Cycle Management</Badge>
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary">Digital <span className="text-secondary">Passport.</span></h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Access your machinery's full clinical record, service history, and compliance status instantly via serial number or QR scan.
        </p>
      </div>

      <div className="mb-16">
        <form onSubmit={handleSearch} className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Enter Equipment Serial Number (e.g. X7000-A22)" 
              className="pl-12 h-16 rounded-2xl shadow-xl border-none text-lg bg-white"
              value={serial}
              onChange={(e) => setSerial(e.target.value)}
            />
          </div>
          <Button type="submit" size="lg" className="h-16 px-8 rounded-2xl bg-primary text-white font-bold text-md" disabled={loading}>
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Access Record"}
          </Button>
        </form>
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <QrCode className="w-4 h-4" />
          <span>Or scan the QR code located on the machine's technical label.</span>
        </div>
      </div>

      {data && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white">
              <CardHeader className="p-8 pb-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-2xl text-primary">{data.model}</CardTitle>
                    <CardDescription className="font-mono text-xs">{data.serial}</CardDescription>
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-700 border-emerald-100">{data.amcStatus}</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <div className="grid grid-cols-2 gap-6 pt-4 border-t">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      <Calendar className="w-3 h-3" /> Installed
                    </div>
                    <div className="font-bold text-primary">{data.installed}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      <ShieldCheck className="w-3 h-3" /> Warranty
                    </div>
                    <div className="font-bold text-primary">Until {data.warrantyExpires}</div>
                  </div>
                </div>
                <div className="p-6 bg-primary/5 rounded-3xl space-y-4">
                   <div className="flex justify-between items-center">
                     <span className="text-sm font-bold text-primary">Documentation</span>
                     <Button variant="link" className="p-0 h-auto text-secondary text-xs">View All &rarr;</Button>
                   </div>
                   <div className="grid grid-cols-2 gap-3">
                     <Button variant="outline" size="sm" className="h-10 text-[10px] font-bold bg-white"><FileText className="w-3 h-3 mr-2" /> User Manual</Button>
                     <Button variant="outline" size="sm" className="h-10 text-[10px] font-bold bg-white"><Info className="w-3 h-3 mr-2" /> Spec Sheet</Button>
                   </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl rounded-[2.5rem] bg-muted/30">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-xl flex items-center gap-2">
                  <History className="w-5 h-5 text-secondary" />
                  Service Logs
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                {data.history.map((log: any, i: number) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-2 h-2 rounded-full bg-secondary mt-2 shadow-[0_0_10px_rgba(51,161,201,0.5)]" />
                    <div className="space-y-1 flex-1 pb-4 border-b last:border-0">
                      <div className="text-sm font-bold text-primary">{log.event}</div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Technician: {log.tech}</span>
                        <span>{log.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <Button className="w-full h-12 mt-4 bg-primary text-white rounded-2xl" asChild>
                  <a href="/tickets">
                    <Wrench className="w-4 h-4 mr-2" /> Book Next Service
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
          
          <div className="bg-primary rounded-[2.5rem] p-8 md:p-12 text-primary-foreground relative overflow-hidden flex flex-col md:flex-row items-center gap-8 shadow-2xl">
             <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
             <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                <Zap className="w-10 h-10 text-secondary" />
             </div>
             <div className="space-y-2 flex-1 text-center md:text-left">
                <h3 className="text-2xl font-headline font-bold">Predictive Maintenance Active</h3>
                <p className="opacity-80">Our sensors indicate your MRI magnet cooling system is performing at 98% efficiency. No immediate intervention required.</p>
             </div>
             <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 h-12 px-8">Advanced Analytics</Button>
          </div>
        </div>
      )}

      {!data && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {[
            { icon: ShieldCheck, title: "NABH Compliance", desc: "Instantly export equipment maintenance records for hospital audits." },
            { icon: History, title: "Full Transparency", desc: "Every bolt tightened and every sensor calibrated is logged in the cloud." },
            { icon: Info, title: "Technical Briefs", desc: "Access the latest OEM updates and firmware notes for your specific unit." }
          ].map((v, i) => (
            <div key={i} className="p-8 rounded-[2rem] bg-white border border-border/50 space-y-4 shadow-sm">
              <v.icon className="w-8 h-8 text-secondary" />
              <h4 className="font-bold text-primary">{v.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
