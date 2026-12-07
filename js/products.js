const WHATSAPP_NUMBER = "919137730726";
const CART_STORAGE_KEY = "a1_wholesale_cart_v1";
const BUYER_STORAGE_KEY = "a1_wholesale_buyer_v1";

const ARROW_TR_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M17 7H8M17 7V16"/>
  </svg>
`;

const PRODUCTS = [
  {
    id: "acrylic-4mm",
    name: "4mm Acrylic Cake Topper",
    category: "Acrylic Toppers",
    price: "₹15 / Pack",
    unitPrice: 15,
    unitLabel: "Pack",
    defaultQty: 10,
    moq: "Min. 10 Packs",
    image: "SKU/items/acrylic-4mm.png",
    desc: "Durable 4mm laser-cut acrylic cake toppers for birthdays, anniversaries, and custom bakery orders."
  },
  {
    id: "silver-flower",
    name: "Silver Flower Shape Cake Topper",
    category: "Acrylic Toppers",
    price: "₹20 / Pack",
    unitPrice: 20,
    unitLabel: "Pack",
    defaultQty: 10,
    moq: "Min. 10 Packs",
    image: "SKU/items/silver-flower.png",
    desc: "Metallic silver floral cake topper pack, ideal for engagement, wedding, and celebration cakes."
  },
  {
    id: "golden-star",
    name: "Golden Star Cake Topper",
    category: "Acrylic Toppers",
    price: "₹22 / Pack",
    unitPrice: 22,
    unitLabel: "Pack",
    defaultQty: 10,
    moq: "Min. 10 Packs",
    image: "SKU/items/golden-star.png",
    desc: "Mirror-finish golden star & glitter heart toppers in retail-ready blister/poly packaging."
  },
  {
    id: "acrylic-designer",
    name: "Designer Acrylic Cake Topper",
    category: "Acrylic Toppers",
    price: "₹35 / Piece",
    unitPrice: 35,
    unitLabel: "Piece",
    defaultQty: 10,
    moq: "Min. 10 Pieces",
    image: "SKU/items/acrylic-designer.png",
    desc: "Premium oversized acrylic topper variants for multi-tier and designer cakes."
  },
  {
    id: "theme-cartoon-grid",
    name: "Cartoon & Theme Topper Assortment",
    category: "Theme & Character",
    price: "₹18 / Pack",
    unitPrice: 18,
    unitLabel: "Pack",
    defaultQty: 10,
    moq: "Min. 10 Packs",
    image: "SKU/items/theme-cartoon.png",
    desc: "Bestselling retail-packaged theme sets: cartoon characters, cricket, jungle animals, cars, and festive editions."
  },
  {
    id: "princess-butterfly-grid",
    name: "Princess & Floral Butterfly Sets",
    category: "Theme & Character",
    price: "₹20 / Pack",
    unitPrice: 20,
    unitLabel: "Pack",
    defaultQty: 10,
    moq: "Min. 10 Packs",
    image: "SKU/items/princess-floral.png",
    desc: "High-margin princess, floral bouquet, and teddy/elephant themed cake topper packs."
  },
  {
    id: "butterfly-wing-princess",
    name: "Butterfly-Wing Princess Toppers (8 Colors)",
    category: "Theme & Character",
    price: "₹22 / Pack",
    unitPrice: 22,
    unitLabel: "Pack",
    defaultQty: 8,
    moq: "Min. 8 Packs",
    image: "SKU/items/butterfly-purple.png",
    desc: "8 vibrant color variants of butterfly-wing princess toppers in hang-ready retail pouches."
  },
  {
    id: "paper-25",
    name: "2.5-inch Paper Cake Topper",
    category: "Theme & Character",
    price: "₹25 / Pack",
    unitPrice: 25,
    unitLabel: "Pack",
    defaultQty: 10,
    moq: "Min. 10 Packs",
    image: "SKU/items/paper-teddy.png",
    desc: "Crisp 2.5-inch printed paper cake toppers for cupcakes and bento cakes."
  },
  {
    id: "butterfly-sticker",
    name: "Cake Decoration Butterfly Sticker",
    category: "Butterflies & Stickers",
    price: "₹10 / Piece",
    unitPrice: 10,
    unitLabel: "Piece",
    defaultQty: 20,
    moq: "Min. 20 Pieces",
    image: "SKU/items/butterfly-pink.png",
    desc: "Lightweight 3D decorative butterfly pieces for floral and pastel cake designs."
  },
  {
    id: "glitter-butterfly",
    name: "Glitter Butterfly Sticker / Topper",
    category: "Butterflies & Stickers",
    price: "₹12 / Piece",
    unitPrice: 12,
    unitLabel: "Piece",
    defaultQty: 20,
    moq: "Min. 20 Pieces",
    image: "SKU/items/butterfly-rainbow.png",
    desc: "Sparkling foil & glitter butterfly toppers for birthday and anniversary cakes."
  },
  {
    id: "green-cake-balls",
    name: "Green Cake Ball & Star Toppers",
    category: "Candles & Party",
    price: "₹50 / Pack",
    unitPrice: 50,
    unitLabel: "Pack",
    defaultQty: 10,
    moq: "Min. 10 Packs",
    image: "SKU/items/blue-glitter-stars.png",
    desc: "Decorative cake ball spheres and glitter star picks for modern celebration cakes."
  },
  {
    id: "birthday-candles",
    name: "Birthday Candles Set (Wholesale)",
    category: "Candles & Party",
    price: "₹250 / Kg",
    unitPrice: 250,
    unitLabel: "Kg",
    defaultQty: 2,
    moq: "Min. 2 Kg",
    image: "SKU/items/birthday-candles.png",
    desc: "Bulk spiral wax birthday candle sets supplied to bakeries and party stores across Navi Mumbai."
  },
  {
    id: "christmas-ribbon",
    name: "Christmas Ribbon (18 MTR)",
    category: "Candles & Party",
    price: "₹150 / Meter",
    unitPrice: 150,
    unitLabel: "Meter",
    defaultQty: 1,
    moq: "Min. 1 Roll",
    image: "SKU/items/christmas-ribbon.png",
    desc: "Festive printed ribbons for cake boxes, hampers, and seasonal bakery packaging."
  }
];

function getWhatsAppUrl(productName, price, qty = 10) {
  const msg = `Hi A1 Cake Toppers, I'd like to order:\n• Product: ${productName}\n• Price: ${price}\n• Quantity: ${qty}\nPlease share availability.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/* =========================================================
   Wholesale Cart State & Persistence
   ========================================================= */
function readCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item) => item && typeof item.id === "string" && Number(item.qty) > 0)
      : [];
  } catch {
    return [];
  }
}

function writeCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage quota errors in restricted modes
  }
  syncCartUI();
}

function getCartItemQty(id) {
  const item = readCart().find((c) => c.id === id);
  return item ? Number(item.qty) : 0;
}

function addToCart(id, qty, shouldOpenDrawer = false) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  const addQty = Math.max(1, parseInt(qty, 10) || product.defaultQty);
  const cart = readCart();
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty = Number(existing.qty) + addQty;
  } else {
    cart.push({ id, qty: addQty });
  }
  writeCart(cart);
  announceCart(`${product.name} (${addQty} ${product.unitLabel}) added to wholesale cart.`);
  if (shouldOpenDrawer) {
    openCartDrawer();
  } else {
    showCartToast(`Added (${addQty}) · ${product.name}`);
  }
}

function setCartItemQty(id, qty) {
  const nextQty = parseInt(qty, 10);
  let cart = readCart();
  if (!nextQty || nextQty <= 0) {
    cart = cart.filter((item) => item.id !== id);
  } else {
    const existing = cart.find((item) => item.id === id);
    if (existing) existing.qty = nextQty;
  }
  writeCart(cart);
  renderCartDrawerBody();
}

function clearCart() {
  writeCart([]);
  renderCartDrawerBody();
  announceCart("Wholesale cart cleared.");
}

function getCartSummary() {
  const cart = readCart();
  let skuCount = 0;
  let totalUnits = 0;
  let totalAmount = 0;
  const detailed = [];

  for (const entry of cart) {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) continue;
    const qty = Math.max(1, Number(entry.qty));
    const subtotal = product.unitPrice * qty;
    skuCount += 1;
    totalUnits += qty;
    totalAmount += subtotal;
    detailed.push({ product, qty, subtotal });
  }
  return { skuCount, totalUnits, totalAmount, detailed };
}

function buildCartWhatsAppUrl() {
  const { skuCount, totalUnits, totalAmount, detailed } = getCartSummary();
  if (!detailed.length) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi A1 Cake Toppers, I'd like to place a wholesale order.")}`;
  }
  const lines = detailed.map(
    ({ product, qty, subtotal }) =>
      `• ${product.name} — ${qty} ${product.unitLabel}${qty > 1 ? "s" : ""} × ₹${product.unitPrice} = ₹${subtotal}`
  );

  let buyer = { shop: "", city: "" };
  try {
    buyer = JSON.parse(localStorage.getItem(BUYER_STORAGE_KEY) || "{}") || {};
  } catch {
    buyer = {};
  }

  const msgParts = [
    "Hi A1 Cake Toppers, Wholesale Cart Order:",
    ...lines,
    "-------------------",
    `Total SKUs: ${skuCount} (${totalUnits} units)`,
    `Estimated Total: ₹${totalAmount.toLocaleString("en-IN")}`
  ];
  if (buyer.shop) msgParts.push(`• Bakery/Shop: ${buyer.shop}`);
  if (buyer.city) msgParts.push(`• Area/City: ${buyer.city}`);
  msgParts.push("Please confirm stock & dispatch.");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msgParts.join("\n"))}`;
}

function syncCartUI() {
  const { skuCount } = getCartSummary();
  document.querySelectorAll(".cart-badge").forEach((el) => {
    el.textContent = String(skuCount);
  });
  document.querySelectorAll(".cart-trigger").forEach((btn) => {
    btn.classList.toggle("has-items", skuCount > 0);
    btn.setAttribute("aria-label", `Open wholesale cart (${skuCount} items)`);
  });
  document.querySelectorAll(".card-add-btn[data-add-id]").forEach((btn) => {
    const qty = getCartItemQty(btn.dataset.addId);
    const product = PRODUCTS.find((p) => p.id === btn.dataset.addId);
    if (qty > 0) {
      btn.textContent = `In Cart (${qty}) +`;
      btn.classList.add("is-in-cart");
    } else if (product) {
      btn.textContent = `+ Add (${product.defaultQty})`;
      btn.classList.remove("is-in-cart");
    }
  });
}

function announceCart(message) {
  let live = document.getElementById("cart-live");
  if (!live) {
    live = document.createElement("div");
    live.id = "cart-live";
    live.className = "sr-only";
    live.setAttribute("aria-live", "polite");
    document.body.appendChild(live);
  }
  live.textContent = "";
  requestAnimationFrame(() => {
    live.textContent = message;
  });
}

let toastTimer = null;
function showCartToast(message) {
  // Suppress background toasts while a modal dialog is open
  if (document.querySelector("dialog[open]")) return;

  let region = document.getElementById("toast-region");
  if (!region) {
    region = document.createElement("div");
    region.id = "toast-region";
    region.className = "toast-region";
    region.setAttribute("role", "region");
    region.setAttribute("aria-label", "Cart notifications");
    document.body.appendChild(region);
  }

  let toast = document.getElementById("cart-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "cart-toast";
    toast.className = "cart-toast";
    toast.setAttribute("popover", "manual");
    toast.innerHTML = `
      <span id="cart-toast-text"></span>
      <button type="button" class="cart-toast-action">View Cart</button>
      <button type="button" class="cart-toast-close" popovertarget="cart-toast" popovertargetaction="hide" aria-label="Dismiss notification">&times;</button>
    `;
    toast.querySelector(".cart-toast-action").addEventListener("click", () => {
      try {
        toast.hidePopover();
      } catch {
        toast.classList.remove(":popover-open");
      }
      openCartDrawer();
    });
    region.appendChild(toast);
  }

  toast.querySelector("#cart-toast-text").textContent = message;
  try {
    toast.showPopover();
  } catch {
    toast.classList.add(":popover-open");
  }

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    if (toast.contains(document.activeElement)) return;
    try {
      toast.hidePopover();
    } catch {
      toast.classList.remove(":popover-open");
    }
  }, 3600);
}

/* =========================================================
   Product Cards & Quick View
   ========================================================= */
function renderProductCard(product) {
  const inCartQty = getCartItemQty(product.id);
  const btnText = inCartQty > 0 ? `In Cart (${inCartQty}) +` : `+ Add (${product.defaultQty})`;
  const btnCls = inCartQty > 0 ? "card-add-btn is-in-cart" : "card-add-btn";
  return `
    <article class="product-card" data-product-id="${product.id}" tabindex="0" role="button" aria-label="View ${product.name} (${product.price})">
      <div class="product-thumb">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <div class="notch-br">
          <span class="circle-btn" aria-hidden="true">${ARROW_TR_SVG}</span>
        </div>
      </div>
      <div class="product-meta">
        <h3 class="product-title">${product.name}</h3>
        <div class="product-cat">${product.category}</div>
        <div class="product-meta-bottom">
          <div class="product-price">${product.price}</div>
          <button type="button" class="${btnCls}" data-add-id="${product.id}" aria-label="Add ${product.defaultQty} of ${product.name} to cart">${btnText}</button>
        </div>
      </div>
    </article>
  `;
}

function bindProductCards(container) {
  if (!container) return;
  container.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      e.stopPropagation();
      addToCart(addBtn.dataset.addId, null, false);
      return;
    }
    const card = e.target.closest("[data-product-id]");
    if (card) openQuickView(card.dataset.productId);
  });
  container.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest("[data-add-id]")) return;
    const card = e.target.closest("[data-product-id]");
    if (card) {
      e.preventDefault();
      openQuickView(card.dataset.productId);
    }
  });
}

function attachLightDismissFallback(dialog) {
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }
}

function openQuickView(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;

  let dialog = document.getElementById("quick-view-dialog");
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.id = "quick-view-dialog";
    dialog.className = "quick-view";
    dialog.setAttribute("closedby", "any");
    dialog.setAttribute("aria-labelledby", "qv-title");
    document.body.appendChild(dialog);
    attachLightDismissFallback(dialog);
  }

  dialog.innerHTML = `
    <div class="modal-grid">
      <div class="modal-img">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="modal-content">
        <div class="modal-top-row">
          <span class="modal-cat-badge">${product.category}</span>
          <button class="modal-close" type="button" aria-label="Close quick view" autofocus>&times;</button>
        </div>
        <h1 id="qv-title" class="modal-title">${product.name}</h1>
        <div class="modal-price">${product.price}</div>
        <div class="modal-moq">${product.moq} &bull; Sanpada Wholesale Stock</div>
        <p class="modal-desc">${product.desc}</p>
        <div class="modal-order-row">
          <input id="qv-qty" class="modal-qty" type="number" min="1" value="${product.defaultQty}" aria-label="Order quantity" />
          <button id="qv-add-cart" type="button" class="btn btn-dark" style="flex:1;">Add to Cart</button>
        </div>
        <a id="qv-wa" class="btn btn-soft" style="width:100%;" href="${getWhatsAppUrl(product.name, product.price, product.defaultQty)}" target="_blank" rel="noopener">Quick Order on WhatsApp</a>
      </div>
    </div>
  `;

  dialog.querySelector(".modal-close").addEventListener("click", () => dialog.close());

  const qtyInput = dialog.querySelector("#qv-qty");
  const waLink = dialog.querySelector("#qv-wa");
  const addBtn = dialog.querySelector("#qv-add-cart");

  qtyInput.addEventListener("input", () => {
    waLink.href = getWhatsAppUrl(product.name, product.price, qtyInput.value || 1);
  });

  addBtn.addEventListener("click", () => {
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || product.defaultQty);
    dialog.close();
    addToCart(product.id, qty, true);
  });

  dialog.showModal();
}

/* =========================================================
   Slide-Over Wholesale Cart Drawer
   ========================================================= */
function ensureCartDrawer() {
  let drawer = document.getElementById("cart-drawer");
  if (drawer) return drawer;

  drawer = document.createElement("dialog");
  drawer.id = "cart-drawer";
  drawer.className = "cart-drawer";
  drawer.setAttribute("closedby", "any");
  drawer.setAttribute("aria-labelledby", "cart-drawer-title");

  let buyer = { shop: "", city: "" };
  try {
    buyer = JSON.parse(localStorage.getItem(BUYER_STORAGE_KEY) || "{}") || {};
  } catch {
    buyer = {};
  }

  drawer.innerHTML = `
    <div class="cart-drawer-header">
      <h1 id="cart-drawer-title">
        Wholesale Cart
        <span class="cart-badge" id="drawer-sku-count">0</span>
      </h1>
      <button type="button" class="modal-close" id="cart-drawer-close" aria-label="Close wholesale cart" autofocus>&times;</button>
    </div>
    <div class="cart-drawer-body" id="cart-drawer-body"></div>
    <div class="cart-drawer-footer" id="cart-drawer-footer">
      <div class="cart-buyer-fields">
        <input type="text" id="cart-buyer-shop" name="buyer_shop" placeholder="Bakery Name" aria-label="Bakery or shop name" value="${(buyer.shop || "").replace(/"/g, "&quot;")}" />
        <input type="text" id="cart-buyer-city" name="buyer_city" placeholder="Area / City" aria-label="Area or city" value="${(buyer.city || "").replace(/"/g, "&quot;")}" />
      </div>
      <div class="cart-total-row">
        <span id="cart-total-meta" style="color: var(--ink-secondary); font-size: 0.88rem;">0 SKUs</span>
        <strong id="cart-total-amount">₹0</strong>
      </div>
      <div class="cart-footer-actions">
        <button type="button" id="cart-clear-btn" class="btn btn-soft" style="padding-inline: 16px;">Clear</button>
        <a id="cart-wa-order" class="btn btn-whatsapp" style="flex: 1;" href="#" target="_blank" rel="noopener">Order Cart on WhatsApp</a>
      </div>
    </div>
  `;

  document.body.appendChild(drawer);
  attachLightDismissFallback(drawer);

  drawer.querySelector("#cart-drawer-close").addEventListener("click", () => drawer.close());
  drawer.querySelector("#cart-clear-btn").addEventListener("click", clearCart);

  const saveBuyer = () => {
    const shop = drawer.querySelector("#cart-buyer-shop").value.trim();
    const city = drawer.querySelector("#cart-buyer-city").value.trim();
    try {
      localStorage.setItem(BUYER_STORAGE_KEY, JSON.stringify({ shop, city }));
    } catch {
      // Ignore
    }
    const waBtn = drawer.querySelector("#cart-wa-order");
    if (waBtn) waBtn.href = buildCartWhatsAppUrl();
  };
  drawer.querySelector("#cart-buyer-shop").addEventListener("input", saveBuyer);
  drawer.querySelector("#cart-buyer-city").addEventListener("input", saveBuyer);

  drawer.querySelector("#cart-drawer-body").addEventListener("click", (e) => {
    const stepBtn = e.target.closest("[data-cart-step]");
    if (stepBtn) {
      const id = stepBtn.dataset.id;
      const delta = parseInt(stepBtn.dataset.cartStep, 10);
      setCartItemQty(id, getCartItemQty(id) + delta);
      return;
    }
    const removeBtn = e.target.closest("[data-cart-remove]");
    if (removeBtn) {
      setCartItemQty(removeBtn.dataset.cartRemove, 0);
    }
  });

  drawer.querySelector("#cart-drawer-body").addEventListener("change", (e) => {
    const input = e.target.closest("[data-cart-input]");
    if (input) {
      setCartItemQty(input.dataset.cartInput, input.value);
    }
  });

  return drawer;
}

function renderCartDrawerBody() {
  const drawer = ensureCartDrawer();
  const body = drawer.querySelector("#cart-drawer-body");
  const footer = drawer.querySelector("#cart-drawer-footer");
  const countEl = drawer.querySelector("#drawer-sku-count");
  const totalMeta = drawer.querySelector("#cart-total-meta");
  const totalAmt = drawer.querySelector("#cart-total-amount");
  const waBtn = drawer.querySelector("#cart-wa-order");

  const { skuCount, totalUnits, totalAmount, detailed } = getCartSummary();
  countEl.textContent = String(skuCount);

  if (!detailed.length) {
    footer.style.display = "none";
    body.innerHTML = `
      <div class="cart-empty">
        <strong>Your wholesale cart is empty</strong>
        <p>Add acrylic toppers, character sets, butterflies, or candles to send one combined WhatsApp order.</p>
        <a href="shop.html" class="btn btn-dark" onclick="document.getElementById('cart-drawer').close()">Browse Catalog</a>
      </div>
    `;
    return;
  }

  footer.style.display = "flex";
  totalMeta.textContent = `${skuCount} SKU${skuCount > 1 ? "s" : ""} • ${totalUnits} units`;
  totalAmt.textContent = `₹${totalAmount.toLocaleString("en-IN")}`;
  waBtn.href = buildCartWhatsAppUrl();

  body.innerHTML = detailed
    .map(
      ({ product, qty, subtotal }) => `
      <div class="cart-item">
        <div class="cart-item-thumb">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="cart-item-info">
          <div class="cart-item-top">
            <span class="cart-item-name">${product.name}</span>
            <button type="button" class="cart-item-remove" data-cart-remove="${product.id}" aria-label="Remove ${product.name}">&times;</button>
          </div>
          <div class="cart-item-rate">${product.price} &bull; ${product.moq}</div>
          <div class="cart-item-controls">
            <div class="qty-stepper">
              <button type="button" data-cart-step="-1" data-id="${product.id}" aria-label="Decrease quantity for ${product.name}">&minus;</button>
              <input type="number" min="1" value="${qty}" data-cart-input="${product.id}" aria-label="Quantity for ${product.name}" />
              <button type="button" data-cart-step="1" data-id="${product.id}" aria-label="Increase quantity for ${product.name}">+</button>
            </div>
            <div class="cart-item-subtotal">₹${subtotal.toLocaleString("en-IN")}</div>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function openCartDrawer() {
  const drawer = ensureCartDrawer();
  renderCartDrawerBody();
  if (!drawer.open) drawer.showModal();
}

/* =========================================================
   Shared Header, Footer Form & Testimonial Carousel
   ========================================================= */
function initSiteChrome() {
  // Wire all cart trigger buttons across notched nav, floating pill nav & mobile menu
  document.querySelectorAll(".cart-trigger, [data-open-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mobilePop = document.getElementById("mobile-nav");
      if (mobilePop) {
        try {
          mobilePop.hidePopover();
        } catch {
          mobilePop.classList.remove(":popover-open");
        }
      }
      openCartDrawer();
    });
  });

  syncCartUI();

  // Floating scroll pill nav visibility
  const sentinel = document.querySelector(".hero-shell, .subhero-shell");
  const floatingNav = document.getElementById("floating-nav");
  if (sentinel && floatingNav && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        floatingNav.classList.toggle("is-visible", !entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    io.observe(sentinel);
  }

  // Footer WhatsApp price list quick input
  const footerForm = document.getElementById("footer-wa-form");
  if (footerForm) {
    footerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = footerForm.querySelector("input");
      const val = input ? input.value.trim() : "";
      const text = val
        ? `Hi A1 Cake Toppers, please share your wholesale price list & new arrivals.\nBakery / Contact: ${val}`
        : `Hi A1 Cake Toppers, please share your latest wholesale catalog and price list.`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  }

  // Testimonial carousel if present
  const tQuote = document.getElementById("t-quote");
  const tAuthor = document.getElementById("t-author");
  const tAvatar = document.getElementById("t-avatar");
  const tPrev = document.getElementById("t-prev");
  const tNext = document.getElementById("t-next");

  if (tQuote && tAuthor && tAvatar && tPrev && tNext) {
    const testimonials = [
      {
        initials: "CS",
        quote: "Consistent stock on 4mm acrylic toppers and butterfly sets. Having prices and photos in one link saves our bakery 20 minutes on every reorder.",
        author: "Cake Studio — Vashi, Navi Mumbai"
      },
      {
        initials: "NB",
        quote: "Same-day Sanpada dispatch and clean hang-ready packaging make A1 our go-to supplier for theme birthdays and festive rush orders.",
        author: "Nerul Celebration Bakers — Navi Mumbai"
      },
      {
        initials: "KB",
        quote: "Transparent wholesale pack pricing with instant WhatsApp ordering means zero waiting for quotes when a customer needs a custom topper.",
        author: "Kharghar Home Bakers — Thane & Navi Mumbai"
      }
    ];
    let idx = 0;
    const render = () => {
      const item = testimonials[idx];
      tQuote.textContent = item.quote;
      tAuthor.textContent = item.author;
      tAvatar.textContent = item.initials;
    };
    tPrev.addEventListener("click", () => {
      idx = (idx - 1 + testimonials.length) % testimonials.length;
      render();
    });
    tNext.addEventListener("click", () => {
      idx = (idx + 1) % testimonials.length;
      render();
    });
  }
}

document.addEventListener("DOMContentLoaded", initSiteChrome);
