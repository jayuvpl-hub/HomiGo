/* ===========================================================
   HOMIGO — App Shell Logic
   Cart persists in localStorage so it survives real page loads
   across the multi-page demo (index -> category -> cart, etc).
   Cart item shape: { serviceId, qty, slot: {date, time} | null }
=========================================================== */

const Cart = {
  KEY: "homigo_cart_v1",
  get() {
    try { return JSON.parse(localStorage.getItem(this.KEY)) || []; }
    catch (e) { return []; }
  },
  save(items) { localStorage.setItem(this.KEY, JSON.stringify(items)); },
  add(serviceId) {
    const items = this.get();
    const existing = items.find(i => i.serviceId === serviceId);
    if (existing) existing.qty += 1;
    else items.push({ serviceId, qty: 1, slot: null });
    this.save(items);
    return items;
  },
  remove(serviceId) {
    const items = this.get().filter(i => i.serviceId !== serviceId);
    this.save(items);
    return items;
  },
  setQty(serviceId, qty) {
    let items = this.get();
    if (qty <= 0) return this.remove(serviceId);
    items = items.map(i => i.serviceId === serviceId ? { ...i, qty } : i);
    this.save(items);
    return items;
  },
  qtyOf(serviceId) {
    const it = this.get().find(i => i.serviceId === serviceId);
    return it ? it.qty : 0;
  },
  setSlot(serviceId, slot) {
    const items = this.get().map(i => i.serviceId === serviceId ? { ...i, slot } : i);
    this.save(items);
    return items;
  },
  count() { return this.get().reduce((n, i) => n + i.qty, 0); },
  total() {
    return this.get().reduce((sum, i) => {
      const s = findService(i.serviceId);
      return s ? sum + s.price * i.qty : sum;
    }, 0);
  },
  clear() { this.save([]); },
};

const Bookings = {
  KEY: "homigo_bookings_v1",
  get() {
    try { return JSON.parse(localStorage.getItem(this.KEY)) || seedBookings(); }
    catch (e) { return seedBookings(); }
  },
  save(list) { localStorage.setItem(this.KEY, JSON.stringify(list)); },
  add(booking) {
    const list = this.get();
    list.unshift(booking);
    this.save(list);
    return list;
  }
};

function seedBookings() {
  const seed = [
    {
      id: "HMG-20481", status: "upcoming",
      items: [{ serviceId: "s-haircut", qty: 1 }, { serviceId: "s-gel", qty: 1 }],
      date: "Tomorrow", time: "10:00 AM",
      pro: PROFESSIONALS[0], total: 998, step: 1,
      address: "Flat 302, Palm Residency, Bhubaneswar"
    },
    {
      id: "HMG-20233", status: "completed",
      items: [{ serviceId: "s-facial", qty: 1 }],
      date: "12 Jun", time: "04:30 PM",
      pro: PROFESSIONALS[1], total: 999, step: 4,
      address: "Flat 302, Palm Residency, Bhubaneswar"
    },
    {
      id: "HMG-19980", status: "cancelled",
      items: [{ serviceId: "s-fullwax", qty: 1 }],
      date: "02 Jun", time: "01:00 PM",
      pro: PROFESSIONALS[2], total: 1499, step: 0,
      address: "Flat 302, Palm Residency, Bhubaneswar"
    }
  ];
  localStorage.setItem(Bookings.KEY, JSON.stringify(seed));
  return seed;
}

function money(n) { return "₹" + n.toLocaleString("en-IN"); }

function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.querySelector(".screen").appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 1800);
}

function refreshNavBadge() {
  const badge = document.querySelector(".nav-cart-badge");
  const n = Cart.count();
  if (badge) {
    if (n > 0) { badge.style.display = "flex"; badge.textContent = n; }
    else badge.style.display = "none";
  }
  const floatBar = document.querySelector(".cart-float");
  if (floatBar) {
    if (n > 0) {
      floatBar.style.display = "flex";
      floatBar.querySelector(".fcount").textContent = n + (n === 1 ? " service" : " services");
      floatBar.querySelector(".ftotal").textContent = money(Cart.total());
    } else {
      floatBar.style.display = "none";
    }
  }
}

document.addEventListener("DOMContentLoaded", refreshNavBadge);
