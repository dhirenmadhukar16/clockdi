
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Activity, Menu, X, ShoppingCart, ChevronDown, Mail } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Catalog", href: "/catalog" },
  { label: "Spare Parts", href: "/parts" },
  { label: "Digital Passport", href: "/digital-passport" },
];

const resourceItems = [
  { label: "Endoscope Repair", href: "/repair" },
  { label: "Scope Cabinets", href: "/cabinets" },
  { label: "Veterinary Care", href: "/veterinary" },
  { label: "EDC Difference", href: "/edc-difference" },
  { label: "Our Team", href: "/team" },
  { label: "About Us", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Activity className="w-8 h-8 text-primary" />
          <span className="font-headline text-xl font-bold tracking-tighter text-primary">
            ClockPulse <span className="text-secondary">Digital</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-6">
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
          
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary outline-none">
              Resources <ChevronDown className="w-4 h-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 rounded-2xl p-2">
              {resourceItems.map((item) => (
                <DropdownMenuItem key={item.href} asChild className="rounded-xl">
                  <Link href={item.href} className="w-full cursor-pointer">{item.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center gap-3 ml-4">
            <Button variant="outline" size="sm" asChild className="border-primary/20 hover:bg-primary/5 text-primary">
              <Link href="/contact" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Contact Us
              </Link>
            </Button>
            <Button size="sm" asChild className="bg-primary hover:bg-primary/90 text-white border-none shadow-lg shadow-primary/20">
              <Link href="/catalog" className="flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Shop Inventory
              </Link>
            </Button>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button className="xl:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6 text-primary" /> : <Menu className="w-6 h-6 text-primary" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="xl:hidden absolute top-16 left-0 w-full bg-background border-b p-4 animate-in slide-in-from-top duration-300 shadow-2xl overflow-y-auto max-h-[calc(100vh-4rem)]">
          <nav className="flex flex-col gap-2">
            {[...navItems, ...resourceItems].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium p-3 rounded-xl",
                  pathname === item.href ? "text-primary bg-primary/5" : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t">
              <Button variant="outline" className="w-full border-primary/20 text-primary h-12" asChild onClick={() => setIsOpen(false)}>
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button className="w-full bg-primary text-white border-none h-12" asChild onClick={() => setIsOpen(false)}>
                <Link href="/catalog">Shop Inventory</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
