/* 
================================================================
   DESORDRE — HOME PAGE SCRIPTS
================================================================
*/

document.addEventListener("DOMContentLoaded", () => {
  renderBestSellers();
  initStatsCounter();
  initReviewsSlider();
});

/* --- Render Best Sellers dynamically --- */
function renderBestSellers() {
  const grid = document.getElementById("best-sellers-grid");
  if (!grid) return;

  // Grab the first 4 products
  const bestSellers = typeof PRODUCTS !== 'undefined' ? PRODUCTS.slice(0, 4) : [];
  
  if (bestSellers.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">PRODUCTS NOT FOUND.</p>`;
    return;
  }

  grid.innerHTML = bestSellers.map(product => {
    // Generate star ratings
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
            <p class="product-card-collection">${product.collections[0] || 'DESORDRE CORE'} SERIES / ${starHTML}</p>
          </div>
          <span class="product-card-price">$${product.price.toFixed(2)}</span>
        </div>
      </div>
    `;
  }).join("");

  // Re-run ScrollReveal to catch these new elements
  if (typeof initScrollReveal === "function") {
    setTimeout(initScrollReveal, 100);
  }
}

/* --- Quick Add helper --- */
window.quickAddCart = function(productId) {
  if (typeof PRODUCTS === 'undefined') return;
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  
  // Pick default size
  const size = product.sizes[0];
  window.addToCart(productId, size, 1);
};

/* --- Stat Counter --- */
function initStatsCounter() {
  const statsSection = document.querySelector(".stats-section");
  const counters = document.querySelectorAll(".stat-number");
  
  if (!statsSection || counters.length === 0) return;

  let started = false;

  const countUp = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      const speed = 200; // time duration
      const increment = target / speed;

      const updateCount = () => {
        const value = +counter.innerText.replace("+", "").replace("%", "");
        if (value < target) {
          const newValue = Math.ceil(value + increment);
          // Preserve labels like % or +
          if (counter.getAttribute("data-suffix")) {
            counter.innerText = newValue + counter.getAttribute("data-suffix");
          } else {
            counter.innerText = newValue;
          }
          setTimeout(updateCount, 10);
        } else {
          counter.innerText = target + (counter.getAttribute("data-suffix") || "");
        }
      };
      updateCount();
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        countUp();
        started = true;
        observer.unobserve(statsSection);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(statsSection);
}

/* --- Reviews Slider --- */
function initReviewsSlider() {
  const slides = document.querySelectorAll(".review-slide");
  const prevBtn = document.getElementById("review-prev");
  const nextBtn = document.getElementById("review-next");

  if (slides.length === 0) return;

  let currentIndex = 0;
  let autoPlayInterval;

  const showSlide = (index) => {
    slides.forEach((slide, idx) => {
      slide.classList.toggle("active", idx === index);
    });
  };

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  };

  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  };

  const startAutoPlay = () => {
    autoPlayInterval = setInterval(nextSlide, 6000);
  };

  const stopAutoPlay = () => {
    clearInterval(autoPlayInterval);
  };

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stopAutoPlay();
      nextSlide();
      startAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stopAutoPlay();
      prevSlide();
      startAutoPlay();
    });
  }

  // Initial
  showSlide(currentIndex);
  startAutoPlay();
}
