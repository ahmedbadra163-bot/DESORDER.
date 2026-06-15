/* 
================================================================
   DESORDRE — PRODUCT DETAILS LOGIC
================================================================
*/

let currentProduct = null;
let selectedSize = null;
let currentQty = 1;

document.addEventListener("DOMContentLoaded", () => {
  loadProductDetails();
  initAccordions();
  initSizeModal();
  initImageZoom();
});

/* --- Extract product from URL and Render --- */
function loadProductDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id") || "tshirt-black"; // Fallback to black t-shirt

  if (typeof PRODUCTS === 'undefined') return;

  currentProduct = PRODUCTS.find(p => p.id === productId);

  if (!currentProduct) {
    // Redirect to shop if product ID is invalid
    window.location.href = "shop.html";
    return;
  }

  // Populate basic text fields
  document.getElementById("prod-category").textContent = `${currentProduct.collections[0] || 'DESORDRE CORE'} COLLECTION`;
  document.getElementById("prod-title").textContent = currentProduct.name;
  document.getElementById("prod-price").textContent = `$${currentProduct.price.toFixed(2)}`;
  document.getElementById("prod-desc").textContent = currentProduct.description;

  // Set page meta title dynamically
  document.title = `${currentProduct.name} — DESORDRE`;

  // Render Features list in accordion
  const featuresList = document.getElementById("prod-features-list");
  if (featuresList) {
    featuresList.innerHTML = currentProduct.features.map(f => `<li>${f}</li>`).join("");
  }

  // Populate packaging spec with vector image link
  const packagingSpec = document.getElementById("prod-packaging-spec");
  if (packagingSpec) {
    packagingSpec.innerHTML = `
      <div style="display: flex; gap: 20px; align-items: center; margin-top: 10px;">
        <img src="assets/images/packaging/desordre_box.svg" alt="DESORDRE Box Blueprint" style="width: 120px; border: 1px solid var(--border-color); background-color: #000;">
        <div>
          <p>Every order is dispatched in our signature custom <strong>DESORDRE Matte Black Box</strong>, lined with custom black tissue wrap and sealed with a heavy vinyl logo sticker.</p>
          <p style="margin-top: 5px; font-size: 12px; color: var(--text-muted);">Includes an editorial thank-you card and a unique QR access code card.</p>
        </div>
      </div>
    `;
  }

  // Render Image Gallery
  const mainImg = document.getElementById("main-product-image");
  const thumbRow = document.getElementById("thumbnail-row");

  if (mainImg) {
    mainImg.src = currentProduct.images[0];
    mainImg.alt = currentProduct.name;
  }

  if (thumbRow && currentProduct.images.length > 0) {
    // Generate virtual detailed crops for gallery thumbnails to simulate multi-photo photoshoot
    const virtualImages = [
      currentProduct.images[0],
      currentProduct.images[0] // Detailed crop simulated by changing object-position in CSS
    ];

    thumbRow.innerHTML = virtualImages.map((imgSrc, idx) => `
      <button class="thumbnail-btn ${idx === 0 ? 'active' : ''}" onclick="swapGalleryImage('${imgSrc}', this, ${idx})">
        <img src="${imgSrc}" alt="Thumbnail View" style="${idx === 1 ? 'object-position: top center; object-fit: cover;' : ''}">
      </button>
    `).join("");
  }

  // Render Sizing Selector Capsules
  renderSizeSelector();

  // Wishlist state indicator
  const wishlistBtn = document.getElementById("wishlist-btn");
  if (wishlistBtn) {
    const list = window.getWishlist();
    if (list.includes(currentProduct.id)) {
      wishlistBtn.classList.add("active");
    }

    wishlistBtn.addEventListener("click", () => {
      window.toggleWishlist(currentProduct.id);
      wishlistBtn.classList.toggle("active");
    });
  }

  // Quantity control listeners
  const qtyVal = document.getElementById("qty-value");
  const qtyMinus = document.getElementById("qty-minus");
  const qtyPlus = document.getElementById("qty-plus");

  if (qtyMinus && qtyPlus && qtyVal) {
    qtyMinus.addEventListener("click", () => {
      if (currentQty > 1) {
        currentQty--;
        qtyVal.textContent = currentQty;
      }
    });

    qtyPlus.addEventListener("click", () => {
      currentQty++;
      qtyVal.textContent = currentQty;
    });
  }

  // Add to Cart Button trigger
  const addToCartBtn = document.getElementById("add-to-cart-btn");
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      if (!selectedSize) {
        showToast("PLEASE SELECT A SIZE BEFORE ADDING TO CART.");
        return;
      }
      window.addToCart(currentProduct.id, selectedSize, currentQty);
    });
  }

  // Render reviews & Related products
  renderReviewsList();
  initReviewForm();
  renderRelatedProducts();
}

/* --- swap Gallery Image --- */
window.swapGalleryImage = function(src, btn, index) {
  const mainImg = document.getElementById("main-product-image");
  if (!mainImg) return;

  mainImg.src = src;
  
  // Crop view simulation for the second thumbnail
  if (index === 1) {
    mainImg.style.objectFit = "cover";
    mainImg.style.objectPosition = "top center";
  } else {
    mainImg.style.objectFit = "contain";
    mainImg.style.objectPosition = "center center";
  }

  document.querySelectorAll(".thumbnail-btn").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
};

/* --- Render Size selection capsules --- */
function renderSizeSelector() {
  const container = document.getElementById("size-capsules-container");
  if (!container) return;

  container.innerHTML = currentProduct.sizes.map(size => {
    const stockQty = currentProduct.stock[size] || 0;
    const isDisabled = stockQty === 0;
    
    return `
      <div>
        <input type="radio" name="size" id="size-chip-${size}" class="size-capsule-input" value="${size}" ${isDisabled ? 'disabled' : ''}>
        <label for="size-chip-${size}" class="size-capsule-label ${isDisabled ? 'disabled' : ''}" onclick="selectProductSize('${size}', ${stockQty})">${size}</label>
      </div>
    `;
  }).join("");
}

window.selectProductSize = function(size, stockQty) {
  selectedSize = size;
  
  // Update Stock Indicator reactively
  const stockInd = document.getElementById("stock-status");
  if (!stockInd) return;

  stockInd.style.display = "block";
  if (stockQty === 0) {
    stockInd.textContent = "OUT OF STOCK";
    stockInd.className = "stock-indicator low-stock";
  } else if (stockQty <= 5) {
    stockInd.textContent = `LOW STOCK — ONLY ${stockQty} LEFT`;
    stockInd.className = "stock-indicator low-stock";
  } else {
    stockInd.textContent = "IN STOCK";
    stockInd.className = "stock-indicator in-stock";
  }
};

/* --- Image Zoom Magnifier --- */
function initImageZoom() {
  const wrapper = document.querySelector(".main-image-wrapper");
  const img = document.querySelector(".main-image");
  
  if (!wrapper || !img) return;

  wrapper.addEventListener("mousemove", (e) => {
    const rect = wrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xPercent = (x / rect.width) * 100;
    const yPercent = (y / rect.height) * 100;

    img.style.transformOrigin = `${xPercent}% ${yPercent}%`;
    img.style.transform = "scale(2)";
  });

  wrapper.addEventListener("mouseleave", () => {
    img.style.transform = "scale(1)";
    img.style.transformOrigin = "center center";
  });
}

/* --- Accordions --- */
function initAccordions() {
  const headers = document.querySelectorAll(".accordion-header");
  headers.forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const body = item.querySelector(".accordion-body");
      
      const isOpen = item.classList.contains("active");
      
      // Close other items
      document.querySelectorAll(".accordion-item").forEach(el => {
        el.classList.remove("active");
        el.querySelector(".accordion-body").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("active");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });
}

/* --- Size Guide modal --- */
function initSizeModal() {
  const openBtn = document.getElementById("size-chart-btn");
  const modal = document.getElementById("size-modal");
  const closeBtn = document.getElementById("size-modal-close");

  if (!openBtn || !modal || !closeBtn) return;

  openBtn.addEventListener("click", () => {
    modal.classList.add("open");
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("open");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

/* --- Render Product Reviews --- */
function renderReviewsList() {
  const container = document.getElementById("reviews-list-container");
  if (!container) return;

  const reviews = currentProduct.reviews;
  
  if (reviews.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted); font-size: 14px;">THERE ARE NO REVIEWS YET. BE THE FIRST TO EXPRESS YOUR VALUATION.</p>`;
    return;
  }

  container.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-card-header">
        <span class="review-card-author">${r.author}</span>
        <span class="review-card-date">${r.date}</span>
      </div>
      <div class="review-card-stars">` + "★".repeat(r.rating) + "☆".repeat(5 - r.rating) + `</div>
      <p class="review-card-text">"${r.text}"</p>
    </div>
  `).join("");
}

/* --- Initialize Review Form --- */
function initReviewForm() {
  const stars = document.querySelectorAll(".star-rating-select span");
  const form = document.getElementById("product-review-form");
  let selectedRating = 5;

  stars.forEach(star => {
    star.addEventListener("click", () => {
      selectedRating = parseInt(star.getAttribute("data-rating"));
      stars.forEach(s => {
        const ratingVal = parseInt(s.getAttribute("data-rating"));
        s.classList.toggle("selected", ratingVal <= selectedRating);
      });
    });
  });

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const author = document.getElementById("review-author-name").value.trim();
      const text = document.getElementById("review-comment").value.trim();

      if (!author || !text) return;

      // Add to review database array
      currentProduct.reviews.unshift({
        author: author,
        rating: selectedRating,
        date: new Date().toISOString().split('T')[0],
        text: text
      });

      // Reset form
      form.reset();
      stars.forEach(s => s.classList.add("selected")); // Reset stars back to 5
      selectedRating = 5;

      // Re-render
      renderReviewsList();
      showToast("THANK YOU. YOUR REVIEW WAS SUBMITTED.");
    });
  }
}

/* --- Render Related Products --- */
function renderRelatedProducts() {
  const grid = document.getElementById("related-products-grid");
  if (!grid) return;

  // Grab products in the same collections excluding current
  const related = typeof PRODUCTS !== 'undefined' ? PRODUCTS.filter(p => p.id !== currentProduct.id && p.collections.some(c => currentProduct.collections.includes(c))).slice(0, 4) : [];

  if (related.length === 0) {
    // Fallback to general list if collection matches are empty
    const fallback = PRODUCTS.filter(p => p.id !== currentProduct.id).slice(0, 4);
    grid.innerHTML = renderProductsMarkup(fallback);
  } else {
    grid.innerHTML = renderProductsMarkup(related);
  }

  // Restart reveal effects
  if (typeof initScrollReveal === "function") {
    setTimeout(initScrollReveal, 100);
  }
}

function renderProductsMarkup(list) {
  return list.map(product => {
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
}
