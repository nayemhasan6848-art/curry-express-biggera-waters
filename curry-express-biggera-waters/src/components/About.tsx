/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Flame, Award, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';
import { RestaurantInfo } from '../types';

interface AboutProps {
  info: RestaurantInfo;
}

export const About: React.FC<AboutProps> = ({ info }) => {
  return (
    <section 
      id="about" 
      className="py-24 bg-[#F7F4EE] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Overlapping Images (Luxury Collage) */}
          <div className="lg:col-span-5 relative h-[450px] md:h-[550px] w-full" id="about-images-collage">
            {/* Background Decorative Jamdani-inspired Box */}
            <div className="absolute top-8 left-8 w-11/12 h-[90%] border-2 border-double border-[#D4A017] -z-10 opacity-30"></div>
            
            {/* Large Image (Primary - Beef Bhuna) */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="absolute top-0 left-0 w-9/12 h-[75%] rounded border-4 border-[#F7F4EE] shadow-xl z-10 overflow-hidden"
            >
              <img 
                src="/src/assets/images/beef_bhuna_1782492155574.jpg" 
                alt="Slow Cooked Authentic Beef Bhuna" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Overlapping Image (Secondary - Chicken Roast) */}
            <motion.div 
              whileHover={{ scale: 1.03, zIndex: 30 }}
              transition={{ duration: 0.4 }}
              className="absolute bottom-4 right-0 w-7/12 h-[55%] rounded border-4 border-[#F7F4EE] shadow-xl z-20 overflow-hidden"
            >
              <img 
                src="/src/assets/images/chicken_roast_1782492179530.jpg" 
                alt="Traditional Weding Chicken Roast" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Floating Gold Medal Tag */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-20 left-6 bg-[#8E1E2D] border-2 border-[#D4A017] text-[#F7F4EE] py-3 px-5 rounded shadow-xl z-30 flex items-center gap-3 max-w-[200px]"
            >
              <Award className="h-8 w-8 text-[#D4A017] shrink-0" />
              <div>
                <p className="text-xl font-bold leading-none font-display">21+</p>
                <p className="text-[10px] font-black tracking-widest uppercase text-[#F7F4EE]/80 mt-1 font-sans">Years of Trust</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Story Text */}
          <div className="lg:col-span-7 flex flex-col justify-center" id="about-story-text">
            
            {/* Heading Tag */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[2px] bg-[#8E1E2D]"></span>
              <span className="text-[#8E1E2D] font-bold tracking-[0.2em] text-xs uppercase font-display">Our Heritage & Story</span>
            </div>

            {/* Title */}
            <h2 className="font-serif text-3xl md:text-5xl font-light italic text-[#8E1E2D] tracking-tight leading-tight text-left">
              Bringing Authentic <span className="font-display font-black not-italic text-[#222222]">Flavors</span> <br />To The Gold Coast Since 2005
            </h2>

            {/* Narrative */}
            <div className="mt-6 text-[#222222]/85 space-y-4 text-sm md:text-base leading-relaxed font-medium text-left">
              <p>
                <span className="font-serif text-6xl font-black text-[#8E1E2D] float-left mr-3 mt-1 leading-[0.8]">F</span>
                or over two decades, Curry Express Biggera Waters has stood as an culinary landmark on the Gold Coast, delivering an unmatched authentic South Asian dining experience. Family owned and operated, our kitchen is built upon generation-spanning recipes, hand-ground secret spice blends, and a fierce commitment to culinary excellence.
              </p>
              <p>
                Our menu is a rare, vibrant celebration of <strong className="text-[#8E1E2D] font-bold">Bangladeshi culinary heritage</strong>, combined with beloved <strong className="text-[#8E1E2D] font-bold">Pakistani tandoor barbecue</strong> and traditional <strong className="text-[#8E1E2D] font-bold">North & South Indian curries</strong>. Every dish is meticulously prepared from scratch, avoiding pre-made commercial pastes. We slow-cook our stocks for over 12 hours, roast our spices daily, and source our premium meat, poultry, and local king prawns fresh from local Gold Coast providers.
              </p>
              <p>
                At Curry Express, our values are simple: family, premium hospitality, and absolute trust. This is why we are strictly <strong className="text-[#8E1E2D] font-bold">100% Halal and Zabihah certified</strong>—providing complete peace of mind for our diverse and valued community.
              </p>
            </div>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8" id="about-core-values">
              <div className="flex items-start gap-3.5 p-4 rounded bg-[#ECECEC]/45 border border-[#8E1E2D]/5 hover:bg-[#ECECEC]/70 transition-all text-left">
                <ShieldCheck className="h-6 w-6 text-[#3E8E41] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-[#222222] text-sm md:text-base font-display">100% Halal Certified</h3>
                  <p className="text-xs text-[#222222]/70 mt-1">Strict Zabihah standards maintained for all meat and ingredients with absolute honesty.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded bg-[#ECECEC]/45 border border-[#8E1E2D]/5 hover:bg-[#ECECEC]/70 transition-all text-left">
                <Flame className="h-6 w-6 text-[#8E1E2D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-[#222222] text-sm md:text-base font-display">Generational Recipes</h3>
                  <p className="text-xs text-[#222222]/70 mt-1">No artificial colors or bulk thickeners. Our sauces are pure onion and roasted spice reductions.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded bg-[#ECECEC]/45 border border-[#8E1E2D]/5 hover:bg-[#ECECEC]/70 transition-all text-left">
                <HeartHandshake className="h-6 w-6 text-[#D4A017] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-[#222222] text-sm md:text-base font-display">Family Owned Values</h3>
                  <p className="text-xs text-[#222222]/70 mt-1">Welcoming you with warmth, respect, and hospitality that feels like home since day one.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded bg-[#ECECEC]/45 border border-[#8E1E2D]/5 hover:bg-[#ECECEC]/70 transition-all text-left">
                <Award className="h-6 w-6 text-[#8E1E2D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-[#222222] text-sm md:text-base font-display">Award-Winning Standard</h3>
                  <p className="text-xs text-[#222222]/70 mt-1">Recognized locally for serving the finest Biryani and signature Beef Bhuna in Biggera Waters.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
