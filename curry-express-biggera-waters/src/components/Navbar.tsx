/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Lock, Calendar, ShoppingBag, Facebook, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';
import { RestaurantInfo } from '../types';

interface NavbarProps {
  info: RestaurantInfo;
  onOpenDashboard: () => void;
  onNavigateToSection: (sectionId: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  info, 
  onOpenDashboard, 
  onNavigateToSection,
  activeSection 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Featured", id: "featured" },
    { label: "Menu", id: "menu" },
    { label: "Reservations", id: "reservations" },
    { label: "Gallery", id: "gallery" },
    { label: "Reviews", id: "reviews" },
    { label: "Location", id: "location" }
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavigateToSection(id);
  };

  return (
    <>
      {/* Top Banner Contact Information */}
      <div className="bg-[#8E1E2D] text-[#F7F4EE] py-1.5 px-4 text-xs font-medium border-b border-[#D4A017]/30 select-none z-50 relative">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="flex items-center gap-1.5 text-xs">
              <Phone className="h-3 w-3 text-[#D4A017]" />
              <a href={`tel:${info.phone}`} className="hover:text-[#D4A017] transition-colors">{info.phone}</a>
            </span>
            <span className="hidden md:inline-block text-[#D4A017]/40">|</span>
            <span className="hidden md:flex items-center gap-1.5 text-xs text-[#F7F4EE]/90">
              <span className="inline-block w-2 h-2 rounded-full bg-[#3E8E41] animate-pulse"></span>
              {info.foodType}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href={info.facebook} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 hover:text-[#D4A017] transition-colors text-xs"
              title="Follow us on Facebook"
            >
              <Facebook className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Follow Our Journey</span>
            </a>
            <span className="text-[#D4A017]/40">|</span>
            <button 
              onClick={onOpenDashboard} 
              className="flex items-center gap-1 text-[#D4A017] hover:text-[#F7F4EE] transition-colors text-xs font-semibold cursor-pointer"
              id="cms-login-btn"
            >
              <Lock className="h-3 w-3" />
              <span>Admin CMS</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          isScrolled 
            ? 'bg-[#F7F4EE]/95 backdrop-blur-md shadow-md py-1 border-b border-[#8E1E2D]/10' 
            : 'bg-[#F7F4EE] py-3'
        }`}
        id="app-header"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo Brand */}
          <div 
            onClick={() => handleLinkClick("home")} 
            className="cursor-pointer flex items-center h-16 w-20 md:h-20 md:w-24 transition-transform duration-300 hover:scale-105"
            id="nav-logo-container"
          >
            <Logo className="h-full w-full" showChef={true} />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8" id="desktop-navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative text-sm font-semibold tracking-wider transition-all py-1.5 cursor-pointer uppercase ${
                    isActive 
                      ? 'text-[#8E1E2D]' 
                      : 'text-[#222222]/80 hover:text-[#8E1E2D]'
                  }`}
                  id={`nav-item-${link.id}`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span 
                      layoutId="navActiveLine" 
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4A017]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Call Button */}
          <div className="hidden lg:flex items-center gap-4" id="nav-actions">
            <button
              onClick={() => handleLinkClick("menu")}
              className="flex items-center gap-2 border-2 border-[#8E1E2D] hover:bg-[#8E1E2D] hover:text-[#F7F4EE] text-[#8E1E2D] py-2 px-4 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5" />
              View Menu
            </button>
            <button
              onClick={() => handleLinkClick("reservations")}
              className="flex items-center gap-2 bg-[#8E1E2D] hover:bg-[#8E1E2D]/90 text-[#F7F4EE] py-2.5 px-5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg border-b-2 border-[#D4A017] cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5 text-[#D4A017]" />
              Book Table
            </button>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <a 
              href={`tel:${info.phone}`} 
              className="bg-[#8E1E2D] text-[#F7F4EE] p-2.5 rounded-full hover:bg-[#8E1E2D]/90 shadow-sm"
              title="Call Curry Express"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="bg-[#ECECEC] hover:bg-[#ECECEC]/80 text-[#222222] p-2.5 rounded-full transition-all duration-300 cursor-pointer"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Fullscreen Animated Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden absolute top-full left-0 right-0 bg-[#F7F4EE] border-b border-[#ECECEC] shadow-xl z-50 overflow-hidden"
              id="mobile-navigation-drawer"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                {/* Links list */}
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <button
                        key={link.id}
                        onClick={() => handleLinkClick(link.id)}
                        className={`text-left text-lg font-bold tracking-widest uppercase py-1 border-b border-[#ECECEC]/40 transition-colors ${
                          isActive ? 'text-[#8E1E2D]' : 'text-[#222222]/80'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]"></span>}
                          {link.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Info summary in menu */}
                <div className="mt-4 p-4 rounded-2xl bg-[#ECECEC]/30 border border-[#8E1E2D]/5 flex flex-col gap-2 text-xs text-[#222222]/80">
                  <p className="font-bold text-[#8E1E2D] mb-1">Curry Express Biggera Waters</p>
                  <p>📍 {info.address}</p>
                  <p>📞 {info.phone}</p>
                  <p>✨ {info.foodType}</p>
                </div>

                {/* Buttons block */}
                <div className="flex flex-col sm:flex-row gap-3 mt-2">
                  <button
                    onClick={() => handleLinkClick("menu")}
                    className="w-full flex justify-center items-center gap-2 border-2 border-[#8E1E2D] text-[#8E1E2D] py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-colors"
                  >
                    <Calendar className="h-4 w-4" />
                    View Menu
                  </button>
                  <button
                    onClick={() => handleLinkClick("reservations")}
                    className="w-full flex justify-center items-center gap-2 bg-[#8E1E2D] text-[#F7F4EE] py-3.5 rounded-full text-sm font-bold uppercase tracking-wider transition-colors shadow-md border-b-2 border-[#D4A017]"
                  >
                    <Calendar className="h-4 w-4 text-[#D4A017]" />
                    Book Table
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
