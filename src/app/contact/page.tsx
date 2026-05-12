
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function ContactPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Inquiry Received",
        description: "Our technical consultation team will reach out within 24 business hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-12">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
              Precision Inquiry Terminal
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Connect with our medical technology experts for equipment specifications, custom engineering quotes, or technical maintenance consultations.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-secondary" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Technical Hotline</div>
                <div className="text-xl font-headline font-bold text-primary">+1 (555) 000-CLOCK</div>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-secondary" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Global Email Support</div>
                <div className="text-xl font-headline font-bold text-primary">precision@clockpulse.digital</div>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-secondary" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Engineering HQ</div>
                <div className="text-lg font-bold text-primary">123 Medical Tech Plaza, Healthcare District</div>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-primary/5 border border-primary/10">
            <h4 className="font-headline font-bold text-primary mb-4">Response Guarantees</h4>
            <ul className="space-y-3">
              {[
                "24h Technical Brief Response",
                "Direct Access to Field Engineers",
                "ISO 13485 Compliance Verification",
                "Custom Quote within 48 Hours"
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Card className="shadow-2xl border-none p-4 md:p-8">
          <CardContent className="p-0">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" required className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" required className="h-12" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input id="email" type="email" placeholder="john@hospital.org" required className="h-12" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="facility">Medical Facility Name</Label>
                <Input id="facility" placeholder="Central General Hospital" required className="h-12" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject of Inquiry</Label>
                <select id="subject" className="w-full h-12 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option>Quote for MRI Machinery</option>
                  <option>Surgical Robotics Consultation</option>
                  <option>Technical Support / Maintenance</option>
                  <option>Bulk Order Modular Units</option>
                  <option>Other / General Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Detailed Project Brief</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us about your machinery requirements, timeline, and any specific technical constraints..." 
                  className="min-h-[150px]"
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full h-14 text-md font-bold group" disabled={loading}>
                {loading ? "Transmitting..." : (
                  <>
                    Transmit Inquiry
                    <Send className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
