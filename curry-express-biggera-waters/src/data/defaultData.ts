/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WebsiteConfig } from '../types';

export const defaultWebsiteConfig: WebsiteConfig = {
  info: {
    name: "Curry Express Biggera Waters",
    established: "2005",
    cuisine: "Authentic Bangladeshi, Indian & Pakistani Cuisine",
    foodType: "100% Halal & Zabihah Certified",
    address: "14-620 Oxley Drive, Biggera Waters, Gold Coast, Queensland 4216, Australia",
    phone: "+61 7 5563 9907",
    email: "curryexpress17@gmail.com",
    facebook: "https://www.facebook.com/curryexpress.biggerawaters",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3525.0478051794274!2d153.39343587661555!3d-27.931114236053335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b910fc37dbda21f%3A0xc6cb1c751283d58!2sCurry%20Express%20Biggera%20Waters!5e0!3m2!1sen!2sau!4v1700000000000!5m2!1sen!2sau",
    deliveryRadius: "Up to 8km surrounding Biggera Waters (Runaway Bay, Labrador, Southport, Coombabah, Paradise Point)",
    parkingInfo: "Ample free on-site plaza parking available directly in front of the restaurant"
  },
  categories: [
    { id: "starters", name: "Starters & Street Food" },
    { id: "biryani", name: "Royal Biryani Specialties" },
    { id: "curries", name: "Signature Curries" },
    { id: "bbq", name: "Clay Oven Tandoor BBQ" },
    { id: "vegetarian", name: "Vegetarian Delights" },
    { id: "naan", name: "Tandoori Breads & Naan" },
    { id: "desserts", name: "Traditional Desserts" },
    { id: "drinks", name: "Authentic Drinks" }
  ],
  menuItems: [
    {
      id: "m1",
      name: "Samosa Chaat",
      description: "Two crispy pastry pyramids stuffed with spiced potatoes and peas, crushed and topped with warm chickpeas, sweet yogurt, tamarind and mint chutneys.",
      price: 12.90,
      category: "starters",
      image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 1,
      dietary: ["Halal", "Vegetarian"]
    },
    {
      id: "m2",
      name: "Onion Bhaji",
      description: "Crispy, golden-brown sliced onion fritters bound with chickpea flour (besan) and spiced with toasted cumin and ajwain seeds. Served with sweet tamarind dip.",
      price: 8.90,
      category: "starters",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 1,
      dietary: ["Halal", "Vegetarian", "Vegan", "Gluten Free"]
    },
    {
      id: "m3",
      name: "Chicken Tikka Starter",
      description: "Boneless chicken thigh cubes marinated overnight in home-ground tandoori spices, ginger-garlic paste, mustard oil, and thick Greek yogurt. Skewered and clay-baked.",
      price: 14.90,
      category: "starters",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 2,
      dietary: ["Halal", "Gluten Free"]
    },
    {
      id: "m4",
      name: "Royal Kacchi Biryani",
      description: "The crown jewel of Bangladeshi cuisine. Fragrant, slender Kalizira and Basmati rice layered with melt-in-the-mouth slow-cooked baby goat (mutton), a whole golden ghee-roasted potato, and premium saffron, cooked in a sealed pot (dum style). Truly majestic.",
      price: 24.90,
      category: "biryani",
      image: "/src/assets/images/kacchi_biryani_1782492135637.jpg",
      isFeatured: true,
      spicyLevel: 2,
      dietary: ["Halal", "Gluten Free"]
    },
    {
      id: "m5",
      name: "Dhakaiya Chicken Biryani",
      description: "Classic old-Dhaka style chicken biryani cooked with marinated chicken, short-grain aromatic chinigura rice, ghee, dried plums (alubukhara), and warm mace-nutmeg spices.",
      price: 21.90,
      category: "biryani",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 2,
      dietary: ["Halal", "Gluten Free"]
    },
    {
      id: "m6",
      name: "Slow-Cooked Beef Bhuna",
      description: "A legendary Bangladeshi recipe. Beef brisket chunks slow-roasted with caramelized onions, mustard oil, and a concentrated house spice paste until the sauce clings thickly to the tender meat. Rich, deep, and savory.",
      price: 22.90,
      category: "curries",
      image: "/src/assets/images/beef_bhuna_1782492155574.jpg",
      isFeatured: true,
      spicyLevel: 3,
      dietary: ["Halal", "Dairy Free", "Gluten Free"]
    },
    {
      id: "m7",
      name: "Traditional Wedding Chicken Roast",
      description: "Biye Barir Chicken Roast. Whole chicken leg quarter lightly fried in ghee and braised in a velvety, sweet-and-savory caramelized onion, cashew paste, yogurt, and kewra water gravy.",
      price: 21.90,
      category: "curries",
      image: "/src/assets/images/chicken_roast_1782492179530.jpg",
      isFeatured: true,
      spicyLevel: 1,
      dietary: ["Halal", "Gluten Free"]
    },
    {
      id: "m8",
      name: "Coastal Prawn Malai Curry",
      description: "A delicate Bengali heritage dish. Plump local king prawns simmered in a silky, rich reduction of sweet coconut milk, grated coconut, ginger juice, and tempered whole green cardamoms.",
      price: 24.90,
      category: "curries",
      image: "/src/assets/images/prawn_malai_curry_1782492200248.jpg",
      isFeatured: true,
      spicyLevel: 1,
      dietary: ["Halal", "Gluten Free", "Dairy Free"]
    },
    {
      id: "m9",
      name: "Tandoori Butter Chicken",
      description: "The universal favorite. Strips of clay-oven tandoori chicken cooked in a rich, satin-smooth tomato gravy infused with cashews, heavy cream, and toasted dried fenugreek leaves (kasuri methi).",
      price: 21.90,
      category: "curries",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
      isFeatured: true,
      spicyLevel: 1,
      dietary: ["Halal", "Gluten Free"]
    },
    {
      id: "m10",
      name: "Lamb Rogan Josh",
      description: "An authentic aromatic Kashmiri dish. Tender diced lamb slow-cooked in a vibrant red gravy flavored with Kashmiri chilies, fennel powder, ginger, and a dash of genuine ratan jot root.",
      price: 22.90,
      category: "curries",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 2,
      dietary: ["Halal", "Gluten Free"]
    },
    {
      id: "m11",
      name: "Traditional Tandoori Chicken",
      description: "Half chicken bone-in marinated with crushed ginger, garlic, red chili powder, lime juice, and handpicked tandoori spices. Blistered in the clay oven to render a smoky, juicy finish.",
      price: 19.90,
      category: "bbq",
      image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 2,
      dietary: ["Halal", "Gluten Free"]
    },
    {
      id: "m12",
      name: "Paneer Tikka Shaslik",
      description: "Chunky blocks of home-made cottage cheese (paneer), bell peppers, onions, and tomatoes dusted with chat masala, basted with ghee, and charred in the tandoor.",
      price: 19.90,
      category: "bbq",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 1,
      dietary: ["Halal", "Vegetarian", "Gluten Free"]
    },
    {
      id: "m13",
      name: "Paneer Butter Masala",
      description: "Cubes of house-made fresh paneer simmered in an indulgent tomato-cream sauce with butter, garlic, and fresh ground spices.",
      price: 18.90,
      category: "vegetarian",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 1,
      dietary: ["Halal", "Vegetarian", "Gluten Free"]
    },
    {
      id: "m14",
      name: "Aloo Gobi Matar",
      description: "A dry country-style home curry of fresh potato wedges (aloo), tender cauliflower florets (gobi), and sweet green peas (matar) tempered with cumin, turmeric, and ginger juliennes.",
      price: 17.90,
      category: "vegetarian",
      image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 1,
      dietary: ["Halal", "Vegetarian", "Vegan", "Gluten Free", "Dairy Free"]
    },
    {
      id: "m15",
      name: "Garlic Naan Bread",
      description: "Freshly slapped leavened wheat bread baked on the hot clay walls of the tandoor oven, generously brushed with melted ghee and loaded with crushed roasted garlic.",
      price: 5.50,
      category: "naan",
      image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 0,
      dietary: ["Halal", "Vegetarian"]
    },
    {
      id: "m16",
      name: "Cheese & Garlic Naan",
      description: "Stuffed tandoori naan filled with a high-melt mozzarella and cheddar blend, baked till blistering, then brushed with garlic butter. Outrageously delicious.",
      price: 6.90,
      category: "naan",
      image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 0,
      dietary: ["Halal", "Vegetarian"]
    },
    {
      id: "m17",
      name: "Royal Rasmalai",
      description: "Delicate poached cottage cheese patties soaked in a chilled, luxurious sweet milk syrup reduction (rabri), flavored with green cardamoms, pure saffron threads, and pistachios.",
      price: 8.90,
      category: "desserts",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 0,
      dietary: ["Halal", "Vegetarian", "Gluten Free"]
    },
    {
      id: "m18",
      name: "Mango Lassi",
      description: "A traditional thick, creamy cold beverage prepared by blending sweet Alphonso mango pulp, fresh yogurt, full cream milk, a drop of rosewater, and a dusting of green cardamom.",
      price: 6.50,
      category: "drinks",
      image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 0,
      dietary: ["Halal", "Vegetarian", "Gluten Free"]
    },
    {
      id: "m19",
      name: "Authentic Dhakaiya Borhani",
      description: "A legendary spiced yogurt drink from Old Dhaka. Chilled sour yogurt whipped with fresh mint leaves, roasted cumin, black salt, white pepper, mustard seed powder, and green chili. Highly digestive and incredibly refreshing.",
      price: 7.50,
      category: "drinks",
      image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
      isFeatured: false,
      spicyLevel: 1,
      dietary: ["Halal", "Vegetarian", "Gluten Free"]
    }
  ],
  specialOffers: [
    {
      id: "o1",
      title: "Royal Mid-Week Feast",
      description: "Enjoy 1x Curry of your choice, 1x Garlic Naan, 1x Basmati Rice, and 1x Mango Lassi for a special bundled price. Available Tue - Thu only.",
      discountText: "Save 20% - Only $34.90",
      code: "MIDWEEKFEAST",
      isActive: true
    },
    {
      id: "o2",
      title: "First Order Gift",
      description: "Order online directly through our system for pickup and receive 10% off your entire cart. Thank you for supporting local business!",
      discountText: "10% OFF",
      code: "WELCOME10",
      isActive: true
    }
  ],
  testimonials: [
    {
      id: "t1",
      author: "Sarah Jenkins",
      rating: 5,
      text: "Curry Express is the best Indian/Bangladeshi restaurant on the Gold Coast! Their Kacchi Biryani is absolute perfection—it takes me right back to Old Dhaka. Highly recommend! The meat is so tender and flavorful, and the potatoes are incredibly cooked.",
      date: "2026-05-14",
      source: "Google Review"
    },
    {
      id: "t2",
      author: "Michael Peterson",
      rating: 5,
      text: "We have been regulars here for years. The slow-cooked Beef Bhuna has an incredibly rich taste and is unlike any curry you'll find elsewhere. The service is friendly, family-oriented, and authentic. Gold Coast's best kept culinary secret!",
      date: "2026-06-02",
      source: "Google Review"
    },
    {
      id: "t3",
      author: "Amina Rahman",
      rating: 5,
      text: "We ordered catering from Curry Express for a family event, and the Chicken Roast and Beef Kala Bhuna were the talk of the evening. Authentic Halal, perfectly spiced, and amazing quantity. Five-star standard!",
      date: "2026-06-18",
      source: "Google Review"
    },
    {
      id: "t4",
      author: "David L.",
      rating: 5,
      text: "The cheese and garlic naan is amazing, and the Prawn Malai Curry is so velvety and sweet but has a gorgeous mild spiced finish. Ample parking right outside makes pickup super easy.",
      date: "2026-06-25",
      source: "Google Review"
    }
  ],
  gallery: [
    {
      id: "g1",
      url: "/src/assets/images/kacchi_biryani_1782492135637.jpg",
      title: "Royal Kacchi Biryani served in a traditional style",
      category: "food"
    },
    {
      id: "g2",
      url: "/src/assets/images/beef_bhuna_1782492155574.jpg",
      title: "Slow-roasted tender Beef Bhuna with rich caramelized gravy",
      category: "food"
    },
    {
      id: "g3",
      url: "/src/assets/images/chicken_roast_1782492179530.jpg",
      title: "Traditional Biye Bari Bangladeshi Chicken Roast",
      category: "food"
    },
    {
      id: "g4",
      url: "/src/assets/images/prawn_malai_curry_1782492200248.jpg",
      title: "Plump coastal king prawns in sweet-spicy coconut milk curry",
      category: "food"
    },
    {
      id: "g5",
      url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      title: "Warm, cozy dining atmosphere with traditional lanterns",
      category: "interior"
    },
    {
      id: "g6",
      url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80",
      title: "Our welcoming dining room setup at Biggera Waters",
      category: "interior"
    }
  ],
  faqs: [
    {
      id: "f1",
      question: "Is your food 100% Halal?",
      answer: "Yes, absolutely. All meat and poultry served at Curry Express Biggera Waters are strictly 100% Halal and Zabihah certified. We serve no pork or alcohol products whatsoever."
    },
    {
      id: "f2",
      question: "Can I adjust the spice levels of my curry?",
      answer: "Yes! Most of our curries are made to order. You can choose your preferred spice level: Mild, Medium, Hot, or Extra Hot. Our traditional Bangladeshi dishes like Kala Bhuna and Beef Bhuna are standard Medium-to-Hot to preserve their original regional flavor profiles."
    },
    {
      id: "f3",
      question: "Do you offer delivery in the Gold Coast area?",
      answer: "Yes, we offer reliable delivery within an 8km radius of Biggera Waters, including Labrador, Runaway Bay, Southport, Coombabah, and Paradise Point. You can place delivery orders through our direct online system, UberEats, or Menulog."
    },
    {
      id: "f4",
      question: "Are there gluten-free and vegan options?",
      answer: "Yes, we have many gluten-free curries (most of our gravy bases are naturally gluten-free as they are thickened with pureed onion, tomatoes, and ground spices). We also offer various vegan and vegetarian specialties such as Aloo Gobi Matar, Chana Masala, and Mixed Vegetable curry. Please notify our staff of any severe allergies."
    },
    {
      id: "f5",
      question: "Do we need to reserve a table in advance?",
      answer: "Walk-ins are always welcome! However, for Friday and Saturday evenings or for larger groups (6+ people), we highly recommend calling us at +61 7 5563 9907 or making a reservation online to guarantee your table."
    }
  ],
  blogs: [
    {
      id: "b1",
      title: "The Art of Dum Biryani: Why Kacchi is the Crown Jewel",
      excerpt: "Uncover the painstaking tradition behind cooking Royal Kacchi Biryani and why it remains the ultimate celebration dish in Bangladeshi culture.",
      content: "Biryani is not just a dish; in South Asia, it is an emotion. But even among biryanis, the 'Kacchi' (which means raw) version stands as a majestic absolute. Unlike regular biryanis where the meat is pre-cooked and layered with parboiled rice, Kacchi Biryani requires layering raw, spiced baby goat meat directly at the bottom of a heavy pot, topped with layers of fragrant, saffron-infused Kalizira or Basmati rice, and a whole ghee-roasted potato. The pot is then completely sealed with flour dough and slow-cooked over wood fire or low gas pressure (Dum cooking). Over hours, the steam from the raw meat and marinades slowly penetrates the potato and rice above, resulting in extraordinarily tender meat, incredibly flavorful rice, and a distinct aroma that pre-cooked biryanis simply cannot match. Here at Curry Express Biggera Waters, we continue this precise 20-year family tradition daily, using pure Australian lamb and imported Bangladeshi saffron.",
      image: "/src/assets/images/kacchi_biryani_1782492135637.jpg",
      date: "2026-06-10",
      author: "Chef Abu Hasan"
    },
    {
      id: "b2",
      title: "Exploring Bangladeshi Cuisine: Beyond Indian Curry",
      excerpt: "Though often grouped together, Bangladeshi cuisine has a distinct culinary identity shaped by fresh herbs, mustard oil, and signature roasting methods.",
      content: "To the uninitiated, Bangladeshi food is often classified under the broad umbrella of Indian food. While they share historical roots, Bangladeshi cuisine is a fascinating, rich tapestry defined by its geographical landscape—dominated by mighty rivers, lush flatlands, and delta coastlines. Key differentiators include the widespread use of genuine cold-pressed mustard oil (Shorishar Tel), which gives traditional dishes like Kala Bhuna and Beef Bhuna their signature punchy heat. Furthermore, Bangladeshi roasting is legendary: our Biye Barir Chicken Roast uses whole chicken quarters lightly fried and slow-braised in a savory yogurt-cashew sauce, completely distinct from Indian Tandoori. Our coastal recipes also rely heavily on coconut milk reduction, as showcased in the creamy Prawn Malai Curry. We take great pride in serving these distinct, authentic regional flavors right here in Queensland since 2005.",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
      date: "2026-05-22",
      author: "Manager Nayem Hasan"
    }
  ],
  hours: [
    { day: "Monday", hours: "4:30 PM - 10:00 PM", isClosed: false },
    { day: "Tuesday", hours: "4:30 PM - 10:00 PM", isClosed: false },
    { day: "Wednesday", hours: "4:30 PM - 10:00 PM", isClosed: false },
    { day: "Thursday", hours: "4:30 PM - 10:00 PM", isClosed: false },
    { day: "Friday", hours: "4:30 PM - 10:30 PM", isClosed: false },
    { day: "Saturday", hours: "4:30 PM - 10:30 PM", isClosed: false },
    { day: "Sunday", hours: "4:30 PM - 10:00 PM", isClosed: false }
  ]
};
