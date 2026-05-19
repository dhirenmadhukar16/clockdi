
"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/app/lib/image-data";
import { Zap, ShoppingBag } from "lucide-react";

export function Hero() {
  const heroImage = PlaceHolderImages?.find(img => img.id === "hero-medical");

  return (
    <section className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-40">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium">
              <Zap className="w-4 h-4" />
              <span>Certified Quality. Proven Reliability.</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-[1.1] tracking-tight text-primary">
              Precision-Engineered <span className="text-secondary">Hospital Equipment.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              ClockPulse Digital delivers world-class precision engineering for superior patient care. ISO 13485 certified manufacturing with NABH/JCI compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 text-md font-bold bg-secondary hover:bg-secondary/90 text-white border-none shadow-lg shadow-secondary/20 group" asChild>
                <Link href="/catalog" className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
                  Shop Inventory
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-md font-medium" asChild>
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-headline font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Countries Served</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="text-3xl font-headline font-bold text-primary">3,000+</div>
                <div className="text-sm text-muted-foreground">Spare Parts SKUs</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="text-3xl font-headline font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Local Support</div>
              </div>
            </div>
          </div>

          <div className="relative animate-in fade-in slide-in-from-right duration-1000">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src={heroImage?.imageUrl || "https://picsum.photos/seed/medical-1/1200/800"}
                alt={heroImage?.description || "MedTech Innovations Manufacturing Lab"}
                width={1200}
                height={800}
                className="object-cover w-full h-[500px]"
                data-ai-hint={heroImage?.imageHint || "hospital machinery"}
                priority
              />
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
