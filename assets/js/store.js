/* ==========================================================================
   VerveFit — Client-Side State Manager (localStorage)
   Manages Auth, Saved Body Profiles, Cart, Wishlist, Orders, Accessibility
   ========================================================================== */

window.VerveFitStore = (function () {
  const STORAGE_KEY = "vervefit_state_v2";

  function defaultState() {
    const D = window.VERVE_DATA;
    return {
      user: {
        signedIn: true,
        name: "Maya Lin",
        email: "maya.lin@vervefit.store",
        memberSince: "2026-09-12",
        avatarInitials: "ML"
      },
      profiles: JSON.parse(JSON.stringify(D.defaultProfiles)),
      activeProfileId: "prof-primary",
      wishlist: ["vf-009", "vf-017", "vf-006"],
      cart: [{ id: 'c-seed-1', productId: 'vf-009', color: 'Oatmeal Heather', size: 'M', qty: 1 }, { id: 'c-seed-2', productId: 'vf-013', color: 'Charcoal', size: 'L', qty: 1 }],
      promoCode: "",
      orders: JSON.parse(JSON.stringify(D.defaultOrders)),
      addresses: [
        {
          id: "addr-1",
          label: "Home",
          name: "Maya Lin",
          line1: "42 Orchard Lane, Apt 4B",
          city: "Austin",
          state: "TX",
          zip: "78701",
          phone: "(512) 555-0194",
          isDefault: true
        }
      ],
      recentSearches: ["Linen shirt", "Blazer", "Wide-leg trousers", "Wrap dress"],
      prefs: {
        unit: "cm",
        highContrast: false,
        largeText: false,
        reducedMotion: false,
        notifyFitUpdates: true,
        notifyOrderStatus: true
      }
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        prefs: Object.assign(defaultState().prefs, parsed.prefs || {})
      });
    } catch (e) {
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    applyPrefsToDOM();
    window.dispatchEvent(new CustomEvent("vervefit:statechange", { detail: state }));
  }

  function applyPrefsToDOM() {
    const html = document.documentElement;
    if (!state.prefs) return;
    html.classList.toggle("hc-mode", !!state.prefs.highContrast);
    html.classList.toggle("large-text", !!state.prefs.largeText);
    html.classList.toggle("reduced-motion", !!state.prefs.reducedMotion);
  }

  function getState() {
    return state;
  }

  function getActiveProfile() {
    return state.profiles.find(p => p.id === state.activeProfileId) || state.profiles[0] || window.VERVE_DATA.defaultProfiles[0];
  }

  function setActiveProfile(id) {
    if (state.profiles.some(p => p.id === id)) {
      state.activeProfileId = id;
      save();
    }
  }

  function saveProfile(profile) {
    const idx = state.profiles.findIndex(p => p.id === profile.id);
    const clean = Object.assign({}, profile, {
      updatedAt: new Date().toISOString().slice(0, 10)
    });
    if (idx >= 0) state.profiles[idx] = clean;
    else state.profiles.push(clean);
    state.activeProfileId = clean.id;
    save();
    return clean;
  }

  function deleteProfile(id) {
    if (state.profiles.length <= 1) return false;
    state.profiles = state.profiles.filter(p => p.id !== id);
    if (state.activeProfileId === id) {
      state.activeProfileId = state.profiles[0].id;
    }
    save();
    return true;
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    let added = false;
    if (idx >= 0) state.wishlist.splice(idx, 1);
    else {
      state.wishlist.unshift(productId);
      added = true;
    }
    save();
    return added;
  }

  function isWishlisted(productId) {
    return state.wishlist.includes(productId);
  }

  function addToCart(productId, color, size, qty = 1) {
    const existing = state.cart.find(
      c => c.productId === productId && c.color === color && c.size === size
    );
    if (existing) existing.qty += qty;
    else {
      state.cart.push({
        id: "c-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        productId,
        color,
        size,
        qty
      });
    }
    save();
  }

  function updateCartQty(cartItemId, delta) {
    const item = state.cart.find(c => c.id === cartItemId);
    if (!item) return;
    item.qty = Math.max(1, Math.min(10, item.qty + delta));
    save();
  }

  function updateCartSize(cartItemId, newSize) {
    const item = state.cart.find(c => c.id === cartItemId);
    if (!item) return;
    item.size = newSize;
    save();
  }

  function removeCartItem(cartItemId) {
    const idx = state.cart.findIndex(c => c.id === cartItemId);
    if (idx < 0) return null;
    const removed = state.cart.splice(idx, 1)[0];
    save();
    return removed;
  }

  function restoreCartItem(item) {
    if (!item) return;
    state.cart.push(item);
    save();
  }

  function cartCount() {
    return state.cart.reduce((sum, c) => sum + c.qty, 0);
  }

  function cartTotals() {
    const prods = window.VERVE_DATA.products;
    let subtotal = 0;
    state.cart.forEach(c => {
      const p = prods.find(x => x.id === c.productId);
      if (p) subtotal += p.price * c.qty;
    });
    const code = (state.promoCode || "").toUpperCase().trim();
    const discount = code === "VERVE10" ? Math.round(subtotal * 0.1) : code === "WELCOME15" ? Math.round(subtotal * 0.15) : 0;
    const freeThreshold = window.VERVE_DATA.brand.freeShippingThreshold;
    const shipping = subtotal === 0 ? 0 : (subtotal - discount >= freeThreshold ? 0 : 12);
    const total = Math.max(0, subtotal - discount + shipping);
    return { subtotal, discount, shipping, total, freeThreshold, remainingForFree: Math.max(0, freeThreshold - (subtotal - discount)) };
  }

  function setPromoCode(code) {
    state.promoCode = (code || "").trim().toUpperCase();
    save();
    const ok = state.promoCode === "VERVE10" || state.promoCode === "WELCOME15";
    return ok;
  }

  function placeOrder(orderMeta) {
    const prods = window.VERVE_DATA.products;
    const prof = getActiveProfile();
    const totals = cartTotals();
    const orderId = "VF-2026-" + Math.floor(8200 + Math.random() * 1790);
    const items = state.cart.map(c => {
      const p = prods.find(x => x.id === c.productId);
      const rec = window.VerveFitSizing.recommend(prof, p.chartType, p);
      return {
        productId: p.id,
        name: p.name,
        color: c.color,
        size: c.size,
        recommendedSize: rec.size,
        fitScore: c.size === rec.size ? rec.confidence : Math.max(62, rec.confidence - 14),
        qty: c.qty,
        price: p.price,
        image: p.image
      };
    });
    const finalShipping = orderMeta.deliveryMethod && orderMeta.deliveryMethod.includes("Express") ? 18 : totals.shipping;
    const order = {
      id: orderId,
      date: new Date().toISOString().slice(0, 10),
      status: "Ordered",
      step: 1,
      total: totals.subtotal - totals.discount + finalShipping,
      subtotal: totals.subtotal,
      shipping: finalShipping,
      discount: totals.discount,
      deliveryMethod: orderMeta.deliveryMethod || "Standard Free Delivery",
      paymentMethod: orderMeta.paymentMethod || "Card ending in 4242",
      address: orderMeta.address || "42 Orchard Lane, Apt 4B, Austin, TX 78701",
      email: orderMeta.email || state.user.email,
      items
    };
    state.orders.unshift(order);
    state.cart = [];
    state.promoCode = "";
    save();
    return order;
  }

  function requestExchange(orderId, productId, oldSize, newSize, reason) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return false;
    const item = order.items.find(i => i.productId === productId && i.size === oldSize);
    if (item) {
      item.size = newSize;
      item.exchangeNote = `Exchange requested (${oldSize} → ${newSize}: ${reason})`;
    }
    save();
    return true;
  }

  function signIn(email, name) {
    const cleanName = name || (email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, m => m.toUpperCase()));
    const initials = cleanName.split(" ").map(s => s[0]).join("").slice(0, 2).toUpperCase() || "FL";
    state.user = {
      signedIn: true,
      name: cleanName,
      email,
      memberSince: state.user.memberSince || "2026-12-19",
      avatarInitials: initials
    };
    save();
  }

  function signOut() {
    state.user.signedIn = false;
    save();
  }

  function updatePrefs(partial) {
    state.prefs = Object.assign({}, state.prefs, partial);
    // Keep active profile unit synchronized
    if (partial.unit) {
      state.profiles.forEach(p => { p.unit = partial.unit; });
    }
    save();
  }

  function addRecentSearch(q) {
    const clean = (q || "").trim();
    if (!clean) return;
    state.recentSearches = [clean, ...state.recentSearches.filter(s => s.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    save();
  }

  function resetDemo() {
    state = defaultState();
    save();
  }

  applyPrefsToDOM();

  return {
    getState,
    getActiveProfile,
    setActiveProfile,
    saveProfile,
    deleteProfile,
    toggleWishlist,
    isWishlisted,
    addToCart,
    updateCartQty,
    updateCartSize,
    removeCartItem,
    restoreCartItem,
    cartCount,
    cartTotals,
    setPromoCode,
    placeOrder,
    requestExchange,
    signIn,
    signOut,
    updatePrefs,
    addRecentSearch,
    resetDemo
  };
})();
