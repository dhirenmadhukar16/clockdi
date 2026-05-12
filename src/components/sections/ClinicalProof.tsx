
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Chief of Surgery, St. Jude Medical",
    text: "ClockPulse Digital's robotic systems have transformed our surgical workflow. The precision and haptic feedback are unparalleled in the industry.",
    rating: 5,
    avatar: "https://picsum.photos/seed/doc1/100/100"
  },
  {
    name: "James Anderson",
    role: "Facility Manager, Metro Health Center",
    text: "The modularity of their patient monitors allowed us to scale our ICU capacity during peak demand with zero downtime. Exceptional engineering.",
    rating: 5,
    avatar: "https://picsum.photos/seed/doc2/100/100"
  },
  {
    name: "Elena Rodriguez",
    role: "Director of Diagnostics, Global Pharma",
    text: "Their MRI scanners provide some of the cleanest imaging data we've seen, which is critical for our research and diagnostic accuracy.",
    rating: 5,
    avatar: "https://picsum.photos/seed/doc3/100/100"
  }
];

export function ClinicalProof() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {testimonials.map((t, i) => (
        <Card key={i} className="border-border/50 bg-background/50 hover:bg-white transition-colors">
          <CardContent className="p-8 space-y-6">
            <div className="flex gap-1">
              {[...Array(t.rating)].map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-secondary text-secondary" />
              ))}
            </div>
            <div className="relative">
              <Quote className="absolute -top-4 -left-4 w-8 h-8 text-primary/10 -z-10" />
              <p className="text-muted-foreground italic leading-relaxed">"{t.text}"</p>
            </div>
            <div className="flex items-center gap-4 pt-4 border-t border-border/50">
              <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-bold text-primary">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
