/* 
================================================================
   DESORDRE — GLOBAL JAVASCRIPT & E-COMMERCE CORE
================================================================
*/

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initTheme();
  initHeaderScroll();
  initMobileMenu();
  initCartAndWishlist();
  initSearch();
  initNewsletterPopup();
  initBackToTop();
  initScrollReveal();
});

/* --- Preloader --- */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  const fill = document.querySelector(".preloader-bar-fill");
  const counter = document.getElementById("preloader-count");
  
  if (!preloader || !fill || !counter) return;

  let count = 0;
  const interval = setInterval(() => {
    count += Math.floor(Math.random() * 8) + 2; // Increments count randomly for natural load feel
    if (count >= 100) {
      count = 100;
      clearInterval(interval);
      fill.style.width = "100%";
      counter.textContent = "100%";
      
      setTimeout(() => {
        preloader.classList.add("fade-out");
        // Trigger page entrance animations
        document.body.classList.remove("preloader-active");
      }, 500);
    } else {
      fill.style.width = `${count}%`;
      counter.textContent = `${count}%`;
    }
  }, 35);
}

/* --- Theme Manager (Dark / Light) --- */
function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const currentTheme = localStorage.getItem("theme") || "dark";
  if (currentTheme === "light") {
    document.body.classList.add("light-mode");
    updateThemeIcon("light");
  } else {
    updateThemeIcon("dark");
  }

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const theme = document.body.classList.contains("light-mode") ? "light" : "dark";
    localStorage.setItem("theme", theme);
    updateThemeIcon(theme);
    showToast(`THEME SWAPPED TO ${theme.toUpperCase()} MODE`);
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector("#theme-toggle svg");
  if (!icon) return;
  
  if (theme === "light") {
    // Sun icon
    icon.innerHTML = `<path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.01c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/>`;
  } else {
    // Moon icon
    icon.innerHTML = `<path d="M12.3 22h-.1c-5.5 0-10-4.5-10-10C2.2 6.8 6.5 2.5 11.7 2.3c.5 0 .8.3.9.7.1.4-.1.8-.4 1.1-2.9 2.5-3.6 6.8-1.5 10.1 2 3.2 5.9 4.9 9.6 4.1.4-.1.8.1 1.1.4.3.3.4.7.2 1.1-1.6 3.6-5.1 6.2-9.3 6.3z"/>`;
  }
}

/* --- Header Scroll Effect --- */
function initHeaderScroll() {
  const header = document.querySelector(".header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

/* --- Mobile Menu Drawer --- */
function initMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".mobile-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    toggle.classList.toggle("active");
    // Animate burger lines
    const spans = toggle.querySelectorAll("span");
    if (toggle.classList.contains("active")) {
      spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(4px, -5px)";
    } else {
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    }
  });
}

/* --- Cart & Wishlist Operations --- */
function initCartAndWishlist() {
  const overlay = document.getElementById("drawer-overlay");
  const cartDrawer = document.getElementById("cart-drawer");
  const wishlistDrawer = document.getElementById("wishlist-drawer");
  
  const openCartBtn = document.getElementById("open-cart");
  const openWishlistBtn = document.getElementById("open-wishlist");
  
  const closeCartBtn = document.getElementById("close-cart");
  const closeWishlistBtn = document.getElementById("close-wishlist");

  // Toggle Drawers
  const openDrawer = (drawer) => {
    overlay.classList.add("open");
    drawer.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  const closeAllDrawers = () => {
    overlay.classList.remove("open");
    if (cartDrawer) cartDrawer.classList.remove("open");
    if (wishlistDrawer) wishlistDrawer.classList.remove("open");
    document.body.style.overflow = "";
  };

  if (openCartBtn && cartDrawer) {
    openCartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openDrawer(cartDrawer);
    });
  }

  if (openWishlistBtn && wishlistDrawer) {
    openWishlistBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openDrawer(wishlistDrawer);
    });
  }

  if (closeCartBtn) closeCartBtn.addEventListener("click", closeAllDrawers);
  if (closeWishlistBtn) closeWishlistBtn.addEventListener("click", closeAllDrawers);
  if (overlay) overlay.addEventListener("click", closeAllDrawers);

  // Initialize drawers on page load
  updateCartDrawerUI();
  updateWishlistDrawerUI();
}

/* --- Cart Core functions --- */
window.getCart = function() {
  return JSON.parse(localStorage.getItem("desordre_cart")) || [];
};

window.saveCart = function(cart) {
  localStorage.setItem("desordre_cart", JSON.stringify(cart));
  updateCartDrawerUI();
  
  // Dispatch custom event to notify other scripts
  window.dispatchEvent(new Event("cartUpdated"));
};

window.addToCart = function(productId, size, qty = 1) {
  const cart = window.getCart();
  const existingItemIndex = cart.findIndex(item => item.id === productId && item.size === size);

  if (existingItemIndex > -1) {
    cart[existingItemIndex].qty += qty;
  } else {
    cart.push({ id: productId, size: size, qty: qty });
  }

  window.saveCart(cart);
  showToast("ADDED TO SHOPPING CART");
  
  // Automatically open cart drawer to verify
  const cartDrawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("drawer-overlay");
  if (cartDrawer && overlay) {
    overlay.classList.add("open");
    cartDrawer.classList.add("open");
    document.body.style.overflow = "hidden";
  }
};

window.removeFromCart = function(productId, size) {
  let cart = window.getCart();
  cart = cart.filter(item => !(item.id === productId && item.size === size));
  window.saveCart(cart);
  showToast("REMOVED FROM CART");
};

window.updateCartQty = function(productId, size, qty) {
  const cart = window.getCart();
  const index = cart.findIndex(item => item.id === productId && item.size === size);
  if (index > -1) {
    cart[index].qty = Math.max(1, qty);
    window.saveCart(cart);
  }
};

function updateCartDrawerUI() {
  const container = document.getElementById("cart-drawer-items");
  const subtotalEl = document.getElementById("cart-drawer-subtotal");
  const bubble = document.querySelector(".cart-count");
  if (!container) return;

  const cart = window.getCart();
  
  // Update Header bubble
  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  if (bubble) {
    bubble.textContent = totalQty;
    bubble.style.display = totalQty > 0 ? "flex" : "none";
  }

  if (cart.length === 0) {
    container.innerHTML = `<p class="drawer-empty-text">YOUR CART IS CURRENTLY EMPTY.</p>`;
    if (subtotalEl) subtotalEl.textContent = "$0.00";
    return;
  }

  let subtotal = 0;
  let html = "";

  cart.forEach(item => {
    const product = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(p => p.id === item.id) : null;
    if (!product) return;

    const price = product.price;
    subtotal += price * item.qty;

    html += `
      <div class="drawer-item" data-id="${item.id}" data-size="${item.size}">
        <div class="drawer-item-img">
          <img src="${product.images[0]}" alt="${product.name}">
        </div>
        <div class="drawer-item-info">
          <div>
            <h4 class="drawer-item-name">${product.name}</h4>
            <p class="drawer-item-meta">SIZE: ${item.size}</p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
            <div class="drawer-item-qty">
              <button onclick="updateCartQty('${item.id}', '${item.size}', ${item.qty - 1})">-</button>
              <span>${item.qty}</span>
              <button onclick="updateCartQty('${item.id}', '${item.size}', ${item.qty + 1})">+</button>
            </div>
            <p class="drawer-item-price">$${(price * item.qty).toFixed(2)}</p>
          </div>
        </div>
        <button class="drawer-item-remove" onclick="removeFromCart('${item.id}', '${item.size}')">REMOVE</button>
      </div>
    `;
  });

  container.innerHTML = html;
  if (subtotalEl) {
    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  }
}

/* --- Wishlist Core functions --- */
window.getWishlist = function() {
  return JSON.parse(localStorage.getItem("desordre_wishlist")) || [];
};

window.saveWishlist = function(list) {
  localStorage.setItem("desordre_wishlist", JSON.stringify(list));
  updateWishlistDrawerUI();
  window.dispatchEvent(new Event("wishlistUpdated"));
};

window.toggleWishlist = function(productId) {
  let list = window.getWishlist();
  const index = list.indexOf(productId);
  
  if (index > -1) {
    list.splice(index, 1);
    window.saveWishlist(list);
    showToast("REMOVED FROM WISHLIST");
  } else {
    list.push(productId);
    window.saveWishlist(list);
    showToast("ADDED TO WISHLIST");
  }
};

function updateWishlistDrawerUI() {
  const container = document.getElementById("wishlist-drawer-items");
  const bubble = document.querySelector(".wishlist-count");
  if (!container) return;

  const wishlist = window.getWishlist();
  
  if (bubble) {
    bubble.textContent = wishlist.length;
    bubble.style.display = wishlist.length > 0 ? "flex" : "none";
  }

  if (wishlist.length === 0) {
    container.innerHTML = `<p class="drawer-empty-text">YOUR WISHLIST IS EMPTY.</p>`;
    return;
  }

  let html = "";
  wishlist.forEach(id => {
    const product = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(p => p.id === id) : null;
    if (!product) return;

    html += `
      <div class="drawer-item" style="align-items: center;">
        <div class="drawer-item-img">
          <img src="${product.images[0]}" alt="${product.name}">
        </div>
        <div class="drawer-item-info">
          <div>
            <h4 class="drawer-item-name" style="margin-bottom: 2px;">${product.name}</h4>
            <p class="drawer-item-price" style="margin-bottom: 6px;">$${product.price.toFixed(2)}</p>
          </div>
          <button class="btn btn-primary" style="padding: 8px 12px; font-size: 9px; align-self: flex-start; letter-spacing: 1px;" onclick="addWishlistItemToCart('${product.id}')">ADD TO CART</button>
        </div>
        <button class="drawer-item-remove" onclick="toggleWishlist('${product.id}')">REMOVE</button>
      </div>
    `;
  });

  container.innerHTML = html;
}

window.addWishlistItemToCart = function(id) {
  const product = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(p => p.id === id) : null;
  if (!product) return;
  
  // Pick default size (first index)
  const size = product.sizes[0];
  window.addToCart(id, size, 1);
  window.toggleWishlist(id); // Remove from wishlist
};

/* --- Product Search --- */
function initSearch() {
  const openBtn = document.getElementById("open-search");
  const closeBtn = document.getElementById("close-search");
  const overlay = document.getElementById("search-overlay");
  const input = document.getElementById("search-input");
  const resultsContainer = document.getElementById("search-results-grid");

  if (!openBtn || !overlay || !closeBtn) return;

  openBtn.addEventListener("click", (e) => {
    e.preventDefault();
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(() => input.focus(), 300);
  });

  closeBtn.addEventListener("click", () => {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    input.value = "";
    if (resultsContainer) resultsContainer.innerHTML = "";
  });

  if (input && resultsContainer) {
    input.addEventListener("keyup", () => {
      const query = input.value.trim().toLowerCase();
      if (query.length < 2) {
        resultsContainer.innerHTML = "";
        return;
      }

      const matches = typeof PRODUCTS !== 'undefined' ? PRODUCTS.filter(p => p.name.toLowerCase().includes(query)) : [];
      
      if (matches.length === 0) {
        resultsContainer.innerHTML = `<p style="grid-column: 1/-1; color: var(--text-muted); font-size: 13px;">NO PRODUCTS FOUND MATCHING "${query.toUpperCase()}".</p>`;
        return;
      }

      resultsContainer.innerHTML = matches.map(p => `
        <a href="product.html?id=${p.id}" class="search-result-card">
          <img src="${p.images[0]}" alt="${p.name}">
          <h4 class="search-result-name">${p.name}</h4>
          <p class="search-result-price">$${p.price.toFixed(2)}</p>
        </a>
      `).join("");
    });
  }
}

/* --- Newsletter Popup --- */
function initNewsletterPopup() {
  const popup = document.getElementById("newsletter-popup");
  const closeBtn = document.getElementById("close-newsletter-popup");
  const form = document.getElementById("newsletter-popup-form");

  if (!popup || !closeBtn) return;

  const isClosed = localStorage.getItem("desordre_newsletter_closed");
  if (isClosed) return;

  // Trigger popup after 5 seconds
  setTimeout(() => {
    popup.classList.add("open");
  }, 5000);

  const closePopup = () => {
    popup.classList.remove("open");
    localStorage.setItem("desordre_newsletter_closed", "true");
  };

  closeBtn.addEventListener("click", closePopup);
  
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("THANK YOU FOR SUBSCRIBING");
      closePopup();
    });
  }
}

/* --- Back to Top Button --- */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* --- Scroll Reveal Animations --- */
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target); // Unobserve once animated
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  reveals.forEach(el => observer.observe(el));
}

/* --- Toast Notification Utility --- */
window.showToast = function(message) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <span>${message}</span>
    <span style="font-size: 8px; margin-left: 15px; color: var(--text-muted); cursor: pointer;" onclick="this.parentElement.remove()">CLOSE</span>
  `;

  container.appendChild(toast);
  
  // Trigger transition
  setTimeout(() => toast.classList.add("show"), 50);

  // Auto remove after 3.5 seconds
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 500);
  }, 3500);
};
