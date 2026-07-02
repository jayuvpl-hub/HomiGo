/* ===========================================================
   HOMIGO — Mock Data
   In a real app this comes from an API. For the demo it's all
   static so every screen can be wired up without a backend.
=========================================================== */

const IMG = {
  haircut: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=60&auto=format&fit=crop",
  styling: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=60&auto=format&fit=crop",
  spa: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&q=60&auto=format&fit=crop",
  coloring: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&q=60&auto=format&fit=crop",
  smoothening: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&q=60&auto=format&fit=crop",
  manicure: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=60&auto=format&fit=crop",
  pedicure: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&q=60&auto=format&fit=crop",
  nailext: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&q=60&auto=format&fit=crop",
  nailart: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=400&q=60&auto=format&fit=crop",
  gel: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=400&q=60&auto=format&fit=crop",
  facial: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=60&auto=format&fit=crop",
  cleanup: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&q=60&auto=format&fit=crop",
  bleach: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=60&auto=format&fit=crop",
  detan: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&q=60&auto=format&fit=crop",
  wax: "https://images.unsplash.com/photo-1633681926035-ec1ac984418a?w=400&q=60&auto=format&fit=crop",
  threading: "https://images.unsplash.com/photo-1633681926035-ec1ac984418a?w=400&q=60&auto=format&fit=crop",
  laser: "https://images.unsplash.com/photo-1633681926035-ec1ac984418a?w=400&q=60&auto=format&fit=crop",
  bridal: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=60&auto=format&fit=crop",
  makeup: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=60&auto=format&fit=crop",
  cleaning: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=60&auto=format&fit=crop",
  ac: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=60&auto=format&fit=crop",
  pest: "https://images.unsplash.com/photo-1632934494964-a1656b1ca8ec?w=400&q=60&auto=format&fit=crop",
  plumber: "https://images.unsplash.com/photo-1607472829221-83bb5c0e3f38?w=400&q=60&auto=format&fit=crop",
  hero1: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=60&auto=format&fit=crop",
  avatar1: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=60&auto=format&fit=crop",
  avatar2: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=60&auto=format&fit=crop",
  avatar3: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=60&auto=format&fit=crop",
};

const CATEGORIES = [
  { id: "salon", name: "Women's Salon", icon: "💇‍♀️", flagship: true },
  { id: "cleaning", name: "Home Cleaning", icon: "🧹" },
  { id: "ac", name: "AC & Appliance", icon: "❄️" },
  { id: "pest", name: "Pest Control", icon: "🐜" },
  { id: "plumbing", name: "Plumbing", icon: "🔧" },
  { id: "electrical", name: "Electrician", icon: "💡" },
  { id: "painting", name: "Painting", icon: "🎨" },
  { id: "spa", name: "Spa & Massage", icon: "🧖‍♀️" },
];

// Flagship category tree: Women's Salon & Beauty
const SALON_TREE = [
  {
    id: "hair", name: "Hair",
    services: [
      { id: "s-haircut", name: "Haircut & Finish", price: 399, oldPrice: 499, duration: "45 min", rating: 4.8, bookings: "12.4k", img: IMG.haircut, desc: "Precision cut and blow-dry finish tailored to your face shape, by a trained stylist." },
      { id: "s-styling", name: "Hair Styling", price: 449, oldPrice: null, duration: "40 min", rating: 4.7, bookings: "6.1k", img: IMG.styling, desc: "Curls, blow-out or sleek straight styling for everyday or special occasions." },
      { id: "s-spa", name: "Hair Spa", price: 799, oldPrice: 999, duration: "60 min", rating: 4.9, bookings: "9.8k", img: IMG.spa, desc: "Deep-conditioning spa treatment with scalp massage to repair dry, damaged hair." },
      { id: "s-color", name: "Global Hair Colour", price: 1899, oldPrice: 2299, duration: "120 min", rating: 4.6, bookings: "3.2k", img: IMG.coloring, desc: "Ammonia-free global colour application using premium salon-grade formula." },
      { id: "s-smooth", name: "Hair Smoothening", price: 2499, oldPrice: 2999, duration: "150 min", rating: 4.7, bookings: "2.9k", img: IMG.smoothening, desc: "Frizz-free, smooth finish that lasts up to 4 months with keratin-infused formula." },
    ]
  },
  {
    id: "nails", name: "Nails",
    services: [
      { id: "s-mani", name: "Classic Manicure", price: 349, oldPrice: null, duration: "35 min", rating: 4.8, bookings: "8.7k", img: IMG.manicure, desc: "Nail shaping, cuticle care, hand massage and polish of your choice." },
      { id: "s-pedi", name: "Classic Pedicure", price: 449, oldPrice: 499, duration: "40 min", rating: 4.8, bookings: "9.1k", img: IMG.pedicure, desc: "Foot soak, exfoliation, nail care and relaxing lower-leg massage." },
      { id: "s-nailext", name: "Nail Extensions", price: 1299, oldPrice: null, duration: "90 min", rating: 4.5, bookings: "1.8k", img: IMG.nailext, desc: "Durable gel-based extensions shaped and finished to your preferred length." },
      { id: "s-nailart", name: "Nail Art (per hand)", price: 299, oldPrice: null, duration: "25 min", rating: 4.6, bookings: "2.4k", img: IMG.nailart, desc: "Custom hand-painted nail art design, added on top of any polish service." },
      { id: "s-gel", name: "Gel Polish", price: 599, oldPrice: 699, duration: "45 min", rating: 4.7, bookings: "5.5k", img: IMG.gel, desc: "Chip-resistant gel polish that stays glossy for up to 3 weeks." },
    ]
  },
  {
    id: "facial", name: "Facial & Skin",
    services: [
      { id: "s-facial", name: "Radiance Facial", price: 999, oldPrice: 1299, duration: "60 min", rating: 4.8, bookings: "7.3k", img: IMG.facial, desc: "Deep cleansing facial with massage for an instant natural glow." },
      { id: "s-cleanup", name: "Express Cleanup", price: 549, oldPrice: null, duration: "30 min", rating: 4.6, bookings: "4.9k", img: IMG.cleanup, desc: "Quick cleanse, scrub and hydration — perfect before an event." },
      { id: "s-bleach", name: "Face Bleach", price: 349, oldPrice: null, duration: "25 min", rating: 4.5, bookings: "3.6k", img: IMG.bleach, desc: "Gentle brightening bleach for even-toned, radiant skin." },
      { id: "s-detan", name: "De-Tan Treatment", price: 499, oldPrice: 599, duration: "35 min", rating: 4.7, bookings: "4.1k", img: IMG.detan, desc: "Removes sun tan and restores your natural skin tone." },
    ]
  },
  {
    id: "hairremoval", name: "Hair Removal",
    services: [
      { id: "s-fullwax", name: "Full Body Wax", price: 1499, oldPrice: 1799, duration: "90 min", rating: 4.7, bookings: "3.9k", img: IMG.wax, desc: "Rica wax full-body hair removal, smooth skin that lasts weeks." },
      { id: "s-bikini", name: "Bikini Wax", price: 499, oldPrice: null, duration: "20 min", rating: 4.6, bookings: "2.2k", img: IMG.wax, desc: "Hygienic, precise waxing performed with single-use accessories." },
      { id: "s-legwax", name: "Full Leg Wax", price: 449, oldPrice: 549, duration: "30 min", rating: 4.8, bookings: "6.6k", img: IMG.wax, desc: "Smooth, long-lasting leg waxing using premium wax." },
      { id: "s-threading", name: "Eyebrow Threading", price: 99, oldPrice: null, duration: "10 min", rating: 4.9, bookings: "14.2k", img: IMG.threading, desc: "Precise brow shaping using traditional threading technique." },
      { id: "s-laser", name: "Laser Hair Reduction (session)", price: 1999, oldPrice: 2499, duration: "45 min", rating: 4.5, bookings: "980", img: IMG.laser, desc: "Diode-laser session for long-term hair reduction, done by certified staff." },
    ]
  },
  {
    id: "makeup", name: "Makeup",
    services: [
      { id: "s-bridal", name: "Bridal Makeup", price: 6999, oldPrice: 8499, duration: "150 min", rating: 4.9, bookings: "540", img: IMG.bridal, desc: "Full bridal look with HD makeup, draping and trial session included." },
      { id: "s-party", name: "Party Makeup", price: 1799, oldPrice: 2199, duration: "60 min", rating: 4.7, bookings: "2.1k", img: IMG.makeup, desc: "Event-ready glam makeup using long-lasting, skin-friendly products." },
      { id: "s-engagement", name: "Engagement Makeup", price: 3499, oldPrice: null, duration: "90 min", rating: 4.8, bookings: "670", img: IMG.makeup, desc: "Soft glam look designed for your engagement, with HD finish." },
    ]
  }
];

// Shallow categories — just enough to show scale
const OTHER_CATEGORIES = {
  cleaning: {
    name: "Home Cleaning", icon: "🧹",
    services: [
      { id: "c-full", name: "Full Home Cleaning", price: 1499, oldPrice: 1799, duration: "3 hrs", rating: 4.7, bookings: "5.4k", img: IMG.cleaning, desc: "Deep cleaning for kitchen, bathroom and living areas with eco-friendly products." },
      { id: "c-bathroom", name: "Bathroom Deep Clean", price: 449, oldPrice: null, duration: "45 min", rating: 4.8, bookings: "8.9k", img: IMG.cleaning, desc: "Descaling, tile and fixture cleaning for a spotless bathroom." },
      { id: "c-sofa", name: "Sofa Shampooing", price: 599, oldPrice: 699, duration: "60 min", rating: 4.6, bookings: "3.1k", img: IMG.cleaning, desc: "Deep shampoo wash for sofas, removes stains and odour." },
    ]
  },
  ac: {
    name: "AC & Appliance", icon: "❄️",
    services: [
      { id: "a-service", name: "AC Service (Split)", price: 549, oldPrice: 649, duration: "50 min", rating: 4.8, bookings: "11.2k", img: IMG.ac, desc: "Jet-spray foam cleaning and gas pressure check for optimal cooling." },
      { id: "a-repair", name: "AC Repair Visit", price: 199, oldPrice: null, duration: "30 min", rating: 4.6, bookings: "4.4k", img: IMG.ac, desc: "Diagnosis visit by a certified technician, repair quoted separately." },
    ]
  },
  pest: {
    name: "Pest Control", icon: "🐜",
    services: [
      { id: "p-general", name: "General Pest Control", price: 899, oldPrice: 1099, duration: "60 min", rating: 4.7, bookings: "6.7k", img: IMG.pest, desc: "Odourless treatment for cockroaches, ants and common household pests." },
      { id: "p-termite", name: "Termite Treatment", price: 2499, oldPrice: 2999, duration: "90 min", rating: 4.6, bookings: "1.4k", img: IMG.pest, desc: "Anti-termite treatment with post-service warranty." },
    ]
  },
  plumbing: {
    name: "Plumbing", icon: "🔧",
    services: [
      { id: "pl-visit", name: "Plumber Visit & Fix", price: 149, oldPrice: null, duration: "30 min", rating: 4.6, bookings: "9.3k", img: IMG.plumber, desc: "On-site diagnosis and minor fixes for leaks, taps and fittings." },
    ]
  },
  electrical: {
    name: "Electrician", icon: "💡",
    services: [
      { id: "el-visit", name: "Electrician Visit & Fix", price: 149, oldPrice: null, duration: "30 min", rating: 4.7, bookings: "8.1k", img: IMG.plumber, desc: "Switchboard, wiring and appliance connection issues resolved on-site." },
    ]
  },
  painting: {
    name: "Painting", icon: "🎨",
    services: [
      { id: "pa-room", name: "Room Painting (per room)", price: 3499, oldPrice: 3999, duration: "1 day", rating: 4.5, bookings: "620", img: IMG.cleaning, desc: "Two coats of premium emulsion paint, includes minor wall prep." },
    ]
  },
  spa: {
    name: "Spa & Massage", icon: "🧖‍♀️",
    services: [
      { id: "sp-swedish", name: "Swedish Massage", price: 1299, oldPrice: 1499, duration: "60 min", rating: 4.8, bookings: "3.5k", img: IMG.spa, desc: "Relaxing full-body massage to relieve stress and improve circulation." },
    ]
  }
};

function allServices() {
  const list = [];
  SALON_TREE.forEach(g => g.services.forEach(s => list.push({ ...s, group: g.name, categoryId: "salon" })));
  Object.entries(OTHER_CATEGORIES).forEach(([catId, cat]) => {
    cat.services.forEach(s => list.push({ ...s, group: cat.name, categoryId: catId }));
  });
  return list;
}

function findService(id) {
  return allServices().find(s => s.id === id);
}

const PROFESSIONALS = [
  { id: "pr1", name: "Priya Nanda", role: "Senior Stylist", rating: 4.9, jobs: 1240, img: IMG.avatar1 },
  { id: "pr2", name: "Anjali Rout", role: "Beauty Expert", rating: 4.8, jobs: 890, img: IMG.avatar2 },
  { id: "pr3", name: "Sunita Behera", role: "Spa Therapist", rating: 4.7, jobs: 640, img: IMG.avatar3 },
];

const TIME_SLOTS = ["07:00 AM", "08:00 AM", "09:30 AM", "11:00 AM", "12:30 PM", "02:00 PM", "03:30 PM", "05:00 PM", "06:30 PM", "08:00 PM"];

const COUPONS = [
  { code: "HOMIGO100", desc: "Flat ₹100 off on your first booking", min: 499 },
  { code: "SALON20", desc: "20% off on all salon services, up to ₹300", min: 999 },
];
