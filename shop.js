/* 
================================================================
   DESORDRE — SHOP PAGE LOGIC
================================================================
*/

document.addEventListener("DOMContentLoaded", () => {
  initShopFilters();
});

function initShopFilters() {
  const grid = document.getElementById("shop-catalog-grid");
  const countEl = document.getElementById("results-count");
  const sortSelect = document.getElementById("sort-select");
  const toggleBtn = document.getElementById("filter-toggle-btn");
  const sidebar = document.getElementById("filter-sidebar");
  
  if (!grid) return;

  // Initial state variables
  let activeCollections = [];
  let activeSizes = [];
  let activePriceRange = "all";

  // Parse URL query parameter e.g., shop.html?collection=essential
  const urlParams = new URLSearchParams(window.location.search);
  const initialCollection = urlParams.get("collection");
  if (initialCollection) {
    activeCollections.push(capitalizeFirstLetter(initialCollection));
    // Check corresponding checkbox in the HTML
    const checkbox = document.querySelector(`.collection-checkbox[value="${capitalizeFirstLetter(initialCollection)}"]`);
    if (checkbox) checkbox.checked = true;
  }

  // Bind sidebar toggle button
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("hidden");
      // For mobile support, we toggle a separate open class
      sidebar.classList.toggle("open-mobile");
      
      const toggleText = toggleBtn.querySelector("span");
      if (toggleText) {
        toggleText.textContent = sidebar.classList.contains("hidden") ? "SHOW FILTERS" : "HIDE FILTERS";
      }
    });
  }

  // Bind collection checkboxes
  const collectionCheckboxes = document.querySelectorAll(".collection-checkbox");
  collectionCheckboxes.forEach(cb => {
    cb.addEventListener("change", () => {
      if (cb.checked) {
        activeCollections.push(cb.value);
      } else {
        activeCollections = activeCollections.filter(c => c !== cb.value);
      }
      filterAndRender();
    });
  });

  // Bind size chip checkboxes
  const sizeCheckboxes = document.querySelectorAll(".size-chip-checkbox");
  sizeCheckboxes.forEach(cb => {
    cb.addEventListener("change", () => {
      if (cb.checked) {
        activeSizes.push(cb.value);
      } else {
        activeSizes = activeSizes.filter(s => s !== cb.value);
      }
      filterAndRender();
    });
  });

  // Bind price radio buttons
  const priceRadios = document.querySelectorAll(".price-radio");
  priceRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        activePriceRange = radio.value;
        filterAndRender();
      }
    });
  });

  // Bind sort select
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      filterAndRender();
    });
  }

  // Initial render on load
  filterAndRender();

  /* Core Filter and Sort Logic */
  function filterAndRender() {
    if (typeof PRODUCTS === 'undefined') return;

    let filtered = [...PRODUCTS];

    // 1. Filter by collections
    if (activeCollections.length > 0) {
      filtered = filtered.filter(p => p.collections.some(c => activeCollections.includes(c)));
    }

    // 2. Filter by sizes
    if (activeSizes.length > 0) {
      filtered = filtered.filter(p => p.sizes.some(s => activeSizes.includes(s)));
    }

    // 3. Filter by price ranges
    if (activePriceRange !== "all") {
      filtered = filtered.filter(p => {
        if (activePriceRange === "low") return p.price < 100;
        if (activePriceRange === "med") return p.price >= 100 && p.price <= 150;
        if (activePriceRange === "high") return p.price > 150;
        return true;
      });
    }

    // 4. Sort products
    const sortBy = sortSelect ? sortSelect.value : "featured";
    if (sortBy === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    // Update results counter
    if (countEl) {
      countEl.textContent = `${filtered.length} PRODUCT${filtered.length !== 1 ? 'S' : ''} FOUND`;
    }

    // 5. Render products to grid
    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 80px 0; font-size: 14px;">NO PRODUCTS COMPLY WITH SELECTED FILTER PREFERENCES.</p>`;
      return;
    }

    grid.innerHTML = filtered.map(product => {
      const fullStars = Math.floor(product.rating);
      const starHTML = `<span style="font-size: 10px; color: var(--text-color);">` + "★".repeat(fullStars) + "☆".repeat(5 - fullStars) + `</span>`;
      
      return `
        <div class="product-card reveal">
          <div class="product-card-img-wrapper">
            <a href="product.html?id=${product.id}">
              <img src="${product.images[0]}" alt="${product.name}" class="product-card-img">
            </a>
            <div class="product-card-actions">
              <button class="product-card-action-btn" onclick="toggleWishlist('${product.id}')" aria-label="Add to Wishlist">
                <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              </button>
              <button class="product-card-action-btn" onclick="quickAddCart('${product.id}')" aria-label="Quick Add to Cart">
                <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
              </button>
            </div>
          </div>
          <div class="product-card-info">
            <div style="flex: 1;">
              <a href="product.html?id=${product.id}">
                <h3 class="product-card-name">${product.name}</h3>
              </a>
              <p class="product-card-collection">${product.collections.join(" & ") || 'DESORDRE CORE'} / ${starHTML}</p>
            </div>
            <span class="product-card-price">$${product.price.toFixed(2)}</span>
          </div>
        </div>
      `;
    }).join("");

    // Trigger reveal transitions
    if (typeof initScrollReveal === "function") {
      setTimeout(initScrollReveal, 50);
    }
  }
}

// Helpers
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}
