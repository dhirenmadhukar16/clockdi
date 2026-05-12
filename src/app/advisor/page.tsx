
"use client";

import { useState } from "react";
import { aiEquipmentAdvisorRecommendation, type AiEquipmentAdvisorRecommendationOutput } from "@/ai/flows/ai-equipment-advisor-recommendation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, CheckCircle2, DollarSign, BrainCircuit } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function AIAdvisorPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiEquipmentAdvisorRecommendationOutput | null>(null);
  
  const [hospitalSize, setHospitalSize] = useState<"small" | "medium" | "large">("medium");
  const [budget, setBudget] = useState<"low" | "medium" | "high">("medium");
  const [needs, setNeeds] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const output = await aiEquipmentAdvisorRecommendation({
        hospitalSize,
        budget,
        departmentNeeds: needs || "General medical machinery inquiry",
      });
      setResult(output);
    } catch (error) {
      console.error("AI Advisor Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-5xl">
      <div className="space-y-4 mb-12">
        <Badge variant="secondary" className="bg-secondary/10 text-secondary mb-2">GenAI Assistant</Badge>
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">AI Equipment Advisor</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Leverage our advanced AI engine to identify the optimal machinery for your medical facility based on your unique constraints.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <Card className="shadow-lg border-border/50">
          <CardHeader>
            <CardTitle>Requirements Analysis</CardTitle>
            <CardDescription>Tell us about your facility and we'll generate recommendations.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Facility Size</Label>
                <RadioGroup value={hospitalSize} onValueChange={(v: any) => setHospitalSize(v)} className="grid grid-cols-3 gap-4">
                  {["small", "medium", "large"].map((s) => (
                    <div key={s}>
                      <RadioGroupItem value={s} id={`size-${s}`} className="peer sr-only" />
                      <Label
                        htmlFor={`size-${s}`}
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer capitalize text-xs font-bold"
                      >
                        {s}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Budget Alignment</Label>
                <RadioGroup value={budget} onValueChange={(v: any) => setBudget(v)} className="grid grid-cols-3 gap-4">
                  {["low", "medium", "high"].map((b) => (
                    <div key={b}>
                      <RadioGroupItem value={b} id={`budget-${b}`} className="peer sr-only" />
                      <Label
                        htmlFor={`budget-${b}`}
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer capitalize text-xs font-bold"
                      >
                        {b}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Clinical Needs / Departments</Label>
                <Textarea 
                  placeholder="e.g. Setting up a new cardiology wing, looking for MRI and surgical automation..." 
                  className="min-h-[120px] bg-muted/30 focus:bg-white transition-colors"
                  value={needs}
                  onChange={(e) => setNeeds(e.target.value)}
                />
              </div>

              <Button type="submit" size="lg" className="w-full h-14 group" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing Requirements...
                  </>
                ) : (
                  <>
                    Generate AI Recommendation
                    <Sparkles className="ml-2 h-5 w-5 group-hover:animate-pulse" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-8">
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed rounded-3xl border-muted bg-muted/10">
              <BrainCircuit className="w-16 h-16 text-muted-foreground/30 mb-6" />
              <h3 className="text-xl font-headline font-bold text-muted-foreground">Expert Results Await</h3>
              <p className="text-sm text-muted-foreground/80 max-w-[280px]">Fill out the analysis form to generate precision machinery recommendations.</p>
            </div>
          )}

          {loading && (
            <div className="space-y-6 animate-pulse">
              {[1, 2].map(i => (
                <div key={i} className="bg-muted h-48 rounded-2xl w-full" />
              ))}
            </div>
          )}

          {result && !loading && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom duration-500">
              <h3 className="text-2xl font-headline font-bold text-primary flex items-center gap-2">
                <CheckCircle2 className="text-secondary w-6 h-6" />
                Recommended Portfolio
              </h3>
              {result.recommendations.map((rec, idx) => (
                <Card key={idx} className="border-l-4 border-l-secondary overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start gap-4">
                      <CardTitle className="text-xl text-primary">{rec.machineName}</CardTitle>
                      <Badge variant="outline" className="flex items-center gap-1 border-secondary/30 text-secondary bg-secondary/5 font-bold">
                        <DollarSign className="w-3 h-3" /> {rec.estimatedCostRange}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">{rec.reasoning}</p>
                    <div className="space-y-2">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Key Performance Specs</div>
                      <div className="flex flex-wrap gap-2">
                        {rec.keyFeatures.map((f, fIdx) => (
                          <span key={fIdx} className="px-2 py-1 bg-primary/5 rounded border text-[11px] font-medium text-primary">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Button variant="link" className="p-0 h-auto text-secondary text-xs font-bold uppercase tracking-wider" asChild>
                      <a href="/contact">Inquire for full technical brief &rarr;</a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
