/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Flame, Star, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { MenuItem } from '../types';

interface FeaturedDishesProps {
  menuItems: MenuItem[];
  onNavigateToSection: (sectionId: string) => void;
}

export const FeaturedDishes: React.FC<FeaturedDishesProps> = ({ 
  menuItems, 
  onNavigateToSection
}) => {
  // Extract the featured menu items
  const featured = menuItems.filter(item => item.isFeatured);

  return (
    <section 
      id="featured" 
      className="py-24 bg-[#ECECEC]/40 relative overflow-hidden"
    >
      {/* Decorative Golden Ambient Lights */}
      <div className="absolute top-10 left-1/10 w-96 h-96 rounded-full bg-[#D4A017]/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/10 w-96 h-96 rounded-full bg-[#8E1E2D]/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            {/* Tag */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-[2px] bg-[#8E1E2D]"></span>
              <span className="text-[#8E1E2D] font-bold tracking-[0.2em] text-xs uppercase">Chef's Recommendations</span>
            </div>
            {/* Title */}
            <h2 className="font-serif text-3xl md:text-5xl font-light italic text-[#8E1E2D] tracking-tight leading-none text-left">
              Signature <span className="font-display font-black not-italic text-[#222222]">Royal</span> Masterpieces
            </h2>
            <p className="mt-4 text-[#222222]/70 max-w-xl text-sm md:text-base font-medium text-left">
              Carefully chosen by Chef Abu Hasan, these time-honored specialties represent the pinnacle of Bangladeshi culinary arts.
            </p>
          </div>
          
          <button
            onClick={() => onNavigateToSection("menu")}
            className="flex items-center gap-2 bg-transparent border-2 border-[#8E1E2D] hover:bg-[#8E1E2D] text-[#8E1E2D] hover:text-[#F7F4EE] py-3.5 px-7 rounded text-xs font-bold tracking-widest uppercase transition-all duration-300 group cursor-pointer font-display"
          >
            Explore Full Menu
            <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="featured-dishes-grid">
          {featured.map((dish, index) => {
            return (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#F7F4EE] rounded overflow-hidden shadow-md border border-[#8E1E2D]/10 flex flex-col group hover:shadow-xl transition-all duration-300"
                id={`featured-card-${dish.id}`}
              >
                {/* Image Section */}
                <div className="relative h-56 overflow-hidden bg-[#222222]">
                  <img 
                    src={dish.image} 
                    alt={dish.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Top Badges overlay */}
                  <div className="absolute top-4 inset-x-4 flex justify-between items-start pointer-events-none">
                    <span className="bg-[#D4A017] text-[#222222] text-[9px] font-black tracking-widest uppercase px-3 py-1 rounded shadow-md border border-[#F7F4EE]/20 font-display">
                      Signature
                    </span>
                    
                    {/* Dietary indicator */}
                    {dish.dietary.length > 0 && (
                      <span className="bg-[#3E8E41] text-[#F7F4EE] text-[9px] font-black tracking-widest uppercase px-2.5 py-1 rounded shadow-md font-display">
                        {dish.dietary[0]}
                      </span>
                    )}
                  </div>

                  {/* Rating Overlay */}
                  <div className="absolute bottom-4 left-4 bg-[#222222]/80 backdrop-blur-sm px-3 py-1 rounded flex items-center gap-1.5 border border-[#F7F4EE]/10 pointer-events-none">
                    <Star className="h-3.5 w-3.5 fill-[#D4A017] text-[#D4A017]" />
                    <span className="text-[10px] font-bold text-[#F7F4EE] font-display">5.0 Rating</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col flex-grow text-left">
                  {/* Title and Spicy level */}
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-serif font-bold italic text-lg text-[#222222] tracking-tight group-hover:text-[#8E1E2D] transition-colors leading-tight">
                      {dish.name}
                    </h3>
                    
                    {/* Chili Spice Display */}
                    {dish.spicyLevel > 0 && (
                      <div className="flex items-center shrink-0" title={`Spicy Level: ${dish.spicyLevel}/3`}>
                        {Array.from({ length: dish.spicyLevel }).map((_, i) => (
                          <Flame key={i} className="h-4 w-4 fill-[#8E1E2D] text-[#8E1E2D]" />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-xs md:text-sm text-[#222222]/70 leading-relaxed font-medium flex-grow text-left">
                    {dish.description}
                  </p>

                  {/* Footer Action Card */}
                  <div className="mt-6 pt-4 border-t border-[#8E1E2D]/10 flex items-center justify-between">
                    <div className="text-left">
                      <p className="text-[9px] text-[#222222]/50 font-bold uppercase tracking-wider font-display">Price</p>
                      <p className="text-xl font-bold text-[#8E1E2D] font-display">${dish.price.toFixed(2)}</p>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#3E8E41] bg-[#3E8E41]/10 px-2.5 py-1 rounded font-display">
                      Halal Fresh
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
