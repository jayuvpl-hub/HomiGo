/* Admin mock data — separate from the customer cart/bookings store,
   this represents "all platform bookings" as an ops team would see them. */

const ADMIN_BOOKINGS = [
  { id: "HMG-20481", customer: "Ishita Mohanty", avatar: IMG.avatar1, service: "Haircut & Finish + Gel Polish", category: "Women's Salon", city: "Bhubaneswar", pro: "Priya Nanda", status: "upcoming", amount: 998, date: "03 Jul, 10:00 AM" },
  { id: "HMG-20477", customer: "Rashmi Patra", avatar: IMG.avatar2, service: "Full Home Cleaning", category: "Home Cleaning", city: "Bhubaneswar", pro: "Sunita Behera", status: "ongoing", amount: 1499, date: "02 Jul, 09:00 AM" },
  { id: "HMG-20465", customer: "Ananya Das", avatar: IMG.avatar3, service: "Bridal Makeup", category: "Women's Salon", city: "Cuttack", pro: "Anjali Rout", status: "upcoming", amount: 6999, date: "05 Jul, 07:00 AM" },
  { id: "HMG-20233", customer: "Meenakshi Panda", avatar: IMG.avatar1, service: "Radiance Facial", category: "Women's Salon", city: "Bhubaneswar", pro: "Anjali Rout", status: "completed", amount: 999, date: "12 Jun, 04:30 PM" },
  { id: "HMG-20101", customer: "Snigdha Sahu", avatar: IMG.avatar2, service: "AC Service (Split)", category: "AC & Appliance", city: "Bhubaneswar", pro: "Rakesh Naik", status: "completed", amount: 549, date: "10 Jun, 11:00 AM" },
  { id: "HMG-19980", customer: "Ritika Swain", avatar: IMG.avatar3, service: "Full Body Wax", category: "Women's Salon", city: "Puri", pro: "Sunita Behera", status: "cancelled", amount: 1499, date: "02 Jun, 01:00 PM" },
  { id: "HMG-19877", customer: "Priyanka Jena", avatar: IMG.avatar1, service: "General Pest Control", category: "Pest Control", city: "Bhubaneswar", pro: "Unassigned", status: "disputed", amount: 899, date: "28 May, 03:00 PM" },
];

const ADMIN_PROFESSIONALS = [
  { id: "P-101", name: "Priya Nanda", avatar: IMG.avatar1, city: "Bhubaneswar", category: "Women's Salon", status: "approved", rating: 4.9, jobs: 1240, cancelRate: "1.2%" },
  { id: "P-102", name: "Anjali Rout", avatar: IMG.avatar2, city: "Bhubaneswar", category: "Women's Salon", status: "approved", rating: 4.8, jobs: 890, cancelRate: "0.8%" },
  { id: "P-103", name: "Sunita Behera", avatar: IMG.avatar3, city: "Puri", category: "Spa & Massage", status: "approved", rating: 4.7, jobs: 640, cancelRate: "2.1%" },
  { id: "P-104", name: "Rakesh Naik", avatar: IMG.avatar1, city: "Bhubaneswar", category: "AC & Appliance", status: "approved", rating: 4.6, jobs: 410, cancelRate: "3.4%" },
  { id: "P-105", name: "Debasmita Roy", avatar: IMG.avatar2, city: "Cuttack", category: "Women's Salon", status: "pending", rating: null, jobs: 0, cancelRate: "—" },
  { id: "P-106", name: "Kabita Mallick", avatar: IMG.avatar3, city: "Bhubaneswar", category: "Home Cleaning", status: "pending", rating: null, jobs: 0, cancelRate: "—" },
  { id: "P-107", name: "Suresh Patnaik", avatar: IMG.avatar1, city: "Rourkela", category: "Plumbing", status: "rejected", rating: null, jobs: 0, cancelRate: "—" },
];

const ADMIN_COUPONS = [
  { code: "HOMIGO100", desc: "Flat ₹100 off first booking", discount: "₹100 flat", minOrder: 499, used: 812, expiry: "31 Jul 2026", status: "active" },
  { code: "SALON20", desc: "20% off all salon services", discount: "20% up to ₹300", minOrder: 999, used: 356, expiry: "15 Jul 2026", status: "active" },
  { code: "MONSOON50", desc: "Flat ₹50 off cleaning services", discount: "₹50 flat", minOrder: 299, used: 1204, expiry: "30 Jun 2026", status: "expired" },
  { code: "WELCOME15", desc: "15% off for new users", discount: "15% up to ₹150", minOrder: 199, used: 2033, expiry: "31 Dec 2026", status: "active" },
];

const ADMIN_ALERTS = [
  { ic: "⚠️", text: "3 professionals awaiting verification", time: "2h ago" },
  { ic: "💬", text: "1 dispute raised on booking HMG-19877", time: "5h ago" },
  { ic: "📉", text: "Cancellation rate up 1.4% in Cuttack this week", time: "1d ago" },
  { ic: "🎟️", text: "Coupon MONSOON50 expired yesterday", time: "1d ago" },
];

const REVENUE_7D = [
  { d: "Wed", v: 42000 }, { d: "Thu", v: 51000 }, { d: "Fri", v: 47000 },
  { d: "Sat", v: 68000 }, { d: "Sun", v: 74000 }, { d: "Mon", v: 39000 }, { d: "Tue", v: 58000 },
];

const CATEGORY_SPLIT = [
  { name: "Women's Salon", pct: 44, color: "#E8492C" },
  { name: "Home Cleaning", pct: 22, color: "#2C5C4C" },
  { name: "AC & Appliance", pct: 15, color: "#C98A2C" },
  { name: "Pest Control", pct: 10, color: "#8E7CC3" },
  { name: "Others", pct: 9, color: "#D8CEC1" },
];
