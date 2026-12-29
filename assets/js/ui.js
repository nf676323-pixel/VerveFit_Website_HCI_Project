/* ==========================================================================
   VerveFit — Shared Website UI Helpers (Header, Footer, Icons, Cards, Search)
   ========================================================================== */

window.VerveFitUI = (function () {
  const ICONS = {
    search: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    heart: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    heartFill: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    bag: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    user: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    ruler: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>`,
    menu: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    arrowRight: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    star: `<svg width="14" height="14" viewBox="0 0 24 24" fill="#D98A2B" stroke="#D98A2B" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    shield: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    truck: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
    refresh: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
    eye: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`
  };

  function brandMarkSVG() {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L4 9v12h16V9l-8-6z"/><path d="M9 14l2 2 4-4"/></svg>`;
  }

  function showToast(message, actionLabel, onAction) {
    let wrap = document.getElementById("toast-container");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "toast-container";
      wrap.className = "toast-container";
      wrap.setAttribute("role", "status");
      wrap.setAttribute("aria-live", "polite");
      document.body.appendChild(wrap);
    }
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span>${message}</span>`;
    if (actionLabel && typeof onAction === "function") {
      const btn = document.createElement("button");
      btn.className = "toast-action";
      btn.textContent = actionLabel;
      btn.onclick = () => {
        onAction();
        el.remove();
      };
      el.appendChild(btn);
    }
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 3600);
  }

  function renderHeader(activePage) {
    const store = window.VerveFitStore;
    const state = store.getState();
    const prof = store.getActiveProfile();
    const rec = window.VerveFitSizing.recommend(prof, "tops");
    const cartCount = store.cartCount();
    const wishCount = state.wishlist.length;

    const links = [
      { id: "home", href: "index.html", label: "Home" },
      { id: "shop", href: "shop.html", label: "Shop" },
      { id: "size-guide", href: "size-guide.html", label: "Virtual Size Guide" },
      { id: "body-profile", href: "body-profile.html", label: "Body Profiles" },
      { id: "orders", href: "orders.html", label: "Orders" }
    ];

    const headerEl = document.getElementById("site-header-mount");
    if (!headerEl) return;

    headerEl.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <div class="announcement-bar">
        Free shipping over $120 &amp; free 30-day size exchanges · Use code <strong>VERVE10</strong> for 10% off · <a href="size-guide.html">Try Virtual Size Guide</a>
      </div>
      <header class="site-header" role="banner">
        <div class="container header-inner">
          <div class="flex items-center gap-2">
            <button type="button" class="icon-btn mobile-menu-btn" id="open-mobile-menu" aria-label="Open navigation menu">${ICONS.menu}</button>
            <a href="index.html" class="brand-logo" aria-label="VerveFit Home">
              <span class="brand-mark" aria-hidden="true">${brandMarkSVG()}</span>
              <span>VerveFit</span>
            </a>
          </div>
          <nav class="main-nav" aria-label="Primary Navigation">
            ${links.map(l => `<a href="${l.href}" class="${activePage === l.id ? 'active' : ''}">${l.label}</a>`).join("")}
          </nav>
          <div class="header-actions">
            <a href="body-profile.html" class="profile-chip" title="Active body profile for size recommendations">
              ${ICONS.ruler}
              <span class="chip-text">Fit: <strong>${rec.size}</strong> (${rec.confidence}%)</span>
            </a>
            <button type="button" class="icon-btn" id="open-search-btn" aria-label="Search products">${ICONS.search}</button>
            <a href="wishlist.html" class="icon-btn" aria-label="Wishlist (${wishCount} items)">
              ${ICONS.heart}
              <span class="badge-count" data-zero="${wishCount === 0}">${wishCount}</span>
            </a>
            <a href="cart.html" class="icon-btn" aria-label="Shopping bag (${cartCount} items)">
              ${ICONS.bag}
              <span class="badge-count" data-zero="${cartCount === 0}">${cartCount}</span>
            </a>
            <a href="${state.user.signedIn ? 'account.html' : 'login.html'}" class="icon-btn" aria-label="${state.user.signedIn ? 'Account settings' : 'Sign in'}">
              ${ICONS.user}
            </a>
          </div>
        </div>
      </header>

      <!-- Quick Search Modal -->
      <div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="Search catalog">
        <div class="search-dialog">
          <div class="flex items-center gap-3 mb-3">
            ${ICONS.search}
            <input type="search" id="quick-search-input" class="input" placeholder="Search linen shirts, blazers, trousers, dresses..." aria-label="Search garments" autocomplete="off">
            <button type="button" class="icon-btn" id="close-search-btn" aria-label="Close search">${ICONS.close}</button>
          </div>
          <div id="quick-search-results"></div>
        </div>
      </div>

      <!-- Mobile Nav Drawer -->
      <div class="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
        <div class="mobile-drawer-panel">
          <div class="flex items-center justify-between mb-4">
            <span class="brand-logo"><span class="brand-mark">${brandMarkSVG()}</span>VerveFit</span>
            <button type="button" class="icon-btn" id="close-mobile-menu" aria-label="Close menu">${ICONS.close}</button>
          </div>
          ${links.map(l => `<a href="${l.href}" class="${activePage === l.id ? 'active' : ''}">${l.label}</a>`).join("")}
          <a href="wishlist.html" class="${activePage === 'wishlist' ? 'active' : ''}">Wishlist (${wishCount})</a>
          <a href="cart.html" class="${activePage === 'cart' ? 'active' : ''}">Shopping Bag (${cartCount})</a>
          <a href="account.html" class="${activePage === 'account' ? 'active' : ''}">Account &amp; Accessibility</a>
          <a href="login.html" class="${activePage === 'login' ? 'active' : ''}">${state.user.signedIn ? 'Switch Account' : 'Sign In'}</a>
        </div>
      </div>
    `;

    // Bind search modal
    const overlay = document.getElementById("search-overlay");
    const openBtn = document.getElementById("open-search-btn");
    const closeBtn = document.getElementById("close-search-btn");
    const input = document.getElementById("quick-search-input");
    const results = document.getElementById("quick-search-results");

    function renderQuickResults(q) {
      const term = (q || "").trim().toLowerCase();
      if (!term) {
        const recents = store.getState().recentSearches;
        results.innerHTML = `
          <div class="text-xs fw-700 text-muted mb-2" style="text-transform:uppercase;letter-spacing:.06em;">Recent Searches</div>
          <div class="chip-row">${recents.map(r => `<button type="button" class="chip quick-chip" data-q="${r}">${r}</button>`).join("")}</div>`;
        results.querySelectorAll(".quick-chip").forEach(b => {
          b.onclick = () => { input.value = b.dataset.q; renderQuickResults(b.dataset.q); };
        });
        return;
      }
      const matches = window.VERVE_DATA.products.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.fit.toLowerCase().includes(term) ||
        p.fabric.toLowerCase().includes(term)
      );
      if (!matches.length) {
        results.innerHTML = `<p class="text-secondary text-sm">No garments found for “${q}”. Try “linen”, “blazer”, or “trousers”.</p>`;
        return;
      }
      results.innerHTML = `
        <div class="flex justify-between items-center mb-2">
          <span class="text-xs text-muted fw-600">${matches.length} result${matches.length === 1 ? '' : 's'}</span>
          <a href="shop.html?q=${encodeURIComponent(q)}" class="text-xs fw-600 text-accent">View all in catalog →</a>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;max-height:320px;overflow:auto;">
          ${matches.slice(0, 6).map(p => {
            const pRec = window.VerveFitSizing.recommend(prof, p.chartType, p);
            return `<a href="product.html?id=${p.id}" class="flex items-center gap-3" style="padding:8px;border-radius:10px;border:1px solid var(--border);background:var(--bg);">
              <img src="${p.image}" alt="${p.name}" style="width:48px;height:62px;object-fit:cover;border-radius:6px;">
              <div style="flex:1;min-width:0;">
                <div class="fw-600 text-sm">${p.name}</div>
                <div class="text-xs text-muted">${p.fit} fit · Recommended: <strong class="text-accent">${pRec.size} (${pRec.confidence}%)</strong></div>
              </div>
              <div class="fw-700 text-sm">$${p.price}</div>
            </a>`;
          }).join("")}
        </div>`;
    }

    openBtn.onclick = () => { overlay.classList.add("open"); renderQuickResults(""); setTimeout(() => input.focus(), 60); };
    closeBtn.onclick = () => overlay.classList.remove("open");
    overlay.onclick = (e) => { if (e.target === overlay) overlay.classList.remove("open"); };
    input.oninput = () => renderQuickResults(input.value);
    input.onkeydown = (e) => {
      if (e.key === "Enter" && input.value.trim()) {
        store.addRecentSearch(input.value.trim());
        location.href = `shop.html?q=${encodeURIComponent(input.value.trim())}`;
      }
      if (e.key === "Escape") overlay.classList.remove("open");
    };

    // Mobile drawer
    const drawer = document.getElementById("mobile-drawer");
    document.getElementById("open-mobile-menu").onclick = () => drawer.classList.add("open");
    document.getElementById("close-mobile-menu").onclick = () => drawer.classList.remove("open");
    drawer.onclick = (e) => { if (e.target === drawer) drawer.classList.remove("open"); };
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    mount.innerHTML = `
      <footer class="site-footer" role="contentinfo">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand-logo" style="color:#fff;margin-bottom:12px;">
                <span class="brand-mark">${brandMarkSVG()}</span>
                <span>VerveFit</span>
              </div>
              <p style="color:#BAC4BD;font-size:0.9rem;max-width:320px;margin:0 0 16px;">
                Thoughtfully tailored everyday essentials paired with our privacy-first Virtual Size Guide so every order fits the first time.
              </p>
              <span class="pill" style="background:rgba(255,255,255,0.1);color:#D9EDE2;">${ICONS.shield} 30-Day Free Size Exchange Guarantee</span>
            </div>
            <div>
              <h4>Shop</h4>
              <ul>
                <li><a href="shop.html">All Garments</a></li>
                <li><a href="shop.html?cat=tops">Tops &amp; Shirts</a></li>
                <li><a href="shop.html?cat=outerwear">Outerwear &amp; Blazers</a></li>
                <li><a href="shop.html?cat=bottoms">Tailored Trousers</a></li>
                <li><a href="shop.html?cat=dresses">Wrap Dresses</a></li>
              </ul>
            </div>
            <div>
              <h4>Virtual Fit Studio</h4>
              <ul>
                <li><a href="size-guide.html">Interactive Size Guide</a></li>
                <li><a href="body-profile.html">Saved Body Profiles</a></li>
                <li><a href="wishlist.html">Saved Wishlist</a></li>
                <li><a href="cart.html">Shopping Bag</a></li>
              </ul>
            </div>
            <div>
              <h4>Account &amp; Support</h4>
              <ul>
                <li><a href="login.html">Sign In / Register</a></li>
                <li><a href="orders.html">Track Orders &amp; Exchanges</a></li>
                <li><a href="account.html">Accessibility Settings</a></li>
                <li><a href="checkout.html">Checkout</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 VerveFit Studio · HCI Design Project (Online Clothing Store with Virtual Size Guide)</span>
            <span>All measurements stay privately in your browser (localStorage).</span>
          </div>
        </div>
      </footer>`;
  }

  function productCardHTML(p) {
    const store = window.VerveFitStore;
    const prof = store.getActiveProfile();
    const rec = window.VerveFitSizing.recommend(prof, p.chartType, p);
    const wished = store.isWishlisted(p.id);
    return `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-thumb">
          <a href="product.html?id=${p.id}" aria-label="View ${p.name}">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
          </a>
          <div class="product-top-badges">
            ${p.badge ? `<span class="pill ${p.badge.includes('Slim') ? 'pill-warm' : 'pill-neutral'}" style="background:rgba(255,255,255,0.92);">${p.badge}</span>` : ''}
          </div>
          <button type="button" class="product-wish-btn ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="${wished ? 'Remove from wishlist' : 'Save to wishlist'}">
            ${wished ? ICONS.heartFill : ICONS.heart}
          </button>
          <a href="product.html?id=${p.id}" class="product-fit-bar" title="Recommended size from your active body profile">
            <span>${ICONS.ruler} Your Fit: <strong>${rec.size}</strong></span>
            <span>${rec.confidence}% match</span>
          </a>
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span>${p.category} · ${p.fit}</span>
            <span class="flex items-center gap-2" style="gap:3px;">${ICONS.star} ${p.rating}</span>
          </div>
          <h3 class="product-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
          <div class="product-swatches" aria-label="Available colors">
            ${p.colors.map(c => `<span class="swatch-dot" style="background:${c.hex};" title="${c.name}"></span>`).join("")}
            <span class="text-xs text-muted">${p.colors.length} colors</span>
          </div>
          <div class="product-footer">
            <div>
              <span class="price">$${p.price}</span>
              ${p.compareAt ? `<span class="price-compare">$${p.compareAt}</span>` : ''}
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-quick-add="${p.id}" data-rec-size="${rec.size}">+ Add (${rec.size})</button>
          </div>
        </div>
      </article>`;
  }

  function bindCardEvents(container) {
    if (!container) return;
    container.querySelectorAll("[data-wish]").forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const id = btn.dataset.wish;
        const added = window.VerveFitStore.toggleWishlist(id);
        btn.classList.toggle("active", added);
        btn.innerHTML = added ? ICONS.heartFill : ICONS.heart;
        btn.setAttribute("aria-label", added ? "Remove from wishlist" : "Save to wishlist");
        showToast(added ? "Saved to your wishlist." : "Removed from wishlist.", "Undo", () => {
          window.VerveFitStore.toggleWishlist(id);
          renderHeader(document.body.dataset.page);
          btn.classList.toggle("active", !added);
          btn.innerHTML = !added ? ICONS.heartFill : ICONS.heart;
        });
        renderHeader(document.body.dataset.page);
      };
    });

    container.querySelectorAll("[data-quick-add]").forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        const id = btn.dataset.quickAdd;
        const size = btn.dataset.recSize;
        const p = window.VERVE_DATA.products.find(x => x.id === id);
        if (!p) return;
        window.VerveFitStore.addToCart(p.id, p.colors[0].name, size, 1);
        renderHeader(document.body.dataset.page);
        showToast(`Added ${p.name} (Size ${size}) to bag.`, "View Bag", () => location.href = "cart.html");
      };
    });
  }

  function getParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  }

  function renderEaseMeterHTML(zones) {
    const labels = [
      { key: "chest", name: "Chest / Bust" },
      { key: "waist", name: "Waist" },
      { key: "hip", name: "Hips" },
      { key: "shoulder", name: "Shoulders" }
    ];
    return `
      <div class="ease-meter">
        ${labels.map(l => {
          const z = zones[l.key];
          const pct = Math.round(((z.norm + 1) / 2) * 86 + 7);
          return `
            <div class="ease-row">
              <span class="fw-600 text-sm">${l.name}</span>
              <div class="ease-track" aria-label="${l.name}: ${z.label}">
                <span class="ease-marker ${z.tone}" style="left:${pct}%;"></span>
              </div>
              <span class="text-xs fw-600" style="text-align:right;color:${z.tone === 'tight' ? 'var(--terracotta)' : z.tone === 'loose' ? 'var(--info)' : 'var(--accent)'};">${z.label}</span>
            </div>`;
        }).join("")}
        <div class="ease-axis"><span>Relaxed / Loose</span><span>Ideal</span><span>Snug / Tight</span></div>
      </div>`;
  }

  function init(activePage) {
    document.body.dataset.page = activePage;
    renderHeader(activePage);
    renderFooter();
  }

  return {
    ICONS,
    init,
    renderHeader,
    renderFooter,
    showToast,
    productCardHTML,
    bindCardEvents,
    getParam,
    renderEaseMeterHTML
  };
})();
