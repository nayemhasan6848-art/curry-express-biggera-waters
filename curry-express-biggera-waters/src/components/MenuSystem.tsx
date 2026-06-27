/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, Flame, Star, Shield, HelpCircle } from 'lucide-react';
import { MenuItem, Category } from '../types';

interface MenuSystemProps {
  categories: Category[];
  menuItems: MenuItem[];
}

export const MenuSystem: React.FC<MenuSystemProps> = ({
  categories,
  menuItems
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDietary, setSelectedDietary] = useState<string>("all");

  // Filter items based on active category, search, and dietary settings
  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDietary = selectedDietary === "all" || item.dietary.includes(selectedDietary as any);
      return matchesCategory && matchesSearch && matchesDietary;
    });
  }, [menuItems, selectedCategory, searchQuery, selectedDietary]);

  return (
    <section id="menu" className="py-24 bg-[#F7F4EE] relative border-b border-[#8E1E2D]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Title Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-[#8E1E2D]"></span>
            <span className="text-[#8E1E2D] font-bold tracking-[0.2em] text-xs uppercase font-display">Culinary Feast</span>
            <span className="w-6 h-[2px] bg-[#8E1E2D]"></span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-light italic text-[#8E1E2D] tracking-tight leading-none text-center">
            The Digital <span className="font-display font-black not-italic text-[#222222]">Dining</span> Menu
          </h2>
          <p className="mt-4 text-[#222222]/70 text-sm md:text-base font-medium">
            Explore authentic flavors. Every single recipe is cooked with premium ingredients and is 100% Halal certified.
          </p>
        </div>

        {/* Searching and Preference Controls */}
        <div className="bg-[#ECECEC]/40 border border-[#8E1E2D]/5 rounded p-6 mb-10 flex flex-col gap-6" id="menu-filters-panel">
          {/* Top row: Search bar and Dietary preference buttons */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Search Box */}
            <div className="lg:col-span-6 relative text-left">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#222222]/40" />
              <input 
                type="text"
                placeholder="Search tender lamb, saffron biryani, garlic naan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#F7F4EE] border border-[#222222]/10 rounded py-3.5 pl-11 pr-4 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#222222]/40 hover:text-[#8E1E2D] font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Dietary Filter Buttons */}
            <div className="lg:col-span-6 flex flex-wrap gap-2 justify-start lg:justify-end">
              <span className="text-xs font-bold text-[#222222]/60 mr-2 flex items-center gap-1 font-display">
                <Shield className="h-3.5 w-3.5 text-[#3E8E41]" />
                DIETARY:
              </span>
              {["all", "Halal", "Vegetarian", "Vegan", "Gluten Free"].map((diet) => (
                <button
                  key={diet}
                  onClick={() => setSelectedDietary(diet)}
                  className={`px-3 py-1.5 rounded text-xs font-bold tracking-wider transition-all uppercase cursor-pointer font-display ${
                    selectedDietary === diet 
                      ? 'bg-[#3E8E41] text-[#F7F4EE] shadow' 
                      : 'bg-[#F7F4EE] text-[#222222]/75 hover:bg-[#ECECEC] border border-[#222222]/10'
                  }`}
                >
                  {diet === "all" ? "Show All" : diet}
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs Scroll bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none" id="category-selector-tabs">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`shrink-0 px-6 py-3 rounded text-xs font-extrabold uppercase tracking-widest transition-all duration-300 cursor-pointer font-display ${
                selectedCategory === "all" 
                  ? 'bg-[#8E1E2D] text-[#F7F4EE] border-b-2 border-[#D4A017] shadow-md' 
                  : 'bg-[#F7F4EE] text-[#222222]/80 hover:bg-[#ECECEC] border border-[#222222]/10'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 px-6 py-3 rounded text-xs font-extrabold uppercase tracking-widest transition-all duration-300 cursor-pointer font-display ${
                  selectedCategory === cat.id 
                    ? 'bg-[#8E1E2D] text-[#F7F4EE] border-b-2 border-[#D4A017] shadow-md' 
                    : 'bg-[#F7F4EE] text-[#222222]/80 hover:bg-[#ECECEC] border border-[#222222]/10'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Results Info Panel */}
        <div className="flex justify-between items-center mb-8">
          <p className="text-xs font-bold tracking-wider text-[#222222]/50 uppercase">
            Showing {filteredItems.length} delicious items
          </p>
        </div>

        {/* Grid List of Dishes */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="menu-dishes-grid">
            {filteredItems.map((item) => (
              <div 
                key={item.id}
                className="bg-[#F7F4EE] rounded border border-[#222222]/10 hover:border-[#8E1E2D]/20 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
                id={`menu-item-${item.id}`}
              >
                {/* Image panel */}
                <div className="h-48 relative overflow-hidden bg-[#222222]">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  {/* Overlay for spice level & dietary */}
                  <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end pointer-events-none">
                    {item.spicyLevel > 0 && (
                      <span className="bg-[#8E1E2D]/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] font-bold text-[#F7F4EE] uppercase tracking-wider flex items-center gap-1">
                        <Flame className="h-3 w-3 text-[#D4A017] fill-[#D4A017]" />
                        {item.spicyLevel === 3 ? "Hot" : item.spicyLevel === 2 ? "Med" : "Mild"}
                      </span>
                    )}
                    {item.dietary.map((diet, idx) => (
                      <span key={idx} className="bg-[#3E8E41]/90 backdrop-blur-md px-2 py-0.5 rounded-full text-[8px] font-black text-white uppercase tracking-wider">
                        {diet}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Body details */}
                <div className="p-6 flex flex-col flex-grow text-left">
                  <div className="flex justify-between items-start gap-4 mb-3 pb-3 border-b border-[#ECECEC]">
                    <h3 className="font-serif font-bold italic text-base md:text-lg text-[#222222] tracking-tight leading-tight group-hover:text-[#8E1E2D] transition-colors">
                      {item.name}
                    </h3>
                    <p className="font-bold text-base md:text-lg text-[#8E1E2D] shrink-0 font-display">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  <p className="text-xs md:text-sm text-[#222222]/70 leading-relaxed font-medium flex-grow text-left">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#ECECEC]/20 border border-dashed border-[#222222]/10 rounded-3xl">
            <HelpCircle className="h-10 w-10 text-[#222222]/40 mx-auto mb-3" />
            <p className="font-bold text-[#222222]/60">No delicious items match your filters.</p>
            <p className="text-xs text-[#222222]/40 mt-1">Try resetting the search query or selecting "All Categories".</p>
            <button 
              onClick={() => { setSearchQuery(""); setSelectedCategory("all"); setSelectedDietary("all"); }}
              className="mt-4 bg-[#8E1E2D] text-[#F7F4EE] text-xs font-bold px-4 py-2 rounded-full cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
