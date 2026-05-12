
"use client";

import { use } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Calendar, User, Share2, Clock } from "lucide-react";
import Link from "next/link";

const posts = [
  {
    id: 1,
    title: "The Rise of Autonomous Surgical Assistants",
    content: `Robotic surgery is no longer a futuristic concept but a daily reality in high-volume medical centers. The latest generation of autonomous surgical assistants, like the Vantage series from ClockPulse Digital, are pushing the boundaries of what is possible in the operating room.

    Key Developments:
    1. Haptic Feedback: Modern systems now provide sub-millimeter tactile sensation back to the surgeon's fingertips.
    2. AI-Assisted Visualization: Real-time UHD overlays that highlight critical structures such as blood vessels and nerves.
    3. Modular Scaling: The ability to swap robotic tools in seconds without compromising the sterile field.

    As we look towards the next decade, the integration of 5G and edge computing will allow for low-latency remote surgery, bringing expert surgical care to rural environments across the globe.`,
    date: "Oct 24, 2023",
    category: "Technology",
    author: "Dr. Elena Vance",
    readTime: "6 min read",
    image: "https://picsum.photos/seed/blog1/1200/600"
  },
  // Other posts follow the same structure...
];

export default function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const post = posts.find(p => p.id === Number(id)) || posts[0];

  return (
    <article className="container mx-auto px-4 py-24 max-w-4xl">
      <Link href="/blog" className="inline-flex items-center text-sm font-bold text-muted-foreground hover:text-primary mb-12 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Journal
      </Link>

      <div className="space-y-8 mb-16">
        <div className="flex items-center gap-4">
          <Badge className="bg-secondary text-white border-none">{post.category}</Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" /> {post.readTime}
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-8 py-6 border-y border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-muted overflow-hidden">
               <img src="https://picsum.photos/seed/author/100/100" alt={post.author} />
            </div>
            <div>
              <div className="text-sm font-bold text-primary">{post.author}</div>
              <div className="text-xs text-muted-foreground">Chief Tech Editor</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" /> {post.date}
          </div>
          <Button variant="ghost" size="sm" className="ml-auto">
            <Share2 className="w-4 h-4 mr-2" /> Share
          </Button>
        </div>
      </div>

      <div className="aspect-video rounded-[2rem] overflow-hidden mb-16 shadow-xl">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
      </div>

      <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-6">
        {post.content.split('\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="mt-24 p-12 bg-primary text-primary-foreground rounded-[3rem] text-center space-y-6">
        <h3 className="text-3xl font-headline font-bold">Stay at the Cutting Edge</h3>
        <p className="opacity-80 max-w-xl mx-auto">Get the latest technical breakthroughs and maintenance guides delivered to your inbox every month.</p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4">
          <input 
            type="email" 
            placeholder="Work Email" 
            className="h-14 px-6 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-secondary flex-1"
          />
          <Button size="lg" className="h-14 bg-secondary hover:bg-secondary/90 text-white border-none">
            Subscribe
          </Button>
        </div>
      </div>
    </article>
  );
}
