
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export function AIAdvisorCta() {
  return (
    <section className="py-24 container mx-auto px-4">
      <div className="relative rounded-3xl overflow-hidden bg-primary p-8 md:p-16">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-secondary/20 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-secondary" />
            <span>AI-Powered Assistant</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-white leading-tight">
            Not sure which machinery fits your facility?
          </h2>
          <p className="text-lg text-primary-foreground/80 leading-relaxed">
            Use our AI Equipment Advisor to get personalized recommendations based on your hospital size, department needs, and budget constraints.
          </p>
          <div className="pt-4">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white border-none shadow-xl shadow-secondary/20 group" asChild>
              <Link href="/advisor">
                Launch AI Advisor <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
        
        {/* Abstract UI Elements */}
        <div className="absolute top-1/2 right-12 -translate-y-1/2 hidden lg:block opacity-20">
          <div className="w-64 h-64 border-2 border-white/30 rounded-full animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
