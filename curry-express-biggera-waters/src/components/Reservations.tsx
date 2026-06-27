/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Users, Clock, Utensils, Check, Sparkles, MessageSquare, Phone, Mail, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reservation } from '../types';

interface ReservationsProps {
  onAddReservationSubmit: (reservation: Reservation) => void;
  tradingHours: { day: string; hours: string; isClosed: boolean }[];
}

export const Reservations: React.FC<ReservationsProps> = ({ 
  onAddReservationSubmit,
  tradingHours 
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("06:00 PM");
  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [specialRequests, setSpecialRequests] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [lastRef, setLastRef] = useState("");

  const timeSlots = [
    "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", 
    "07:00 PM", "07:50 PM", "08:00 PM", "08:30 PM", "09:00 PM", "09:30 PM"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) {
      alert("Please fill in all required fields to register your reservation.");
      return;
    }

    const reservationRef = "RES-" + Math.floor(Math.random() * 1000000);
    const newReservation: Reservation = {
      id: reservationRef,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      date,
      time,
      guestsCount,
      specialRequests: specialRequests.trim(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    onAddReservationSubmit(newReservation);
    setLastRef(reservationRef);
    setIsSuccess(true);

    // Reset Form
    setName("");
    setEmail("");
    setPhone("");
    setDate("");
    setTime("06:00 PM");
    setGuestsCount(2);
    setSpecialRequests("");
  };

  const bookingPerks = [
    { title: "Generational Dhakaiya Hospitality", desc: "Experience warmth that has defined hospitality for generations.", icon: Sparkles },
    { title: "100% Halal certified", desc: "Every recipe, ingredient, and cooking method is strictly certified.", icon: Utensils },
    { title: "No booking fees", desc: "Secure your table with zero hidden costs or immediate reservation charges.", icon: Check }
  ];

  return (
    <section id="reservations" className="py-24 bg-[#ECECEC]/30 relative overflow-hidden">
      {/* Decorative Golden Ambient Lights */}
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-[#D4A017]/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-[#8E1E2D]/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-[#8E1E2D]"></span>
            <span className="text-[#8E1E2D] font-bold tracking-[0.2em] text-xs uppercase font-display">Book A Table</span>
            <span className="w-6 h-[2px] bg-[#8E1E2D]"></span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-light italic text-[#8E1E2D] tracking-tight leading-none text-center">
            Table <span className="font-display font-black not-italic text-[#222222]">Reservation</span> System
          </h2>
          <p className="mt-4 text-[#222222]/70 text-sm md:text-base font-medium">
            Plan your dine-in experience ahead. Save your spot at Biggera Waters for groups, celebrations, or an authentic family feast.
          </p>
        </div>

        {/* Form Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Benefits & Ambience */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#8E1E2D] text-[#F7F4EE] rounded p-8 sm:p-12 shadow-md border border-[#D4A017]/20 relative overflow-hidden">
            
            {/* Decorative pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <pattern id="jamdani-reservation" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M20 0l20 20-20 20L0 20z" fill="none" stroke="#D4A017" strokeWidth="1"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#jamdani-reservation)" />
              </svg>
            </div>

            <div className="relative z-10 space-y-8">
              <div className="text-left">
                <span className="text-[#D4A017] uppercase tracking-widest text-[10px] font-bold block mb-1 font-display">Dine With Us</span>
                <h3 className="text-3xl font-serif italic font-light text-[#F7F4EE]">A Culinary Sanctuary</h3>
                <p className="text-xs text-[#F7F4EE]/80 mt-3 leading-relaxed">
                  Join us at Curry Express Biggera Waters. Whether celebrating an anniversary or sharing a weeknight meal, our kitchen brings the authentic flavors of Dhaka and the Indian subcontinent straight to your table.
                </p>
              </div>

              {/* Booking Perks list */}
              <div className="space-y-5 text-left">
                {bookingPerks.map((perk, idx) => {
                  const Icon = perk.icon;
                  return (
                    <div key={idx} className="flex gap-4">
                      <div className="h-8 w-8 bg-[#D4A017]/10 border border-[#D4A017]/30 text-[#D4A017] flex items-center justify-center rounded shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold font-display text-[#F7F4EE]">{perk.title}</h4>
                        <p className="text-[11px] text-[#F7F4EE]/70 mt-0.5 leading-normal">{perk.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick contact reminder */}
            <div className="relative z-10 border-t border-white/10 pt-6 mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-semibold text-white/70 text-left">
              <div>
                <p className="text-[9px] text-[#D4A017] uppercase tracking-wider font-display">Need Immediate Assistance?</p>
                <p className="text-sm text-white font-bold font-display mt-0.5">Call to book: (07) 5500 5500</p>
              </div>
              <div className="text-xs text-[#F7F4EE]/60 font-sans">
                <span className="inline-block w-2 h-2 rounded-full bg-[#3E8E41] animate-pulse mr-1.5"></span>
                Instant Approval
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Reservation Form */}
          <div className="lg:col-span-7 bg-[#F7F4EE] rounded border border-[#222222]/10 p-8 sm:p-12 shadow-sm flex flex-col justify-center relative">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-8 flex flex-col items-center justify-center h-full min-h-[400px]"
                >
                  <div className="h-16 w-16 bg-[#3E8E41]/10 text-[#3E8E41] rounded flex items-center justify-center mb-6 shadow-md border border-[#3E8E41]/25">
                    <Check className="h-8 w-8 stroke-[3px]" />
                  </div>
                  <h3 className="font-serif text-2xl font-light italic text-[#8E1E2D]">Reservation Requested!</h3>
                  <p className="text-[#222222]/80 mt-2 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you! Your table booking has been successfully logged under reference <span className="font-bold text-[#8E1E2D] font-display">{lastRef}</span>. 
                  </p>
                  <p className="text-xs text-[#222222]/60 mt-2 max-w-sm mx-auto">
                    We will review the request and follow up shortly via email or phone call to confirm your table.
                  </p>

                  <button
                    onClick={() => setIsSuccess(false)}
                    className="mt-8 bg-[#8E1E2D] hover:bg-[#8E1E2D]/95 text-[#F7F4EE] px-8 py-3.5 rounded text-xs font-bold uppercase tracking-widest border-b-2 border-[#D4A017] transition-all cursor-pointer shadow-md font-display"
                  >
                    Make Another Booking
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6 text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Guest Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display flex items-center gap-1.5">
                        <User className="h-3 w-3 text-[#8E1E2D]" />
                        Your Name *
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="John Doe" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-[#222222]/10 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222] font-medium"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display flex items-center gap-1.5">
                        <Mail className="h-3 w-3 text-[#8E1E2D]" />
                        Email Address *
                      </label>
                      <input 
                        type="email" 
                        required
                        placeholder="john@example.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-[#222222]/10 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222] font-medium"
                      />
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display flex items-center gap-1.5">
                        <Phone className="h-3 w-3 text-[#8E1E2D]" />
                        Phone Number *
                      </label>
                      <input 
                        type="tel" 
                        required
                        placeholder="+61 400 123 456" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-[#222222]/10 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222] font-medium"
                      />
                    </div>

                    {/* Guests Count */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display flex items-center gap-1.5">
                        <Users className="h-3 w-3 text-[#8E1E2D]" />
                        Number of Guests *
                      </label>
                      <select 
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(parseInt(e.target.value))}
                        className="w-full bg-white border border-[#222222]/10 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222] font-medium"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20].map(num => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-[#8E1E2D]" />
                        Reservation Date *
                      </label>
                      <input 
                        type="date" 
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-white border border-[#222222]/10 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222] font-medium"
                      />
                    </div>

                    {/* Preferred Time */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display flex items-center gap-1.5">
                        <Clock className="h-3 w-3 text-[#8E1E2D]" />
                        Preferred Time Slot *
                      </label>
                      <select 
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-white border border-[#222222]/10 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222] font-medium"
                      >
                        {timeSlots.map(slot => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display flex items-center gap-1.5">
                      <MessageSquare className="h-3 w-3 text-[#8E1E2D]" />
                      Special Requests or Dietary Requirements
                    </label>
                    <textarea 
                      rows={3}
                      placeholder="E.g., High chair needed, wheelchair access, seafood allergy, celebrating a birthday..." 
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="w-full bg-white border border-[#222222]/10 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222] font-medium"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#8E1E2D] hover:bg-[#8E1E2D]/95 text-[#F7F4EE] font-bold py-4 rounded text-xs uppercase tracking-widest border-b-2 border-[#D4A017] transition-all cursor-pointer shadow-md text-center flex justify-center items-center gap-2 font-display mt-4"
                  >
                    <Calendar className="h-4 w-4" />
                    Submit Booking Request
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
