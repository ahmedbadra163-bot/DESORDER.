/* 
================================================================
   DESORDRE — CHECKOUT & ORDER TRACKING LOGIC
================================================================
*/

document.addEventListener("DOMContentLoaded", () => {
  // Determine if we are on checkout or tracking page
  if (document.getElementById("checkout-form")) {
    initCheckoutPage();
  }
  
  if (document.getElementById("tracking-search-form") || document.getElementById("order-tracking-view")) {
    initTrackingPage();
  }
});

/* --- Checkout Page Logic --- */
function initCheckoutPage() {
  const summaryList = document.getElementById("checkout-summary-items");
  const subtotalEl = document.getElementById("checkout-subtotal");
  const discountEl = document.getElementById("checkout-discount");
  const shippingEl = document.getElementById("checkout-shipping");
  const totalEl = document.getElementById("checkout-total");
  
  const couponInput = document.getElementById("coupon-code-input");
  const applyCouponBtn = document.getElementById("apply-coupon-btn");
  const checkoutForm = document.getElementById("checkout-form");
  
  if (!summaryList) return;

  let cart = window.getCart();
  if (cart.length === 0) {
    showToast("YOUR CART IS EMPTY. RETURNING TO ARCHIVE.");
    setTimeout(() => {
      window.location.href = "shop.html";
    }, 2000);
    return;
  }

  // Handle shipping choice changes
  const shippingRadios = document.querySelectorAll('input[name="shipping_method"]');
  shippingRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      calculateCheckoutTotal();
    });
  });

  // Handle coupon application
  if (applyCouponBtn && couponInput) {
    applyCouponBtn.addEventListener("click", () => {
      const code = couponInput.value.trim().toUpperCase();
      if (code === "DESORDRE15") {
        localStorage.setItem("desordre_active_coupon", "0.15");
        showToast("DESORDRE15 (15% OFF) COUPON CODE APPLIED");
        calculateCheckoutTotal();
      } else {
        showToast("INVALID COUPON CODE.");
      }
    });
  }

  // Pre-load active coupon if exists
  const activeDiscount = localStorage.getItem("desordre_active_coupon");
  if (activeDiscount && couponInput) {
    couponInput.value = "DESORDRE15";
  }

  // Form submit handler
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const email = document.getElementById("checkout-email").value.trim();
      const firstName = document.getElementById("checkout-firstname").value.trim();
      const lastName = document.getElementById("checkout-lastname").value.trim();
      const address = document.getElementById("checkout-address").value.trim();
      const city = document.getElementById("checkout-city").value.trim();
      const zip = document.getElementById("checkout-zip").value.trim();
      const country = document.getElementById("checkout-country").value;
      
      const shippingMethodVal = document.querySelector('input[name="shipping_method"]:checked').value;
      const shippingCost = shippingMethodVal === "express" ? 25 : 0;
      
      // Calculate totals
      let subtotal = 0;
      const checkoutItems = cart.map(item => {
        const product = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(p => p.id === item.id) : null;
        if (product) {
          subtotal += product.price * item.qty;
          return {
            id: item.id,
            name: product.name,
            price: product.price,
            size: item.size,
            qty: item.qty,
            image: product.images[0]
          };
        }
        return null;
      }).filter(Boolean);

      const discountRate = parseFloat(localStorage.getItem("desordre_active_coupon") || "0");
      const discount = subtotal * discountRate;
      const total = subtotal - discount + shippingCost;

      // Generate order ID
      const orderId = `DES-${Math.floor(100000 + Math.random() * 900000)}`;

      const orderData = {
        orderId: orderId,
        date: new Date().toISOString(),
        customer: {
          email, firstName, lastName, address, city, zip, country
        },
        items: checkoutItems,
        subtotal,
        discount,
        shippingCost,
        total,
        status: "Processing" // Initial status
      };

      // Save order to order database in localStorage
      const orders = JSON.parse(localStorage.getItem("desordre_orders")) || [];
      orders.push(orderData);
      localStorage.setItem("desordre_orders", JSON.stringify(orders));
      localStorage.setItem("desordre_latest_order", orderId);

      // Clear cart and coupons
      window.saveCart([]);
      localStorage.removeItem("desordre_active_coupon");

      showToast("ORDER PLACED. ROUTING TO SHIPMENT PORTAL.");
      
      setTimeout(() => {
        window.location.href = `tracking.html?orderId=${orderId}`;
      }, 1500);
    });
  }

  // Initial Calculation
  calculateCheckoutTotal();

  function calculateCheckoutTotal() {
    cart = window.getCart();
    if (cart.length === 0) return;

    let subtotal = 0;
    let html = "";

    cart.forEach(item => {
      const product = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find(p => p.id === item.id) : null;
      if (!product) return;

      subtotal += product.price * item.qty;

      html += `
        <div class="summary-item">
          <div class="summary-item-img">
            <img src="${product.images[0]}" alt="${product.name}">
          </div>
          <div class="summary-item-info">
            <div style="display: flex; justify-content: space-between; font-weight: 600;">
              <span>${product.name}</span>
              <span>$${(product.price * item.qty).toFixed(2)}</span>
            </div>
            <span style="color: var(--text-muted); font-size: 11px;">SIZE: ${item.size} / QTY: ${item.qty}</span>
          </div>
        </div>
      `;
    });

    summaryList.innerHTML = html;
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    // Discount calculations
    const discountRate = parseFloat(localStorage.getItem("desordre_active_coupon") || "0");
    const discount = subtotal * discountRate;
    if (discountEl) {
      discountEl.textContent = discount > 0 ? `-$${discount.toFixed(2)}` : "$0.00";
    }

    // Shipping calculations
    const shippingMethodVal = document.querySelector('input[name="shipping_method"]:checked').value;
    const shippingCost = shippingMethodVal === "express" ? 25 : 0;
    if (shippingEl) {
      shippingEl.textContent = shippingCost > 0 ? `$${shippingCost.toFixed(2)}` : "FREE";
    }

    // Grand total
    const grandTotal = subtotal - discount + shippingCost;
    if (totalEl) totalEl.textContent = `$${grandTotal.toFixed(2)}`;
  }
}

/* --- Tracking Page Logic --- */
function initTrackingPage() {
  const searchForm = document.getElementById("tracking-search-form");
  const searchInput = document.getElementById("tracking-search-input");
  
  const trackView = document.getElementById("order-tracking-view");
  const promptView = document.getElementById("order-tracking-prompt");
  
  const orderIdEl = document.getElementById("tracked-order-id");
  const orderDateEl = document.getElementById("tracked-order-date");
  const orderStatusEl = document.getElementById("tracked-order-status");
  
  const stepNodes = document.querySelectorAll(".progress-step");
  const itemsContainer = document.getElementById("tracked-items-list");
  
  const subtotalEl = document.getElementById("tracked-subtotal");
  const discountEl = document.getElementById("tracked-discount");
  const shippingEl = document.getElementById("tracked-shipping");
  const totalEl = document.getElementById("tracked-total");
  
  const addressEl = document.getElementById("tracked-address");

  const performLookup = (id) => {
    if (!id) return;
    
    let orders = JSON.parse(localStorage.getItem("desordre_orders")) || [];
    let order = orders.find(o => o.orderId.toUpperCase() === id.toUpperCase());
    
    // Simulate fallback mock order if lookup is valid format but missing in DB for preview convenience
    if (!order && id.toUpperCase().startsWith("DES-")) {
      order = {
        orderId: id.toUpperCase(),
        date: new Date(Date.now() - 3600000 * 5).toISOString(), // Placed 5 hours ago
        customer: {
          firstName: "Alex",
          lastName: "K.",
          address: "88 Luxury Avenue",
          city: "New York",
          zip: "10001",
          country: "United States"
        },
        items: [
          {
            id: "tshirt-black",
            name: "DESORDRE OVERSIZED T-SHIRT - BLACK",
            price: 95,
            size: "M",
            qty: 1,
            image: "assets/images/products/tshirt_black.png"
          },
          {
            id: "hoodie-black",
            name: "DESORDRE SIGNATURE HOODIE - BLACK",
            price: 180,
            size: "L",
            qty: 1,
            image: "assets/images/products/hoodie_black.png"
          }
        ],
        subtotal: 275.00,
        discount: 41.25,
        shippingCost: 0.00,
        total: 233.75,
        status: "Shipped" // Mock stage
      };
    }

    if (order) {
      if (promptView) promptView.style.display = "none";
      if (trackView) trackView.style.display = "block";
      
      // Populate basic info
      if (orderIdEl) orderIdEl.textContent = order.orderId;
      if (orderDateEl) orderDateEl.textContent = new Date(order.date).toLocaleDateString() + " " + new Date(order.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
      if (orderStatusEl) orderStatusEl.textContent = order.status.toUpperCase();
      
      // Update Visual Steps
      // Status options: Placed, Processing, Shipped, Delivered
      const statusMap = {
        "Placed": 1,
        "Processing": 2,
        "Shipped": 3,
        "Delivered": 4
      };
      
      const currentStepVal = statusMap[order.status] || 2;
      
      stepNodes.forEach((node, idx) => {
        const stepNum = idx + 1;
        node.className = "progress-step"; // Reset
        if (stepNum < currentStepVal) {
          node.classList.add("completed");
        } else if (stepNum === currentStepVal) {
          node.classList.add("current");
        }
      });

      // Render Order items list
      if (itemsContainer) {
        itemsContainer.innerHTML = order.items.map(item => `
          <div class="summary-item">
            <div class="summary-item-img">
              <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="summary-item-info">
              <div style="display: flex; justify-content: space-between; font-weight: 600;">
                <span>${item.name}</span>
                <span>$${(item.price * item.qty).toFixed(2)}</span>
              </div>
              <span style="color: var(--text-muted); font-size: 11px;">SIZE: ${item.size} / QTY: ${item.qty}</span>
            </div>
          </div>
        `).join("");
      }

      // Render Prices
      if (subtotalEl) subtotalEl.textContent = `$${order.subtotal.toFixed(2)}`;
      if (discountEl) discountEl.textContent = order.discount > 0 ? `-$${order.discount.toFixed(2)}` : "$0.00";
      if (shippingEl) shippingEl.textContent = order.shippingCost > 0 ? `$${order.shippingCost.toFixed(2)}` : "FREE";
      if (totalEl) totalEl.textContent = `$${order.total.toFixed(2)}`;

      // Render Address
      if (addressEl) {
        const c = order.customer;
        addressEl.innerHTML = `${c.firstName} ${c.lastName}<br>${c.address}<br>${c.city}, ${c.zip}<br>${c.country}`;
      }
    } else {
      showToast("ORDER NOT FOUND. CHECK IDENTIFIER FORMAT.");
      if (trackView) trackView.style.display = "none";
      if (promptView) promptView.style.display = "block";
    }
  };

  // Check query parameter for order ID on load
  const urlParams = new URLSearchParams(window.location.search);
  const qId = urlParams.get("orderId");
  if (qId) {
    if (searchInput) searchInput.value = qId;
    performLookup(qId);
  } else {
    // Check if there's a latest order in local storage
    const latestId = localStorage.getItem("desordre_latest_order");
    if (latestId) {
      if (searchInput) searchInput.value = latestId;
      performLookup(latestId);
    }
  }

  // Bind lookup form submit
  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = searchInput.value.trim();
      performLookup(val);
    });
  }
}
