/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, MessageSquare, PlusCircle, Check, X, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
  onAddReviewSubmit: (reviewData: Testimonial) => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ 
  testimonials, 
  onAddReviewSubmit 
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAuthor, setNewAuthor] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newText.trim()) {
      alert("Please fill in your name and review details.");
      return;
    }

    const review: Testimonial = {
      id: "R-" + Math.floor(Math.random() * 1000000),
      author: newAuthor,
      rating: newRating,
      text: newText,
      date: new Date().toISOString().split('T')[0],
      source: "Google Local Review"
    };

    onAddReviewSubmit(review);
    setSubmitSuccess(true);
    
    // Clear inputs after 2s delay
    setTimeout(() => {
      setIsModalOpen(false);
      setSubmitSuccess(false);
      setNewAuthor("");
      setNewRating(5);
      setNewText("");
    }, 2000);
  };

  return (
    <section id="reviews" className="py-24 bg-[#F7F4EE] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Top Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-[2px] bg-[#8E1E2D]"></span>
              <span className="text-[#8E1E2D] font-bold tracking-[0.2em] text-xs uppercase font-display">Guest Diaries</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-light italic text-[#8E1E2D] tracking-tight leading-none text-left">
              Loved By The <span className="font-display font-black not-italic text-[#222222]">Gold Coast</span>
            </h2>
            <p className="mt-4 text-[#222222]/70 max-w-xl text-sm md:text-base font-medium text-left">
              See what our regulars have to say about our hospitality, traditional spicing, and signature Biryani.
            </p>
          </div>

          {/* Action Trigger button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-[#8E1E2D] hover:bg-[#8E1E2D]/90 text-[#F7F4EE] border-b-2 border-[#D4A017] py-3.5 px-6 rounded text-xs font-black tracking-widest uppercase transition-all shadow-md cursor-pointer shrink-0 font-display"
            id="write-review-trigger"
          >
            <PlusCircle className="h-4 w-4 text-[#D4A017]" />
            Write Google Review
          </button>
        </div>

        {/* Aggregated Score summary block */}
        <div className="bg-[#ECECEC]/45 rounded p-6 border border-[#8E1E2D]/5 flex flex-col md:flex-row gap-8 items-center justify-between mb-12" id="reviews-summary-bar">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded bg-[#8E1E2D] text-[#F7F4EE] flex items-center justify-center font-serif text-xl font-black shadow-md border border-[#D4A017]">
              G
            </div>
            <div className="text-left">
              <p className="text-[#222222] font-black text-lg md:text-xl font-display">Google Business Rating</p>
              <p className="text-xs text-[#222222]/50 font-bold uppercase tracking-wider mt-0.5 font-sans">Verified Local Listings • Biggera Waters</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-8 border-t md:border-t-0 md:border-l border-[#222222]/10 pt-4 md:pt-0 md:pl-8">
            <div className="text-center sm:text-left">
              <span className="text-3xl md:text-4xl font-black text-[#8E1E2D] font-display">4.9</span>
              <span className="text-lg text-[#222222]/50 font-bold"> / 5.0</span>
            </div>
            <div className="flex flex-col items-center sm:items-start gap-1">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[#D4A017] text-[#D4A017]" />
                ))}
              </div>
              <p className="text-xs font-bold text-[#222222]/60 font-sans">Based on 340+ local recommendations</p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="testimonials-cards-grid">
          {testimonials.map((review, idx) => {
            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-[#F7F4EE] rounded p-8 border border-[#222222]/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative"
                id={`review-card-${review.id}`}
              >
                {/* Source Badge overlay */}
                <span className="absolute top-8 right-8 text-[10px] font-black tracking-widest text-[#D4A017] uppercase bg-[#8E1E2D] px-3 py-1 rounded border border-yellow-500/10 font-display">
                  {review.source}
                </span>

                {/* Body Text */}
                <div className="text-left">
                  {/* Stars indicators */}
                  <div className="flex mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4.5 w-4.5 ${
                          i < review.rating ? 'fill-[#D4A017] text-[#D4A017]' : 'text-gray-300'
                        }`} 
                        />
                    ))}
                  </div>

                  <p className="text-sm md:text-base text-[#222222]/85 italic font-serif leading-relaxed">
                    "{review.text}"
                  </p>
                </div>

                {/* Author footer card */}
                <div className="mt-6 pt-4 border-t border-[#8E1E2D]/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded bg-[#8E1E2D]/10 text-[#8E1E2D] flex items-center justify-center font-bold text-sm font-display">
                      {review.author.charAt(0)}
                    </div>
                    <div className="text-left">
                      <h4 className="font-serif font-bold text-xs md:text-sm text-[#222222]">{review.author}</h4>
                      <p className="text-[10px] text-[#222222]/50 font-bold mt-0.5">Local Gold Coast Resident</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-[#222222]/40 font-bold uppercase tracking-wider font-display">{review.date}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Review Submitting Modal Overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden" id="write-review-modal">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => { if (!submitSuccess) setIsModalOpen(false); }}
              className="absolute inset-0 bg-black"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-[#F7F4EE] rounded-3xl shadow-2xl overflow-hidden border border-[#222222]/10 z-10"
            >
              {/* Header */}
              <div className="p-6 bg-[#8E1E2D] text-[#F7F4EE] flex justify-between items-center border-b border-[#D4A017]/30">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-[#D4A017]" />
                  <h4 className="text-sm font-black uppercase tracking-wider">Write Google Review</h4>
                </div>
                {!submitSuccess && (
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="p-1 rounded-full bg-[#222222]/30 text-white hover:bg-[#222222]/50 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>

              {/* Form Content */}
              {submitSuccess ? (
                <div className="p-8 text-center flex flex-col items-center">
                  <div className="h-12 w-12 bg-green-100 text-[#3E8E41] rounded-full flex items-center justify-center mb-4">
                    <Check className="h-6 w-6 stroke-[3px]" />
                  </div>
                  <h5 className="font-sans font-black text-[#222222] text-lg">Thank You So Much!</h5>
                  <p className="text-xs text-[#222222]/70 mt-1">Your Google review has been uploaded and listed live.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="p-6 space-y-4">
                  {/* Name field */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-[#222222]/60">Your Full Name</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Amina Hasan"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      className="bg-white border border-[#222222]/10 rounded-xl p-3 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                    />
                  </div>

                  {/* Rating selection (Stars clickable) */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-[#222222]/60">Your Star Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="focus:outline-none p-1 cursor-pointer transform hover:scale-115 transition-transform"
                        >
                          <Star className={`h-8 w-8 ${star <= newRating ? 'fill-[#D4A017] text-[#D4A017]' : 'text-gray-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Text body */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-[#222222]/60">Review Details</label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="Share your experience dining at Curry Express (the flavor, tender chicken, friendly staff...)"
                      value={newText}
                      onChange={(e) => setNewText(e.target.value)}
                      className="bg-white border border-[#222222]/10 rounded-xl p-3 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                    />
                  </div>

                  {/* Action submission button */}
                  <button
                    type="submit"
                    className="w-full bg-[#8E1E2D] hover:bg-[#8E1E2D]/95 text-[#F7F4EE] font-bold py-3 rounded-xl text-xs uppercase tracking-widest border-b-2 border-[#D4A017] transition-all cursor-pointer shadow-md mt-2"
                  >
                    Post Live Review
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
