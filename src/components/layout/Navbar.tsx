
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Clock, Menu, X, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Shop Inventory", href: "/catalog" },
  { label: "Repair", href: "/repair" },
  { label: "Cabinets", href: "/cabinets" },
  { label: "Expertise", href: "/innovation" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Clock className="w-8 h-8 text-primary" />
          <span className="font-headline text-xl font-bold tracking-tighter text-primary">
            ClockPulse <span className="text-secondary">Digital</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href ? "text-primary font-bold" : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
          <Button size="sm" asChild className="ml-4 bg-secondary hover:bg-secondary/90 text-white border-none">
            <Link href="/catalog" className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              Shop Inventory
            </Link>
          </Button>
          <Button size="sm" variant="outline" asChild className="ml-2">
            <Link href="/advisor">AI Advisor</Link>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background border-b p-4 animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium p-2",
                  pathname === item.href ? "text-primary bg-muted rounded-md" : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="grid grid-cols-1 gap-3 pt-4 border-t">
              <Button className="w-full bg-secondary text-white" asChild onClick={() => setIsOpen(false)}>
                <Link href="/catalog">Shop Inventory</Link>
              </Button>
              <Button className="w-full" asChild onClick={() => setIsOpen(false)}>
                <Link href="/advisor">AI Equipment Advisor</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
