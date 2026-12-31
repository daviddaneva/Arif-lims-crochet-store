(() => {
  "use strict";

  const FREE_SHIPPING_THRESHOLD = 60;
  const STANDARD_SHIPPING_FEE = 6;
  const EXPRESS_SHIPPING_FEE = 14;
  const PROMO_CODES = {
    YARN10: { rate: 0.1, label: "10% off" },
    COZY15: { rate: 0.15, label: "15% off" },
  };
  const STORAGE_KEY = "arif-lims-crochet-cart-v1";

  const CATEGORY_LABELS = {
    bags: "Bags & Totes",
    plushies: "Plushies",
    wearables: "Wearables",
    home: "Home Decor",
  };

  const PRODUCTS = [
    {
      id: "daisy-tote",
      name: "Daisy Market Tote Bag",
      category: "bags",
      price: 38,
      rating: 4.9,
      reviews: 46,
      badge: "Bestseller",
      image: "assets/item-tote.jpg",
      shortDesc: "Sturdy hand-stitched cotton tote woven with cheerful daisy motifs.",
      description:
        "Crocheted tightly with 100% combed cotton yarn so it holds books, groceries, or a tablet without sagging. Wide shoulder straps keep everyday carry comfortable.",
      materials: "100% Combed Cotton",
      craftTime: "5–6 hours",
      care: "Hand wash cool, dry flat",
      colors: [
        { name: "Cream & Terracotta", hex: "#C8704B" },
        { name: "Oat & Sage", hex: "#6F8672" },
        { name: "Butter & Espresso", hex: "#543B2B" },
      ],
      sizes: [
        { name: "Standard", delta: 0 },
        { name: "Large", delta: 10 },
      ],
    },
    {
      id: "oat-bunny",
      name: "Oat Bunny Plushie",
      category: "plushies",
      price: 28,
      rating: 5.0,
      reviews: 62,
      badge: "Gift Pick",
      image: "assets/item-bunny.jpg",
      shortDesc: "Soft amigurumi bunny wearing a removable ribbed knit scarf.",
      description:
        "Made stitch by stitch with ultra-soft milk cotton yarn and hypoallergenic stuffing. Includes a tiny hand-knitted scarf you can slip on or off. Safety eyes are secured internally.",
      materials: "Milk Cotton + Fiberfill",
      craftTime: "4 hours",
      care: "Spot clean gently",
      colors: [
        { name: "Oat Cream", hex: "#E5D8C5" },
        { name: "Warm Cocoa", hex: "#8B6952" },
        { name: "Blush Petal", hex: "#E3B8B2" },
      ],
      sizes: [
        { name: "Mini (6\")", delta: -6 },
        { name: "Standard (9\")", delta: 0 },
        { name: "Jumbo (13\")", delta: 14 },
      ],
    },
    {
      id: "granny-cardigan",
      name: "Patchwork Granny Cardigan",
      category: "wearables",
      price: 84,
      rating: 4.9,
      reviews: 29,
      badge: "Signature",
      image: "assets/item-cardigan.jpg",
      shortDesc: "Relaxed-fit heirloom cardigan built from colorful granny squares.",
      description:
        "Our signature statement layer. Each square is crocheted individually, blocked flat for a neat drape, and joined with cozy ribbed cuffs and wooden buttons.",
      materials: "Cotton-Bamboo Blend",
      craftTime: "16–20 hours",
      care: "Cold hand wash, reshape flat",
      colors: [
        { name: "Harvest Mix", hex: "#B85D3B" },
        { name: "Meadow Sage", hex: "#5F7464" },
        { name: "Vanilla Neutral", hex: "#DFD2C0" },
      ],
      sizes: [
        { name: "S", delta: 0 },
        { name: "M", delta: 0 },
        { name: "L", delta: 6 },
      ],
    },
    {
      id: "striped-bucket-hat",
      name: "Striped Breeze Bucket Hat",
      category: "wearables",
      price: 32,
      rating: 4.8,
      reviews: 34,
      badge: "New",
      image: "assets/item-bucket-hat.jpg",
      shortDesc: "Breathable cotton sun hat with playful tonal stripes and soft brim.",
      description:
        "Lightweight and foldable enough to tuck into any bag. The softly flared brim keeps harsh sun off your face while remaining airy for warm afternoons.",
      materials: "100% Organic Cotton",
      craftTime: "3–4 hours",
      care: "Hand wash cool, air dry",
      colors: [
        { name: "Sage & Dusty Rose", hex: "#D59FA0" },
        { name: "Cream & Denim", hex: "#5E7B94" },
        { name: "Sand & Cocoa", hex: "#7E5D47" },
      ],
      sizes: [
        { name: "Petite", delta: 0 },
        { name: "Standard", delta: 0 },
        { name: "Wide Brim", delta: 6 },
      ],
    },
    {
      id: "ribbed-throw",
      name: "Chunky Ribbed Throw Blanket",
      category: "home",
      price: 96,
      rating: 5.0,
      reviews: 19,
      badge: "Limited",
      image: "assets/item-blanket.jpg",
      shortDesc: "Plush, deeply textured wool-blend throw crafted for sofa lounging.",
      description:
        "Worked with bulky yarn in a sculptural half-double ribbed stitch for cloud-like softness and impressive drape across armchairs, beds, or reading nooks.",
      materials: "Merino-Acrylic Blend",
      craftTime: "18 hours",
      care: "Dry flat after cold soak",
      colors: [
        { name: "Oat & Caramel", hex: "#C59D73" },
        { name: "Ivory Cream", hex: "#EDE6DA" },
        { name: "Moss Green", hex: "#62735F" },
      ],
      sizes: [
        { name: "Lap Throw", delta: 0 },
        { name: "Sofa Throw", delta: 28 },
      ],
    },
    {
      id: "ribbed-beanie",
      name: "Buttoned Ribbed Beanie",
      category: "wearables",
      price: 26,
      rating: 4.8,
      reviews: 27,
      badge: "",
      image: "assets/item-beanie.jpg",
      shortDesc: "Stretchy cuffed wool beanie finished with a natural wooden button.",
      description:
        "A cozy everyday staple with generous stretch and crisp vertical ribbing. Hand-sewn olive wood button adds a subtle artisanal finish along the fold-over brim.",
      materials: "Soft Wool Blend",
      craftTime: "2.5 hours",
      care: "Hand wash cool, dry flat",
      colors: [
        { name: "Terracotta Rust", hex: "#A95033" },
        { name: "Espresso", hex: "#473528" },
        { name: "Pine Sage", hex: "#4F6454" },
      ],
      sizes: [
        { name: "Adult S/M", delta: 0 },
        { name: "Adult L", delta: 2 },
      ],
    },
    {
      id: "mini-pouch",
      name: "Pearl Drawstring Mini Pouch",
      category: "bags",
      price: 22,
      rating: 4.9,
      reviews: 41,
      badge: "Cute Pick",
      image: "assets/item-pouch.jpg",
      shortDesc: "Pocket-sized drawstring pouch with wooden bead closure for essentials.",
      description:
        "Perfect for earbuds, lip balm, coins, or small keepsakes. Tightly stitched cotton holds its neat rounded shape with a braided cord and bead toggle.",
      materials: "Soft Cotton Cord",
      craftTime: "2 hours",
      care: "Hand wash gently",
      colors: [
        { name: "Dusty Blush", hex: "#D7A6A3" },
        { name: "Warm Cream", hex: "#ECE4D7" },
        { name: "Soft Sage", hex: "#94A994" },
      ],
      sizes: [
        { name: "Coin Pouch", delta: 0 },
        { name: "Phone Pouch", delta: 10 },
      ],
    },
  ];

  // State
  const state = {
    category: "all",
    search: "",
    sort: "featured",
    // Per-card active selection: { [productId]: { colorIndex, sizeIndex } }
    selections: Object.fromEntries(
      PRODUCTS.map((p) => [
        p.id,
        {
          colorIndex: 0,
          sizeIndex: Math.max(0, p.sizes.findIndex((s) => s.delta === 0)),
        },
      ])
    ),
    cart: loadCart(),
    promo: null,
    delivery: "standard",
    payment: "card",
    modalProductId: null,
    modalQty: 1,
    toastTimer: null,
  };

  // DOM refs
  const els = {
    productGrid: document.getElementById("product-grid"),
    catalogEmpty: document.getElementById("catalog-empty"),
    resultsCount: document.getElementById("results-count"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    categoryTabs: document.getElementById("category-tabs"),
    searchInput: document.getElementById("search-input"),
    openSearchBtn: document.getElementById("open-search-btn"),
    sortSelect: document.getElementById("sort-select"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileNav: document.getElementById("mobile-nav"),

    cartBtn: document.getElementById("open-cart-btn"),
    cartBadge: document.getElementById("cart-badge"),
    cartDrawer: document.getElementById("cart-drawer"),
    closeCartBtn: document.getElementById("close-cart-btn"),
    drawerCount: document.getElementById("drawer-count"),
    drawerItems: document.getElementById("drawer-items"),
    drawerSubtotal: document.getElementById("drawer-subtotal"),
    drawerCheckoutBtn: document.getElementById("drawer-checkout-btn"),
    clearCartBtn: document.getElementById("clear-cart-btn"),
    shippingBarText: document.getElementById("shipping-bar-text"),
    shippingProgressFill: document.getElementById("shipping-progress-fill"),

    modal: document.getElementById("product-modal"),
    closeModalBtn: document.getElementById("close-modal-btn"),
    modalImage: document.getElementById("modal-image"),
    modalBadge: document.getElementById("modal-badge"),
    modalCategory: document.getElementById("modal-category"),
    modalTitle: document.getElementById("modal-title"),
    modalStars: document.getElementById("modal-stars"),
    modalRatingText: document.getElementById("modal-rating-text"),
    modalPrice: document.getElementById("modal-price"),
    modalDesc: document.getElementById("modal-desc"),
    modalColorName: document.getElementById("modal-color-name"),
    modalSwatches: document.getElementById("modal-swatches"),
    modalSizeName: document.getElementById("modal-size-name"),
    modalSizes: document.getElementById("modal-sizes"),
    modalQtyMinus: document.getElementById("modal-qty-minus"),
    modalQtyInput: document.getElementById("modal-qty-input"),
    modalQtyPlus: document.getElementById("modal-qty-plus"),
    modalAddToCart: document.getElementById("modal-add-to-cart"),
    modalBuyNow: document.getElementById("modal-buy-now"),
    modalSpecs: document.getElementById("modal-specs"),

    checkoutGrid: document.getElementById("checkout-grid"),
    checkoutForm: document.getElementById("checkout-form"),
    addressFields: document.getElementById("address-fields"),
    cardFields: document.getElementById("card-fields"),
    standardShipLabel: document.getElementById("standard-ship-label"),
    summaryItemCount: document.getElementById("summary-item-count"),
    summaryItems: document.getElementById("summary-items"),
    summarySubtotal: document.getElementById("summary-subtotal"),
    summaryDiscountRow: document.getElementById("summary-discount-row"),
    summaryPromoTag: document.getElementById("summary-promo-tag"),
    summaryDiscount: document.getElementById("summary-discount"),
    summaryShipping: document.getElementById("summary-shipping"),
    summaryTotal: document.getElementById("summary-total"),
    summaryShipHint: document.getElementById("summary-ship-hint"),
    summaryPlaceOrderBtn: document.getElementById("summary-place-order-btn"),
    summaryPlaceOrderTotal: document.getElementById("summary-place-order-total"),
    placeOrderBtn: document.getElementById("place-order-btn"),
    placeOrderTotal: document.getElementById("place-order-total"),
    formGlobalError: document.getElementById("form-global-error"),

    promoInput: document.getElementById("promo-input"),
    applyPromoBtn: document.getElementById("apply-promo-btn"),
    promoMessage: document.getElementById("promo-message"),

    orderConfirmation: document.getElementById("order-confirmation"),
    confirmationSummaryText: document.getElementById("confirmation-summary-text"),
    confirmationMeta: document.getElementById("confirmation-meta"),
    confirmationItems: document.getElementById("confirmation-items"),
    continueAfterOrderBtn: document.getElementById("continue-after-order-btn"),
    printReceiptBtn: document.getElementById("print-receipt-btn"),

    toast: document.getElementById("toast"),
    toastMessage: document.getElementById("toast-message"),
    toastAction: document.getElementById("toast-action"),
  };

  function formatMoney(amount) {
    return `$${amount.toFixed(2)}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function getUnitPrice(product, sizeIndex) {
    const size = product.sizes[sizeIndex] || product.sizes[0];
    return product.price + (size ? size.delta : 0);
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage quota issues
    }
  }

  function getCartCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function computeTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const discount = state.promo ? subtotal * state.promo.rate : 0;
    const afterDiscount = Math.max(0, subtotal - discount);

    let shipping = 0;
    if (state.cart.length > 0) {
      if (state.delivery === "pickup") {
        shipping = 0;
      } else if (state.delivery === "express") {
        shipping = EXPRESS_SHIPPING_FEE;
      } else {
        shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
      }
    }

    const total = afterDiscount + shipping;
    return { subtotal, discount, afterDiscount, shipping, total };
  }

  function getFilteredProducts() {
    const term = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((product) => {
      if (state.category !== "all" && product.category !== state.category) {
        return false;
      }
      if (!term) return true;
      return (
        product.name.toLowerCase().includes(term) ||
        product.shortDesc.toLowerCase().includes(term) ||
        CATEGORY_LABELS[product.category].toLowerCase().includes(term) ||
        product.colors.some((c) => c.name.toLowerCase().includes(term))
      );
    });

    if (state.sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sort === "rating-desc") {
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    }

    return list;
  }

  function renderProducts() {
    const list = getFilteredProducts();
    const hasFilter = state.category !== "all" || state.search.trim() !== "" || state.sort !== "featured";

    els.resetFiltersBtn.hidden = !hasFilter;
    els.resultsCount.textContent =
      list.length === 1
        ? "Showing 1 handcrafted item"
        : `Showing ${list.length} handcrafted items`;

    if (list.length === 0) {
      els.productGrid.innerHTML = "";
      els.catalogEmpty.hidden = false;
      return;
    }

    els.catalogEmpty.hidden = true;
    const customCardHtml =
      state.category === "all" && state.search.trim() === ""
        ? `
          <article class="custom-order-card">
            <div>
              <p class="eyebrow">Custom Request</p>
              <h3>Want your own yarn palette?</h3>
              <p>Add a piece to your cart and drop your favorite color mix or sizing note inside the Buy section — Arif will stitch it to order.</p>
              <div class="custom-yarn-dots" aria-hidden="true">
                <span style="background:#C8704B"></span>
                <span style="background:#6F8672"></span>
                <span style="background:#D49B35"></span>
                <span style="background:#D7A6A3"></span>
                <span style="background:#EAE1D3"></span>
              </div>
            </div>
            <a href="#buy" class="btn btn-secondary btn-sm btn-block">Go to Buy Section</a>
          </article>
        `
        : "";

    els.productGrid.innerHTML =
      list
        .map((product) => {
        const sel = state.selections[product.id];
        const activeColor = product.colors[sel.colorIndex] || product.colors[0];
        const activeSize = product.sizes[sel.sizeIndex] || product.sizes[0];
        const price = getUnitPrice(product, sel.sizeIndex);

        const swatchesHtml = product.colors
          .map(
            (color, idx) => `
              <button
                type="button"
                class="swatch-btn ${idx === sel.colorIndex ? "is-selected" : ""}"
                style="background-color: ${color.hex}"
                title="${escapeHtml(color.name)}"
                aria-label="Select color ${escapeHtml(color.name)} for ${escapeHtml(product.name)}"
                aria-pressed="${idx === sel.colorIndex}"
                data-action="select-color"
                data-product-id="${product.id}"
                data-index="${idx}"
              ></button>
            `
          )
          .join("");

        const sizesHtml = product.sizes
          .map(
            (size, idx) => `
              <button
                type="button"
                class="size-pill ${idx === sel.sizeIndex ? "is-selected" : ""}"
                aria-pressed="${idx === sel.sizeIndex}"
                data-action="select-size"
                data-product-id="${product.id}"
                data-index="${idx}"
              >
                ${escapeHtml(size.name)}
              </button>
            `
          )
          .join("");

        return `
          <article class="product-card" data-product-id="${product.id}">
            <button
              type="button"
              class="product-media"
              data-action="view-item"
              data-product-id="${product.id}"
              aria-label="View details for ${escapeHtml(product.name)}"
            >
              <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
              ${product.badge ? `<span class="card-badge">${escapeHtml(product.badge)}</span>` : ""}
              <span class="quick-view-pill">View Details</span>
            </button>

            <div class="product-body">
              <div class="product-top-row">
                <span class="product-cat-label">${escapeHtml(CATEGORY_LABELS[product.category])}</span>
                <span class="product-rating" aria-label="Rated ${product.rating} out of 5">
                  <span class="star-glyph" aria-hidden="true">★</span>
                  ${product.rating.toFixed(1)}
                </span>
              </div>

              <div class="product-title-row">
                <h3 class="product-title">
                  <button type="button" data-action="view-item" data-product-id="${product.id}">
                    ${escapeHtml(product.name)}
                  </button>
                </h3>
                <span class="product-price">${formatMoney(price)}</span>
              </div>

              <p class="product-short">${escapeHtml(product.shortDesc)}</p>

              <div class="card-selectors">
                <div class="mini-selector-row">
                  <div class="swatch-row">${swatchesHtml}</div>
                  <span class="mini-label">${escapeHtml(activeColor.name)}</span>
                </div>
                <div class="size-row">${sizesHtml}</div>
              </div>

              <div class="product-actions">
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-action="view-item"
                  data-product-id="${product.id}"
                >
                  View
                </button>
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-action="quick-add"
                  data-product-id="${product.id}"
                >
                  Add to Cart · ${escapeHtml(activeSize.name)}
                </button>
              </div>
            </div>
          </article>
        `;
      })
        .join("") + customCardHtml;
  }

  function addToCart(productId, colorIndex, sizeIndex, qty = 1, openToast = true) {
    const product = getProduct(productId);
    if (!product) return;
    const color = product.colors[colorIndex] || product.colors[0];
    const size = product.sizes[sizeIndex] || product.sizes[0];
    const unitPrice = getUnitPrice(product, sizeIndex);
    const key = `${product.id}__${color.name}__${size.name}`;

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        productId: product.id,
        name: product.name,
        image: product.image,
        colorName: color.name,
        colorHex: color.hex,
        sizeName: size.name,
        unitPrice,
        qty,
      });
    }

    // Keep card selection in sync
    state.selections[product.id] = { colorIndex, sizeIndex };

    // If user starts a fresh order after confirmation, reveal checkout form again
    if (!els.orderConfirmation.hidden) {
      els.orderConfirmation.hidden = true;
      els.checkoutGrid.hidden = false;
    }

    saveCart();
    renderCartAndSummary();
    bounceCartBadge();

    if (openToast) {
      showToast(`Added ${qty} × ${product.name} (${color.name}, ${size.name})`, "View Cart");
    }
  }

  function updateCartQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.key !== key);
    }
    saveCart();
    renderCartAndSummary();
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    saveCart();
    renderCartAndSummary();
  }

  function clearCart() {
    state.cart = [];
    saveCart();
    renderCartAndSummary();
  }

  function renderLineItems(items) {
    return items
      .map(
        (item) => `
          <div class="line-item">
            <img src="${item.image}" alt="${escapeHtml(item.name)}" />
            <div class="line-info">
              <p class="line-title">${escapeHtml(item.name)}</p>
              <p class="line-variant">
                <span class="tiny-dot" style="background-color: ${item.colorHex}"></span>
                <span>${escapeHtml(item.colorName)}</span>
                <span>·</span>
                <span>${escapeHtml(item.sizeName)}</span>
              </p>
              <div class="line-controls">
                <div class="mini-stepper">
                  <button type="button" data-action="qty-dec" data-key="${escapeHtml(item.key)}" aria-label="Decrease quantity of ${escapeHtml(item.name)}">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-action="qty-inc" data-key="${escapeHtml(item.key)}" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
                </div>
                <button type="button" class="remove-item-btn" data-action="remove-item" data-key="${escapeHtml(item.key)}">
                  Remove
                </button>
              </div>
            </div>
            <span class="line-price">${formatMoney(item.unitPrice * item.qty)}</span>
          </div>
        `
      )
      .join("");
  }

  function renderCartAndSummary() {
    const count = getCartCount();
    const { subtotal, discount, afterDiscount, shipping, total } = computeTotals();
    const countText = count === 1 ? "1 item" : `${count} items`;

    els.cartBadge.textContent = String(count);
    els.drawerCount.textContent = countText;
    els.summaryItemCount.textContent = countText;

    // Free shipping progress bar
    const progressPct = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
    els.shippingProgressFill.style.width = `${progressPct}%`;
    if (count === 0) {
      els.shippingBarText.textContent = `Free standard shipping on orders over ${formatMoney(FREE_SHIPPING_THRESHOLD)}`;
    } else if (afterDiscount >= FREE_SHIPPING_THRESHOLD) {
      els.shippingBarText.textContent = "You unlocked free standard shipping!";
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - afterDiscount;
      els.shippingBarText.textContent = `Add ${formatMoney(remaining)} more for free standard shipping`;
    }

    // Standard shipping radio label reflects live eligibility
    if (count > 0 && afterDiscount >= FREE_SHIPPING_THRESHOLD) {
      els.standardShipLabel.textContent = "Free";
    } else {
      els.standardShipLabel.textContent = formatMoney(STANDARD_SHIPPING_FEE);
    }

    // Cart Drawer contents
    if (state.cart.length === 0) {
      els.drawerItems.innerHTML = `
        <div class="drawer-empty">
          <h3>Your cart is empty</h3>
          <p>Browse our handmade crochet collection and pick your favorite yarn colors.</p>
          <a href="#shop" class="btn btn-secondary btn-sm" data-action="close-drawer-shop">Start Browsing</a>
        </div>
      `;
      els.clearCartBtn.hidden = true;
      els.drawerCheckoutBtn.disabled = true;
    } else {
      els.drawerItems.innerHTML = renderLineItems(state.cart);
      els.clearCartBtn.hidden = false;
      els.drawerCheckoutBtn.disabled = false;
    }
    els.drawerSubtotal.textContent = formatMoney(subtotal);

    // Buy Section Order Summary
    if (state.cart.length === 0) {
      const picks = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[6]];
      els.summaryItems.innerHTML = `
        <div class="summary-empty">
          <p>No items in your order yet. Quick-add a popular handmade piece:</p>
          <div class="quick-picks">
            ${picks
              .map(
                (p) => `
                  <button type="button" class="quick-pick-btn" data-action="quick-add" data-product-id="${p.id}">
                    <span>${escapeHtml(p.name)}</span>
                    <strong>+ ${formatMoney(p.price)}</strong>
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      `;
      els.summaryShipHint.textContent = "Add at least one item to place your order.";
    } else {
      els.summaryItems.innerHTML = renderLineItems(state.cart);
      if (state.delivery === "pickup") {
        els.summaryShipHint.textContent = "Local studio pickup is free — we will email when your order is ready.";
      } else if (state.delivery === "standard" && shipping === 0) {
        els.summaryShipHint.textContent = "Free standard shipping applied to your order!";
      } else if (state.delivery === "standard") {
        const diff = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
        els.summaryShipHint.textContent = `Add ${formatMoney(diff)} more to unlock free standard shipping.`;
      } else {
        els.summaryShipHint.textContent = "Express courier delivers in 1–3 business days after crafting.";
      }
    }

    els.summarySubtotal.textContent = formatMoney(subtotal);
    if (state.promo && discount > 0) {
      els.summaryDiscountRow.hidden = false;
      els.summaryPromoTag.textContent = `(${state.promo.code})`;
      els.summaryDiscount.textContent = `−${formatMoney(discount)}`;
    } else {
      els.summaryDiscountRow.hidden = true;
    }

    els.summaryShipping.textContent =
      state.cart.length === 0 ? "$0.00" : shipping === 0 ? "Free" : formatMoney(shipping);
    els.summaryTotal.textContent = formatMoney(total);
    els.summaryPlaceOrderTotal.textContent = formatMoney(total);
    els.placeOrderTotal.textContent = formatMoney(total);

    els.summaryPlaceOrderBtn.disabled = state.cart.length === 0;
    els.placeOrderBtn.disabled = state.cart.length === 0;
  }

  function bounceCartBadge() {
    els.cartBtn.classList.remove("is-bouncing");
    void els.cartBtn.offsetWidth;
    els.cartBtn.classList.add("is-bouncing");
  }

  function showToast(message, actionLabel = "") {
    clearTimeout(state.toastTimer);
    els.toastMessage.textContent = message;
    if (actionLabel) {
      els.toastAction.textContent = actionLabel;
      els.toastAction.hidden = false;
    } else {
      els.toastAction.hidden = true;
    }
    els.toast.hidden = false;
    state.toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 3400);
  }

  // Modal helpers
  function openProductModal(productId) {
    const product = getProduct(productId);
    if (!product) return;
    state.modalProductId = product.id;
    state.modalQty = 1;
    els.modalQtyInput.value = "1";
    renderModalContent();
    els.modal.hidden = false;
    document.body.style.overflow = "hidden";
    els.closeModalBtn.focus();
  }

  function renderModalContent() {
    const product = getProduct(state.modalProductId);
    if (!product) return;
    const sel = state.selections[product.id];
    const color = product.colors[sel.colorIndex] || product.colors[0];
    const size = product.sizes[sel.sizeIndex] || product.sizes[0];
    const price = getUnitPrice(product, sel.sizeIndex);

    els.modalImage.src = product.image;
    els.modalImage.alt = product.name;
    if (product.badge) {
      els.modalBadge.textContent = product.badge;
      els.modalBadge.hidden = false;
    } else {
      els.modalBadge.hidden = true;
    }

    els.modalCategory.textContent = CATEGORY_LABELS[product.category];
    els.modalTitle.textContent = product.name;
    els.modalStars.textContent = "★".repeat(Math.round(product.rating)) + "☆".repeat(5 - Math.round(product.rating));
    els.modalRatingText.textContent = `${product.rating.toFixed(1)} (${product.reviews} reviews)`;
    els.modalPrice.textContent = formatMoney(price);
    els.modalDesc.textContent = product.description;

    els.modalColorName.textContent = color.name;
    els.modalSwatches.innerHTML = product.colors
      .map(
        (c, idx) => `
          <button
            type="button"
            class="swatch-btn ${idx === sel.colorIndex ? "is-selected" : ""}"
            style="background-color: ${c.hex}"
            title="${escapeHtml(c.name)}"
            aria-label="Choose yarn color ${escapeHtml(c.name)}"
            aria-pressed="${idx === sel.colorIndex}"
            data-action="modal-color"
            data-index="${idx}"
          ></button>
        `
      )
      .join("");

    els.modalSizeName.textContent = size.name;
    els.modalSizes.innerHTML = product.sizes
      .map((s, idx) => {
        const diff = s.delta > 0 ? ` (+${formatMoney(s.delta)})` : s.delta < 0 ? ` (${formatMoney(s.delta)})` : "";
        return `
          <button
            type="button"
            class="size-pill ${idx === sel.sizeIndex ? "is-selected" : ""}"
            aria-pressed="${idx === sel.sizeIndex}"
            data-action="modal-size"
            data-index="${idx}"
          >
            ${escapeHtml(s.name)}${diff}
          </button>
        `;
      })
        .join("") + customCardHtml;

    els.modalAddToCart.textContent = `Add to Cart · ${formatMoney(price * state.modalQty)}`;
    els.modalSpecs.innerHTML = `
      <div><dt>Yarn Material</dt><dd>${escapeHtml(product.materials)}</dd></div>
      <div><dt>Craft Time</dt><dd>${escapeHtml(product.craftTime)}</dd></div>
      <div><dt>Care Guide</dt><dd>${escapeHtml(product.care)}</dd></div>
      <div><dt>Origin</dt><dd>Handmade to order</dd></div>
    `;
  }

  function closeProductModal() {
    els.modal.hidden = true;
    state.modalProductId = null;
    if (els.cartDrawer.hidden) {
      document.body.style.overflow = "";
    }
  }

  // Cart drawer helpers
  function openCartDrawer() {
    els.cartDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    els.closeCartBtn.focus();
  }

  function closeCartDrawer() {
    els.cartDrawer.hidden = true;
    if (els.modal.hidden) {
      document.body.style.overflow = "";
    }
  }

  function scrollToBuySection() {
    closeCartDrawer();
    closeProductModal();
    const target = document.getElementById("buy");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        const nameInput = document.getElementById("customer-name");
        if (nameInput && !nameInput.value && els.orderConfirmation.hidden) {
          nameInput.focus({ preventScroll: true });
        }
      }, 450);
    }
  }

  // Checkout helpers
  function syncOptionCards() {
    document.querySelectorAll('input[name="delivery"]').forEach((radio) => {
      radio.closest(".option-card").classList.toggle("is-selected", radio.checked);
    });
    document.querySelectorAll('input[name="payment"]').forEach((radio) => {
      radio.closest(".option-card").classList.toggle("is-selected", radio.checked);
    });

    els.addressFields.hidden = state.delivery === "pickup";
    els.cardFields.hidden = state.payment !== "card";
  }

  function setFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const err = document.querySelector(`[data-error-for="${fieldId}"]`);
    if (input) input.classList.toggle("is-invalid", Boolean(message));
    if (err) err.textContent = message;
  }

  function clearFormErrors() {
    document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
    document.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    els.formGlobalError.hidden = true;
    els.formGlobalError.textContent = "";
  }

  function applyPromoCode() {
    const raw = els.promoInput.value.trim().toUpperCase();
    els.promoMessage.hidden = false;

    if (!raw) {
      state.promo = null;
      els.promoMessage.textContent = "Promo code cleared.";
      els.promoMessage.className = "promo-message";
      renderCartAndSummary();
      return;
    }

    const match = PROMO_CODES[raw];
    if (!match) {
      state.promo = null;
      els.promoMessage.textContent = `Code "${raw}" not found. Try YARN10 for 10% off.`;
      els.promoMessage.className = "promo-message is-error";
      renderCartAndSummary();
      return;
    }

    state.promo = { code: raw, rate: match.rate, label: match.label };
    els.promoMessage.textContent = `Applied ${raw} (${match.label})!`;
    els.promoMessage.className = "promo-message is-success";
    renderCartAndSummary();
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    clearFormErrors();

    if (state.cart.length === 0) {
      els.formGlobalError.textContent = "Please add at least one crochet item to your cart before buying.";
      els.formGlobalError.hidden = false;
      showToast("Your cart is empty — pick an item first!");
      return;
    }

    let valid = true;
    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();
    const city = document.getElementById("customer-city").value.trim();
    const postal = document.getElementById("customer-postal").value.trim();
    const note = document.getElementById("gift-note").value.trim();

    if (name.length < 2) {
      setFieldError("customer-name", "Please enter your full name.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError("customer-email", "Please enter a valid email address.");
      valid = false;
    }
    if (phone.length < 7) {
      setFieldError("customer-phone", "Please enter a contact phone number.");
      valid = false;
    }

    if (state.delivery !== "pickup") {
      if (address.length < 5) {
        setFieldError("customer-address", "Please enter your street address.");
        valid = false;
      }
      if (!city) {
        setFieldError("customer-city", "Please enter your city.");
        valid = false;
      }
      if (postal.length < 3) {
        setFieldError("customer-postal", "Please enter a valid postal code.");
        valid = false;
      }
    }

    if (state.payment === "card") {
      const cardNum = document.getElementById("card-number").value.replace(/\s+/g, "");
      const expiry = document.getElementById("card-expiry").value.trim();
      const cvc = document.getElementById("card-cvc").value.trim();
      if (cardNum && cardNum.length < 12) {
        setFieldError("card-number", "Enter at least 12 digits or leave blank for demo.");
        valid = false;
      }
      if (expiry && !/^\d{2}\/\d{2}$/.test(expiry)) {
        setFieldError("card-expiry", "Use MM/YY format.");
        valid = false;
      }
      if (cvc && !/^\d{3,4}$/.test(cvc)) {
        setFieldError("card-cvc", "Use 3 or 4 digits.");
        valid = false;
      }
    }

    if (!valid) {
      els.formGlobalError.textContent = "Please fix the highlighted fields above.";
      els.formGlobalError.hidden = false;
      const firstInvalid = els.checkoutForm.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Build Order Confirmation Receipt
    const totals = computeTotals();
    const orderId = `ALC-${Math.floor(1000 + Math.random() * 9000)}`;
    const deliveryText =
      state.delivery === "pickup"
        ? "Local Studio Pickup (Free)"
        : state.delivery === "express"
          ? `Express Courier (${address}, ${city} ${postal})`
          : `Standard Shipping (${address}, ${city} ${postal})`;
    const paymentText =
      state.payment === "card"
        ? "Credit / Debit Card (Demo)"
        : state.payment === "bank"
          ? "Online Banking / Transfer (Demo)"
          : "Pay on Delivery / Pickup";

    els.confirmationSummaryText.textContent = `Hi ${name}, we have sent your confirmation receipt to ${email}. Your items will be handmade and packed with care.`;
    els.confirmationMeta.innerHTML = `
      <div><span>Order Number</span><strong>${orderId}</strong></div>
      <div><span>Delivery</span><strong>${escapeHtml(deliveryText)}</strong></div>
      <div><span>Payment</span><strong>${escapeHtml(paymentText)}</strong></div>
      <div><span>Total Paid</span><strong>${formatMoney(totals.total)}</strong></div>
      ${note ? `<div style="grid-column: 1 / -1;"><span>Gift / Yarn Note</span><strong>${escapeHtml(note)}</strong></div>` : ""}
    `;

    const itemsHtml = state.cart
      .map(
        (item) => `
          <div class="confirmation-item-row">
            <span>${item.qty} × ${escapeHtml(item.name)} (${escapeHtml(item.colorName)}, ${escapeHtml(item.sizeName)})</span>
            <strong>${formatMoney(item.unitPrice * item.qty)}</strong>
          </div>
        `
      )
      .join("");

    els.confirmationItems.innerHTML = `
      ${itemsHtml}
      ${totals.discount > 0 ? `<div class="confirmation-item-row"><span>Promo Discount (${escapeHtml(state.promo.code)})</span><strong class="text-sage">−${formatMoney(totals.discount)}</strong></div>` : ""}
      <div class="confirmation-item-row"><span>Shipping</span><strong>${totals.shipping === 0 ? "Free" : formatMoney(totals.shipping)}</strong></div>
    `;

    els.checkoutGrid.hidden = true;
    els.orderConfirmation.hidden = false;

    // Reset cart & promo
    state.cart = [];
    state.promo = null;
    els.promoInput.value = "";
    els.promoMessage.hidden = true;
    saveCart();
    renderCartAndSummary();
    els.orderConfirmation.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast(`Order ${orderId} confirmed!`);
  }

  // Event Binding
  function bindEvents() {
    // Category tabs
    els.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      state.category = btn.dataset.category;
      els.categoryTabs.querySelectorAll(".tab-btn").forEach((t) => {
        const active = t === btn;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderProducts();
    });

    // Search & sort
    els.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderProducts();
    });

    els.openSearchBtn.addEventListener("click", () => {
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => els.searchInput.focus(), 350);
    });

    els.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    const resetFilters = () => {
      state.category = "all";
      state.search = "";
      state.sort = "featured";
      els.searchInput.value = "";
      els.sortSelect.value = "featured";
      els.categoryTabs.querySelectorAll(".tab-btn").forEach((t) => {
        const active = t.dataset.category === "all";
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderProducts();
    };
    els.resetFiltersBtn.addEventListener("click", resetFilters);
    els.emptyResetBtn.addEventListener("click", resetFilters);

    // Mobile menu
    els.mobileMenuBtn.addEventListener("click", () => {
      const open = !els.mobileNav.hidden;
      els.mobileNav.hidden = open;
      els.mobileMenuBtn.setAttribute("aria-expanded", String(!open));
    });
    els.mobileNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        els.mobileNav.hidden = true;
        els.mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Product grid delegation
    els.productGrid.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const { action, productId, index } = target.dataset;

      if (action === "select-color") {
        state.selections[productId].colorIndex = Number(index);
        renderProducts();
      } else if (action === "select-size") {
        state.selections[productId].sizeIndex = Number(index);
        renderProducts();
      } else if (action === "view-item") {
        openProductModal(productId);
      } else if (action === "quick-add") {
        const sel = state.selections[productId];
        addToCart(productId, sel.colorIndex, sel.sizeIndex, 1);
      }
    });

    // Modal interactions
    els.closeModalBtn.addEventListener("click", closeProductModal);
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) closeProductModal();
      const target = e.target.closest("[data-action]");
      if (!target || !state.modalProductId) return;
      if (target.dataset.action === "modal-color") {
        state.selections[state.modalProductId].colorIndex = Number(target.dataset.index);
        renderModalContent();
        renderProducts();
      } else if (target.dataset.action === "modal-size") {
        state.selections[state.modalProductId].sizeIndex = Number(target.dataset.index);
        renderModalContent();
        renderProducts();
      }
    });

    els.modalQtyMinus.addEventListener("click", () => {
      state.modalQty = Math.max(1, state.modalQty - 1);
      els.modalQtyInput.value = String(state.modalQty);
      renderModalContent();
    });
    els.modalQtyPlus.addEventListener("click", () => {
      state.modalQty = Math.min(20, state.modalQty + 1);
      els.modalQtyInput.value = String(state.modalQty);
      renderModalContent();
    });
    els.modalQtyInput.addEventListener("input", () => {
      const val = parseInt(els.modalQtyInput.value, 10);
      state.modalQty = Number.isFinite(val) ? Math.min(20, Math.max(1, val)) : 1;
      renderModalContent();
    });

    els.modalAddToCart.addEventListener("click", () => {
      if (!state.modalProductId) return;
      const sel = state.selections[state.modalProductId];
      addToCart(state.modalProductId, sel.colorIndex, sel.sizeIndex, state.modalQty);
      closeProductModal();
    });

    els.modalBuyNow.addEventListener("click", () => {
      if (!state.modalProductId) return;
      const sel = state.selections[state.modalProductId];
      addToCart(state.modalProductId, sel.colorIndex, sel.sizeIndex, state.modalQty, false);
      scrollToBuySection();
    });

    // Cart drawer
    els.cartBtn.addEventListener("click", openCartDrawer);
    els.closeCartBtn.addEventListener("click", closeCartDrawer);
    els.cartDrawer.addEventListener("click", (e) => {
      if (e.target === els.cartDrawer) {
        closeCartDrawer();
        return;
      }
      const target = e.target.closest("[data-action]");
      if (!target) return;
      if (target.dataset.action === "qty-inc") updateCartQty(target.dataset.key, 1);
      if (target.dataset.action === "qty-dec") updateCartQty(target.dataset.key, -1);
      if (target.dataset.action === "remove-item") removeCartItem(target.dataset.key);
      if (target.dataset.action === "close-drawer-shop") closeCartDrawer();
    });
    els.drawerCheckoutBtn.addEventListener("click", scrollToBuySection);
    els.clearCartBtn.addEventListener("click", () => {
      clearCart();
      showToast("Cart cleared");
    });

    // Order Summary line-item controls & quick picks
    els.summaryItems.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      if (target.dataset.action === "qty-inc") updateCartQty(target.dataset.key, 1);
      if (target.dataset.action === "qty-dec") updateCartQty(target.dataset.key, -1);
      if (target.dataset.action === "remove-item") removeCartItem(target.dataset.key);
      if (target.dataset.action === "quick-add") {
        const pid = target.dataset.productId;
        const sel = state.selections[pid];
        addToCart(pid, sel.colorIndex, sel.sizeIndex, 1);
      }
    });

    // Delivery & Payment option cards
    document.querySelectorAll('input[name="delivery"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        state.delivery = radio.value;
        syncOptionCards();
        renderCartAndSummary();
      });
    });

    document.querySelectorAll('input[name="payment"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        state.payment = radio.value;
        syncOptionCards();
      });
    });

    // Simple card input formatting
    const cardNumberInput = document.getElementById("card-number");
    cardNumberInput.addEventListener("input", () => {
      const digits = cardNumberInput.value.replace(/\D/g, "").slice(0, 16);
      cardNumberInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
    });
    const expiryInput = document.getElementById("card-expiry");
    expiryInput.addEventListener("input", () => {
      const digits = expiryInput.value.replace(/\D/g, "").slice(0, 4);
      expiryInput.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    });

    // Promo code
    els.applyPromoBtn.addEventListener("click", applyPromoCode);
    els.promoInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyPromoCode();
      }
    });

    // Checkout form submit
    els.checkoutForm.addEventListener("submit", handleCheckoutSubmit);

    // Confirmation buttons
    els.continueAfterOrderBtn.addEventListener("click", () => {
      els.orderConfirmation.hidden = true;
      els.checkoutGrid.hidden = false;
      els.checkoutForm.reset();
      state.delivery = "standard";
      state.payment = "card";
      syncOptionCards();
      renderCartAndSummary();
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });

    els.printReceiptBtn.addEventListener("click", () => window.print());

    // Toast action
    els.toastAction.addEventListener("click", () => {
      els.toast.hidden = true;
      openCartDrawer();
    });

    // Escape key closes overlays
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!els.modal.hidden) closeProductModal();
        if (!els.cartDrawer.hidden) closeCartDrawer();
      }
    });
  }

  // Init
  syncOptionCards();
  renderProducts();
  renderCartAndSummary();
  bindEvents();
})();
