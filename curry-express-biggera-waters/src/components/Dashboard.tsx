/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Lock, LayoutDashboard, UtensilsCrossed, CalendarClock, MessageSquare, 
  Settings, Download, Upload, RefreshCw, Eye, Trash2, Edit2, Plus, Check, X,
  ShoppingBag, Users, HelpCircle, Save, LogOut, Info, Shield, Compass, Star
} from 'lucide-react';
import { motion } from 'motion/react';
import { WebsiteConfig, MenuItem, Category, Testimonial, BusinessHour, RestaurantInfo } from '../types';

interface DashboardProps {
  config: WebsiteConfig;
  onUpdateConfig: (newConfig: WebsiteConfig) => void;
  onClose: () => void;
  reservations: any[];
  onUpdateReservationStatus: (reservationId: string, status: string) => void;
  onDeleteReservation: (reservationId: string) => void;
  inquiries: any[];
  subscribers: any[];
}

export const Dashboard: React.FC<DashboardProps> = ({
  config,
  onUpdateConfig,
  onClose,
  reservations,
  onUpdateReservationStatus,
  onDeleteReservation,
  inquiries,
  subscribers
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<"overview" | "reservations" | "menu" | "profile" | "hours" | "reviews" | "inquiries" | "subscribers" | "system">("overview");

  // Editing States
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isAddingItem, setIsAddingItem] = useState(false);
  
  // New Item Temporary Form State
  const [itemForm, setItemForm] = useState<Partial<MenuItem>>({
    name: "",
    description: "",
    price: 15.00,
    category: "curries",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
    isFeatured: false,
    spicyLevel: 1,
    dietary: ["Halal"]
  });

  // Profile Form State
  const [profileForm, setProfileForm] = useState<RestaurantInfo>({ ...config.info });
  
  // Operating Hours Form State
  const [hoursForm, setHoursForm] = useState<BusinessHour[]>([ ...config.hours ]);

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === "admin" && password === "curry2005") {
      setIsAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError("Invalid username or password. (Hint: admin / curry2005)");
    }
  };

  // Profile Update Save
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateConfig({
      ...config,
      info: profileForm
    });
    alert("Restaurant Profile updated successfully!");
  };

  // Hours Update Save
  const handleSaveHours = () => {
    onUpdateConfig({
      ...config,
      hours: hoursForm
    });
    alert("Operating hours saved successfully!");
  };

  // Menu CRUD Operations
  const handleStartEditItem = (item: MenuItem) => {
    setEditingItem(item);
    setItemForm({ ...item });
  };

  const handleSaveItemEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    const updatedItems = config.menuItems.map(item => {
      if (item.id === editingItem.id) {
        return { ...item, ...itemForm } as MenuItem;
      }
      return item;
    });

    onUpdateConfig({
      ...config,
      menuItems: updatedItems
    });

    setEditingItem(null);
    alert("Menu item updated!");
  };

  const handleStartAddItem = () => {
    setIsAddingItem(true);
    setItemForm({
      name: "",
      description: "",
      price: 15.00,
      category: "curries",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 1,
      dietary: ["Halal"]
    });
  };

  const handleSaveNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: MenuItem = {
      id: "m-" + Math.floor(Math.random() * 100000),
      name: itemForm.name || "Unnamed Dish",
      description: itemForm.description || "",
      price: Number(itemForm.price) || 10,
      category: itemForm.category || "curries",
      image: itemForm.image || "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
      isFeatured: itemForm.isFeatured || false,
      spicyLevel: (itemForm.spicyLevel || 0) as any,
      dietary: itemForm.dietary || ["Halal"]
    };

    onUpdateConfig({
      ...config,
      menuItems: [...config.menuItems, newItem]
    });

    setIsAddingItem(false);
    alert("New menu item created!");
  };

  const handleDeleteItem = (itemId: string) => {
    if (!confirm("Are you sure you want to delete this menu item?")) return;
    
    onUpdateConfig({
      ...config,
      menuItems: config.menuItems.filter(item => item.id !== itemId)
    });
    alert("Menu item deleted.");
  };

  // Testimonial Delete
  const handleDeleteTestimonial = (reviewId: string) => {
    if (!confirm("Are you sure you want to delete this customer review?")) return;
    onUpdateConfig({
      ...config,
      testimonials: config.testimonials.filter(t => t.id !== reviewId)
    });
    alert("Review deleted.");
  };

  // Systems: Export JSON configuration backup
  const handleExportBackup = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(config, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `curry_express_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Systems: Import JSON config file backup
  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const file = e.target.files?.[0];
    if (!file) return;

    fileReader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.info && parsed.menuItems && parsed.categories) {
          onUpdateConfig(parsed);
          setProfileForm({ ...parsed.info });
          setHoursForm([ ...parsed.hours ]);
          alert("Backup configuration imported successfully!");
        } else {
          alert("Invalid backup file layout. Missing key configuration components.");
        }
      } catch (err) {
        alert("Error reading JSON file. Please ensure valid formatting.");
      }
    };
    fileReader.readAsText(file);
  };

  // Systems: Factory Reset
  const handleFactoryReset = () => {
    if (!confirm("CRITICAL WARNING: This will delete all customized modifications, new menu products, reviews, and restore default Bangladeshi feast configurations. Continue?")) return;
    localStorage.removeItem("curry_express_website_config");
    localStorage.removeItem("curry_express_reservations");
    localStorage.removeItem("curry_express_inquiries");
    localStorage.removeItem("curry_express_subscribers");
    alert("System has reset to factory values. Page will refresh shortly.");
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex bg-[#ECECEC]/90 backdrop-blur-md text-[#222222]" id="cms-dashboard">
      
      {/* 1. AUTH SCREEN */}
      {!isAuthenticated ? (
        <div className="m-auto w-full max-w-md bg-[#F7F4EE] rounded-3xl shadow-2xl overflow-hidden border border-[#222222]/10 flex flex-col">
          <div className="p-8 bg-[#8E1E2D] text-[#F7F4EE] text-center border-b border-[#D4A017]/30">
            <Lock className="h-10 w-10 text-[#D4A017] mx-auto mb-3" />
            <h3 className="font-sans font-black text-xl uppercase tracking-wider">Staff Terminal Secure Login</h3>
            <p className="text-[10px] text-[#F7F4EE]/60 font-bold uppercase tracking-widest mt-1">Curry Express Biggera Waters</p>
          </div>

          <form onSubmit={handleLogin} className="p-8 space-y-5">
            {authError && (
              <div className="p-3 bg-[#8E1E2D]/10 text-[#8E1E2D] text-xs font-bold rounded-xl border border-[#8E1E2D]/20 flex items-center gap-2">
                <X className="h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#222222]/60">Staff Username</label>
              <input 
                type="text" 
                required
                placeholder="admin" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white border border-[#222222]/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#222222]/60">Access Pin Code</label>
              <input 
                type="password" 
                required
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-[#222222]/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
              />
            </div>

            <div className="flex gap-3 pt-3">
              <button 
                type="button" 
                onClick={onClose}
                className="w-1/2 border border-[#222222]/20 text-[#222222] font-bold py-3.5 rounded-xl text-xs uppercase tracking-widest cursor-pointer hover:bg-gray-100"
              >
                Exit
              </button>
              <button 
                type="submit"
                className="w-1/2 bg-[#8E1E2D] border-b-2 border-[#D4A017] text-[#F7F4EE] font-bold py-3.5 rounded-xl text-xs uppercase tracking-widest cursor-pointer shadow-md"
              >
                Authenticate
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* 2. DASHBOARD AREA MAIN UI */
        <div className="w-full h-full flex flex-col lg:flex-row overflow-hidden">
          
          {/* LEFT CMS SIDEBAR */}
          <div className="w-full lg:w-64 bg-[#222222] text-[#F7F4EE] flex flex-col shrink-0 border-r border-white/5">
            {/* Header branding in CMS */}
            <div className="p-6 bg-[#8E1E2D] flex items-center justify-between border-b border-[#D4A017]/20 select-none">
              <div>
                <p className="font-extrabold text-[#F7F4EE] leading-tight font-sans tracking-wide">CMS TERMINAL</p>
                <p className="text-[10px] text-[#D4A017] font-bold tracking-widest uppercase mt-0.5">Core v1.0 • Verified</p>
              </div>
              <Shield className="h-6 w-6 text-[#D4A017]" />
            </div>

            {/* Menu Items */}
            <nav className="flex-grow overflow-y-auto py-6 px-4 space-y-1.5 text-xs font-bold uppercase tracking-wider">
              {[
                { id: "overview", label: "Overview", icon: LayoutDashboard },
                { id: "reservations", label: `Reservations (${reservations.length})`, icon: CalendarClock },
                { id: "menu", label: "Menu Editor", icon: UtensilsCrossed },
                { id: "profile", label: "Restaurant Info", icon: Info },
                { id: "hours", label: "Trading Hours", icon: CalendarClock },
                { id: "reviews", label: "Testimonials", icon: MessageSquare },
                { id: "inquiries", label: `Client Messages (${inquiries.length})`, icon: Eye },
                { id: "subscribers", label: `Subscribers (${subscribers.length})`, icon: Users },
                { id: "system", label: "System Backup", icon: Settings }
              ].map(tab => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer text-left ${
                      isSelected 
                        ? "bg-[#8E1E2D] text-[#F7F4EE] border-l-4 border-[#D4A017]" 
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="h-4 w-4 text-[#D4A017]" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Bottom staff quick control */}
            <div className="p-6 border-t border-white/5 flex items-center justify-between text-xs text-white/50 select-none shrink-0">
              <span className="font-semibold">Operator: admin</span>
              <button 
                onClick={() => setIsAuthenticated(false)} 
                className="p-2 rounded-full hover:bg-white/5 text-[#8E1E2D] cursor-pointer"
                title="Log Out Staff"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* RIGHT CMS PANEL WORKSPACE */}
          <div className="flex-grow h-full flex flex-col overflow-hidden bg-[#F7F4EE]">
            {/* Top Workspace Header */}
            <div className="py-4 px-8 border-b border-[#222222]/10 bg-[#F7F4EE] flex justify-between items-center select-none shrink-0">
              <h3 className="font-sans font-black text-[#222222] text-xl uppercase tracking-wider flex items-center gap-2">
                <span>CMS:</span>
                <span className="text-[#8E1E2D]">{activeTab} panel</span>
              </h3>
              
              <button 
                onClick={onClose}
                className="bg-[#222222] text-white hover:bg-[#8E1E2D] text-xs font-black tracking-widest uppercase px-5 py-2.5 rounded-xl border-b-2 border-transparent hover:border-[#D4A017] transition-all cursor-pointer shadow-sm"
              >
                Save & Exit Dashboard
              </button>
            </div>

            {/* CMS Workspace Content Body */}
            <div className="flex-grow overflow-y-auto p-8">
              
              {/* TAB 1: OVERVIEW */}
              {activeTab === "overview" && (
                <div className="space-y-8" id="overview-dashboard">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    
                    <div className="bg-white rounded-3xl p-6 border border-[#222222]/10 shadow-sm">
                      <p className="text-[10px] text-[#222222]/40 font-bold uppercase tracking-wider">Live Active Catalog</p>
                      <h4 className="text-3xl font-black text-[#8E1E2D] mt-2">{config.menuItems.length} Products</h4>
                    </div>

                    <div className="bg-white rounded-3xl p-6 border border-[#222222]/10 shadow-sm">
                      <p className="text-[10px] text-[#222222]/40 font-bold uppercase tracking-wider">Table Bookings</p>
                      <h4 className="text-3xl font-black text-green-600 mt-2">{reservations.length} Queue</h4>
                    </div>

                    <div className="bg-white rounded-3xl p-6 border border-[#222222]/10 shadow-sm">
                      <p className="text-[10px] text-[#222222]/40 font-bold uppercase tracking-wider">Guest Recommendations</p>
                      <h4 className="text-3xl font-black text-[#D4A017] mt-2">{config.testimonials.length} Cards</h4>
                    </div>

                    <div className="bg-white rounded-3xl p-6 border border-[#222222]/10 shadow-sm">
                      <p className="text-[10px] text-[#222222]/40 font-bold uppercase tracking-wider">Newsletter Circle</p>
                      <h4 className="text-3xl font-black text-blue-600 mt-2">{subscribers.length} Members</h4>
                    </div>

                  </div>

                  {/* Reservations Queue Summary preview */}
                  <div className="bg-white rounded-3xl p-8 border border-[#222222]/10 shadow-sm">
                    <h4 className="font-sans font-black text-[#222222] text-lg pb-3 border-b border-[#ECECEC] mb-4">
                      Reservations Queue Summary
                    </h4>
                    {reservations.length > 0 ? (
                      <p className="text-xs font-bold text-[#3E8E41]">You have {reservations.length} table bookings waiting in the "Reservations" tab. Click the tab on the left to confirm or manage them!</p>
                    ) : (
                      <p className="text-xs text-[#222222]/50 font-medium">No pending table booking requests at this moment.</p>
                    )}
                  </div>

                  {/* System Summary Quick Info */}
                  <div className="p-6 rounded-3xl bg-[#ECECEC]/50 border border-[#8E1E2D]/5 text-xs text-[#222222]/80 space-y-2 leading-relaxed">
                    <p className="font-bold text-[#8E1E2D] flex items-center gap-1">
                      <Info className="h-4 w-4" />
                      Operator Quick Notes:
                    </p>
                    <p>This CMS functions directly inside your browser cache synced securely via <span className="font-bold text-[#8E1E2D]">LocalStorage</span>. This ensures immediate loading, zero latency for your customers, and maintains perfect layout fidelity. To backup your menu edits or restore previously created versions, navigate to the <span className="font-bold text-[#8E1E2D]">System Backup</span> tab below to download or upload database JSON arrays easily.</p>
                  </div>
                </div>
              )}

              {/* TAB 2: TABLE RESERVATIONS */}
              {activeTab === "reservations" && (
                <div className="space-y-6" id="reservations-dashboard">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-xs font-bold tracking-wider text-[#222222]/50 uppercase">Active Table Bookings List</p>
                  </div>

                  {reservations.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {reservations.map((res: any) => (
                        <div key={res.id} className="bg-white rounded-3xl p-6 border border-[#222222]/10 shadow-sm space-y-4 text-left">
                          <div className="flex justify-between items-start border-b border-[#ECECEC] pb-3">
                            <div>
                              <span className="text-xs font-bold text-[#8E1E2D] font-display">{res.id}</span>
                              <h5 className="font-sans font-black text-sm text-[#222222] mt-0.5">{res.name}</h5>
                              <p className="text-[10px] text-[#222222]/60 font-bold">{res.phone} • {res.email}</p>
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${
                              res.status === "confirmed" ? "bg-[#3E8E41]/10 text-[#3E8E41]" :
                              res.status === "cancelled" ? "bg-red-50 text-red-600" :
                              "bg-[#8E1E2D]/10 text-[#8E1E2D]"
                            }`}>
                              {res.status}
                            </span>
                          </div>

                          {/* Reservation Specifications */}
                          <div className="text-xs font-semibold space-y-2 text-[#222222]/80">
                            <div className="flex justify-between">
                              <span className="text-[#222222]/50">Date:</span>
                              <span className="font-bold text-[#222222]">{res.date}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#222222]/50">Preferred Time:</span>
                              <span className="font-bold text-[#222222]">{res.time}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#222222]/50">Number of Guests:</span>
                              <span className="font-bold text-[#8E1E2D]">{res.guestsCount} {res.guestsCount === 1 ? "Person" : "People"}</span>
                            </div>
                          </div>

                          {/* Details */}
                          {res.specialRequests && (
                            <div className="p-3 rounded-xl bg-[#ECECEC]/30 text-[11px] text-[#222222]/70 leading-normal font-medium">
                              <p className="font-bold text-black mb-1">Special Requests:</p>
                              <p className="italic">"{res.specialRequests}"</p>
                            </div>
                          )}

                          {/* Status buttons */}
                          <div className="flex gap-2 pt-2 justify-end border-t border-[#ECECEC]/50">
                            {res.status === "pending" && (
                              <button
                                onClick={() => onUpdateReservationStatus(res.id, "confirmed")}
                                className="flex items-center gap-1.5 bg-[#3E8E41] text-white px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider cursor-pointer shadow-sm"
                              >
                                Confirm Booking
                              </button>
                            )}
                            {res.status === "confirmed" && (
                              <button
                                onClick={() => onUpdateReservationStatus(res.id, "cancelled")}
                                className="flex items-center gap-1.5 bg-red-600 text-white px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider cursor-pointer"
                              >
                                Cancel Booking
                              </button>
                            )}
                            {res.status === "cancelled" && (
                              <button
                                onClick={() => onUpdateReservationStatus(res.id, "confirmed")}
                                className="flex items-center gap-1.5 bg-[#3E8E41]/10 text-[#3E8E41] px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider cursor-pointer"
                              >
                                Re-confirm
                              </button>
                            )}
                            <button
                              onClick={() => onDeleteReservation(res.id)}
                              className="flex items-center gap-1 bg-[#222222]/10 hover:bg-[#8E1E2D]/10 hover:text-[#8E1E2D] text-[#222222]/60 p-2 rounded-xl text-[10px] font-bold cursor-pointer"
                              title="Delete Booking Record"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 bg-white border border-dashed border-[#222222]/10 rounded-3xl">
                      <p className="font-bold text-[#222222]/60">No table bookings found.</p>
                      <p className="text-xs text-[#222222]/40 mt-1">Incoming reservation requests will display here instantly for confirmation.</p>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: MENU CRUD EDITOR */}
              {activeTab === "menu" && (
                <div className="space-y-6" id="menu-crud-dashboard">
                  <div className="flex justify-between items-center mb-6">
                    <p className="text-xs font-bold tracking-wider text-[#222222]/50 uppercase">Active Menu Database</p>
                    {!isAddingItem && !editingItem && (
                      <button
                        onClick={handleStartAddItem}
                        className="flex items-center gap-1.5 bg-[#3E8E41] text-white font-bold py-2.5 px-5 rounded-xl text-xs uppercase tracking-wider cursor-pointer shadow-sm"
                      >
                        <Plus className="h-4 w-4" />
                        Create Menu Item
                      </button>
                    )}
                  </div>

                  {/* Item form if editing or adding */}
                  {isAddingItem || editingItem ? (
                    <form onSubmit={isAddingItem ? handleSaveNewItem : handleSaveItemEdit} className="bg-white rounded-3xl p-8 border border-[#222222]/10 shadow-sm space-y-6">
                      <h4 className="font-sans font-black text-[#222222] text-lg border-b border-[#ECECEC] pb-2">
                        {isAddingItem ? "Create New Culinary Product" : `Edit Product: ${editingItem?.name}`}
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-[#222222]/60">Product Name *</label>
                          <input 
                            type="text" 
                            required
                            placeholder="Classic Chicken Biryani" 
                            value={itemForm.name || ""}
                            onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
                            className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                          />
                        </div>

                        {/* Price */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-[#222222]/60">Price ($ USD/AUD) *</label>
                          <input 
                            type="number" 
                            step="0.01"
                            required
                            placeholder="22.90" 
                            value={itemForm.price || ""}
                            onChange={(e) => setItemForm({ ...itemForm, price: parseFloat(e.target.value) })}
                            className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                          />
                        </div>

                        {/* Category */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-[#222222]/60">Category Section</label>
                          <select 
                            value={itemForm.category || "curries"}
                            onChange={(e) => setItemForm({ ...itemForm, category: e.target.value })}
                            className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                          >
                            {config.categories.map(cat => (
                              <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                          </select>
                        </div>

                        {/* Spicy Level */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-[#222222]/60">Spicy Index (0-3)</label>
                          <select 
                            value={itemForm.spicyLevel || 0}
                            onChange={(e) => setItemForm({ ...itemForm, spicyLevel: parseInt(e.target.value) as any })}
                            className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                          >
                            <option value={0}>0 - Not Spicy</option>
                            <option value={1}>1 - Mild Heat</option>
                            <option value={2}>2 - Medium Heat</option>
                            <option value={3}>3 - Extreme Red Heat</option>
                          </select>
                        </div>

                        {/* Image URL */}
                        <div className="flex flex-col gap-1.5 md:col-span-2">
                          <label className="text-xs font-bold text-[#222222]/60">Image Asset URL (Unsplash or Local Media Path)</label>
                          <input 
                            type="text" 
                            placeholder="https://images.unsplash.com/photo..." 
                            value={itemForm.image || ""}
                            onChange={(e) => setItemForm({ ...itemForm, image: e.target.value })}
                            className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                          />
                        </div>

                        {/* Description */}
                        <div className="flex flex-col gap-1.5 md:col-span-2">
                          <label className="text-xs font-bold text-[#222222]/60">Product Description *</label>
                          <textarea 
                            required
                            rows={3}
                            placeholder="Detail ingredients, cooking methodologies, or aromatic features of the dish..." 
                            value={itemForm.description || ""}
                            onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
                            className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] text-[#222222]"
                          />
                        </div>

                        {/* Featured state */}
                        <div className="flex items-center gap-3">
                          <input 
                            type="checkbox" 
                            id="isFeatured"
                            checked={itemForm.isFeatured || false}
                            onChange={(e) => setItemForm({ ...itemForm, isFeatured: e.target.checked })}
                            className="h-4.5 w-4.5 accent-[#8E1E2D]"
                          />
                          <label htmlFor="isFeatured" className="text-xs font-bold text-[#222222] select-none cursor-pointer">
                            Promote as "Chef Recommendation" Signature (Featured Dishes block)
                          </label>
                        </div>
                      </div>

                      <div className="flex gap-3 justify-end border-t border-[#ECECEC] pt-5">
                        <button
                          type="button"
                          onClick={() => { setIsAddingItem(false); setEditingItem(null); }}
                          className="px-6 py-3 border border-[#222222]/20 text-[#222222] font-bold rounded-xl text-xs uppercase tracking-widest cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-6 py-3 bg-[#3E8E41] text-white font-bold rounded-xl text-xs uppercase tracking-widest cursor-pointer shadow-sm"
                        >
                          Save Changes
                        </button>
                      </div>
                    </form>
                  ) : (
                    /* Searchable Menu Products list */
                    <div className="bg-white rounded-3xl overflow-hidden border border-[#222222]/10 shadow-sm">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs md:text-sm text-[#222222]">
                          <thead className="bg-[#8E1E2D] text-[#F7F4EE] font-sans font-bold text-xs uppercase tracking-wider">
                            <tr>
                              <th className="py-4 px-6">Image</th>
                              <th className="py-4 px-6">Dish Name</th>
                              <th className="py-4 px-6">Category</th>
                              <th className="py-4 px-6 text-right">Price</th>
                              <th className="py-4 px-6 text-center">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#ECECEC] font-medium">
                            {config.menuItems.map(item => (
                              <tr key={item.id} className="hover:bg-gray-50">
                                <td className="py-3 px-6">
                                  <img 
                                    src={item.image} 
                                    alt={item.name} 
                                    className="h-10 w-10 rounded-lg object-cover"
                                  />
                                </td>
                                <td className="py-3 px-6">
                                  <p className="font-extrabold text-[#222222]">{item.name}</p>
                                  {item.isFeatured && <span className="text-[8px] font-black tracking-widest uppercase bg-[#D4A017] text-[#222222] px-2 py-0.5 rounded">Featured</span>}
                                </td>
                                <td className="py-3 px-6 text-xs text-[#222222]/60 uppercase font-bold">
                                  {item.category}
                                </td>
                                <td className="py-3 px-6 text-right font-black text-[#8E1E2D]">
                                  ${item.price.toFixed(2)}
                                </td>
                                <td className="py-3 px-6 text-center">
                                  <div className="flex gap-2 justify-center">
                                    <button
                                      onClick={() => handleStartEditItem(item)}
                                      className="p-1.5 rounded-lg bg-gray-100 hover:bg-[#8E1E2D]/10 hover:text-[#8E1E2D] text-[#222222]/60 cursor-pointer"
                                      title="Edit Product"
                                    >
                                      <Edit2 className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteItem(item.id)}
                                      className="p-1.5 rounded-lg bg-gray-100 hover:bg-[#8E1E2D]/10 hover:text-[#8E1E2D] text-[#222222]/60 cursor-pointer"
                                      title="Delete Product"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: PROFILE INFO EDIT */}
              {activeTab === "profile" && (
                <form onSubmit={handleSaveProfile} className="bg-white rounded-3xl p-8 border border-[#222222]/10 shadow-sm space-y-6" id="profile-dashboard">
                  <h4 className="font-sans font-black text-[#222222] text-lg border-b border-[#ECECEC] pb-2">
                    Restaurant Identity Profile Settings
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#222222]/60">Restaurant Display Name</label>
                      <input 
                        type="text" 
                        required
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D]"
                      />
                    </div>

                    {/* Est */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#222222]/60">Year Established</label>
                      <input 
                        type="text" 
                        required
                        value={profileForm.established}
                        onChange={(e) => setProfileForm({ ...profileForm, established: e.target.value })}
                        className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#8E1E2D]"
                      />
                    </div>

                    {/* Cuisine details */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#222222]/60">Cuisine Tags</label>
                      <input 
                        type="text" 
                        required
                        value={profileForm.cuisine}
                        onChange={(e) => setProfileForm({ ...profileForm, cuisine: e.target.value })}
                        className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm"
                      />
                    </div>

                    {/* Halal details */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#222222]/60">Food Certifications</label>
                      <input 
                        type="text" 
                        required
                        value={profileForm.foodType}
                        onChange={(e) => setProfileForm({ ...profileForm, foodType: e.target.value })}
                        className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm"
                      />
                    </div>

                    {/* Address */}
                    <div className="flex flex-col gap-1.5 md:col-span-2">
                      <label className="text-xs font-bold text-[#222222]/60">Physical Location Address</label>
                      <input 
                        type="text" 
                        required
                        value={profileForm.address}
                        onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                        className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm"
                      />
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#222222]/60">Phone Contact Number</label>
                      <input 
                        type="text" 
                        required
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                        className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#222222]/60">Email Correspondence</label>
                      <input 
                        type="email" 
                        required
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm"
                      />
                    </div>

                    {/* Parking info */}
                    <div className="flex flex-col gap-1.5 md:col-span-2">
                      <label className="text-xs font-bold text-[#222222]/60">Parking Policy Summary</label>
                      <input 
                        type="text" 
                        required
                        value={profileForm.parkingInfo}
                        onChange={(e) => setProfileForm({ ...profileForm, parkingInfo: e.target.value })}
                        className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm"
                      />
                    </div>

                    {/* Delivery radius */}
                    <div className="flex flex-col gap-1.5 md:col-span-2">
                      <label className="text-xs font-bold text-[#222222]/60">Delivery Services Radius</label>
                      <input 
                        type="text" 
                        required
                        value={profileForm.deliveryRadius}
                        onChange={(e) => setProfileForm({ ...profileForm, deliveryRadius: e.target.value })}
                        className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm"
                      />
                    </div>

                    {/* Maps embedded URL */}
                    <div className="flex flex-col gap-1.5 md:col-span-2">
                      <label className="text-xs font-bold text-[#222222]/60">Google Maps IFrame Src Link</label>
                      <textarea 
                        required
                        rows={2}
                        value={profileForm.googleMapsEmbedUrl}
                        onChange={(e) => setProfileForm({ ...profileForm, googleMapsEmbedUrl: e.target.value })}
                        className="w-full bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-3 text-sm text-[#222222]"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-[#ECECEC]">
                    <button
                      type="submit"
                      className="bg-[#8E1E2D] text-[#F7F4EE] border-b-2 border-[#D4A017] px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest shadow-md cursor-pointer flex items-center gap-1.5"
                    >
                      <Save className="h-4 w-4 text-[#D4A017]" />
                      Update profile
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 5: OPERATING HOURS EDITOR */}
              {activeTab === "hours" && (
                <div className="bg-white rounded-3xl p-8 border border-[#222222]/10 shadow-sm space-y-6" id="hours-dashboard">
                  <h4 className="font-sans font-black text-[#222222] text-lg border-b border-[#ECECEC] pb-2">
                    Operating Schedule Settings
                  </h4>

                  <div className="space-y-4">
                    {hoursForm.map((item, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ECECEC]/40 pb-3">
                        <span className="font-bold text-[#222222] text-sm w-28 shrink-0">{item.day}</span>
                        
                        <div className="flex items-center gap-4 flex-grow">
                          <input 
                            type="text" 
                            disabled={item.isClosed}
                            value={item.hours}
                            onChange={(e) => {
                              const updated = [...hoursForm];
                              updated[idx].hours = e.target.value;
                              setHoursForm(updated);
                            }}
                            className={`flex-grow bg-[#F7F4EE]/50 border border-[#222222]/10 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#8E1E2D] ${
                              item.isClosed ? 'opacity-40 cursor-not-allowed' : ''
                            }`}
                          />

                          <div className="flex items-center gap-1.5 shrink-0 select-none">
                            <input 
                              type="checkbox" 
                              id={`hoursClosed-${idx}`}
                              checked={item.isClosed}
                              onChange={(e) => {
                                const updated = [...hoursForm];
                                updated[idx].isClosed = e.target.checked;
                                setHoursForm(updated);
                              }}
                              className="h-4.5 w-4.5 accent-[#8E1E2D] cursor-pointer"
                            />
                            <label htmlFor={`hoursClosed-${idx}`} className="text-xs font-bold text-[#222222] cursor-pointer">Closed</label>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end pt-4 border-t border-[#ECECEC]">
                    <button
                      onClick={handleSaveHours}
                      className="bg-[#8E1E2D] text-[#F7F4EE] border-b-2 border-[#D4A017] px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest shadow-md cursor-pointer flex items-center gap-1.5"
                    >
                      <Save className="h-4 w-4 text-[#D4A017]" />
                      Save Hours
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 6: REVIEWS MODERATION */}
              {activeTab === "reviews" && (
                <div className="space-y-6" id="reviews-dashboard">
                  <p className="text-xs font-bold tracking-wider text-[#222222]/50 uppercase">Customer Testimonials Moderation</p>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {config.testimonials.map((review) => (
                      <div key={review.id} className="bg-white rounded-3xl p-6 border border-[#222222]/10 shadow-sm flex flex-col md:flex-row justify-between gap-4 items-start md:items-center">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <h5 className="font-sans font-black text-sm text-[#222222]">{review.author}</h5>
                            <span className="text-[9px] font-black uppercase text-gray-400">({review.date})</span>
                          </div>
                          <div className="flex mb-2">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className={`h-3.5 w-3.5 ${i < review.rating ? 'fill-[#D4A017] text-[#D4A017]' : 'text-gray-300'}`} />
                            ))}
                          </div>
                          <p className="text-xs text-[#222222]/75 italic leading-relaxed">"{review.text}"</p>
                        </div>

                        <button
                          onClick={() => handleDeleteTestimonial(review.id)}
                          className="flex items-center gap-1.5 bg-[#8E1E2D]/10 hover:bg-[#8E1E2D] hover:text-[#F7F4EE] text-[#8E1E2D] py-2 px-3.5 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer shrink-0"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete Card
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 7: INQUIRIES VIEW */}
              {activeTab === "inquiries" && (
                <div className="space-y-6" id="inquiries-dashboard">
                  <p className="text-xs font-bold tracking-wider text-[#222222]/50 uppercase font-bold">Client Contact Messages</p>

                  {inquiries.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                      {inquiries.map((inq: any) => (
                        <div key={inq.id} className="bg-white rounded-3xl p-6 border border-[#222222]/10 shadow-sm space-y-3">
                          <div className="flex justify-between items-start border-b border-[#ECECEC] pb-2 text-xs text-[#222222]/50">
                            <div>
                              <h5 className="font-sans font-black text-sm text-[#222222]">{inq.name}</h5>
                              <p className="text-[10px] text-[#222222]/60 font-bold mt-0.5">{inq.email} • {inq.phone || "No phone"}</p>
                            </div>
                            <span className="font-extrabold uppercase bg-gray-100 text-[#222222]/60 px-2.5 py-0.5 rounded-full text-[9px]">
                              {inq.subject}
                            </span>
                          </div>
                          <p className="text-xs md:text-sm text-[#222222]/80 leading-relaxed font-semibold">"{inq.message}"</p>
                          <p className="text-[9px] text-[#222222]/40 text-right font-bold">{new Date(inq.createdAt).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 bg-white border border-dashed border-[#222222]/10 rounded-3xl">
                      <p className="font-bold text-[#222222]/60">Inquiry mailbag is clean and empty.</p>
                      <p className="text-xs text-[#222222]/40 mt-1">Guest inquiries sent through the Location Contact form will display here instantly.</p>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 8: SUBSCRIBERS */}
              {activeTab === "subscribers" && (
                <div className="space-y-6" id="subscribers-dashboard">
                  <p className="text-xs font-bold tracking-wider text-[#222222]/50 uppercase">Subscribed Email Circle</p>

                  {subscribers.length > 0 ? (
                    <div className="bg-white rounded-3xl border border-[#222222]/10 overflow-hidden shadow-sm max-w-xl">
                      <div className="divide-y divide-[#ECECEC] font-medium text-xs md:text-sm">
                        {subscribers.map((sub: any) => (
                          <div key={sub.id} className="p-4 flex justify-between items-center hover:bg-gray-50">
                            <div>
                              <p className="font-extrabold text-[#222222]">{sub.email}</p>
                              <p className="text-[9px] text-[#222222]/45 font-bold mt-0.5">Registered: {new Date(sub.subscribedAt).toLocaleString()}</p>
                            </div>
                            <span className="text-[9px] font-black uppercase text-[#3E8E41] bg-[#3E8E41]/10 px-2.5 py-0.5 rounded-full">VIP Circle</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-16 bg-white border border-dashed border-[#222222]/10 rounded-3xl">
                      <p className="font-bold text-[#222222]/60">Subscriber index is empty.</p>
                      <p className="text-xs text-[#222222]/40 mt-1">Users joining via the footer signup box will register into this dynamic listing.</p>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 9: SYSTEM BACKUP & RESET */}
              {activeTab === "system" && (
                <div className="space-y-8" id="systems-dashboard">
                  
                  {/* Backup / Export */}
                  <div className="bg-white rounded-3xl p-8 border border-[#222222]/10 shadow-sm space-y-4">
                    <h4 className="font-sans font-black text-[#222222] text-base md:text-lg flex items-center gap-2">
                      <Download className="h-5 w-5 text-[#8E1E2D]" />
                      Backup Website Database
                    </h4>
                    <p className="text-xs text-[#222222]/70 leading-relaxed font-semibold">
                      This will export the entire customized restaurant catalog, operational profile, operating hours, and localized ratings as a single portable `.json` backup file. You can download and save this on your computer.
                    </p>
                    <button
                      onClick={handleExportBackup}
                      className="bg-[#8E1E2D] hover:bg-[#8E1E2D]/95 text-[#F7F4EE] border-b-2 border-[#D4A017] px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest shadow-md cursor-pointer flex items-center gap-2 transition-colors"
                    >
                      <Download className="h-4 w-4" />
                      Download JSON Backup
                    </button>
                  </div>

                  {/* Import / Restore */}
                  <div className="bg-white rounded-3xl p-8 border border-[#222222]/10 shadow-sm space-y-4">
                    <h4 className="font-sans font-black text-[#222222] text-base md:text-lg flex items-center gap-2">
                      <Upload className="h-5 w-5 text-[#D4A017]" />
                      Restore Website Backup
                    </h4>
                    <p className="text-xs text-[#222222]/70 leading-relaxed font-semibold">
                      Overwrite the current active settings by uploading a previously downloaded `.json` configuration file. Warning: This action will replace your active website state instantly.
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <input 
                        type="file" 
                        accept=".json"
                        id="backup-upload-input"
                        onChange={handleImportBackup}
                        className="hidden"
                      />
                      <label 
                        htmlFor="backup-upload-input"
                        className="bg-[#222222] hover:bg-[#ECECEC] hover:text-[#222222] border border-[#222222]/10 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-widest cursor-pointer shadow-sm flex items-center gap-2"
                      >
                        <Upload className="h-4 w-4" />
                        Select Backup File
                      </label>
                    </div>
                  </div>

                  {/* Destructive Factory reset */}
                  <div className="bg-red-50 rounded-3xl p-8 border border-red-200 shadow-sm space-y-4">
                    <h4 className="font-sans font-black text-[#8E1E2D] text-base md:text-lg flex items-center gap-2">
                      <RefreshCw className="h-5 w-5 text-[#8E1E2D]" />
                      Factory Settings Reset
                    </h4>
                    <p className="text-xs text-[#222222]/70 leading-relaxed font-semibold">
                      Delete all modified descriptions, custom uploaded food images, checkout logs, and restore the default 2005 Bangladeshi wedding feast template configuration. This action cannot be undone.
                    </p>
                    <button
                      onClick={handleFactoryReset}
                      className="bg-[#8E1E2D] hover:bg-red-800 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer shadow-md transition-colors"
                    >
                      Reset System to Defaults
                    </button>
                  </div>

                </div>
              )}

            </div>
          </div>

        </div>
      )}

    </div>
  );
};
