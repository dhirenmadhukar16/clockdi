"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Send, MessageSquare, Briefcase, Wrench } from "lucide-react";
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
                <div className="text-xl font-headline font-bold text-primary">+91 9891124293</div>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-secondary" />
              </div>
              <div className="space-y-4 flex-1">
                <div>
                  <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Sales & Inquiries</div>
                  <div className="text-lg font-headline font-bold text-primary">Sales@clockmedical.in</div>
                </div>
                <div>
                  <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Technical & Service</div>
                  <div className="text-lg font-headline font-bold text-primary">service@clockmedical.in</div>
                </div>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-secondary" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Headquarters</div>
                <div className="text-lg font-bold text-primary">
                  Rame H.No 560 F/F, L.S., Near Talab Vill Ghitorni, Gadaipur, South West Delhi, New Delhi, Delhi 110030
                </div>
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

              <div className="space-y-2">
                <Label htmlFor="message">Message / Detailed Request</Label>
                <Textarea 
                  id="message" 
                  placeholder="Details of your request..." 
                  className="min-h-[120px]"
                  required
                />
              </div>

              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Or reach us via WhatsApp at <span className="font-bold text-primary">+91 9891124293</span></p>
              </div>

              <Button type="submit" size="lg" className="w-full h-14 text-md font-bold group bg-secondary text-white border-none" disabled={loading}>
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
