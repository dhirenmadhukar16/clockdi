
'use client';

import { useState, useEffect } from 'react';
import { Button } from './button';
import { X, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted cookies
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Small delay to make it feel less intrusive on initial load
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md z-[70] animate-in slide-in-from-bottom-10 duration-500">
      <div className="bg-white rounded-[2rem] shadow-2xl border border-border p-6 md:p-8 relative overflow-hidden">
        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-headline font-bold text-lg text-primary">Privacy Preference</h3>
          </div>
          
          <p className="text-sm text-muted-foreground leading-relaxed">
            We use cookies to enhance your browsing experience, serve clinical updates, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button 
              onClick={handleAccept}
              className="flex-1 bg-primary text-white border-none h-11 rounded-xl font-bold"
            >
              Accept All
            </Button>
            <Button 
              variant="outline" 
              onClick={handleDecline}
              className="flex-1 h-11 rounded-xl font-medium"
            >
              Necessary Only
            </Button>
          </div>
          
          <div className="text-center">
            <Link 
              href="/privacy" 
              className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-primary transition-colors"
            >
              View Full Privacy Policy
            </Link>
          </div>
        </div>

        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
