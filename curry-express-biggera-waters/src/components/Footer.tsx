/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Send, ShieldCheck, Heart } from 'lucide-react';
import { Logo } from './Logo';
import { RestaurantInfo } from '../types';

interface FooterProps {
  info: RestaurantInfo;
  onNavigateToSection: (sectionId: string) => void;
  onAddSubscriber: (email: string) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ info, onNavigateToSection, onAddSubscriber, onOpenAdmin }) => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }

    onAddSubscriber(email.trim());
    setSubscribed(true);
    setEmail("");

    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const localSeoKeywords = [
    "Bangladeshi Restaurant Gold Coast",
    "Indian Restaurant Biggera Waters",
    "Pakistani Restaurant Gold Coast",
    "Halal Restaurant Gold Coast",
    "Best Curry Gold Coast",
    "Biryani Gold Coast",
    "Family Restaurant Biggera Waters"
  ];

  return (
    <footer className="bg-[#222222] text-[#F7F4EE] pt-20 pb-8 border-t border-[#8E1E2D]/20 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Col 1: Brand details (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div 
              onClick={() => onNavigateToSection("home")}
              className="cursor-pointer h-20 w-24 hover:scale-105 transition-transform"
            >
              <Logo className="h-full w-full" showChef={true} />
            </div>
            
            <p className="text-xs md:text-sm text-[#F7F4EE]/70 font-medium leading-relaxed">
              Serving the Gold Coast with genuine Halal, traditional Dhakaiya Biryanis, sizzling Clay-oven BBQ, and slow-braised curries cooked from generational family recipes since 2005.
            </p>

            <div className="flex items-center gap-2 text-[#3E8E41] font-bold text-xs">
              <ShieldCheck className="h-5 w-5 text-[#3E8E41]" />
              <span>100% Halal & Zabihah Guaranteed</span>
            </div>
          </div>

          {/* Col 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-5 text-left">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#D4A017] border-l-2 border-[#8E1E2D] pl-3 font-display">
              Explore
            </h4>
            <div className="flex flex-col gap-2.5 text-xs font-semibold text-[#F7F4EE]/75">
              {[
                { label: "Home", id: "home" },
                { label: "About Heritage", id: "about" },
                { label: "Signature Dishes", id: "featured" },
                { label: "Digital Menu", id: "menu" },
                { label: "Gallery Portfolio", id: "gallery" },
                { label: "Guest Reviews", id: "reviews" }
              ].map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => onNavigateToSection(link.id)}
                  className="text-left hover:text-[#D4A017] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Quick Hours summary (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-5 text-left">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#D4A017] border-l-2 border-[#8E1E2D] pl-3 font-display">
              Trading Hours
            </h4>
            <div className="text-xs font-semibold text-[#F7F4EE]/75 space-y-2">
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span>Mon - Thu:</span>
                <span>4:30 PM - 10:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span>Fri - Sat:</span>
                <span>4:30 PM - 10:30 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span>4:30 PM - 10:00 PM</span>
              </div>
              <p className="text-[10px] text-[#D4A017] font-bold italic pt-2 leading-relaxed">
                * Available for Dine-In, Easy Kerbside Takeaway, and Surrounding Deliveries.
              </p>
            </div>
          </div>

          {/* Col 4: Newsletter sign up (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-5 text-left">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#D4A017] border-l-2 border-[#8E1E2D] pl-3 font-display">
              Stay Connected
            </h4>
            <p className="text-xs text-[#F7F4EE]/70 leading-relaxed font-semibold">
              Subscribe to our VIP circle for secret recipe drops, traditional celebration offers, and culinary news.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2.5">
              {subscribed ? (
                <p className="text-xs text-[#3E8E41] font-bold">✓ Subscribed! Thank you for joining.</p>
              ) : (
                <div className="flex">
                  <input 
                    type="email" 
                    required
                    placeholder="nayem@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/10 border border-white/10 rounded-l px-3 py-2.5 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#F7F4EE] flex-grow"
                  />
                  <button
                    type="submit"
                    className="bg-[#8E1E2D] hover:bg-[#8E1E2D]/90 text-white px-3.5 rounded-r border-l border-white/10 transition-colors cursor-pointer flex items-center justify-center"
                    title="Subscribe"
                  >
                    <Send className="h-3.5 w-3.5 text-[#D4A017]" />
                  </button>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Local SEO metadata footer tags (Anti-Slop compliant, useful for business schema) */}
        <div className="py-6 border-b border-white/10" id="local-seo-tags">
          <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-3.5 text-center">Local Listings Index</p>
          <div className="flex flex-wrap justify-center gap-2">
            {localSeoKeywords.map((kw, idx) => (
              <span 
                key={idx}
                className="text-[10px] font-bold text-white/50 bg-white/5 px-3 py-1 rounded-full border border-white/5 hover:text-[#D4A017] hover:bg-white/10 transition-all cursor-default select-text"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom copyright block */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium text-white/40 select-text">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <p>
              &copy; {new Date().getFullYear()} Curry Express Biggera Waters. All Rights Reserved.
            </p>
            <button
              onClick={onOpenAdmin}
              className="text-[10px] uppercase tracking-widest font-bold text-[#D4A017] hover:text-[#F7F4EE] hover:underline cursor-pointer transition-colors"
            >
              • Staff Login Control
            </button>
          </div>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 text-[#8E1E2D] fill-[#8E1E2D]" />
            <span>for authentic Bangladeshi food culture.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
