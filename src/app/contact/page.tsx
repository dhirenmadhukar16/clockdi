
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Send, MessageSquare } from "lucide-react";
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
        description: "Our technical team will reach out within 24 business hours.",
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
              Connect with <span className="text-secondary">Precision Experts.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Expect a response within 1 business day for quotes, technical support, or partnership inquiries.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-secondary" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Technical Hotline</div>
                <div className="text-xl font-headline font-bold text-primary">+91 (Toll-Free) 1800-MED-TECH</div>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                <MessageSquare className="w-6 h-6 text-secondary" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Whatsapp Support</div>
                <div className="text-xl font-headline font-bold text-primary">+91 99999-MEDTECH</div>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-secondary" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Headquarters</div>
                <div className="text-lg font-bold text-primary">MedTech Tech Plaza, Medical District, India</div>
              </div>
            </div>
          </div>
        </div>

        <Card className="shadow-2xl border-none p-4 md:p-8 rounded-[3rem]">
          <CardContent className="p-0">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Work Email</Label>
                  <Input id="email" type="email" placeholder="john@hospital.org" required className="h-12" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="+91..." className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org">Organization / Hospital</Label>
                  <Input id="org" placeholder="City General Hospital" className="h-12" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="Mumbai" className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="interest">Product Interest</Label>
                  <select id="interest" className="w-full h-12 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option>Endoscopy Components</option>
                    <option>Hospital Furniture</option>
                    <option>Surgical Instruments</option>
                    <option>AMC / Maintenance Service</option>
                    <option>OEM Manufacturing</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message / Detailed Request</Label>
                <Textarea 
                  id="message" 
                  placeholder="Details of your request, including SKU if applicable..." 
                  className="min-h-[120px]"
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full h-14 text-md font-bold group bg-secondary text-white" disabled={loading}>
                {loading ? "Transmitting..." : (
                  <>
                    Send Inquiry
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
