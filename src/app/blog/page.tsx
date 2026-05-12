
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";

const posts = [
  {
    id: 1,
    title: "The Rise of Autonomous Surgical Assistants",
    excerpt: "Exploring the next frontier of robotic surgery and what it means for patient outcomes in critical care units.",
    date: "Oct 24, 2023",
    category: "Technology",
    image: "https://picsum.photos/seed/blog1/800/500"
  },
  {
    id: 2,
    title: "Optimizing MRI Throughput in High-Volume Clinics",
    excerpt: "Practical guides on how to manage patient scheduling and equipment maintenance for maximum efficiency.",
    date: "Oct 20, 2023",
    category: "Operations",
    image: "https://picsum.photos/seed/blog2/800/500"
  },
  {
    id: 3,
    title: "Sustainable Manufacturing in Medical Machinery",
    excerpt: "ClockPulse Digital's commitment to reducing the environmental footprint of heavy medical machinery.",
    date: "Oct 15, 2023",
    category: "ESG",
    image: "https://picsum.photos/seed/blog3/800/500"
  },
  {
    id: 4,
    title: "AI Diagnostics: Accuracy Beyond Human Capability?",
    excerpt: "Comparing machine-learning diagnostic results with veteran radiologist findings in controlled clinical trials.",
    date: "Oct 12, 2023",
    category: "Clinical Research",
    image: "https://picsum.photos/seed/blog4/800/500"
  }
];

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div className="max-w-2xl space-y-4">
          <Badge className="bg-primary text-white">Insights & Editorial</Badge>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary">Medical Industry <span className="text-secondary">Journal.</span></h1>
          <p className="text-lg text-muted-foreground">Professional updates, engineering deep-dives, and healthcare innovation news curated by ClockPulse Digital.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search articles..." className="pl-10 h-12" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {posts.map((post) => (
          <div key={post.id} className="group cursor-pointer">
            <div className="aspect-[16/10] overflow-hidden rounded-3xl mb-6 shadow-sm">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest">
                <span className="text-secondary">{post.category}</span>
                <span className="text-muted-foreground">{post.date}</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-primary group-hover:text-secondary transition-colors">
                {post.title}
              </h3>
              <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
              <Button variant="link" className="p-0 text-primary font-bold group">
                Read Article <ChevronRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 bg-primary text-primary-foreground p-12 md:p-24 rounded-[3rem] text-center space-y-8">
        <h2 className="text-3xl md:text-5xl font-headline font-bold">Join the Precision Network</h2>
        <p className="text-primary-foreground/70 max-w-xl mx-auto">Subscribe to our monthly technical briefing for the latest hospital tech innovations and maintenance guides.</p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Input placeholder="Email Address" className="h-14 bg-white/10 border-white/20 text-white placeholder:text-white/40" />
          <Button size="lg" className="h-14 bg-secondary hover:bg-secondary/90 text-white border-none px-8">Subscribe</Button>
        </div>
      </div>
    </div>
  );
}
