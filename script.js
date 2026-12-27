/* ==========================================================================
   SONY GRAPH — Interactive Motion, Scroll Video & E-Commerce Engine
   ========================================================================== */

const WHATSAPP_NUMBER = "918860423347";
const WHATSAPP_DEFAULT_MSG = "how can i help you about this product";
const CONTACT_EMAIL = "klicksyte.in@gmail.com";
// Public Web3Forms endpoint (users can plug their own Web3Forms access_key below)
const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

const PRODUCT_TIERS = {
  lite: {
    id: "lite",
    name: "Sony Graph Lite",
    tag: "Essential Tier",
    price: 2999,
    priceFormatted: "₹2,999",
    specs: {
      Driver: "40mm Dynamic Acoustic",
      "Noise Cancellation": "Passive Seal + Call ENC",
      Battery: "35 Hours Playback",
      Bluetooth: "v5.2 Fast Pair",
      Charging: "USB-C (10m = 3h)",
      Warranty: "1 Year Sony Graph Care"
    },
    desc: "Featherweight everyday acoustic precision with punchy bass, crisp vocals, and 35-hour marathon battery."
  },
  studio: {
    id: "studio",
    name: "Sony Graph Studio",
    tag: "Most Popular",
    price: 4999,
    priceFormatted: "₹4,999",
    specs: {
      Driver: "40mm HD Neodymium",
      "Noise Cancellation": "Dual-Mic Hybrid ANC (38dB)",
      Battery: "50 Hours Playback",
      Bluetooth: "v5.3 Dual Multipoint",
      Charging: "USB-C Rapid (10m = 5h)",
      Warranty: "2 Years Sony Graph Care"
    },
    desc: "Engineered for studio creators and daily commuters. Hybrid ANC silences city chaos while preserving rich midrange."
  },
  flagship: {
    id: "flagship",
    name: "Sony Graph Flagship Pro",
    tag: "10K Reference Grade",
    price: 7999,
    priceFormatted: "₹7,999",
    specs: {
      Driver: "45mm Carbon-Fiber Hi-Res",
      "Noise Cancellation": "Tri-Mode Adaptive 4-Mic ANC",
      Battery: "65 Hours + Wear Sensor",
      Bluetooth: "v5.4 LDAC + Mac/Win Swift",
      Charging: "USB-C Ultra (5m = 5h)",
      Warranty: "3 Years Comprehensive Care"
    },
    desc: "Our pinnacle flagship. Carbon-fiber diaphragms, LDAC lossless streaming, and intelligent 3-mode noise cancellation."
  }
};

const PRODUCT_COLOURS = {
  graphite: { name: "Obsidian Graphite", className: "color-graphite", hex: "#2d3238", glow: "rgba(148,163,184,0.16)" },
  cobalt: { name: "Midnight Cobalt", className: "color-cobalt", hex: "#1d4ed8", glow: "rgba(37,99,235,0.22)" },
  champagne: { name: "Champagne Titanium", hex: "#d4af37", className: "color-champagne", glow: "rgba(212,175,55,0.22)" },
  crimson: { name: "Crimson Velvet", hex: "#b91c1c", className: "color-crimson", glow: "rgba(220,38,38,0.22)" },
  silver: { name: "Arctic Silver", hex: "#e2e8f0", className: "color-silver", glow: "rgba(248,250,252,0.22)" }
};

let activeTierKey = "studio";
let activeColourKey = "graphite";

/* ==========================================================================
   CART MANAGEMENT (localStorage)
   ========================================================================== */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("sonyGraphCart")) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("sonyGraphCart", JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(tierKey = activeTierKey, colourKey = activeColourKey) {
  const tier = PRODUCT_TIERS[tierKey] || PRODUCT_TIERS.studio;
  const colour = PRODUCT_COLOURS[colourKey] || PRODUCT_COLOURS.graphite;
  const cart = getCart();
  const existing = cart.find(item => item.tierKey === tier.id && item.colourKey === colourKey);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      tierKey: tier.id,
      name: tier.name,
      price: tier.price,
      colourKey: colourKey,
      colourName: colour.name,
      qty: 1
    });
  }
  saveCart(cart);
  showToast(`${tier.name} (${colour.name}) added to your cart.`);
  if (typeof renderCartSection === "function") {
    renderCartSection();
  }
}

function updateCartBadge() {
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = totalQty;
  });
}

function showToast(message) {
  let toast = document.getElementById("sgToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "sgToast";
    toast.style.cssText = `
      position: fixed; bottom: 84px; right: 22px; z-index: 3000;
      background: rgba(16, 18, 24, 0.94); color: #fff;
      border: 1px solid rgba(212, 175, 55, 0.55); border-radius: 14px;
      padding: 14px 20px; font-size: 0.9rem; font-weight: 600;
      backdrop-filter: blur(16px); box-shadow: 0 18px 45px rgba(0,0,0,0.6);
      transform: translateY(20px); opacity: 0; transition: all 0.35s ease;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  });
  clearTimeout(window.__sgToastTimer);
  window.__sgToastTimer = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
  }, 3200);
}

/* ==========================================================================
   INITIALIZATION ON DOM READY
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  initCursorGlow();
  initMobileNav();
  initScrollReveals();
  initScrollVideoHero();
  initProductConfigurator();
  initHomeEnquiryForm();
  initAboutPopups();
  initServicePage();
});

function initCursorGlow() {
  const glow = document.getElementById("cursorGlow");

  // Create visible round cursor for mouse users
  const roundCursor = document.createElement("div");
  roundCursor.className = "custom-round-cursor";
  roundCursor.setAttribute("aria-hidden", "true");
  document.body.appendChild(roundCursor);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let curX = mouseX;
  let curY = mouseY;

  window.addEventListener("pointermove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (glow) {
      glow.style.left = `${mouseX}px`;
      glow.style.top = `${mouseY}px`;
    }
  }, { passive: true });

  function animateCursor() {
    curX += (mouseX - curX) * 0.28;
    curY += (mouseY - curY) * 0.28;
    roundCursor.style.left = `${curX}px`;
    roundCursor.style.top = `${curY}px`;
    requestAnimationFrame(animateCursor);
  }
  requestAnimationFrame(animateCursor);

  const hoverSelector = "a, button, input, select, textarea, .tier-card, .swatch-btn, .angle-thumb, .bento-card";
  document.addEventListener("pointerover", (e) => {
    if (e.target.closest(hoverSelector)) {
      roundCursor.classList.add("hovering");
    }
  });
  document.addEventListener("pointerout", (e) => {
    if (e.target.closest(hoverSelector)) {
      roundCursor.classList.remove("hovering");
    }
  });
}

function initMobileNav() {
  const btn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (!btn || !drawer) return;
  btn.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
  drawer.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => drawer.classList.remove("open"));
  });
}

function initScrollReveals() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.02, rootMargin: "0px 0px -10px 0px" });
  els.forEach(el => io.observe(el));
}

/* ==========================================================================
   SCROLL-SCRUBBED 3D HERO VIDEO
   ========================================================================== */
function initScrollVideoHero() {
  const track = document.getElementById("heroScrollTrack");
  const video = document.getElementById("heroVideo");
  const fill = document.getElementById("heroProgressFill");
  const pctEl = document.getElementById("heroProgressPct");
  const topCopy = document.getElementById("heroTopCopy");
  if (!track || !video) return;

  let targetTime = 0;
  let currentTime = 0;

  // Preload video into memory Blob so frame-by-frame scroll scrubbing is instant
  const originalSrc = video.getAttribute("src") || "assets/hero-3d.mp4";
  fetch(originalSrc)
    .then(res => res.blob())
    .then(blob => {
      const blobUrl = URL.createObjectURL(blob);
      video.src = blobUrl;
      video.load();
    })
    .catch(() => {});

  video.addEventListener("loadeddata", () => {
    video.pause();
    updateScrollTarget();
    video.currentTime = targetTime || 0.01;
  });

  function updateScrollTarget() {
    const rect = track.getBoundingClientRect();
    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const raw = -rect.top / scrollable;
    const progress = Math.max(0, Math.min(1, raw));

    if (fill) fill.style.width = `${(progress * 100).toFixed(1)}%`;
    if (pctEl) pctEl.textContent = `${Math.round(progress * 100)}%`;

    if (video.duration && !Number.isNaN(video.duration)) {
      targetTime = Math.min(video.duration - 0.02, progress * video.duration);
    }

    // Subtle cinematic zoom & kinetic fade on hero title
    const scale = 1 + progress * 0.1;
    video.style.transform = `scale(${scale.toFixed(3)})`;
    if (topCopy) {
      const copyOpacity = Math.max(0.22, 1 - progress * 0.85);
      topCopy.style.opacity = copyOpacity.toFixed(2);
      topCopy.style.transform = `translateY(${(-progress * 32).toFixed(1)}px)`;
    }
  }

  function renderLoop() {
    if (video.duration && !Number.isNaN(video.duration)) {
      currentTime += (targetTime - currentTime) * 0.35;
      if (Math.abs(video.currentTime - currentTime) > 0.008) {
        video.currentTime = currentTime;
      }
    }
    requestAnimationFrame(renderLoop);
  }

  window.addEventListener("scroll", updateScrollTarget, { passive: true });
  updateScrollTarget();
  requestAnimationFrame(renderLoop);
}

/* ==========================================================================
   HOME PAGE PRODUCT CONFIGURATOR (COLOURS, ANGLES & 3 PRICE TIERS)
   ========================================================================== */
function initProductConfigurator() {
  const heroImg = document.getElementById("productHeroImg");
  const ambientOrb = document.getElementById("showcaseAmbientOrb");
  const stageBadge = document.getElementById("productStageBadge");
  const activeTierNameEl = document.getElementById("activeTierName");
  const activeTierPriceEl = document.getElementById("activeTierPrice");
  const activeTierDescEl = document.getElementById("activeTierDesc");
  const specsGridEl = document.getElementById("specsGrid");
  const addCartBtn = document.getElementById("addConfiguredToCartBtn");

  if (!heroImg) return;

  function applyColour(colourKey) {
    activeColourKey = colourKey;
    const colour = PRODUCT_COLOURS[colourKey];
    heroImg.className = `product-hero-img ${colour.className}`;
    if (ambientOrb) {
      ambientOrb.style.background = `radial-gradient(circle, ${colour.glow} 0%, transparent 65%)`;
    }
    if (stageBadge) {
      stageBadge.textContent = `${colour.name} Edition`;
    }
    document.querySelectorAll(".swatch-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.colour === colourKey);
    });
  }

  function applyTier(tierKey) {
    activeTierKey = tierKey;
    const tier = PRODUCT_TIERS[tierKey];
    if (activeTierNameEl) activeTierNameEl.textContent = tier.name;
    if (activeTierPriceEl) activeTierPriceEl.textContent = tier.priceFormatted;
    if (activeTierDescEl) activeTierDescEl.textContent = tier.desc;
    if (specsGridEl) {
      specsGridEl.innerHTML = Object.entries(tier.specs)
        .map(([k, v]) => `
          <div class="spec-item">
            <span class="spec-label">${k}</span>
            <span class="spec-val">${v}</span>
          </div>
        `).join("");
    }
    document.querySelectorAll(".tier-card").forEach(card => {
      card.classList.toggle("active", card.dataset.tier === tierKey);
    });
  }

  document.querySelectorAll(".swatch-btn").forEach(btn => {
    btn.addEventListener("click", () => applyColour(btn.dataset.colour));
  });

  document.querySelectorAll(".tier-card").forEach(card => {
    card.addEventListener("click", () => applyTier(card.dataset.tier));
  });

  document.querySelectorAll(".angle-thumb").forEach(thumb => {
    thumb.addEventListener("click", () => {
      const src = thumb.dataset.src;
      if (src) heroImg.src = src;
      document.querySelectorAll(".angle-thumb").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  });

  if (addCartBtn) {
    addCartBtn.addEventListener("click", () => addToCart(activeTierKey, activeColourKey));
  }

  applyColour(activeColourKey);
  applyTier(activeTierKey);
}

/* ==========================================================================
   HOME PAGE WEB3FORMS ENQUIRY FORM
   ========================================================================== */
function initHomeEnquiryForm() {
  const form = document.getElementById("homeEnquiryForm");
  const statusEl = document.getElementById("enquiryStatus");
  if (!form || !statusEl) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = formData.get("name") || "Customer";
    const email = formData.get("email") || "";
    const phone = formData.get("phone") || "";
    const tier = formData.get("tier") || "Sony Graph Studio (₹4,999)";
    const message = formData.get("message") || "";

    statusEl.className = "form-status";
    statusEl.style.display = "block";
    statusEl.textContent = "Dispatching enquiry to klicksyte.in@gmail.com...";

    try {
      if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY") {
        formData.append("access_key", WEB3FORMS_ACCESS_KEY);
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });
        const data = await res.json();
        if (!data.success) throw new Error(data.message || "Submission failed");
      }
      statusEl.className = "form-status success";
      statusEl.innerHTML = `
        Thank you, <strong>${name}</strong>! Your Sony Graph enquiry (${tier}) is ready for <strong>${CONTACT_EMAIL}</strong>.
        <br/><a href="mailto:${CONTACT_EMAIL}?subject=Sony%20Graph%20Enquiry%20-%20${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nTier: ${tier}\nMessage: ${message}`)}" style="text-decoration:underline;color:#fff;margin-top:6px;display:inline-block;">Open in Mail Client as Backup →</a>
      `;
      form.reset();
    } catch (err) {
      statusEl.className = "form-status error";
      statusEl.textContent = `Could not reach Web3Forms directly (${err.message}). Please use WhatsApp or direct mail to ${CONTACT_EMAIL}.`;
    }
  });
}

/* ==========================================================================
   ABOUT PAGE — MAC & WINDOWS BLUETOOTH POPUPS
   ========================================================================== */
function initAboutPopups() {
  const macBtn = document.getElementById("openMacPopup");
  const winBtn = document.getElementById("openWinPopup");
  const macModal = document.getElementById("macModal");
  const winModal = document.getElementById("winModal");

  if (macBtn && macModal) {
    macBtn.addEventListener("click", () => macModal.classList.add("open"));
  }
  if (winBtn && winModal) {
    winBtn.addEventListener("click", () => winModal.classList.add("open"));
  }

  document.querySelectorAll("[data-close-modal]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".os-modal-backdrop").forEach(m => m.classList.remove("open"));
    });
  });

  document.querySelectorAll(".os-modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
  });
}

/* ==========================================================================
   SERVICE & CART PAGE — DELIVERY HUBS, CART & ORDER DISPATCH
   ========================================================================== */
function initServicePage() {
  const cartContainer = document.getElementById("cartItemsContainer");
  if (!cartContainer) return;

  window.renderCartSection = function renderCartSection() {
    const cart = getCart();
    const totalEl = document.getElementById("cartGrandTotal");
    if (!cart.length) {
      cartContainer.innerHTML = `
        <div style="padding:24px;text-align:center;border:1px dashed rgba(255,255,255,0.16);border-radius:14px;color:var(--text-secondary);">
          Your cart is currently empty. Quick-add a Sony Graph tier below!
        </div>
      `;
      if (totalEl) totalEl.textContent = "₹0";
      return;
    }

    let total = 0;
    cartContainer.innerHTML = cart.map((item, idx) => {
      const sub = item.price * item.qty;
      total += sub;
      return `
        <div class="cart-item-row">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="assets/sony-hero-angle.webp" alt="${item.name}" class="cart-item-thumb ${PRODUCT_COLOURS[item.colourKey]?.className || ''}" />
            <div>
              <div style="font-weight:700;">${item.name}</div>
              <div style="font-size:0.82rem;color:var(--text-secondary);">${item.colourName} · ₹${item.price.toLocaleString("en-IN")}</div>
            </div>
          </div>
          <div class="qty-controls">
            <button type="button" onclick="changeCartQty(${idx}, -1)" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" onclick="changeCartQty(${idx}, 1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `;
    }).join("");

    if (totalEl) totalEl.textContent = `₹${total.toLocaleString("en-IN")}`;
  };

  window.changeCartQty = function changeCartQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveCart(cart);
    window.renderCartSection();
  };

  window.renderCartSection();

  // Pincode live fake delivery estimator
  const pincodeInput = document.getElementById("orderPincode");
  const pincodeBadge = document.getElementById("pincodeEstimate");
  if (pincodeInput && pincodeBadge) {
    pincodeInput.addEventListener("input", () => {
      const val = pincodeInput.value.trim();
      if (/^\d{6}$/.test(val)) {
        const prefix = val[0];
        const hub = prefix === "1" ? "New Delhi Acoustic Hub" : prefix === "4" ? "Mumbai BKC Hub" : prefix === "5" ? "Bengaluru Express Hub" : "Pan-India Priority Air";
        pincodeBadge.textContent = `✓ Deliverable via ${hub} · Estimated Arrival: 24–48 Hours (Free Insured Shipping)`;
        pincodeBadge.style.color = "#86efac";
      } else {
        pincodeBadge.textContent = "Enter a valid 6-digit Indian pincode to check express hub dispatch.";
        pincodeBadge.style.color = "var(--text-secondary)";
      }
    });
  }

  function gatherOrderPayload() {
    const name = document.getElementById("orderName")?.value.trim();
    const phone = document.getElementById("orderPhone")?.value.trim();
    const email = document.getElementById("orderEmail")?.value.trim();
    const location = document.getElementById("orderLocation")?.value.trim();
    const pincode = document.getElementById("orderPincode")?.value.trim();
    const cart = getCart();

    if (!name || !phone || !location || !pincode) {
      showToast("Please fill Name, Contact Phone, Delivery Location, and Pincode.");
      return null;
    }
    const itemsText = cart.length
      ? cart.map(i => `• ${i.name} (${i.colourName}) x${i.qty} = ₹${(i.price * i.qty).toLocaleString("en-IN")}`).join("\n")
      : "• Sony Graph Studio (Obsidian Graphite) x1 = ₹4,999";
    const total = cart.length
      ? cart.reduce((s, i) => s + i.price * i.qty, 0)
      : 4999;

    return { name, phone, email, location, pincode, itemsText, total };
  }

  const sendWaBtn = document.getElementById("sendOrderWhatsApp");
  if (sendWaBtn) {
    sendWaBtn.addEventListener("click", () => {
      const p = gatherOrderPayload();
      if (!p) return;
      const text = `SONY GRAPH ORDER REQUEST\n\nCustomer: ${p.name}\nPhone: ${p.phone}\nEmail: ${p.email || "N/A"}\nDelivery Location: ${p.location}\nPincode: ${p.pincode}\n\nItems:\n${p.itemsText}\n\nTotal: ₹${p.total.toLocaleString("en-IN")}`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  }

  const sendEmailBtn = document.getElementById("sendOrderEmail");
  const orderStatus = document.getElementById("orderDispatchStatus");
  if (sendEmailBtn) {
    sendEmailBtn.addEventListener("click", async () => {
      const p = gatherOrderPayload();
      if (!p) return;
      if (orderStatus) {
        orderStatus.className = "form-status success";
        orderStatus.style.display = "block";
        orderStatus.innerHTML = `
          Order details prepared for <strong>${CONTACT_EMAIL}</strong>!
          <br/>Delivery to <strong>${p.location} (${p.pincode})</strong> · Total: <strong>₹${p.total.toLocaleString("en-IN")}</strong>.
          <br/><a href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Sony Graph Order - ${p.name} (${p.pincode})`)}&body=${encodeURIComponent(`Customer: ${p.name}\nPhone: ${p.phone}\nEmail: ${p.email}\nLocation: ${p.location}\nPincode: ${p.pincode}\n\n${p.itemsText}\nTotal: ₹${p.total.toLocaleString("en-IN")}`)}" style="text-decoration:underline;color:#fff;margin-top:6px;display:inline-block;">Click to Send via Email App →</a>
        `;
      }
      if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY") {
        const fd = new FormData();
        fd.append("access_key", WEB3FORMS_ACCESS_KEY);
        fd.append("subject", `Sony Graph Order - ${p.name}`);
        fd.append("name", p.name);
        fd.append("phone", p.phone);
        fd.append("email", p.email || CONTACT_EMAIL);
        fd.append("message", `Location: ${p.location}, Pincode: ${p.pincode}\n\n${p.itemsText}\nTotal: ₹${p.total}`);
        fetch("https://api.web3forms.com/submit", { method: "POST", body: fd }).catch(() => {});
      }
      showToast("Order details dispatched!");
    });
  }
}
