/* --- PRODUCT DATABASE --- */
const products = [
  {
    id: "disorder-metal-tee",
    name: "\u201cDISORDER\u201d Heavy Metal Logo Tee",
    price: 22.90,
    collection: "mainline",
    description: "Official DISORDER graphic heavy metal signature print tee. Premium raw edge patina, vintage washed heavyweight cotton fabric, dropped shoulders, relaxed boxy silhouette. Made in very limited quantities.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "assets/images/media__1781474976874.jpg",
      "assets/images/media__1781475026825.jpg"
    ],
    soldOut: false
  },
  {
    id: "travis-selvedge-denim",
    name: "\u201cTravis Type\u201d Straight-Leg Selvedge Denim",
    price: 150.00,
    collection: "mainline",
    description: "Custom distressing and hardware application. straight-leg silhouette, premium raw selvedge denim.",
    sizes: ["28", "30", "32", "34", "36"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/0D86B2AB-C382-4190-A65F-504338D2DCE8.heic?v=1776981449&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_3899.jpg?v=1776990972&width=800"
    ],
    soldOut: true
  },
  {
    id: "yota-hat",
    name: '"YOTA" Hat',
    price: 45.00,
    collection: "mainline",
    description: "Custom distressing and hardware application. Adjustable buckle strap. Raw finishes.",
    sizes: ["O/S"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6275.jpg?v=1779513763&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6280.jpg?v=1779513763&width=800"
    ],
    soldOut: true
  },
  {
    id: "blister-hoodie-black",
    name: '"BLISTER" Black Hoodie',
    price: 90.00,
    collection: "mainline",
    description: "Heavily distressed seams, enzyme wash, heavy weight French Terry fabric. Oversized streetwear fit.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6441.jpg?v=1779511075&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6441.jpg?v=1779511075&width=800"
    ],
    soldOut: true
  },
  {
    id: "pop-up-hoodie-grey",
    name: '"SS26 POP UP" Hoodie Heather Grey',
    price: 90.00,
    collection: "mainline",
    description: "Screenprinted graphic details, loose fit silhouette, heavy cotton loopback. Perfect for capsule styling.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6447.jpg?v=1779511079&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6447.jpg?v=1779511079&width=800"
    ],
    soldOut: true
  },
  {
    id: "reverence-classic-t",
    name: '"REVERENCE" 90s Classic T',
    price: 55.00,
    collection: "mainline",
    description: "Distressed collar and hems, pigment dyed single jersey, relaxed fit, screenprinted chest motif.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6472.jpg?v=1779511060&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6472.jpg?v=1779511060&width=800"
    ],
    soldOut: true
  },
  {
    id: "headcase-classic-t",
    name: '"HEADCASE" 90s Classic T',
    price: 55.00,
    collection: "mainline",
    description: "High density graphic print on front and back, heavy cotton open-end yarn, loose shoulder drop.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6452.jpg?v=1779511066&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6452.jpg?v=1779511066&width=800"
    ],
    soldOut: true
  },
  {
    id: "bad-jazz-t-black",
    name: '"BAD JAZZ" Black T',
    price: 55.00,
    collection: "mainline",
    description: "Vintage washed single jersey, distressed crewneck, drop shoulder fit, front typography print.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6459.jpg?v=1779511071&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_6459.jpg?v=1779511071&width=800"
    ],
    soldOut: true
  },
  {
    id: "baseline-90s-classic-t",
    name: "90s Classic T",
    price: 55.00,
    collection: "mainline",
    description: "Premium washed cotton blank, worn edges, relaxed boxy vintage fit.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/tamed_1.12.1.jpg?v=1776981437&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_3877.heic?v=1776990959&width=800"
    ],
    soldOut: true
  },
  {
    id: "vintage-iron-horse-tee",
    name: "70s Iron Horse Saloon T",
    price: 400.00,
    collection: "vintage",
    description: "Ultra-rare vintage single-stitch Harley Davidson graphic tee from the 70s. Premium archival fade.",
    sizes: ["L"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/IMG_2858.jpg?v=1775690052&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_2859.jpg?v=1775690052&width=800"
    ],
    soldOut: true
  },
  {
    id: "vintage-dare-camo-tee",
    name: "90s DARE program T (CAMO)",
    price: 50.00,
    collection: "vintage",
    description: "Classic D.A.R.E. anti-drug promo tee in rare forest camouflage print. Authentic single stitch details.",
    sizes: ["M", "L"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/IMG_2853.jpg?v=1775690249&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_2853.jpg?v=1775690249&width=800"
    ],
    soldOut: true
  },
  {
    id: "vintage-shake-up-tee",
    name: "00s Shake it up T",
    price: 55.00,
    collection: "vintage",
    description: "Y2K graphic print single-stitch cotton tee, authentic vintage wear.",
    sizes: ["M"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/IMG_2852_41e9519e-ed99-42e4-8662-604689bd353d.jpg?v=1775690278&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_2852_41e9519e-ed99-42e4-8662-604689bd353d.jpg?v=1775690278&width=800"
    ],
    soldOut: true
  },
  {
    id: "vintage-tweaker-tee",
    name: "90s Tweaker T",
    price: 55.00,
    collection: "vintage",
    description: "90s alternative rock subculture tee, distressed charcoal fabric, raw edge details.",
    sizes: ["L", "XL"],
    images: [
      "https://tamedpsychotic.com/cdn/shop/files/IMG_2869.jpg?v=1775690390&width=800",
      "https://tamedpsychotic.com/cdn/shop/files/IMG_2870.jpg?v=1775690391&width=800"
    ],
    soldOut: true
  }
];

/* --- APPLICATION STATES --- */
let cart = JSON.parse(localStorage.getItem('disorder_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('disorder_wishlist')) || [];
let currentCurrency = localStorage.getItem('disorder_currency') || 'MAD';
let selectedShopCollection = 'all';

/* --- INITIALIZATION --- */
window.addEventListener('DOMContentLoaded', () => {
  const fill = document.getElementById('preloader-fill');
  const preloader = document.getElementById('preloader');
  let progress = 0;
  const progressTimer = setInterval(() => {
    progress += 4;
    fill.style.width = progress + '%';
    if (progress >= 100) {
      clearInterval(progressTimer);
      setTimeout(() => {
        preloader.classList.add('fade-out');
        document.body.classList.remove('preloader-active');
      }, 300);
    }
  }, 20);

  const selector = document.getElementById('currency-selector');
  if (selector) selector.value = currentCurrency;

  updateCartCount();
  updateWishlistCount();
  initHomeFeatured();
  initCountdown();
  handleHashRoute();
  updateThemeTogglerIcon();

  /* --- DRAWERS TRIGGERS --- */
  document.getElementById('cart-icon').addEventListener('click', () => {
    renderCartDrawer();
    openDrawer('cart-drawer');
  });
  document.getElementById('cart-close-btn').addEventListener('click', closeAllDrawers);

  document.getElementById('wishlist-icon').addEventListener('click', () => {
    renderWishlistDrawer();
    openDrawer('wishlist-drawer');
  });
  document.getElementById('wishlist-close-btn').addEventListener('click', closeAllDrawers);

  document.getElementById('search-icon').addEventListener('click', () => {
    openDrawer('search-drawer');
    setTimeout(() => searchInput.focus(), 100);
  });
  document.getElementById('search-close-btn').addEventListener('click', closeAllDrawers);

  document.getElementById('menu-toggle-btn').addEventListener('click', () => {
    openDrawer('mobile-menu-drawer');
  });
  document.getElementById('menu-close-btn').addEventListener('click', closeAllDrawers);

  document.getElementById('drawer-overlay').addEventListener('click', closeAllDrawers);
  document.getElementById('quick-add-close').addEventListener('click', () => {
    document.getElementById('quick-add-modal-wrapper').classList.remove('active');
  });
  document.getElementById('checkout-modal-close').addEventListener('click', () => {
    checkoutWrapper.classList.remove('active');
  });

  /* Checkout btn */
  const checkoutBtn = document.getElementById('checkout-btn');
  checkoutBtn.addEventListener('click', () => {
    closeAllDrawers();
    const summary = document.getElementById('checkout-summary-container');
    let itemsHtml = '';
    cart.forEach(item => {
      itemsHtml += `
        <div class="checkout-summary-row">
          <span>${item.name} (${item.size}) &times; ${item.qty}</span>
          <span>${formatPrice(item.price * item.qty)}</span>
        </div>
      `;
    });
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const shippingValue = subtotal > 100 ? 0 : 15;
    summary.innerHTML = `
      <h3 class="drawer-title" style="font-size:12px; margin-bottom:15px; border-bottom:1px solid var(--border-color); padding-bottom:8px;">Order Details</h3>
      ${itemsHtml}
      <div class="checkout-summary-row" style="margin-top:12px; border-top:1px dashed var(--border-color); padding-top:8px;">
        <span>Subtotal</span><span>${formatPrice(subtotal)}</span>
      </div>
      <div class="checkout-summary-row">
        <span>Shipping</span><span>${shippingValue === 0 ? 'FREE' : formatPrice(shippingValue)}</span>
      </div>
      <div class="checkout-summary-row total">
        <span>Total</span><span>${formatPrice(subtotal + shippingValue)}</span>
      </div>
    `;
    checkoutWrapper.classList.add('active');
  });

  /* Theme toggle */
  const themeBtn = document.getElementById('theme-toggle-btn');
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('disorder_theme', isDark ? 'dark' : 'light');
    updateThemeTogglerIcon();
  });

  /* Back to top */
  const backToTopBtn = document.getElementById('back-to-top-btn');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('active');
    } else {
      backToTopBtn.classList.remove('active');
    }
  });
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* Search */
  searchInput.addEventListener('input', () => {
    const val = searchInput.value.trim().toLowerCase();
    searchClear.style.display = val.length > 0 ? 'block' : 'none';
    if (val.length === 0) {
      document.getElementById('search-results-container').innerHTML = '';
      return;
    }
    const matches = products.filter(p => p.name.toLowerCase().includes(val) || p.description.toLowerCase().includes(val));
    renderSearchResults(matches);
  });
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.style.display = 'none';
    document.getElementById('search-results-container').innerHTML = '';
  });
});

const checkoutWrapper = document.getElementById('checkout-modal-wrapper');

/* --- CURRENCY CONVERTER --- */
function changeCurrency(val) {
  currentCurrency = val;
  localStorage.setItem('disorder_currency', val);
  handleHashRoute();
  renderCartDrawer();
}

function formatPrice(value) {
  if (currentCurrency === 'MAD') {
    if (value === 22.90) return '229 DH';
    return Math.round(value * 10) + ' DH';
  } else {
    if (value === 22.90) return '$22.90 USD';
    return '$' + value.toFixed(2) + ' USD';
  }
}

/* --- ROUTER --- */
window.addEventListener('hashchange', handleHashRoute);

function handleHashRoute() {
  const hash = window.location.hash || '#home';
  const route = hash.split('?')[0];
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  if (route === '#home') document.querySelector('.nav-link[href="#home"]')?.classList.add('active');
  else if (route === '#collections') document.querySelector('.nav-link[href="#collections"]')?.classList.add('active');
  else if (route === '#shop') {
    const params = getHashParams();
    const col = params.collection || 'all';
    const link = document.querySelector(`.nav-link[onclick*="'${col}'"]`);
    if (link) link.classList.add('active');
  }
  closeAllDrawers();
  if (route === '#home') switchView('view-home');
  else if (route === '#collections') switchView('view-collections');
  else if (route === '#shop') {
    const params = getHashParams();
    selectedShopCollection = params.collection || 'all';
    renderShopGrid();
    switchView('view-shop');
  } else if (route === '#product') {
    const params = getHashParams();
    renderProductDetail(params.id);
    switchView('view-product');
  } else if (route === '#contact') switchView('view-contact');
}

function switchView(viewId) {
  const panels = document.querySelectorAll('.view-panel');
  const targetPanel = document.getElementById(viewId);
  panels.forEach(p => {
    if (p.classList.contains('active')) {
      p.classList.add('fade-out');
      setTimeout(() => p.classList.remove('active', 'fade-out'), 250);
    }
  });
  setTimeout(() => {
    targetPanel.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 250);
}

function navigate(route, param = null) {
  if (route === 'home') window.location.hash = '#home';
  else if (route === 'collections') window.location.hash = '#collections';
  else if (route === 'shop') window.location.hash = `#shop?collection=${param || 'all'}`;
  else if (route === 'product') window.location.hash = `#product?id=${param}`;
  else if (route === 'contact') window.location.hash = '#contact';
}

function getHashParams() {
  const hash = window.location.hash;
  const params = {};
  if (hash.includes('?')) {
    const query = hash.split('?')[1];
    query.split('&').forEach(v => {
      const pair = v.split('=');
      params[pair[0]] = decodeURIComponent(pair[1]);
    });
  }
  return params;
}

function scrollToFeatured() {
  const featured = document.getElementById('featured-products-section');
  if (featured) featured.scrollIntoView({ behavior: 'smooth' });
}

/* --- COUNTDOWN TIMER --- */
function initCountdown() {
  let timeLeft = 2 * 3600 + 45 * 60 + 12;
  const timerInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) { clearInterval(timerInterval); return; }
    const h = Math.floor(timeLeft / 3600);
    const m = Math.floor((timeLeft % 3600) / 60);
    const s = timeLeft % 60;
    const th = document.getElementById('timer-hours');
    const tm = document.getElementById('timer-minutes');
    const ts = document.getElementById('timer-seconds');
    if (th) th.textContent = String(h).padStart(2, '0');
    if (tm) tm.textContent = String(m).padStart(2, '0');
    if (ts) ts.textContent = String(s).padStart(2, '0');
  }, 1000);
}

/* --- TESTIMONIALS SLIDER --- */
let currentTestimonialIdx = 0;
function moveTestimonial(direction) {
  const slides = document.querySelectorAll('.testimonial-slide');
  if (slides.length === 0) return;
  slides[currentTestimonialIdx].classList.remove('active');
  currentTestimonialIdx = (currentTestimonialIdx + direction + slides.length) % slides.length;
  slides[currentTestimonialIdx].classList.add('active');
}

/* --- FAQ --- */
function toggleFaq(element) { element.classList.toggle('active'); }

/* --- TABBED GRIDS --- */
function initHomeFeatured() { toggleHomeTab('mainline'); }

function toggleHomeTab(collectionType) {
  const tabMainline = document.getElementById('tab-mainline');
  const tabVintage = document.getElementById('tab-vintage');
  const grid = document.getElementById('home-product-grid');
  tabMainline.classList.toggle('active', collectionType === 'mainline');
  tabVintage.classList.toggle('active', collectionType === 'vintage');
  const filtered = products.filter(p => p.collection === collectionType).slice(0, 4);
  renderGridInto(filtered, grid);
}

function renderGridInto(productList, gridContainer) {
  gridContainer.innerHTML = '';
  productList.forEach(p => {
    const isSoldOut = p.soldOut;
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      ${isSoldOut ? '<span class="card-badge sold-out">Sold Out</span>' : '<span class="card-badge">In Stock</span>'}
      <div class="card-figure" onclick="navigate('product', '${p.id}')">
        <img src="${p.images[0]}" alt="${p.name}" class="card-img primary" loading="lazy">
        <img src="${p.images[1] || p.images[0]}" alt="${p.name}" class="card-img secondary" loading="lazy">
      </div>
      ${!isSoldOut ? `
        <div class="card-quick-add" onclick="openQuickAdd('${p.id}')">
          <svg viewBox="0 0 12 12"><path d="M6 0v12M0 6h12" stroke="currentColor" stroke-width="2"/></svg>
        </div>
      ` : ''}
      <div class="card-info">
        <h3 class="card-title" onclick="navigate('product', '${p.id}')">${p.name}</h3>
        <span class="card-price">${formatPrice(p.price)}</span>
      </div>
    `;
    gridContainer.appendChild(card);
  });
}

function renderShopGrid() {
  const grid = document.getElementById('shop-product-grid');
  const title = document.getElementById('shop-catalog-title');
  const itemsCount = document.getElementById('shop-items-count');
  let filtered = products;
  if (selectedShopCollection !== 'all') {
    filtered = products.filter(p => p.collection === selectedShopCollection);
    title.textContent = selectedShopCollection === 'mainline' ? 'Mainline Collection' : 'Vintage Archive';
  } else {
    title.textContent = 'Catalog';
  }
  itemsCount.textContent = `${filtered.length} items`;
  const sortBy = document.getElementById('shop-sort-by').value;
  if (sortBy === 'price-low') filtered.sort((a,b) => a.price - b.price);
  else if (sortBy === 'price-high') filtered.sort((a,b) => b.price - a.price);
  else if (sortBy === 'title-az') filtered.sort((a,b) => a.name.localeCompare(b.name));
  else if (sortBy === 'title-za') filtered.sort((a,b) => b.name.localeCompare(a.name));
  renderGridInto(filtered, grid);
}

/* --- PRODUCT DETAIL --- */
let activeImageIndex = 0;
function renderProductDetail(productId) {
  const container = document.getElementById('product-detail-content');
  const p = products.find(prod => prod.id === productId);
  if (!p) { container.innerHTML = `<p>Product not found.</p>`; return; }

  activeImageIndex = 0;
  let thumbsHtml = '';
  p.images.forEach((img, idx) => {
    thumbsHtml += `<img src="${img}" class="p-thumb ${idx === 0 ? 'active' : ''}" onclick="setDetailImg(${idx})" alt="">`;
  });
  let sizesHtml = '';
  p.sizes.forEach((s, idx) => {
    sizesHtml += `<button class="size-swatch ${idx === 0 ? 'active' : ''}" onclick="selectSize(this)">${s}</button>`;
  });
  const inWishlist = wishlist.includes(p.id);

  container.innerHTML = `
    <div class="p-gallery">
      <div class="p-thumbs">${thumbsHtml}</div>
      <div class="p-main-img-wrapper" id="zoom-img-wrapper">
        <img src="${p.images[0]}" class="p-main-img" id="detail-main-img" alt="${p.name}">
      </div>
    </div>
    <div class="p-info">
      <div>
        <h1 class="p-title">${p.name}</h1>
        <div class="p-price" style="margin-top:12px;">${formatPrice(p.price)}</div>
      </div>
      <div class="p-divider"></div>
      ${!p.soldOut ? `
        <div>
          <span class="p-option-title">Size</span>
          <div class="size-swatches" id="detail-size-swatches">${sizesHtml}</div>
        </div>
        <div>
          <span class="p-option-title">Quantity</span>
          <div class="qty-picker">
            <button class="qty-btn" onclick="adjustDetailQty(-1)">&minus;</button>
            <span class="qty-val" id="detail-qty-val">1</span>
            <button class="qty-btn" onclick="adjustDetailQty(1)">&plus;</button>
          </div>
        </div>
        <div style="display:flex; gap:15px; margin-top:10px;">
          <button class="button-action p-add-to-cart" style="flex:1;" onclick="addDetailToCart('${p.id}')">Add to Cart</button>
          <button class="button-action p-add-to-cart" style="width:55px; padding:0; display:flex; justify-content:center; align-items:center; background-color:var(--bg-white); color:var(--text-primary);" onclick="toggleWishlistProduct('${p.id}')">
            <svg viewBox="0 0 24 24" style="width:20px; height:20px; fill:${inWishlist ? 'var(--red)' : 'none'}; stroke:${inWishlist ? 'var(--red)' : 'currentColor'}; stroke-width:1.5;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          </button>
        </div>
      ` : `
        <button class="button-action p-add-to-cart" style="background-color:#555; border-color:#555; cursor:not-allowed;" disabled>Sold Out</button>
      `}
      <div class="p-divider"></div>
      <div class="accordion-item active" onclick="toggleAccordion(this)">
        <div class="accordion-header">Description <svg viewBox="0 0 10 10"><path d="m1 3 4 4 4-4" stroke="currentColor" stroke-linecap="square"/></svg></div>
        <div class="accordion-content" style="max-height: 200px;"><p>${p.description}</p></div>
      </div>
      <div class="accordion-item" onclick="toggleAccordion(this)">
        <div class="accordion-header">Shipping &amp; Returns <svg viewBox="0 0 10 10"><path d="m1 3 4 4 4-4" stroke="currentColor" stroke-linecap="square"/></svg></div>
        <div class="accordion-content"><p>Free domestic shipping on orders over 1000 DH. Returns accepted within 14 days of delivery for store credit or size exchange.</p></div>
      </div>
    </div>
  `;

  initZoomEffect();
  const relatedGrid = document.getElementById('related-product-grid');
  const related = products.filter(prod => prod.id !== p.id && prod.collection === p.collection).slice(0, 4);
  renderGridInto(related, relatedGrid);
}

function setDetailImg(index) {
  activeImageIndex = index;
  const main = document.getElementById('detail-main-img');
  const thumbs = document.querySelectorAll('.p-thumb');
  const p = products.find(prod => prod.id === getHashParams().id);
  if (main && p) {
    main.src = p.images[index];
    thumbs.forEach((t, idx) => t.classList.toggle('active', idx === index));
  }
}

function selectSize(element) {
  element.parentElement.querySelectorAll('.size-swatch').forEach(s => s.classList.remove('active'));
  element.classList.add('active');
}

function adjustDetailQty(amount) {
  const val = document.getElementById('detail-qty-val');
  let current = parseInt(val.textContent);
  val.textContent = Math.max(1, current + amount);
}

function initZoomEffect() {
  const wrapper = document.getElementById('zoom-img-wrapper');
  const img = document.getElementById('detail-main-img');
  if (!wrapper || !img) return;
  wrapper.addEventListener('mousemove', (e) => {
    const rect = wrapper.getBoundingClientRect();
    const xPercent = ((e.clientX - rect.left) / rect.width) * 100;
    const yPercent = ((e.clientY - rect.top) / rect.height) * 100;
    img.style.transformOrigin = `${xPercent}% ${yPercent}%`;
    img.style.transform = 'scale(1.8)';
  });
  wrapper.addEventListener('mouseleave', () => {
    img.style.transform = 'scale(1)';
    img.style.transformOrigin = 'center center';
  });
}

function toggleAccordion(element) {
  const isActive = element.classList.contains('active');
  element.parentElement.querySelectorAll('.accordion-item').forEach(i => {
    i.classList.remove('active');
    const content = i.querySelector('.accordion-content');
    if (content) content.style.maxHeight = '0';
  });
  if (!isActive) {
    element.classList.add('active');
    const content = element.querySelector('.accordion-content');
    if (content) content.style.maxHeight = '200px';
  }
}

/* --- CART --- */
function addDetailToCart(productId) {
  const p = products.find(prod => prod.id === productId);
  const activeSwatch = document.querySelector('.size-swatch.active');
  const size = activeSwatch ? activeSwatch.textContent : 'O/S';
  const qtyVal = document.getElementById('detail-qty-val');
  const qty = qtyVal ? parseInt(qtyVal.textContent) : 1;
  addToCart(p, size, qty);
}

function addToCart(product, size, qty) {
  const existing = cart.find(item => item.id === product.id && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, size, qty, img: product.images[0] });
  }
  saveCart();
  renderCartDrawer();
  openDrawer('cart-drawer');
  showToast(`Added ${product.name} to cart.`);
}

function saveCart() {
  localStorage.setItem('disorder_cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((acc, item) => acc + item.qty, 0);
  const badge = document.getElementById('cart-count-badge');
  if (badge) { badge.textContent = count; badge.style.display = count > 0 ? 'flex' : 'none'; }
}

function adjustCartItemQty(index, amount) {
  cart[index].qty = Math.max(1, cart[index].qty + amount);
  saveCart();
  renderCartDrawer();
}

function removeCartItem(index) {
  const item = cart[index];
  cart.splice(index, 1);
  saveCart();
  renderCartDrawer();
  showToast(`Removed ${item.name} from cart.`);
}

function renderCartDrawer() {
  const container = document.getElementById('cart-items-container');
  const footer = document.getElementById('cart-footer-panel');
  if (cart.length === 0) {
    footer.style.display = 'none';
    container.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" stroke="currentColor" stroke-width="1.2"/></svg>
        <p>Your shopping cart is currently empty.</p>
        <button class="button-action" onclick="closeAllDrawers(); navigate('shop','all')">Shop drops</button>
      </div>
    `;
    return;
  }
  footer.style.display = 'block';
  container.innerHTML = '';
  cart.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.img}" class="cart-item-img" onclick="closeAllDrawers(); navigate('product', '${item.id}')" alt="">
      <div class="cart-item-details">
        <div>
          <h4 class="cart-item-title" onclick="closeAllDrawers(); navigate('product', '${item.id}')">${item.name}</h4>
          <div class="cart-item-variant">Size: ${item.size}</div>
        </div>
        <div class="cart-item-price-remove">
          <div class="cart-item-qty">
            <span class="qty-btn" onclick="adjustCartItemQty(${idx}, -1)">&minus;</span>
            <span class="qty-val">${item.qty}</span>
            <span class="qty-btn" onclick="adjustCartItemQty(${idx}, 1)">&plus;</span>
          </div>
          <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
        </div>
        <div style="text-align: right; margin-top:5px;">
          <span class="cart-item-remove" onclick="removeCartItem(${idx})">Remove</span>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  document.getElementById('cart-subtotal-val').textContent = formatPrice(subtotal);
}

/* --- WISHLIST --- */
function toggleWishlistProduct(productId) {
  const idx = wishlist.indexOf(productId);
  if (idx > -1) { wishlist.splice(idx, 1); showToast("Removed from wishlist."); }
  else { wishlist.push(productId); showToast("Added to wishlist."); }
  localStorage.setItem('disorder_wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
  renderWishlistDrawer();
  const detailHash = getHashParams();
  if (detailHash.id === productId) renderProductDetail(productId);
}

function updateWishlistCount() {
  const badge = document.getElementById('wishlist-count-badge');
  if (badge) { badge.textContent = wishlist.length; badge.style.display = wishlist.length > 0 ? 'flex' : 'none'; }
}

function renderWishlistDrawer() {
  const container = document.getElementById('wishlist-items-container');
  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="wishlist-empty">
        <svg viewBox="0 0 24 24" fill="none"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="currentColor" stroke-width="1.2"/></svg>
        <p>Your wishlist is empty.</p>
      </div>
    `;
    return;
  }
  container.innerHTML = '';
  wishlist.forEach(id => {
    const p = products.find(prod => prod.id === id);
    if (p) {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <img src="${p.images[0]}" class="cart-item-img" onclick="closeAllDrawers(); navigate('product', '${p.id}')" alt="">
        <div class="cart-item-details">
          <div>
            <h4 class="cart-item-title" onclick="closeAllDrawers(); navigate('product', '${p.id}')">${p.name}</h4>
            <div class="cart-item-price">${formatPrice(p.price)}</div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px;">
            <span class="cart-item-remove" onclick="toggleWishlistProduct('${p.id}')">Remove</span>
            <button class="button-action" style="padding:6px 12px; width:auto; font-size:10px;" onclick="closeAllDrawers(); navigate('product', '${p.id}')">View</button>
          </div>
        </div>
      `;
      container.appendChild(div);
    }
  });
}

/* --- SEARCH --- */
const searchInput = document.getElementById('search-input-field');
const searchClear = document.getElementById('search-clear-btn');

function renderSearchResults(results) {
  const container = document.getElementById('search-results-container');
  if (results.length === 0) {
    container.innerHTML = `<p style="font-size:12px; color:var(--text-muted);">No products found.</p>`;
    return;
  }
  container.innerHTML = '';
  results.forEach(p => {
    const div = document.createElement('div');
    div.className = 'search-item';
    div.onclick = () => { closeAllDrawers(); navigate('product', p.id); };
    div.innerHTML = `
      <img src="${p.images[0]}" class="search-item-img" alt="">
      <div class="search-item-info">
        <h4>${p.name}</h4>
        <span>${formatPrice(p.price)}</span>
      </div>
    `;
    container.appendChild(div);
  });
}

/* --- QUICK ADD MODAL --- */
let quickAddProduct = null;
function openQuickAdd(productId) {
  quickAddProduct = products.find(p => p.id === productId);
  if (!quickAddProduct) return;
  const body = document.getElementById('quick-add-body');
  let sizesHtml = '';
  quickAddProduct.sizes.forEach((s, idx) => {
    sizesHtml += `<button class="size-swatch ${idx === 0 ? 'active' : ''}" onclick="selectSize(this)">${s}</button>`;
  });
  body.innerHTML = `
    <div style="display:flex; gap:20px; margin-bottom:20px;">
      <img src="${quickAddProduct.images[0]}" style="width:70px; height:88px; object-fit:cover; border:1px solid var(--border-color);" alt="">
      <div>
        <h4 style="font-family:var(--font-head); font-size:12px; text-transform:uppercase; font-weight:700; margin-bottom:5px;">${quickAddProduct.name}</h4>
        <span style="font-weight:700; color:var(--red);">${formatPrice(quickAddProduct.price)}</span>
      </div>
    </div>
    <span class="p-option-title">Select Size</span>
    <div class="size-swatches" id="quick-sizes-container" style="margin-bottom:24px;">${sizesHtml}</div>
    <button class="button-action" onclick="submitQuickAdd()">Add to Cart</button>
  `;
  document.getElementById('quick-add-modal-wrapper').classList.add('active');
}

function submitQuickAdd() {
  const container = document.getElementById('quick-sizes-container');
  const activeSwatch = container.querySelector('.size-swatch.active');
  const size = activeSwatch ? activeSwatch.textContent : 'O/S';
  addToCart(quickAddProduct, size, 1);
  document.getElementById('quick-add-modal-wrapper').classList.remove('active');
  quickAddProduct = null;
}

/* --- CHECKOUT FORM HANDLERS --- */
function handleCheckoutSubmit(event) {
  event.preventDefault();
  checkoutWrapper.classList.remove('active');
  cart = [];
  saveCart();
  renderCartDrawer();
  showToast("Order placed successfully! Confirming transaction.");
}

function handleContactSubmit(event) {
  event.preventDefault();
  showToast("Message sent! HQ will review your inquiry.");
  document.getElementById('contact-us-form').reset();
}

/* --- DRAWER HELPERS --- */
function openDrawer(id) {
  closeAllDrawers();
  document.getElementById('drawer-overlay').classList.add('active');
  document.getElementById(id).classList.add('active');
  if (id === 'mobile-menu-drawer') {
    document.getElementById('menu-toggle-btn').classList.add('active');
  }
}

function closeAllDrawers() {
  document.getElementById('drawer-overlay').classList.remove('active');
  document.querySelectorAll('.drawer').forEach(d => d.classList.remove('active'));
  document.getElementById('menu-toggle-btn').classList.remove('active');
}

/* --- TOAST --- */
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${message}</span><span class="toast-close" onclick="this.parentElement.remove()">&times;</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 50);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

/* --- THEME --- */
function updateThemeTogglerIcon() {
  const savedTheme = localStorage.getItem('disorder_theme');
  if (savedTheme === 'dark') document.body.classList.add('dark-mode');

  const isDark = document.body.classList.contains('dark-mode');
  const themeBtn = document.getElementById('theme-toggle-btn');
  themeBtn.innerHTML = isDark
    ? `<svg viewBox="0 0 24 24"><path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>`
    : `<svg viewBox="0 0 24 24"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 7a5 5 0 100 10 5 5 0 000-10z" stroke="currentColor" stroke-linecap="round" fill="none"/></svg>`;
}
