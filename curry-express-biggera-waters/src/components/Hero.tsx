/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Utensils, Calendar, ChevronRight, Phone, Clock, ArrowDown, MapPin } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { RestaurantInfo } from '../types';

interface HeroProps {
  info: RestaurantInfo;
  onNavigateToSection: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ info, onNavigateToSection }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();

  // Subtle parallax effect on background
  const backgroundY = useTransform(scrollY, [0, 500], [0, 150]);
  const textY = useTransform(scrollY, [0, 500], [0, -50]);
  const opacityY = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize position between -20 and 20 pixels
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Preset spice positions for realistic scattering
  const floatingSpices = [
    { name: "Star Anise", svg: "M10 0 L13 7 L20 10 L13 13 L10 20 L7 13 L0 10 L7 7 Z", size: 30, color: "#6B4A2B", delay: 0, duration: 12, x: "12%", y: "25%", speedMultiplier: 1.2 },
    { name: "Cardamom Pod", svg: "M10 0 C18 5, 18 15, 10 20 C2 15, 2 5, 10 0 Z", size: 24, color: "#8A9A5B", delay: 2, duration: 15, x: "82%", y: "15%", speedMultiplier: 0.8 },
    { name: "Cinnamon Stick", svg: "M2 2 L22 2 L22 6 L2 6 Z M2 10 L22 10 L22 14 L2 14 Z", size: 35, color: "#5C4033", delay: 4, duration: 18, x: "15%", y: "75%", speedMultiplier: 1.0 },
    { name: "Mint Leaf", svg: "M10 0 C16 4, 18 12, 10 20 C2 12, 4 4, 10 0 Z", size: 20, color: "#3E8E41", delay: 1, duration: 10, x: "88%", y: "65%", speedMultiplier: 1.4 },
    { name: "Clove", svg: "M5 0 L15 0 L12 8 L10 20 L5 8 Z", size: 16, color: "#3B2F2F", delay: 3, duration: 14, x: "5%", y: "45%", speedMultiplier: 0.9 },
    { name: "Chili Pepper", svg: "M5 0 Q 15 10 10 20 Q 2 15 5 0 Z", size: 22, color: "#8E1E2D", delay: 5, duration: 11, x: "78%", y: "45%", speedMultiplier: 1.1 }
  ];

  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex flex-col lg:flex-row items-stretch justify-between overflow-hidden bg-[#F7F4EE] select-none border-b border-[#8E1E2D]/10"
    >
      {/* Absolute Backdrop Text for Editorial vibe */}
      <div className="absolute top-20 left-12 opacity-[0.02] select-none text-[150px] font-black leading-none text-[#8E1E2D] uppercase font-display pointer-events-none hidden lg:block">
        AUTHENTIC
      </div>

      {/* Left Column: Branding, Editorial Typography & Narrative */}
      <div className="w-full lg:w-[55%] p-8 sm:p-12 md:p-16 lg:p-20 flex flex-col justify-center relative z-20">
        <motion.div 
          style={{ y: textY, opacity: opacityY }}
          className="flex flex-col items-start gap-6 max-w-2xl"
        >
          {/* Authentic Bangladeshi Heritage tag */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-2 border border-[#D4A017] bg-[#8E1E2D]/5 px-3.5 py-1.5 rounded-full"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[#8E1E2D] animate-pulse"></span>
            <span className="text-[#8E1E2D] text-[10px] font-bold tracking-[0.25em] uppercase font-display">Est. {info.established} • Biggera Waters</span>
          </motion.div>

          {/* Majestic Heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light italic leading-[1.05] text-[#8E1E2D] tracking-tight text-left">
              Where Bangladeshi <br />
              <span className="font-black not-italic font-display text-[#222222] tracking-tighter block my-1">
                Heritage Meets
              </span>
              <span className="text-[#D4A017] font-serif italic">
                Culinary Excellence
              </span>
            </h1>
            <p className="mt-6 text-[#222222]/80 max-w-lg text-sm sm:text-base font-sans font-medium leading-relaxed text-left">
              Serving the Gold Coast with genuine Halal, traditional Dhakaiya Biryanis, sizzling Clay-oven BBQ, and slow-braised curries cooked from generational family recipes.
            </p>
          </motion.div>

          {/* Interactive Core Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center mt-2"
          >
            <button
              onClick={() => onNavigateToSection("menu")}
              className="w-full sm:w-auto flex justify-center items-center gap-3 bg-[#8E1E2D] hover:bg-[#8E1E2D]/90 text-[#F7F4EE] hover:text-white py-3.5 px-8 rounded font-display text-xs font-black uppercase tracking-widest border-b-2 border-[#D4A017] transition-all duration-300 transform hover:-translate-y-0.5 shadow-md cursor-pointer"
            >
              <Utensils className="h-4 w-4 text-[#D4A017]" />
              View Menu
            </button>
            <button
              onClick={() => onNavigateToSection("reservations")}
              className="w-full sm:w-auto flex justify-center items-center gap-2 border border-[#8E1E2D]/30 hover:border-[#8E1E2D] hover:bg-[#8E1E2D]/5 text-[#8E1E2D] py-3.5 px-8 rounded font-display text-xs font-black uppercase tracking-widest transition-all duration-300 cursor-pointer"
            >
              <Calendar className="h-4 w-4 text-[#D4A017]" />
              Reserve a Table
            </button>
          </motion.div>

          {/* Floating features ticker */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-[#222222] border-t border-[#8E1E2D]/10 pt-8 mt-6 w-full"
          >
            <div className="flex flex-col items-start">
              <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#8E1E2D] font-display">
                <Clock className="h-3.5 w-3.5 text-[#D4A017]" />
                Trading Hours
              </span>
              <span className="text-xs text-[#222222]/70 mt-1 font-medium">4:30 PM - 10:00 PM</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#8E1E2D] font-display">
                <MapPin className="h-3.5 w-3.5 text-[#D4A017]" />
                Our Location
              </span>
              <span className="text-xs text-[#222222]/70 mt-1 font-medium">Biggera Waters, QLD</span>
            </div>
            <div className="col-span-2 sm:col-span-1 flex flex-col items-start">
              <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#8E1E2D] font-display">
                <Phone className="h-3.5 w-3.5 text-[#D4A017]" />
                Quick Booking
              </span>
              <span className="text-xs text-[#222222]/70 mt-1 font-medium">{info.phone}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Right Column: Visual Showcase and Jamdani Pattern backdrop */}
      <div className="w-full lg:w-[45%] bg-[#8E1E2D] relative overflow-hidden flex items-center justify-center p-8 sm:p-12 lg:p-16 border-l border-[#8E1E2D]/20">
        
        {/* Decorative Jamdani SVG Pattern backdrop */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="jamdani" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0l20 20-20 20L0 20z" fill="none" stroke="#D4A017" strokeWidth="1"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#jamdani)" />
          </svg>
        </div>

        {/* Ambient colored glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-60 h-60 rounded-full bg-[#D4A017] opacity-20 filter blur-[80px] pointer-events-none"></div>

        {/* Cinematic Framed Banner Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md aspect-[4/5] border-[12px] border-[#D4A017]/20 rounded-2xl relative overflow-hidden bg-[#222222] shadow-2xl z-10 flex flex-col justify-end"
        >
          <motion.div 
            style={{ y: backgroundY }}
            className="absolute inset-0 w-full h-[120%] pointer-events-none"
          >
            <img 
              src="/src/assets/images/curry_hero_banner_1782492110454.jpg" 
              alt="Curry Express Bangladeshi Indian Pakistani Feast Background" 
              className="w-full h-full object-cover filter brightness-75 contrast-105 select-none"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Elegant food recommendation details inside visual card overlay */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 text-left select-text">
            <span className="text-[#D4A017] uppercase tracking-widest text-[9px] font-bold block mb-1">Chef's Signature Recommendation</span>
            <h3 className="text-2xl font-serif text-[#F7F4EE] italic font-medium leading-none">Traditional Kacchi Biryani</h3>
            <p className="text-[11px] text-[#F7F4EE]/80 mt-1.5 leading-relaxed font-sans font-medium">Slow-cooked goat meat braised with aromatic basmati saffron rice and hand-ground spice secret masalas.</p>
          </div>
        </motion.div>
      </div>

      {/* Interactive Floating Spices Layer (drift across the editorial layouts) */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
        {floatingSpices.map((spice, idx) => {
          const floatX = mousePosition.x * spice.speedMultiplier;
          const floatY = mousePosition.y * spice.speedMultiplier;

          return (
            <motion.div
              key={idx}
              className="absolute hidden md:block"
              style={{
                left: spice.x,
                top: spice.y,
              }}
              animate={{
                x: [floatX, floatX + 15, floatX - 15, floatX],
                y: [floatY - 20, floatY + 20, floatY - 20],
                rotate: [0, 360],
              }}
              transition={{
                x: { duration: spice.duration, repeat: Infinity, ease: "easeInOut" },
                y: { duration: spice.duration - 2, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: spice.duration * 2, repeat: Infinity, ease: "linear" },
                delay: spice.delay
              }}
            >
              <svg 
                width={spice.size} 
                height={spice.size} 
                viewBox="0 0 20 20" 
                fill={spice.color} 
                className="opacity-70 drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)] filter blur-[0.2px]"
              >
                <path d={spice.svg} />
              </svg>
            </motion.div>
          );
        })}
      </div>

      {/* Floating Arrow Down indicator */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-8 z-30 cursor-pointer hidden lg:block"
        onClick={() => onNavigateToSection("about")}
      >
        <span className="flex items-center gap-2 text-[10px] tracking-[0.2em] font-black font-display text-[#8E1E2D] uppercase hover:text-[#D4A017] transition-colors">
          Scroll to explore
          <ArrowDown className="h-3.5 w-3.5 text-[#D4A017]" />
        </span>
      </motion.div>
    </section>
  );
};
