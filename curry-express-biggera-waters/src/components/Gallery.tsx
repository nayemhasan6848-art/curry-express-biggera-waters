/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Eye, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GalleryItem } from '../types';

interface GalleryProps {
  galleryItems: GalleryItem[];
}

export const Gallery: React.FC<GalleryProps> = ({ galleryItems }) => {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = galleryItems.filter(item => {
    return activeFilter === "all" || item.category === activeFilter;
  });

  const handleOpenLightbox = (index: number) => {
    // Find index in the filtered items
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const nextIdx = (lightboxIndex + 1) % filteredItems.length;
    setLightboxIndex(nextIdx);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const prevIdx = (lightboxIndex - 1 + filteredItems.length) % filteredItems.length;
    setLightboxIndex(prevIdx);
  };

  return (
    <section id="gallery" className="py-24 bg-[#ECECEC]/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-[2px] bg-[#8E1E2D]"></span>
              <span className="text-[#8E1E2D] font-bold tracking-[0.2em] text-xs uppercase font-display">Visual feast</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-light italic text-[#8E1E2D] tracking-tight leading-none text-left">
              A Glimpse of <span className="font-display font-black not-italic text-[#222222]">Curry Express</span>
            </h2>
            <p className="mt-4 text-[#222222]/70 max-w-xl text-sm md:text-base font-medium text-left">
              Take a sensory tour of our kitchen, authentic dishes, and the warm traditional dining atmosphere at Biggera Waters.
            </p>
          </div>

          {/* Categories Tab selector */}
          <div className="flex flex-wrap gap-2 shrink-0 bg-white p-1.5 rounded border border-[#222222]/10" id="gallery-filters">
            {[
              { id: "all", label: "All Photos" },
              { id: "food", label: "Signature Food" },
              { id: "interior", label: "Dining Space" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveFilter(tab.id); }}
                className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer font-display ${
                  activeFilter === tab.id 
                    ? 'bg-[#8E1E2D] text-[#F7F4EE]' 
                    : 'text-[#222222]/70 hover:bg-[#ECECEC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid Layout */}
        {filteredItems.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6" id="gallery-masonry-container">
            {filteredItems.map((item, index) => {
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="break-inside-avoid relative overflow-hidden rounded bg-[#222222] shadow-sm hover:shadow-xl border border-[#222222]/5 group cursor-pointer"
                  onClick={() => handleOpenLightbox(index)}
                  id={`gallery-item-${item.id}`}
                >
                  <img 
                    src={item.url} 
                    alt={item.title}
                    className="w-full h-auto object-cover rounded transition-transform duration-700 group-hover:scale-103 filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Hover Overlay Panel */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/90 via-[#222222]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <span className="text-[9px] font-black tracking-widest text-[#D4A017] uppercase bg-[#8E1E2D] px-2 py-0.5 rounded font-display">
                          {item.category === "food" ? "Feast" : "Atmosphere"}
                        </span>
                        <h4 className="text-[#F7F4EE] font-bold text-sm mt-2 font-sans tracking-tight line-clamp-1 leading-tight">{item.title}</h4>
                      </div>
                      <div className="h-10 w-10 rounded-full bg-[#8E1E2D] text-[#F7F4EE] flex items-center justify-center border border-[#D4A017] shrink-0">
                        <Eye className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white border border-dashed border-[#222222]/10 rounded-3xl">
            <ImageIcon className="h-10 w-10 text-[#222222]/30 mx-auto mb-3" />
            <p className="font-bold text-[#222222]/60">No photos in this category yet.</p>
          </div>
        )}

      </div>

      {/* Fullscreen Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 select-none" id="gallery-lightbox">
            {/* Close Button */}
            <button 
              onClick={handleCloseLightbox}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#222222] border border-white/10 text-white hover:text-[#8E1E2D] transition-colors cursor-pointer z-50"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Left controller */}
            <button 
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#222222] border border-white/10 text-white hover:text-[#D4A017] transition-colors cursor-pointer z-50"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Right controller */}
            <button 
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#222222] border border-white/10 text-white hover:text-[#D4A017] transition-colors cursor-pointer z-50"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Image display */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-4xl max-h-[80vh] px-4 flex flex-col items-center"
            >
              <img 
                src={filteredItems[lightboxIndex].url} 
                alt={filteredItems[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
              {/* Picture Label */}
              <div className="mt-4 text-center max-w-xl">
                <p className="text-[#F7F4EE] font-medium text-sm md:text-base leading-tight">
                  {filteredItems[lightboxIndex].title}
                </p>
                <p className="text-xs text-[#D4A017] font-bold uppercase tracking-widest mt-1.5">
                  Category: {filteredItems[lightboxIndex].category}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
