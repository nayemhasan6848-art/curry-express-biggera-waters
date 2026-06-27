/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Compass, Clock, Send, Check, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { RestaurantInfo, BusinessHour } from '../types';

interface LocationContactProps {
  info: RestaurantInfo;
  hours: BusinessHour[];
  onAddInquirySubmit: (inquiryData: any) => void;
}

export const LocationContact: React.FC<LocationContactProps> = ({ 
  info, 
  hours,
  onAddInquirySubmit 
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("general");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    const inquiry = {
      id: "INQ-" + Math.floor(Math.random() * 100000),
      name,
      email,
      phone,
      subject,
      message,
      read: false,
      createdAt: new Date().toISOString()
    };

    onAddInquirySubmit(inquiry);
    setIsSuccess(true);

    // Reset Form
    setTimeout(() => {
      setName("");
      setEmail("");
      setPhone("");
      setSubject("general");
      setMessage("");
      setIsSuccess(false);
    }, 3000);
  };

  return (
    <section id="location" className="py-24 bg-[#ECECEC]/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-[#8E1E2D]"></span>
            <span className="text-[#8E1E2D] font-bold tracking-[0.2em] text-xs uppercase font-display">Find Us</span>
            <span className="w-6 h-[2px] bg-[#8E1E2D]"></span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-light italic text-[#8E1E2D] tracking-tight leading-none text-center">
            Location & <span className="font-display font-black not-italic text-[#222222]">Inquiries</span>
          </h2>
          <p className="mt-4 text-[#222222]/70 text-sm md:text-base font-medium">
            Visit our welcoming space in Biggera Waters or send us a message regarding catering, events, or reservations.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="location-container-grid">
          
          {/* Left Column: Contact details and Operating Hours */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Quick Cards Info */}
            <div className="bg-[#F7F4EE] rounded p-8 border border-[#222222]/10 shadow-sm space-y-6">
              <h3 className="font-serif font-bold italic text-[#222222] text-xl pb-3 border-b border-[#ECECEC] text-left">
                Restaurant Info
              </h3>
              
              {/* Address */}
              <div className="flex items-start gap-4 text-left">
                <div className="h-10 w-10 rounded bg-[#8E1E2D]/10 text-[#8E1E2D] flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#222222]/50 font-bold uppercase tracking-wider font-display">Our Address</p>
                  <p className="text-[#222222] text-sm font-semibold mt-1 leading-relaxed">{info.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 text-left">
                <div className="h-10 w-10 rounded bg-[#8E1E2D]/10 text-[#8E1E2D] flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#222222]/50 font-bold uppercase tracking-wider font-display">Phone Booking & Pickup</p>
                  <a href={`tel:${info.phone}`} className="text-[#8E1E2D] hover:underline text-base md:text-lg font-bold font-display mt-1 inline-block">{info.phone}</a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 text-left">
                <div className="h-10 w-10 rounded bg-[#8E1E2D]/10 text-[#8E1E2D] flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] text-[#222222]/50 font-bold uppercase tracking-wider font-display">Email Inquiry</p>
                  <a href={`mailto:${info.email}`} className="text-[#222222] text-sm font-semibold mt-1 hover:text-[#8E1E2D] transition-colors break-all inline-block">{info.email}</a>
                </div>
              </div>

              {/* Delivery Radius / Parking info */}
              <div className="p-4 rounded bg-[#ECECEC]/50 border border-[#8E1E2D]/5 text-xs text-[#222222]/80 space-y-2 text-left">
                <p className="flex items-center gap-1.5 font-bold text-[#8E1E2D] font-display">
                  <Compass className="h-4 w-4" />
                  PARKING & DELIVERY RADIUS
                </p>
                <p><span className="font-semibold text-black">Parking:</span> {info.parkingInfo}</p>
                <p><span className="font-semibold text-black">Delivery:</span> {info.deliveryRadius}</p>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="bg-[#F7F4EE] rounded p-8 border border-[#222222]/10 shadow-sm text-left">
              <h3 className="font-serif font-bold italic text-[#222222] text-xl pb-3 border-b border-[#ECECEC] flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#D4A017]" />
                Operating Hours
              </h3>
              
              <div className="mt-5 space-y-3">
                {hours.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs md:text-sm border-b border-[#ECECEC]/40 pb-2">
                    <span className="font-bold text-[#222222] font-display uppercase tracking-wider">{item.day}</span>
                    {item.isClosed ? (
                      <span className="text-[#8E1E2D] font-bold uppercase text-xs tracking-wider font-display">Closed</span>
                    ) : (
                      <span className="text-[#222222]/80 font-semibold">{item.hours}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps & Contact Form */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Embedded Google Map */}
            <div className="h-80 w-full rounded overflow-hidden shadow-sm border border-[#222222]/10 relative bg-[#ECECEC]">
              <iframe 
                src={info.googleMapsEmbedUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer"
                title="Curry Express Biggera Waters Google Maps"
                className="grayscale-[0.1] contrast-[1.05]"
              ></iframe>
              {/* Overlay direction helper */}
              <a 
                href="https://maps.app.goo.gl/3Xy2zF3L9Y9Y9Y9Y9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 bg-[#8E1E2D] hover:bg-[#8E1E2D]/90 text-[#F7F4EE] py-2 px-4 rounded text-xs font-bold uppercase tracking-widest shadow-md flex items-center gap-1.5 transition-colors cursor-pointer font-display"
              >
                <Compass className="h-3.5 w-3.5 text-[#D4A017]" />
                Get Directions
              </a>
            </div>

            {/* Premium Contact Form */}
            <div className="bg-[#F7F4EE] rounded p-8 border border-[#222222]/10 shadow-sm flex-grow text-left">
              <h3 className="font-serif font-bold italic text-[#222222] text-xl pb-3 border-b border-[#ECECEC]">
                Send Online Inquiry
              </h3>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {isSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 text-center flex flex-col items-center justify-center bg-[#3E8E41]/10 rounded border border-[#3E8E41]/25 h-full min-h-[300px]"
                  >
                    <div className="h-12 w-12 bg-[#3E8E41] text-white rounded flex items-center justify-center mb-4 shadow-md">
                      <Check className="h-6 w-6 stroke-[3px]" />
                    </div>
                    <h4 className="font-serif font-bold text-[#222222] text-lg">Inquiry Dispatched!</h4>
                    <p className="text-xs text-[#222222]/70 mt-1 max-w-[280px] mx-auto leading-relaxed">
                      Your query has been logged. Manager Nayem will reach back to you shortly via phone or email.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display">Your Name *</label>
                        <input 
                          type="text" 
                          required
                          placeholder="Manager Nayem" 
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-white border border-[#222222]/10 rounded p-3 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                        />
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display">Your Email *</label>
                        <input 
                          type="email" 
                          required
                          placeholder="nayem@example.com" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white border border-[#222222]/10 rounded p-3 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display">Your Phone</label>
                        <input 
                          type="tel" 
                          placeholder="+61 400 123 456" 
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-white border border-[#222222]/10 rounded p-3 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                        />
                      </div>

                      {/* Subject */}
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display">Subject</label>
                        <select 
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full bg-white border border-[#222222]/10 rounded p-3 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                        >
                          <option value="general">General Inquiry</option>
                          <option value="catering">Catering Service</option>
                          <option value="reservation">Group Booking</option>
                          <option value="feedback">Customer Feedback</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-[#222222]/60 uppercase tracking-widest font-display">Message *</label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="I would like to inquire about customized Halal catering options for 50 guests next Friday evening..." 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-white border border-[#222222]/10 rounded p-3 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-[#8E1E2D] hover:bg-[#8E1E2D]/95 text-[#F7F4EE] font-bold py-3.5 rounded text-xs uppercase tracking-widest border-b-2 border-[#D4A017] transition-all cursor-pointer shadow-md text-center flex justify-center items-center gap-2 font-display"
                    >
                      <Send className="h-4 w-4" />
                      Dispatch Message
                    </button>
                  </>
                )}
              </form>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
