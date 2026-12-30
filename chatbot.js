/* ==========================================================================
   SONY GRAPH — Concierge Chatbot Widget
   Answers questions about product pricing, owner, site services, forms,
   and connects users via Email, Phone, WhatsApp, or inline Quick Enquiry.
   ========================================================================== */

(function () {
  if (document.getElementById("sgChatLauncher")) return;

  const SG_INFO = {
    owner: "Uday Pandey",
    agency: "klicksyte.in",
    email: "klicksyte.in@gmail.com",
    phoneDisplay: "+91 8860423347",
    phoneRaw: "918860423347",
    waUrl: "https://wa.me/918860423347?text=how%20can%20i%20help%20you%20about%20this%20product"
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildBotReply(rawQuery) {
    const q = rawQuery.toLowerCase().trim();

    if (/^(hi|hello|hey|hii|hola|namaste)\b/.test(q)) {
      return {
        html: `Welcome to <strong>SONY GRAPH</strong>! I can help you with product prices, owner details, site services, booking forms, or connecting directly via email &amp; phone.`,
        actions: [
          { label: "View Prices", prompt: "What is the price of the product?" },
          { label: "Site Services", prompt: "What services are on this site?" },
          { label: "Connect / Form", prompt: "How can I connect with email or phone?" }
        ]
      };
    }

    if (/(owner|who made|creator|founder|uday|klicksyte|built|developer|author)/.test(q)) {
      return {
        html: `<strong>Owner &amp; Creator:</strong><br/>Sony Graph is owned and crafted by <strong>${SG_INFO.owner}</strong> (<strong>${SG_INFO.agency}</strong>).<br/><br/>• <strong>Email:</strong> ${SG_INFO.email}<br/>• <strong>Phone / WhatsApp:</strong> ${SG_INFO.phoneDisplay}`,
        actions: [
          { label: "Email Owner", href: `mailto:${SG_INFO.email}?subject=Sony%20Graph%20Enquiry` },
          { label: "Call Now", href: `tel:+${SG_INFO.phoneRaw}` },
          { label: "WhatsApp", href: SG_INFO.waUrl, external: true }
        ]
      };
    }

    if (/(price|cost|rate|how much|rupee|₹|tier|lite|studio|flagship|pro|colour|color|finish)/.test(q)) {
      return {
        html: `<strong>Sony Graph Headphone Tiers &amp; Pricing:</strong><br/>
          • <strong>Lite:</strong> ₹2,999 — 40mm Acoustic Driver, Passive Seal + Call ENC, 35h battery, 1-Yr Warranty.<br/>
          • <strong>Studio (Popular):</strong> ₹4,999 — 40mm HD Neodymium, Dual-Mic Hybrid ANC (38dB), 50h battery, 2-Yr Warranty.<br/>
          • <strong>Flagship Pro:</strong> ₹7,999 — 45mm Carbon-Fiber Hi-Res, Tri-Mode 4-Mic ANC, 65h battery, LDAC + Mac/Win Swift Pair, 3-Yr Care.<br/><br/>
          Available in <strong>5 Studio Colours</strong>: Obsidian Graphite, Midnight Cobalt, Champagne Titanium, Crimson Velvet &amp; Arctic Silver.`,
        actions: [
          { label: "Configure Tier", href: "index.html#showcase" },
          { label: "Go to Cart", href: "service.html#cartSection" }
        ]
      };
    }

    if (/(service|feature|what.*site|offer|cart|delivery|pincode|hub|anc|warranty|mac|windows|about)/.test(q)) {
      return {
        html: `<strong>Services Available on Sony Graph:</strong><br/>
          1. <strong>3D Product Configurator</strong> (<a href="index.html#showcase" style="text-decoration:underline;color:#fef08a;">Home</a>) — Preview 5 finishes, 4 angles &amp; 3 tiers.<br/>
          2. <strong>Concierge &amp; Booking Form</strong> (<a href="index.html#enquiry" style="text-decoration:underline;color:#fef08a;">Home Enquiry</a>) — Direct enquiry to ${SG_INFO.email}.<br/>
          3. <strong>Service &amp; Order Desk</strong> (<a href="service.html#cartSection" style="text-decoration:underline;color:#fef08a;">Service &amp; Cart</a>) — Cart checkout, 6-digit pincode express hub checker (Delhi, Mumbai, Bengaluru) &amp; WhatsApp/Email dispatch.<br/>
          4. <strong>Hardware &amp; OS Pairing Guide</strong> (<a href="about.html" style="text-decoration:underline;color:#fef08a;">About Product</a>) — 3 ANC modes, tactile buttons &amp; Mac/Windows popups.`,
        actions: [
          { label: "Open Service & Cart", href: "service.html#cartSection" },
          { label: "Open Booking Form", href: "index.html#enquiry" }
        ]
      };
    }

    if (/(form|enquiry|inquiry|book|reserve|connect|contact|email|mail|phone|number|call|whatsapp|support|help)/.test(q)) {
      return {
        html: `<strong>Connect with Sony Graph Concierge:</strong><br/>
          • <strong>Email:</strong> ${SG_INFO.email}<br/>
          • <strong>Phone / WhatsApp:</strong> ${SG_INFO.phoneDisplay}<br/><br/>
          You can use the quick form below, or jump straight to our <a href="index.html#enquiry" style="text-decoration:underline;color:#fef08a;">Booking Form</a> / <a href="service.html#cartSection" style="text-decoration:underline;color:#fef08a;">Order Form</a>.`,
        actions: [
          { label: `Email ${SG_INFO.email}`, href: `mailto:${SG_INFO.email}?subject=Sony%20Graph%20Enquiry` },
          { label: `Call ${SG_INFO.phoneDisplay}`, href: `tel:+${SG_INFO.phoneRaw}` },
          { label: "WhatsApp Chat", href: SG_INFO.waUrl, external: true }
        ],
        showMiniForm: true
      };
    }

    if (/(thank|thanks|bye|ok|cool|great)/.test(q)) {
      return {
        html: `You're welcome! Let me know anytime if you need prices, owner info, or want to connect via email/phone.`,
        actions: [
          { label: "Explore Showcase", href: "index.html#showcase" },
          { label: "WhatsApp Concierge", href: SG_INFO.waUrl, external: true }
        ]
      };
    }

    return {
      html: `I can help with <strong>Sony Graph</strong> details! Ask me about:<br/>
        • <strong>Product Prices</strong> (₹2,999 / ₹4,999 / ₹7,999)<br/>
        • <strong>Owner Details</strong> (Uday Pandey · klicksyte.in)<br/>
        • <strong>Site Services &amp; Forms</strong> (Booking, Cart, Pincode Delivery)<br/>
        • <strong>Direct Connect</strong> (Email &amp; Phone)`,
      actions: [
        { label: "Prices", prompt: "What is the price of the product?" },
        { label: "Owner", prompt: "Who is the owner?" },
        { label: "Services", prompt: "What services are in the site?" },
        { label: "Connect", prompt: "Connect with email and phone" }
      ]
    };
  }

  function createWidget() {
    const launcher = document.createElement("button");
    launcher.id = "sgChatLauncher";
    launcher.type = "button";
    launcher.className = "sg-chat-launcher";
    launcher.setAttribute("aria-label", "Open Sony Graph Assistant");
    launcher.innerHTML = `<span class="sg-chat-dot"></span><span>Ask Sony Graph</span>`;

    const win = document.createElement("section");
    win.id = "sgChatWindow";
    win.className = "sg-chat-window";
    win.setAttribute("role", "dialog");
    win.setAttribute("aria-label", "Sony Graph Concierge Chatbot");
    win.innerHTML = `
      <div class="sg-chat-header">
        <div class="sg-chat-brand">
          <div class="sg-chat-avatar">SG</div>
          <div>
            <div style="font-weight:700;font-size:0.92rem;color:#fff;">Sony Graph Concierge</div>
            <div style="font-size:0.74rem;color:#86efac;">● Online · Prices, Services &amp; Contact</div>
          </div>
        </div>
        <button type="button" class="sg-chat-close" id="sgChatClose" aria-label="Close chat">✕</button>
      </div>
      <div class="sg-chat-messages" id="sgChatMessages"></div>
      <div class="sg-chat-chips" id="sgChatChips">
        <button type="button" class="sg-chip" data-q="What is the price of the product?">Prices</button>
        <button type="button" class="sg-chip" data-q="Who is the owner?">Owner</button>
        <button type="button" class="sg-chip" data-q="What services are in the site?">Services &amp; Form</button>
        <button type="button" class="sg-chip" data-q="Connect with email and phone">Email / Phone</button>
      </div>
      <form class="sg-chat-input-bar" id="sgChatForm">
        <input type="text" class="sg-chat-input" id="sgChatInput" placeholder="Ask about price, owner, services..." autocomplete="off" />
        <button type="submit" class="sg-chat-send">Send</button>
      </form>
    `;

    document.body.appendChild(launcher);
    document.body.appendChild(win);

    const messagesEl = win.querySelector("#sgChatMessages");
    const formEl = win.querySelector("#sgChatForm");
    const inputEl = win.querySelector("#sgChatInput");
    const closeEl = win.querySelector("#sgChatClose");

    function appendMessage(role, html, options = {}) {
      const msg = document.createElement("div");
      msg.className = `sg-msg ${role}`;
      msg.innerHTML = html;

      if (options.actions && options.actions.length) {
        const actionsWrap = document.createElement("div");
        actionsWrap.className = "sg-chat-actions";
        options.actions.forEach(act => {
          if (act.prompt) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "sg-action-link";
            btn.textContent = act.label;
            btn.addEventListener("click", () => handleUserQuery(act.prompt));
            actionsWrap.appendChild(btn);
          } else if (act.href) {
            const link = document.createElement("a");
            link.className = "sg-action-link";
            link.href = act.href;
            link.textContent = act.label;
            if (act.external) {
              link.target = "_blank";
              link.rel = "noopener";
            }
            actionsWrap.appendChild(link);
          }
        });
        msg.appendChild(actionsWrap);
      }

      if (options.showMiniForm) {
        const miniForm = document.createElement("form");
        miniForm.className = "sg-mini-form";
        miniForm.innerHTML = `
          <input type="text" class="sg-mini-input" name="name" placeholder="Your Name *" required />
          <input type="text" class="sg-mini-input" name="contact" placeholder="Your Email or Phone *" required />
          <input type="text" class="sg-mini-input" name="note" placeholder="Product tier / question *" required />
          <button type="submit" class="sg-mini-submit">Send Quick Enquiry</button>
        `;
        miniForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const name = miniForm.elements.name.value.trim();
          const contact = miniForm.elements.contact.value.trim();
          const note = miniForm.elements.note.value.trim();
          if (!name || !contact || !note) return;

          const bodyText = `Sony Graph Quick Enquiry\nName: ${name}\nContact: ${contact}\nMessage: ${note}`;

          if (typeof WEB3FORMS_ACCESS_KEY !== "undefined" && WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY") {
            const fd = new FormData();
            fd.append("access_key", WEB3FORMS_ACCESS_KEY);
            fd.append("subject", `Chatbot Enquiry from ${name}`);
            fd.append("name", name);
            fd.append("email", contact.includes("@") ? contact : SG_INFO.email);
            fd.append("phone", contact);
            fd.append("message", note);
            fetch("https://api.web3forms.com/submit", { method: "POST", body: fd }).catch(() => {});
          }

          appendMessage(
            "bot",
            `Thanks <strong>${escapeHtml(name)}</strong>! Your enquiry is ready to send directly to <strong>${SG_INFO.email}</strong> or WhatsApp <strong>${SG_INFO.phoneDisplay}</strong>.`,
            {
              actions: [
                {
                  label: "Send via WhatsApp",
                  href: `https://wa.me/${SG_INFO.phoneRaw}?text=${encodeURIComponent(bodyText)}`,
                  external: true
                },
                {
                  label: "Send via Email",
                  href: `mailto:${SG_INFO.email}?subject=${encodeURIComponent(`Sony Graph Enquiry - ${name}`)}&body=${encodeURIComponent(bodyText)}`
                }
              ]
            }
          );
          miniForm.reset();
        });
        msg.appendChild(miniForm);
      }

      messagesEl.appendChild(msg);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function handleUserQuery(text) {
      const clean = text.trim();
      if (!clean) return;
      appendMessage("user", escapeHtml(clean));
      const reply = buildBotReply(clean);
      setTimeout(() => {
        appendMessage("bot", reply.html, reply);
      }, 180);
    }

    function toggleChat(forceOpen) {
      const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !win.classList.contains("open");
      win.classList.toggle("open", shouldOpen);
      if (shouldOpen) {
        inputEl.focus();
      }
    }

    launcher.addEventListener("click", () => toggleChat());
    closeEl.addEventListener("click", () => toggleChat(false));

    win.querySelectorAll(".sg-chip").forEach(chip => {
      chip.addEventListener("click", () => handleUserQuery(chip.dataset.q));
    });

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = inputEl.value;
      inputEl.value = "";
      handleUserQuery(val);
    });

    // Initial welcome message
    appendMessage(
      "bot",
      `Hi! I'm the <strong>Sony Graph</strong> assistant. Ask me about <strong>product prices</strong>, the <strong>owner</strong>, <strong>site services &amp; forms</strong>, or how to <strong>connect via email/phone</strong>.`,
      {
        actions: [
          { label: "Product Prices", prompt: "What is the price of the product?" },
          { label: "Who is Owner?", prompt: "Who is the owner?" },
          { label: "Services & Form", prompt: "What services are in the site?" }
        ]
      }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createWidget);
  } else {
    createWidget();
  }
})();
