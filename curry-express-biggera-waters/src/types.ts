/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isFeatured: boolean;
  spicyLevel: 0 | 1 | 2 | 3; // 0 = Not spicy, 1 = Mild, 2 = Medium, 3 = Hot
  dietary: ('Halal' | 'Vegetarian' | 'Vegan' | 'Gluten Free' | 'Dairy Free')[];
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  discountText: string;
  code?: string;
  isActive: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  source: string; // e.g. "Google Review"
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'interior' | 'food' | 'behind-the-scenes';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BusinessHour {
  day: string;
  hours: string;
  isClosed: boolean;
}

export interface RestaurantInfo {
  name: string;
  established: string;
  cuisine: string;
  foodType: string;
  address: string;
  phone: string;
  email: string;
  facebook: string;
  googleMapsEmbedUrl: string;
  deliveryRadius: string;
  parkingInfo: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
}

export interface WebsiteConfig {
  info: RestaurantInfo;
  categories: Category[];
  menuItems: MenuItem[];
  specialOffers: SpecialOffer[];
  testimonials: Testimonial[];
  gallery: GalleryItem[];
  faqs: FAQItem[];
  blogs: BlogPost[];
  hours: BusinessHour[];
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guestsCount: number;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

