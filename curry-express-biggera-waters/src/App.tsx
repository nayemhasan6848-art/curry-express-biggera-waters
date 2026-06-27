/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { FeaturedDishes } from './components/FeaturedDishes';
import { MenuSystem } from './components/MenuSystem';
import { Reservations } from './components/Reservations';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { Dashboard } from './components/Dashboard';
import { defaultWebsiteConfig } from './data/defaultData';
import { WebsiteConfig, Testimonial, Reservation } from './types';

export default function App() {
  // Website Configurations Database State (synced with localStorage)
  const [config, setConfig] = useState<WebsiteConfig>(defaultWebsiteConfig);
  
  // Table Reservations Database State (synced with localStorage)
  const [reservations, setReservations] = useState<Reservation[]>([]);
  
  // Contacts and Subscriptions Database State
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [subscribers, setSubscribers] = useState<any[]>([]);

  // Navigation tracking state
  const [activeSection, setActiveSection] = useState("home");
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  // Synchronize on mount
  useEffect(() => {
    // 1. Load configuration database
    const savedConfig = localStorage.getItem("curry_express_website_config");
    if (savedConfig) {
      try {
        setConfig(JSON.parse(savedConfig));
      } catch (e) {
        console.error("Stale configuration file. Restoring default templates.");
        localStorage.setItem("curry_express_website_config", JSON.stringify(defaultWebsiteConfig));
      }
    } else {
      localStorage.setItem("curry_express_website_config", JSON.stringify(defaultWebsiteConfig));
    }

    // 2. Load reservations database
    const savedReservations = localStorage.getItem("curry_express_reservations");
    if (savedReservations) {
      try {
        setReservations(JSON.parse(savedReservations));
      } catch (e) {
        console.error("Error reading reservation arrays.");
      }
    }

    // 3. Load contacts inquiries database
    const savedInquiries = localStorage.getItem("curry_express_inquiries");
    if (savedInquiries) {
      try {
        setInquiries(JSON.parse(savedInquiries));
      } catch (e) {
        console.error("Error loading client inquiries.");
      }
    }

    // 4. Load newsletter subscribers database
    const savedSubscribers = localStorage.getItem("curry_express_subscribers");
    if (savedSubscribers) {
      try {
        setSubscribers(JSON.parse(savedSubscribers));
      } catch (e) {
        console.error("Error loading email subscribers.");
      }
    }
  }, []);

  // Sync scroll positions to highlight active Navbar sections
  useEffect(() => {
    const handleScrollIntersection = () => {
      const sections = ["home", "about", "featured", "menu", "reservations", "gallery", "reviews", "location"];
      const scrollPosition = window.scrollY + 200; // Offset for navbar header

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollIntersection);
    return () => window.removeEventListener('scroll', handleScrollIntersection);
  }, []);

  // Config Update triggers saving state
  const handleUpdateConfig = (newConfig: WebsiteConfig) => {
    setConfig(newConfig);
    localStorage.setItem("curry_express_website_config", JSON.stringify(newConfig));
  };

  // Navigational helper
  const handleNavigateToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const yOffset = -90; // Align neatly under floating Navbar
      const y = targetElement.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Reservation submissions
  const handleAddReservationSubmit = (res: Reservation) => {
    const updatedReservations = [res, ...reservations];
    setReservations(updatedReservations);
    localStorage.setItem("curry_express_reservations", JSON.stringify(updatedReservations));
  };

  const handleUpdateReservationStatus = (reservationId: string, status: string) => {
    const updatedReservations = reservations.map(res => {
      if (res.id === reservationId) {
        return { ...res, status: status as any };
      }
      return res;
    });
    setReservations(updatedReservations);
    localStorage.setItem("curry_express_reservations", JSON.stringify(updatedReservations));
  };

  const handleDeleteReservation = (reservationId: string) => {
    const updatedReservations = reservations.filter(res => res.id !== reservationId);
    setReservations(updatedReservations);
    localStorage.setItem("curry_express_reservations", JSON.stringify(updatedReservations));
  };

  // Live reviews addition (moderated within config)
  const handleAddReviewSubmit = (review: Testimonial) => {
    const updatedTestimonials = [review, ...config.testimonials];
    handleUpdateConfig({
      ...config,
      testimonials: updatedTestimonials
    });
  };

  // Inquiry feedback logs
  const handleAddInquirySubmit = (inquiry: any) => {
    const updatedInquiries = [inquiry, ...inquiries];
    setInquiries(updatedInquiries);
    localStorage.setItem("curry_express_inquiries", JSON.stringify(updatedInquiries));
  };

  // Subscribers logs
  const handleAddSubscriber = (email: string) => {
    const newSub = {
      id: "SUB-" + Math.floor(Math.random() * 100000),
      email,
      subscribedAt: new Date().toISOString()
    };
    const updatedSubscribers = [newSub, ...subscribers];
    setSubscribers(updatedSubscribers);
    localStorage.setItem("curry_express_subscribers", JSON.stringify(updatedSubscribers));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] selection:bg-[#8E1E2D] selection:text-white antialiased font-sans" id="website-root">
      
      {/* 1. Sticky Navigation */}
      <Navbar 
        info={config.info}
        onOpenDashboard={() => setIsDashboardOpen(true)}
        onNavigateToSection={handleNavigateToSection}
        activeSection={activeSection}
      />

      {/* 2. Page Contents */}
      <main className="flex-grow">
        {/* Hero Banner Section */}
        <Hero 
          info={config.info}
          onNavigateToSection={handleNavigateToSection}
        />

        {/* Brand Story About Section */}
        <About 
          info={config.info}
        />

        {/* Featured Signature Dishes Section */}
        <FeaturedDishes 
          menuItems={config.menuItems}
          onNavigateToSection={handleNavigateToSection}
        />

        {/* Digital Menu Catalog System */}
        <MenuSystem 
          categories={config.categories}
          menuItems={config.menuItems}
        />

        {/* Elegant Table Reservation Section */}
        <Reservations 
          onAddReservationSubmit={handleAddReservationSubmit}
          tradingHours={config.hours}
        />

        {/* Masonry Image Gallery Section */}
        <Gallery 
          galleryItems={config.gallery}
        />

        {/* Guest Reviews Testimonials Section */}
        <Testimonials 
          testimonials={config.testimonials}
          onAddReviewSubmit={handleAddReviewSubmit}
        />

        {/* Contact Inquiry & Embedded Maps Section */}
        <LocationContact 
          info={config.info}
          hours={config.hours}
          onAddInquirySubmit={handleAddInquirySubmit}
        />
      </main>

      {/* 3. Global Elegant Footer with Admin portal trigger */}
      <Footer 
        info={config.info}
        onNavigateToSection={handleNavigateToSection}
        onAddSubscriber={handleAddSubscriber}
        onOpenAdmin={() => setIsDashboardOpen(true)}
      />

      {/* 4. Staff CMS Dashboard Overlays */}
      {isDashboardOpen && (
        <Dashboard 
          config={config}
          onUpdateConfig={handleUpdateConfig}
          onClose={() => setIsDashboardOpen(false)}
          reservations={reservations}
          onUpdateReservationStatus={handleUpdateReservationStatus}
          onDeleteReservation={handleDeleteReservation}
          inquiries={inquiries}
          subscribers={subscribers}
        />
      )}
      
    </div>
  );
}
