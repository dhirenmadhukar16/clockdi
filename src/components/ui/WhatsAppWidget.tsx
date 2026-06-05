
'use client';

import { useState } from 'react';
import { Button } from './button';
import { X, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  
  const phoneNumber = "919891124293"; // Updated with actual WhatsApp number
  const defaultMessage = "Hello ClockPulse Digital team, I'm interested in your medical equipment.";
  
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const finalMessage = message || defaultMessage;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(finalMessage)}`;
    window.open(whatsappUrl, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      {/* Chat Window */}
      <div 
        className={cn(
          "mb-4 w-[320px] bg-white rounded-[2rem] shadow-2xl border border-border overflow-hidden transition-all duration-300 origin-bottom-right",
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        )}
      >
        <div className="bg-[#075e54] p-6 text-white">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-headline font-bold text-lg">ClockPulse Support</h3>
              <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold">Online • Typically replies in 5m</p>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.527 3.66 1.438 5.162L2 22l4.902-1.393A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
              </svg>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-2xl rounded-tl-none text-xs backdrop-blur-md border border-white/10">
              Hi there! How can we help you with your machinery needs today?
            </div>
          </div>
        </div>
        
        <form onSubmit={handleSendMessage} className="p-4 bg-muted/30">
          <textarea
            placeholder="Type your message..."
            className="w-full bg-white border border-border rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366] min-h-[80px] mb-3"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button 
            type="submit"
            className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl h-11 border-none font-bold"
          >
            Start WhatsApp Chat
            <Send className="w-4 h-4 ml-2" />
          </Button>
        </form>
      </div>

      {/* Toggle Button */}
      <div className="relative group">
        {!isOpen && (
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white px-4 py-2 rounded-2xl shadow-xl border border-border hidden md:block whitespace-nowrap animate-in slide-in-from-right fade-in">
            <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Need technical help?</p>
            <p className="text-xs text-muted-foreground">Chat with us on WhatsApp</p>
          </div>
        )}
        <Button
          className={cn(
            "h-16 w-16 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center justify-center p-0 border-none",
            isOpen ? "bg-primary rotate-90" : "bg-[#25D366] hover:bg-[#20ba5a]"
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="w-8 h-8 text-white" />
          ) : (
            <svg
              viewBox="0 0 24 24"
              width="32"
              height="32"
              fill="white"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          )}
        </Button>
      </div>
    </div>
  );
}
