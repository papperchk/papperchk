/* Shared E-Commerce Cart, Checkout, Shipping Estimator, Callback & PDP Engine for papperchk */
(function () {
  const CFG = window.PAPPERCHK_CONFIG || {};
  const PRODUCTS = window.PAPPERCHK_PRODUCTS || {};
  const CART_KEY = "papperchk_cart_v1";
  const PIN_KEY = "papperchk_pin_v1";
  const ORDERS_KEY = "papperchk_orders_v1";
  const CALLBACKS_KEY = "papperchk_callbacks_v1";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

  function trackEvent(name, params) {
    try {
      if (typeof window.gtag === "function") window.gtag("event", name, params || {});
    } catch (_) {}
  }

  /* ===== GOOGLE SHEETS CONNECTOR ===== */
  async function sendToSheet(payload) {
    if (!CFG.formEndpoint) return false;
    try {
      await fetch(CFG.formEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      return true;
    } catch (_) {
      return false;
    }
  }

  /* ===== SHIPPING & DELIVERY ESTIMATOR (ORIGIN: MUMBAI GHATKOPAR - 400086) ===== */
  function estimateDeliveryFromGhatkopar(rawPin, units = 1) {
    const pin = String(rawPin || "").trim();
    if (!/^[1-8][0-9]{5}$/.test(pin)) {
      return { valid: false, error: "Please enter a valid 6-digit Indian PIN code (e.g. 400086, 110001, 560001)." };
    }
    const prefix3 = parseInt(pin.slice(0, 3), 10);
    const prefix2 = parseInt(pin.slice(0, 2), 10);
    const n = Math.max(1, parseInt(units, 10) || 1);

    let zone = "Rest of India";
    let eta = "5 – 7 days (Orders take up to 7 days max)";
    let baseFee = 120;
    let freeThreshold = 4; // Free shipping for 4+ planners outside Maharashtra

    if (prefix3 === 400 || prefix3 === 401 || prefix3 === 410) {
      zone = "Mumbai, Thane & Navi Mumbai (Local Dispatch — Ghatkopar)";
      eta = "2 – 4 days (Orders take up to 7 days max)";
      baseFee = 50;
      freeThreshold = 2;
    } else if (prefix2 >= 40 && prefix2 <= 44) {
      zone = "Maharashtra & Goa (Regional Express from Ghatkopar)";
      eta = "3 – 5 days (Orders take up to 7 days max)";
      baseFee = 80;
      freeThreshold = 3;
    } else if ([110, 122, 201, 560, 500, 600, 700, 380, 302].includes(prefix3)) {
      zone = "Metro Air Express (Dispatched from Mumbai Ghatkopar)";
      eta = "4 – 6 days (Orders take up to 7 days max)";
      baseFee = 99;
      freeThreshold = 3;
    } else if (prefix2 >= 36 && prefix2 <= 39) {
      zone = "West India Express (Gujarat · Dispatched from Ghatkopar)";
      eta = "3 – 6 days (Orders take up to 7 days max)";
      baseFee = 85;
      freeThreshold = 3;
    }

    const shippingFee = n >= freeThreshold ? 0 : baseFee;
    return {
      valid: true,
      pin,
      zone,
      eta,
      shippingFee,
      freeThreshold,
      origin: "Mumbai, Ghatkopar (400086)"
    };
  }

  function getSavedPin() {
    try { return localStorage.getItem(PIN_KEY) || ""; } catch (_) { return ""; }
  }
  function savePin(pin) {
    try { localStorage.setItem(PIN_KEY, pin); } catch (_) {}
  }

  /* ===== CART STATE ===== */
  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(raw) ? raw.filter(i => PRODUCTS[i.id] && i.qty > 0) : [];
    } catch (_) {
      return [];
    }
  }
  let cart = loadCart();

  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) {}
    updateCartUI();
  }

  function addToCart(productId, qty = 1, openDrawer = true) {
    const p = PRODUCTS[productId];
    if (!p) return;
    const n = Math.max(1, parseInt(qty, 10) || 1);
    const existing = cart.find(i => i.id === productId);
    if (existing) {
      existing.qty += n;
    } else {
      cart.push({ id: productId, qty: n });
    }
    saveCart();
    trackEvent("add_to_cart", {
      currency: "INR",
      value: p.price * n,
      items: [{ item_id: p.id, item_name: p.name, price: p.price, quantity: n }]
    });
    if (openDrawer) {
      openCartDrawer();
    } else {
      showToast(`${p.name} (×${n}) added to cart`);
    }
  }

  function setItemQty(productId, qty) {
    const n = parseInt(qty, 10) || 0;
    if (n <= 0) {
      cart = cart.filter(i => i.id !== productId);
    } else {
      const item = cart.find(i => i.id === productId);
      if (item) item.qty = n;
    }
    saveCart();
  }

  function getTotals(pinCode) {
    let units = 0, mrpTotal = 0, subtotal = 0;
    cart.forEach(item => {
      const p = PRODUCTS[item.id];
      if (!p) return;
      units += item.qty;
      mrpTotal += p.mrp * item.qty;
      subtotal += p.price * item.qty;
    });
    const pinToUse = pinCode || getSavedPin();
    const delInfo = estimateDeliveryFromGhatkopar(pinToUse, units);
    const shippingFee = delInfo.valid ? delInfo.shippingFee : null;
    const grandTotal = subtotal + (shippingFee || 0);
    return { units, mrpTotal, subtotal, savings: mrpTotal - subtotal, delInfo, shippingFee, grandTotal };
  }

  /* ===== INJECT SHARED CART DRAWER, CHECKOUT MODAL, CALLBACK MODAL & TOAST ===== */
  function injectStoreShell() {
    if ($("#pcCartBackdrop")) return;

    const shell = document.createElement("div");
    shell.innerHTML = `
      <!-- TOAST -->
      <div class="chk-toast" id="pcToast" role="status" aria-live="polite">
        <span id="pcToastMsg">Added to cart</span>
        <button type="button" id="pcToastCartBtn">View cart</button>
      </div>

      <!-- SLIDE-OVER CART DRAWER -->
      <div class="cart-backdrop" id="pcCartBackdrop" aria-hidden="true">
        <aside class="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="pcCartTitle">
          <div class="cart-head">
            <h3 id="pcCartTitle">Your Cart</h3>
            <button type="button" class="icon-close-btn" id="pcCartClose" aria-label="Close cart">✕</button>
          </div>
          <div class="cart-items" id="pcCartItems"></div>
          <div class="cart-foot" id="pcCartFoot" hidden>
            <div class="cart-sum-row"><span>Total MRP</span><span id="pcCartMrp">₹0</span></div>
            <div class="cart-sum-row save"><span>10% Launch Discount Savings</span><span id="pcCartSave">-₹0</span></div>
            <div class="cart-sum-row"><span>Shipping from Mumbai Ghatkopar</span><span id="pcCartShip">Calculated at checkout</span></div>
            <div class="cart-sum-row total"><span>Total Payable</span><span id="pcCartTotal">₹0</span></div>
            <button type="button" class="btn btn-solid full" id="pcProceedCheckout">Proceed to Checkout</button>
            <button type="button" class="btn btn-line btn-sm full" id="pcBulkFromCart" style="margin-top:2px;">Ordering 50+ or need logo customisation? Request call back</button>
          </div>
        </aside>
      </div>

      <!-- CHECKOUT MODAL (DELIVERY ADDRESS + PIN ESTIMATOR + PAYMENT) -->
      <div class="ecom-backdrop" id="pcChkBackdrop" aria-hidden="true">
        <div class="ecom-modal" role="dialog" aria-modal="true" aria-labelledby="pcChkTitle">
          <div class="ecom-modal-head">
            <h3 id="pcChkTitle">Checkout &amp; Delivery</h3>
            <button type="button" class="icon-close-btn" id="pcChkClose" aria-label="Close checkout">✕</button>
          </div>

          <div class="chk-body" id="pcChkBody">
            <form class="chk-form" id="pcChkForm" novalidate>
              <div>
                <p class="chk-section-title">1. Contact &amp; Delivery Address (Ships from Mumbai, Ghatkopar)</p>
                <div class="chk-row-2">
                  <label class="field"><span>Full Name *</span><input name="fullName" required placeholder="e.g. Aarav Mehta" autocomplete="name"></label>
                  <label class="field"><span>Mobile Number *</span><input name="phone" type="tel" required placeholder="10-digit mobile" autocomplete="tel"></label>
                </div>
              </div>
              <label class="field"><span>Email Address *</span><input name="email" type="email" required placeholder="you@company.com" autocomplete="email"></label>
              <label class="field"><span>Street Address / House / Office No. *</span><input name="addressLine1" required placeholder="Flat / Building / Street name" autocomplete="street-address"></label>
              <label class="field"><span>Landmark / Area (Optional)</span><input name="addressLine2" placeholder="Near metro, sector, business park"></label>
              <div class="chk-row-2">
                <label class="field"><span>City *</span><input name="city" required placeholder="Mumbai"></label>
                <label class="field"><span>Delivery PIN Code *</span><input name="pincode" id="pcChkPin" required maxlength="6" pattern="[0-9]{6}" placeholder="400086" inputmode="numeric"></label>
              </div>
              <div class="pin-result ok" id="pcChkPinEstimate" style="font-size:12px;">
                Dispatched from Mumbai (Ghatkopar) · Enter your 6-digit PIN above to see delivery fee &amp; ETA (orders take up to 7 days).
              </div>
              <label class="field"><span>State *</span>
                <select name="state" required>
                  <option value="">Select State / UT</option>
                  <option>Maharashtra</option><option>Delhi NCR</option><option>Karnataka</option>
                  <option>Tamil Nadu</option><option>Telangana</option><option>Gujarat</option>
                  <option>West Bengal</option><option>Rajasthan</option><option>Uttar Pradesh</option>
                  <option>Haryana</option><option>Punjab</option><option>Kerala</option>
                  <option>Madhya Pradesh</option><option>Bihar</option><option>Odisha</option>
                  <option>Assam</option><option>Goa</option><option>Chandigarh</option><option>Other State / UT</option>
                </select>
              </label>

              <div>
                <p class="chk-section-title" style="margin-top:6px;">2. Payment Method</p>
                <div class="pay-methods" id="pcPayMethods">
                  <button type="button" class="pay-opt on" data-pay="UPI">📱 UPI (GPay / PhonePe)</button>
                  <button type="button" class="pay-opt" data-pay="Card">💳 Credit / Debit Card</button>
                  <button type="button" class="pay-opt" data-pay="NetBanking">🏦 Net Banking</button>
                  <button type="button" class="pay-opt" data-pay="COD">📦 Cash on Delivery</button>
                </div>
              </div>

              <div class="pay-details-box" id="pcPayDetails"></div>

              <p id="pcChkErr" style="color:#a2513d;font-size:13px;font-weight:600;display:none;"></p>
              <button type="submit" class="btn btn-solid full" id="pcPlaceOrderBtn">Place Order</button>
              <p class="tiny" style="margin-top:-4px;text-align:center;">Dispatched from Mumbai (Ghatkopar) · Delivery takes up to 7 days</p>
            </form>

            <aside class="chk-summary">
              <h4 style="font-family:var(--serif);font-size:22px;font-weight:600;">Order Summary</h4>
              <div class="chk-sum-items" id="pcChkItems"></div>
              <div class="cart-sum-row"><span>Total MRP</span><span id="pcChkMrp">₹0</span></div>
              <div class="cart-sum-row save"><span>Discount (MRP ₹2,000 → ₹1,800)</span><span id="pcChkSave">-₹0</span></div>
              <div class="cart-sum-row"><span>Delivery (from Ghatkopar)</span><span id="pcChkShip">Enter PIN</span></div>
              <div class="cart-sum-row total"><span>Grand Total</span><span id="pcChkTotal">₹0</span></div>
            </aside>
          </div>

          <div class="order-receipt" id="pcOrderReceipt" hidden>
            <div class="receipt-badge">✓</div>
            <p class="kicker">Order Confirmed · <span id="pcOrdRef"></span></p>
            <h2 style="font-family:var(--serif);font-size:34px;">Thank you, <em id="pcOrdName"></em>!</h2>
            <p style="max-width:48ch;color:#4a4540;">Your order is queued for dispatch from Mumbai (Ghatkopar). Delivery takes up to 7 days across India.</p>
            <div class="receipt-box" id="pcOrdSummaryBox"></div>
            <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:8px;">
              <a href="#" id="pcOrdWaLink" target="_blank" rel="noopener" class="btn btn-solid btn-sm">Confirm on WhatsApp</a>
              <button type="button" class="btn btn-line btn-sm" id="pcOrdDoneBtn">Continue Shopping</button>
            </div>
          </div>
        </div>
      </div>

      <!-- CALLBACK MODAL (FOR >50 BULK OR CUSTOMISATION) -->
      <div class="ecom-backdrop" id="pcCbBackdrop" aria-hidden="true">
        <div class="ecom-modal narrow" role="dialog" aria-modal="true" aria-labelledby="pcCbModalTitle">
          <div class="ecom-modal-head">
            <h3 id="pcCbModalTitle">Request a Call Back</h3>
            <button type="button" class="icon-close-btn" id="pcCbClose" aria-label="Close modal">✕</button>
          </div>
          <div style="padding:24px;">
            <form class="callback-panel" id="pcCbModalForm" style="border:0;padding:0;background:transparent;">
              <p id="pcCbModalSub">Share your details and phone number — our team will call you back within 2 business hours.</p>
              <div class="cb-fields">
                <label class="field"><span>Your Name *</span><input name="name" required placeholder="Your name"></label>
                <label class="field"><span>Phone Number *</span><input name="phone" type="tel" required placeholder="+91 98XXXXXXXX"></label>
                <label class="field cb-full"><span>Planner / Customisation / Quantity Details *</span>
                  <textarea name="details" id="pcCbDetails" rows="3" required placeholder="e.g. Custom logo on cover + 100 units of The Universal Planner"></textarea>
                </label>
              </div>
              <p id="pcCbErr" style="color:#a2513d;font-size:12.5px;display:none;"></p>
              <button type="submit" class="btn btn-solid full" id="pcCbSubmitBtn">Request Call Back</button>
            </form>
            <div class="callback-success" id="pcCbSuccess" hidden>
              <strong>Call back scheduled! (Ref: <span id="pcCbRef"></span>)</strong><br>
              Thank you — our papperchk specialist will reach out on your number shortly.
              <div style="margin-top:12px;">
                <button type="button" class="btn btn-line btn-sm" id="pcCbDoneBtn">Close</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(shell);
  }

  /* ===== CART DRAWER RENDERING ===== */
  function updateCartUI() {
    const totals = getTotals();
    $$(".cart-badge").forEach(b => { b.textContent = totals.units; });

    const listEl = $("#pcCartItems"), footEl = $("#pcCartFoot");
    if (!listEl) return;

    if (!cart.length) {
      footEl.hidden = true;
      listEl.innerHTML = `
        <div class="cart-empty">
          <p style="font-family:var(--serif);font-size:24px;color:var(--char);">Your cart is empty.</p>
          <p style="font-size:14px;">Explore our A5 hardbound 250-page planners — currently <strong>₹1,800</strong> (MRP ₹2,000).</p>
          <a href="universal-planner.html" class="btn btn-solid btn-sm">Shop The Universal Planner</a>
        </div>`;
      return;
    }

    footEl.hidden = false;
    listEl.innerHTML = cart.map(item => {
      const p = PRODUCTS[item.id];
      return `
        <div class="cart-item" data-id="${p.id}">
          <img src="${p.thumb}" alt="${p.name}">
          <div class="cart-item-info">
            <strong><a href="${p.slug}" style="text-decoration:none;">${p.name}</a></strong>
            <span class="cart-item-meta">A5 · Hard Bound · 250 Pages · ${fmt(p.price)} each <s style="opacity:.6;">${fmt(p.mrp)}</s></span>
            <div class="cart-item-row">
              <div class="qty-stepper">
                <button type="button" class="pc-qty-dec" data-id="${p.id}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button type="button" class="pc-qty-inc" data-id="${p.id}" aria-label="Increase quantity">+</button>
              </div>
              <b>${fmt(p.price * item.qty)}</b>
              <button type="button" class="cart-remove" data-id="${p.id}">Remove</button>
            </div>
          </div>
        </div>`;
    }).join("");

    $("#pcCartMrp").textContent = fmt(totals.mrpTotal);
    $("#pcCartSave").textContent = "-" + fmt(totals.savings);
    if (totals.delInfo.valid) {
      $("#pcCartShip").textContent = totals.shippingFee === 0 ? `FREE (${totals.delInfo.pin})` : `${fmt(totals.shippingFee)} (${totals.delInfo.pin})`;
    } else {
      $("#pcCartShip").textContent = "Calculated by PIN";
    }
    $("#pcCartTotal").textContent = fmt(totals.grandTotal);
  }

  let toastTimer;
  function showToast(msg) {
    const t = $("#pcToast");
    if (!t) return;
    $("#pcToastMsg").textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
  }

  function openCartDrawer() {
    const b = $("#pcCartBackdrop");
    if (!b) return;
    updateCartUI();
    b.classList.add("open");
    b.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeCartDrawer() {
    const b = $("#pcCartBackdrop");
    if (!b) return;
    b.classList.remove("open");
    b.setAttribute("aria-hidden", "true");
    if (!$("#pcChkBackdrop").classList.contains("open") && !$("#pcCbBackdrop").classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  /* ===== CHECKOUT FLOW ===== */
  let selectedPayment = "UPI";
  function renderPaymentFields() {
    const box = $("#pcPayDetails");
    if (!box) return;
    if (selectedPayment === "UPI") {
      box.innerHTML = `
        <label class="field"><span>Enter your UPI ID (GPay / PhonePe / Paytm / BHIM) *</span>
          <input name="upiId" required placeholder="yourname@okicici or 98XXXXXXXX@upi">
        </label>
        <p style="font-size:12px;color:#5c5247;margin:0;">Instant UPI verification link &amp; order receipt will follow confirmation.</p>`;
    } else if (selectedPayment === "Card") {
      box.innerHTML = `
        <label class="field"><span>Card Number *</span><input name="cardNumber" required maxlength="19" placeholder="XXXX XXXX XXXX XXXX" inputmode="numeric"></label>
        <div class="chk-row-2">
          <label class="field"><span>Expiry (MM/YY) *</span><input name="cardExpiry" required maxlength="5" placeholder="08/29"></label>
          <label class="field"><span>CVV *</span><input name="cardCvv" required maxlength="4" placeholder="123" type="password" inputmode="numeric"></label>
        </div>`;
    } else if (selectedPayment === "NetBanking") {
      box.innerHTML = `
        <label class="field"><span>Select Your Bank *</span>
          <select name="bankName" required>
            <option value="">Choose Bank</option>
            <option>HDFC Bank</option><option>ICICI Bank</option><option>State Bank of India (SBI)</option>
            <option>Axis Bank</option><option>Kotak Mahindra Bank</option><option>Other Bank</option>
          </select>
        </label>`;
    } else {
      box.innerHTML = `<p style="margin:0;color:#2f5425;font-weight:600;">Pay via Cash or UPI QR to the courier at your doorstep upon delivery across India.</p>`;
    }
  }

  function refreshCheckoutPinTotals(pinVal) {
    const totals = getTotals(pinVal);
    $("#pcChkMrp").textContent = fmt(totals.mrpTotal);
    $("#pcChkSave").textContent = "-" + fmt(totals.savings);
    const estBox = $("#pcChkPinEstimate");
    if (totals.delInfo.valid) {
      savePin(totals.delInfo.pin);
      const feeStr = totals.shippingFee === 0 ? "FREE" : fmt(totals.shippingFee);
      $("#pcChkShip").textContent = feeStr;
      $("#pcChkTotal").textContent = fmt(totals.grandTotal);
      $("#pcPlaceOrderBtn").textContent = `Confirm & Pay · ${fmt(totals.grandTotal)}`;
      if (estBox) {
        estBox.className = "pin-result ok";
        estBox.innerHTML = `<strong>${totals.delInfo.zone}</strong><br>Delivery from Mumbai (Ghatkopar): <b>${feeStr}</b> · Estimated arrival: <b>${totals.delInfo.eta}</b>`;
      }
    } else {
      $("#pcChkShip").textContent = "Enter 6-digit PIN";
      $("#pcChkTotal").textContent = fmt(totals.subtotal);
      $("#pcPlaceOrderBtn").textContent = `Confirm & Pay · ${fmt(totals.subtotal)}`;
      if (estBox) {
        estBox.className = "pin-result";
        estBox.innerHTML = `Dispatched from <b>Mumbai, Ghatkopar (400086)</b> · Orders take up to <b>7 days</b>. Enter 6-digit PIN for shipping quote.`;
      }
    }
  }

  function openCheckout() {
    closeCartDrawer();
    const savedPin = getSavedPin();
    const totals = getTotals(savedPin);
    if (!totals.units) return openCartDrawer();

    $("#pcChkItems").innerHTML = cart.map(i => {
      const p = PRODUCTS[i.id];
      return `<div class="chk-sum-item"><span>${p.name} × ${i.qty}</span><b>${fmt(p.price * i.qty)}</b></div>`;
    }).join("");

    const pinInput = $("#pcChkPin");
    if (pinInput && savedPin) pinInput.value = savedPin;
    refreshCheckoutPinTotals(pinInput ? pinInput.value : savedPin);

    $("#pcChkBody").hidden = false;
    $("#pcOrderReceipt").hidden = true;
    $("#pcChkErr").style.display = "none";
    renderPaymentFields();

    const b = $("#pcChkBackdrop");
    b.classList.add("open");
    b.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    trackEvent("begin_checkout", { currency: "INR", value: totals.grandTotal });
  }

  function closeCheckout() {
    const b = $("#pcChkBackdrop");
    if (!b) return;
    b.classList.remove("open");
    b.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ===== CALLBACK MODAL (FOR >50 BULK & CUSTOMISATION) ===== */
  let cbType = "Customisation Call Back";
  function openCallbackModal(typeLabel, prefillText) {
    cbType = typeLabel || "Customisation Call Back";
    $("#pcCbModalTitle").textContent = cbType;
    $("#pcCbDetails").value = prefillText || "";
    $("#pcCbModalForm").hidden = false;
    $("#pcCbSuccess").hidden = true;
    $("#pcCbErr").style.display = "none";

    const b = $("#pcCbBackdrop");
    b.classList.add("open");
    b.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeCallbackModal() {
    const b = $("#pcCbBackdrop");
    if (!b) return;
    b.classList.remove("open");
    b.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ===== GLOBAL EVENT WIRING ===== */
  function bindShellEvents() {
    document.addEventListener("click", (e) => {
      const cartBtn = e.target.closest("[data-open-cart]");
      if (cartBtn) { e.preventDefault(); openCartDrawer(); return; }

      const addBtn = e.target.closest("[data-add-cart]");
      if (addBtn) {
        e.preventDefault();
        const pid = addBtn.dataset.addCart;
        const card = addBtn.closest(".prod");
        const sel = card ? card.querySelector(".card-qty-select") : null;
        if (sel && sel.value === "50+") {
          const p = PRODUCTS[pid];
          openCallbackModal("Bulk Order Enquiry (50+ Units)", `Interested in bulk order (above 50 units) of ${p ? p.name : pid}.`);
          return;
        }
        if (sel && sel.value === "10+") {
          window.location.href = PRODUCTS[pid] ? PRODUCTS[pid].slug : "universal-planner.html";
          return;
        }
        const qty = sel ? parseInt(sel.value, 10) : (parseInt(addBtn.dataset.qty, 10) || 1);
        addToCart(pid, qty, true);
        return;
      }

      const cbTrigger = e.target.closest("[data-open-callback]");
      if (cbTrigger) {
        e.preventDefault();
        openCallbackModal(cbTrigger.dataset.openCallback, cbTrigger.dataset.prefill || "");
        return;
      }

      if (e.target.closest(".pc-qty-dec")) {
        const id = e.target.closest(".pc-qty-dec").dataset.id;
        const it = cart.find(x => x.id === id);
        if (it) setItemQty(id, it.qty - 1);
      } else if (e.target.closest(".pc-qty-inc")) {
        const id = e.target.closest(".pc-qty-inc").dataset.id;
        const it = cart.find(x => x.id === id);
        if (it) setItemQty(id, it.qty + 1);
      } else if (e.target.closest(".cart-remove")) {
        setItemQty(e.target.closest(".cart-remove").dataset.id, 0);
      }
    });

    // Homepage card qty dropdown: handle 1..10, 10+, and 50+ (disable add to cart & show request callback)
    document.addEventListener("change", (e) => {
      if (!e.target.classList.contains("card-qty-select")) return;
      const sel = e.target;
      const pid = sel.dataset.productId;
      const card = sel.closest(".prod");
      const p = PRODUCTS[pid];
      const addBtn = card ? card.querySelector("[data-add-cart]") : null;
      let cbBtn = card ? card.querySelector(".card-cb-btn") : null;

      if (sel.value === "50+") {
        if (addBtn) {
          addBtn.disabled = true;
          addBtn.classList.add("is-disabled");
          addBtn.textContent = "Add to cart (50+ only)";
        }
        if (card && !cbBtn) {
          cbBtn = document.createElement("button");
          cbBtn.type = "button";
          cbBtn.className = "btn btn-solid btn-sm card-cb-btn";
          cbBtn.style.marginTop = "8px";
          cbBtn.style.width = "100%";
          cbBtn.textContent = "Request call back (Above 50)";
          cbBtn.addEventListener("click", () => {
            openCallbackModal("Bulk Order Enquiry (50+ Units)", `Requesting bulk quote for above 50 units of ${p ? p.name : pid}.`);
          });
          card.querySelector(".prod-actions").after(cbBtn);
        } else if (cbBtn) {
          cbBtn.hidden = false;
        }
        openCallbackModal("Bulk Order Enquiry (50+ Units)", `Requesting bulk quote for above 50 units of ${p ? p.name : pid}.`);
      } else {
        if (addBtn) {
          addBtn.disabled = false;
          addBtn.classList.remove("is-disabled");
          addBtn.textContent = sel.value === "10+" ? "Choose 10+ on detail" : "Add to cart";
        }
        if (cbBtn) cbBtn.hidden = true;
      }
    });

    const chkPinInput = $("#pcChkPin");
    if (chkPinInput) {
      chkPinInput.addEventListener("input", () => refreshCheckoutPinTotals(chkPinInput.value));
    }

    $("#pcToastCartBtn").addEventListener("click", openCartDrawer);
    $("#pcCartClose").addEventListener("click", closeCartDrawer);
    $("#pcCartBackdrop").addEventListener("click", (e) => { if (e.target === $("#pcCartBackdrop")) closeCartDrawer(); });
    $("#pcProceedCheckout").addEventListener("click", openCheckout);
    $("#pcBulkFromCart").addEventListener("click", () => {
      const summary = cart.map(i => `${PRODUCTS[i.id].name} × ${i.qty}`).join(", ");
      closeCartDrawer();
      openCallbackModal("Bulk / Customisation Call Back", `Need customisation or 50+ bulk quote for: ${summary}`);
    });

    $("#pcChkClose").addEventListener("click", closeCheckout);
    $("#pcChkBackdrop").addEventListener("click", (e) => { if (e.target === $("#pcChkBackdrop")) closeCheckout(); });
    $("#pcOrdDoneBtn").addEventListener("click", closeCheckout);

    $$("#pcPayMethods .pay-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        $$("#pcPayMethods .pay-opt").forEach(b => b.classList.toggle("on", b === btn));
        selectedPayment = btn.dataset.pay;
        renderPaymentFields();
      });
    });

    // Checkout form submit
    $("#pcChkForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const errEl = $("#pcChkErr");
      const data = Object.fromEntries(new FormData(form));

      if (!data.fullName?.trim() || data.fullName.trim().length < 2) {
        errEl.textContent = "Please enter your full name."; errEl.style.display = "block"; return;
      }
      if ((data.phone || "").replace(/\D/g, "").length < 10) {
        errEl.textContent = "Please enter a valid 10-digit mobile number."; errEl.style.display = "block"; return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((data.email || "").trim())) {
        errEl.textContent = "Please enter a valid email address."; errEl.style.display = "block"; return;
      }
      if (!data.addressLine1?.trim() || !data.city?.trim() || !data.state?.trim() || !/^[1-8][0-9]{5}$/.test((data.pincode || "").trim())) {
        errEl.textContent = "Please complete your full delivery address and valid 6-digit Indian PIN code."; errEl.style.display = "block"; return;
      }
      if (selectedPayment === "UPI" && !(data.upiId || "").includes("@")) {
        errEl.textContent = "Please enter a valid UPI ID (example: name@okaxis)."; errEl.style.display = "block"; return;
      }
      if (selectedPayment === "Card" && ((data.cardNumber || "").replace(/\D/g, "").length < 12 || !data.cardExpiry || !data.cardCvv)) {
        errEl.textContent = "Please complete your card number, expiry, and CVV."; errEl.style.display = "block"; return;
      }
      if (selectedPayment === "NetBanking" && !data.bankName) {
        errEl.textContent = "Please select your bank for Net Banking."; errEl.style.display = "block"; return;
      }

      errEl.style.display = "none";
      const submitBtn = $("#pcPlaceOrderBtn");
      submitBtn.classList.add("loading");
      submitBtn.textContent = "Confirming Order…";

      const totals = getTotals(data.pincode.trim());
      const ordRef = "ORD-" + Date.now().toString(36).toUpperCase().slice(-6);
      const itemLines = cart.map(i => `${PRODUCTS[i.id].name} × ${i.qty} (${fmt(PRODUCTS[i.id].price * i.qty)})`).join("; ");
      const fullAddress = `${data.addressLine1.trim()}${data.addressLine2 ? ", " + data.addressLine2.trim() : ""}, ${data.city.trim()}, ${data.state.trim()} - ${data.pincode.trim()}`;
      const shipLabel = totals.shippingFee === 0 ? "FREE" : fmt(totals.shippingFee);

      const payload = {
        ref: ordRef,
        submittedAt: new Date().toISOString(),
        name: data.fullName.trim(),
        company: `${data.city.trim()}, ${data.state.trim()} (${data.pincode.trim()})`,
        email: data.email.trim(),
        phone: data.phone.trim(),
        interest: `Online Order — ${selectedPayment}`,
        product: itemLines,
        quantity: totals.units,
        message: `Total: ${fmt(totals.grandTotal)} (Items ${fmt(totals.subtotal)} + Shipping ${shipLabel} from Ghatkopar | Saved ${fmt(totals.savings)}) | ETA: ${totals.delInfo.eta} | Delivery: ${fullAddress} | Payment: ${selectedPayment}`,
        entryPoint: "ecommerce_checkout",
        page: location.href
      };

      try {
        const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
        orders.push({ ...payload, items: cart, total: totals.grandTotal, shipping: totals.shippingFee, address: fullAddress });
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      } catch (_) {}

      await sendToSheet(payload);
      trackEvent("purchase", { transaction_id: ordRef, value: totals.grandTotal, currency: "INR" });

      $("#pcOrdRef").textContent = ordRef;
      $("#pcOrdName").textContent = data.fullName.trim().split(" ")[0];
      $("#pcOrdSummaryBox").innerHTML = `
        <strong>Items Ordered:</strong> ${itemLines}<br>
        <strong>Shipping (from Mumbai Ghatkopar):</strong> ${shipLabel} (${totals.delInfo.eta})<br>
        <strong>Grand Total:</strong> ${fmt(totals.grandTotal)} <span style="color:#2f5425;">(Saved ${fmt(totals.savings)})</span><br>
        <strong>Payment Method:</strong> ${selectedPayment}<br>
        <strong>Delivery To:</strong> ${data.fullName.trim()} (${data.phone.trim()})<br>
        ${fullAddress}
      `;
      const waMsg = `Hi papperchk, I placed order ${ordRef} for ${itemLines}. Total: ${fmt(totals.grandTotal)} (Shipping ${shipLabel} to ${data.pincode.trim()}). Address: ${fullAddress}.`;
      $("#pcOrdWaLink").href = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(waMsg)}`;

      cart = [];
      saveCart();
      $("#pcChkBody").hidden = true;
      $("#pcOrderReceipt").hidden = false;
      submitBtn.classList.remove("loading");
      submitBtn.textContent = "Place Order";
    });

    // Callback modal events
    $("#pcCbClose").addEventListener("click", closeCallbackModal);
    $("#pcCbDoneBtn").addEventListener("click", closeCallbackModal);
    $("#pcCbBackdrop").addEventListener("click", (e) => { if (e.target === $("#pcCbBackdrop")) closeCallbackModal(); });
    $("#pcCbModalForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const data = Object.fromEntries(new FormData(form));
      const err = $("#pcCbErr");
      if (!data.name?.trim() || (data.phone || "").replace(/\D/g, "").length < 8 || !data.details?.trim()) {
        err.textContent = "Please fill in your name, phone number, and details.";
        err.style.display = "block";
        return;
      }
      err.style.display = "none";
      const btn = $("#pcCbSubmitBtn");
      btn.classList.add("loading");
      btn.textContent = "Submitting…";

      const ref = "CB-" + Date.now().toString(36).toUpperCase().slice(-6);
      const payload = {
        ref,
        submittedAt: new Date().toISOString(),
        name: data.name.trim(),
        company: "",
        email: "",
        phone: data.phone.trim(),
        interest: cbType,
        product: data.details.trim().slice(0, 80),
        quantity: cbType.includes("50+") ? "50+" : "Customisation",
        message: data.details.trim(),
        entryPoint: "callback_modal",
        page: location.href
      };
      try {
        const cbs = JSON.parse(localStorage.getItem(CALLBACKS_KEY) || "[]");
        cbs.push(payload);
        localStorage.setItem(CALLBACKS_KEY, JSON.stringify(cbs));
      } catch (_) {}

      await sendToSheet(payload);
      trackEvent("generate_lead", { event_label: cbType });

      $("#pcCbRef").textContent = ref;
      form.reset();
      form.hidden = true;
      $("#pcCbSuccess").hidden = false;
      btn.classList.remove("loading");
      btn.textContent = "Request Call Back";
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCartDrawer();
        closeCheckout();
        closeCallbackModal();
      }
    });
  }

  /* ===== NAVIGATION DROPDOWN & MENU WIRING ===== */
  function bindNavDropdown() {
    const ddWrap = $(".nav-item-dropdown");
    const ddBtn = $(".nav-drop-btn");
    if (ddWrap && ddBtn) {
      ddBtn.addEventListener("click", (e) => {
        if (window.innerWidth <= 860 || e.detail === 0) {
          e.preventDefault();
          const open = ddWrap.classList.toggle("open");
          ddBtn.setAttribute("aria-expanded", String(open));
        }
      });
      document.addEventListener("click", (e) => {
        if (!ddWrap.contains(e.target)) {
          ddWrap.classList.remove("open");
          ddBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    const menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
    if (menuBtn && navLinks && !menuBtn.dataset.bound) {
      menuBtn.dataset.bound = "1";
      menuBtn.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", navLinks.classList.toggle("open"));
      });
      $$(".nav-links a:not(.nav-drop-btn)").forEach(a => {
        a.addEventListener("click", () => navLinks.classList.remove("open"));
      });
    }
  }

  /* ===== INDIVIDUAL PRODUCT DETAIL PAGE (PDP) CONTROLLER ===== */
  function initPDP() {
    const main = $("main[data-pdp]");
    if (!main) return;
    const pid = main.dataset.pdp;
    const p = PRODUCTS[pid];
    if (!p) return;

    // 1. Tactile 3D Gallery & 2.4x Magnifier
    const stage = $("#pdpStage");
    const mainImg = $("#pdpMainImg");
    const lens = $("#pdpLens");
    const capEl = $("#pdpCaption");
    const viewPill = $("#pdpViewPill");
    const thumbs = $$(".pdp-thumb");
    const ZOOM = 2.4;
    const LENS_R = 85;

    function selectPhoto(idx) {
      const item = p.gallery[idx];
      if (!item || !mainImg) return;
      if (stage) stage.classList.toggle("is-page", idx >= 2);
      if (viewPill) viewPill.textContent = item.label;
      mainImg.style.opacity = "0.4";
      const pre = new Image();
      pre.src = item.src;
      pre.onload = () => {
        mainImg.src = item.src;
        mainImg.alt = `${p.fullTitle} — ${item.caption}`;
        mainImg.style.opacity = "1";
        if (lens) lens.style.backgroundImage = `url("${item.src}")`;
      };
      if (capEl) capEl.textContent = item.caption;
      thumbs.forEach((t, i) => t.classList.toggle("on", i === idx));
      if (lens) lens.classList.remove("active");
    }

    thumbs.forEach((t, i) => t.addEventListener("click", () => selectPhoto(i)));
    if (p.gallery.length && lens) {
      lens.style.backgroundImage = `url("${p.gallery[0].src}")`;
    }

    if (stage && mainImg && lens) {
      const moveLens = (cx, cy) => {
        const ir = mainImg.getBoundingClientRect();
        const sr = stage.getBoundingClientRect();
        if (cx < ir.left || cx > ir.right || cy < ir.top || cy > ir.bottom) {
          lens.classList.remove("active");
          return;
        }
        lens.classList.add("active");
        lens.style.left = (cx - sr.left) + "px";
        lens.style.top = (cy - sr.top) + "px";
        const nx = (cx - ir.left) / ir.width;
        const ny = (cy - ir.top) / ir.height;
        const zw = ir.width * ZOOM, zh = ir.height * ZOOM;
        lens.style.backgroundSize = `${zw}px ${zh}px`;
        lens.style.backgroundPosition = `${-(nx * zw - LENS_R)}px ${-(ny * zh - LENS_R)}px`;
      };
      stage.addEventListener("pointermove", (e) => moveLens(e.clientX, e.clientY));
      stage.addEventListener("pointerdown", (e) => moveLens(e.clientX, e.clientY));
      stage.addEventListener("pointerup", () => lens.classList.remove("active"));
      stage.addEventListener("pointerleave", () => lens.classList.remove("active"));
    }

    // 2. Quantity Dropdown (1..10, 10+, 50+) + Disable Add to Cart on 50+
    let selectedQty = 1;
    let isBulk50Plus = false;
    const qtySelect = $("#pdpQtySelect");
    const qtyCustomInput = $("#pdpQtyCustom");
    const addBtn = $("#pdpAddCartBtn");
    const buyBtn = $("#pdpBuyNowBtn");
    const bulkFormWrap = $("#pdpBulkCallbackWrap");
    const subtotalNote = $("#pdpSubtotalNote");

    // 3. Delivery PIN Code Estimator from Mumbai Ghatkopar
    const pinInput = $("#pdpPinInput");
    const pinBtn = $("#pdpPinCheckBtn");
    const pinResult = $("#pdpPinResult");

    function updatePinUI(explicitCheck = false) {
      if (!pinInput || !pinResult) return;
      const val = pinInput.value.trim();
      if (!val) {
        pinResult.className = "pin-result";
        pinResult.innerHTML = `Dispatched from <b>Mumbai, Ghatkopar (400086)</b> · Enter your 6-digit delivery PIN code to estimate shipping fee &amp; delivery time (orders take up to 7 days).`;
        return;
      }
      const res = estimateDeliveryFromGhatkopar(val, isBulk50Plus ? 51 : selectedQty);
      if (!res.valid) {
        if (explicitCheck || val.length === 6) {
          pinResult.className = "pin-result err";
          pinResult.textContent = res.error;
        }
        return;
      }
      savePin(res.pin);
      const feeText = res.shippingFee === 0 ? "FREE" : fmt(res.shippingFee);
      const estProductTotal = p.price * selectedQty;
      const estGrandTotal = estProductTotal + res.shippingFee;
      pinResult.className = "pin-result ok";
      pinResult.innerHTML = `
        <strong>Delivering to ${res.pin} · ${res.zone}</strong><br>
        Estimated Time: <b>${res.eta}</b><br>
        Delivery Price from Mumbai Ghatkopar: <b>${feeText}</b> ${isBulk50Plus ? "(Custom quote for 50+)" : `· Est. Total: <b>${fmt(estGrandTotal)}</b> (${selectedQty} × ${fmt(p.price)} + ${feeText})`}
      `;
    }

    if (pinInput) {
      const saved = getSavedPin();
      if (saved) { pinInput.value = saved; updatePinUI(false); }
      pinInput.addEventListener("input", () => { if (pinInput.value.trim().length === 6) updatePinUI(true); });
      pinInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); updatePinUI(true); } });
    }
    if (pinBtn) pinBtn.addEventListener("click", () => updatePinUI(true));

    function updateQtyState() {
      if (!qtySelect) return;
      const val = qtySelect.value;

      if (val === "10+") {
        if (qtyCustomInput) qtyCustomInput.hidden = false;
        const n = parseInt(qtyCustomInput ? qtyCustomInput.value : "15", 10) || 11;
        if (n > 50) {
          isBulk50Plus = true;
          selectedQty = n;
        } else {
          isBulk50Plus = false;
          selectedQty = Math.max(11, n);
        }
      } else if (val === "50+") {
        if (qtyCustomInput) qtyCustomInput.hidden = true;
        isBulk50Plus = true;
        selectedQty = 51;
      } else {
        if (qtyCustomInput) qtyCustomInput.hidden = true;
        isBulk50Plus = false;
        selectedQty = parseInt(val, 10) || 1;
      }

      if (isBulk50Plus) {
        if (addBtn) {
          addBtn.disabled = true;
          addBtn.classList.add("is-disabled");
          addBtn.textContent = "Add to Cart (Disabled for 50+)";
        }
        if (buyBtn) {
          buyBtn.textContent = "Request Call Back";
        }
        if (bulkFormWrap) {
          bulkFormWrap.hidden = false;
          const bulkQtyField = bulkFormWrap.querySelector('input[name="qty"]');
          if (bulkQtyField && val === "10+") bulkQtyField.value = String(selectedQty);
        }
        if (subtotalNote) {
          subtotalNote.textContent = "Above 50 units: Add to Cart disabled · Request Call Back below";
        }
      } else {
        if (addBtn) {
          addBtn.disabled = false;
          addBtn.classList.remove("is-disabled");
          addBtn.textContent = "Add to Cart";
        }
        if (buyBtn) {
          buyBtn.textContent = "Buy Now · Checkout";
        }
        if (bulkFormWrap) bulkFormWrap.hidden = true;
        if (subtotalNote) {
          subtotalNote.innerHTML = `Total: <b>${fmt(p.price * selectedQty)}</b> (MRP <s>${fmt(p.mrp * selectedQty)}</s> · Save ${fmt((p.mrp - p.price) * selectedQty)})`;
        }
      }
      updatePinUI(false);
    }

    if (qtySelect) qtySelect.addEventListener("change", updateQtyState);
    if (qtyCustomInput) qtyCustomInput.addEventListener("input", updateQtyState);
    updateQtyState();

    if (addBtn) {
      addBtn.addEventListener("click", () => {
        if (isBulk50Plus || addBtn.disabled) return;
        addToCart(pid, selectedQty, true);
      });
    }
    if (buyBtn) {
      buyBtn.addEventListener("click", () => {
        if (isBulk50Plus) {
          if (bulkFormWrap) {
            bulkFormWrap.hidden = false;
            bulkFormWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
            bulkFormWrap.querySelector('input[name="name"]')?.focus();
          }
          return;
        }
        addToCart(pid, selectedQty, false);
        openCheckout();
      });
    }

    // 4. Inline >50 Bulk Callback Form on PDP
    const bulkForm = $("#pdpBulkCbForm");
    if (bulkForm) {
      bulkForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(bulkForm));
        const err = $("#pdpBulkErr");
        if (!fd.name?.trim() || (fd.phone || "").replace(/\D/g, "").length < 8) {
          err.textContent = "Please enter your name and valid phone number.";
          err.style.display = "block";
          return;
        }
        err.style.display = "none";
        const btn = $("#pdpBulkSubmitBtn");
        btn.classList.add("loading"); btn.textContent = "Sending…";

        const ref = "BLK-" + Date.now().toString(36).toUpperCase().slice(-6);
        await sendToSheet({
          ref,
          submittedAt: new Date().toISOString(),
          name: fd.name.trim(),
          company: fd.company ? fd.company.trim() : "",
          email: "",
          phone: fd.phone.trim(),
          interest: "Bulk Enquiry (50+ Units Callback)",
          product: p.name,
          quantity: fd.qty ? fd.qty.trim() : "50+",
          message: `50+ Bulk Request for ${p.name} | Qty: ${fd.qty || "50+"} | Notes: ${fd.notes || "Call back requested"}`,
          entryPoint: "pdp_bulk_callback",
          page: location.href
        });
        trackEvent("generate_lead", { event_label: "bulk_50_plus_" + pid });
        bulkForm.hidden = true;
        $("#pdpBulkRef").textContent = ref;
        $("#pdpBulkSuccess").hidden = false;
      });
    }

    // 5. Inline Customisation Request Call Back Toggle + Form on PDP
    const toggleCustBtn = $("#pdpToggleCustomBtn");
    const custWrap = $("#pdpCustomCallbackWrap");
    if (toggleCustBtn && custWrap) {
      toggleCustBtn.addEventListener("click", () => {
        custWrap.hidden = !custWrap.hidden;
        if (!custWrap.hidden) custWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
    const custForm = $("#pdpCustomCbForm");
    if (custForm) {
      custForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(custForm));
        const err = $("#pdpCustErr");
        if (!fd.name?.trim() || (fd.phone || "").replace(/\D/g, "").length < 8) {
          err.textContent = "Please enter your name and valid phone number.";
          err.style.display = "block";
          return;
        }
        err.style.display = "none";
        const btn = $("#pdpCustSubmitBtn");
        btn.classList.add("loading"); btn.textContent = "Sending…";

        const ref = "CST-" + Date.now().toString(36).toUpperCase().slice(-6);
        await sendToSheet({
          ref,
          submittedAt: new Date().toISOString(),
          name: fd.name.trim(),
          company: "",
          email: "",
          phone: fd.phone.trim(),
          interest: "Customisation Call Back",
          product: p.name,
          quantity: "Custom",
          message: `Customisation request for ${p.name}: ${fd.details || "Logo / cover / custom pages"}`,
          entryPoint: "pdp_customisation_callback",
          page: location.href
        });
        trackEvent("generate_lead", { event_label: "customisation_" + pid });
        custForm.hidden = true;
        $("#pdpCustRef").textContent = ref;
        $("#pdpCustSuccess").hidden = false;
      });
    }
  }

  /* ===== INITIALIZE ===== */
  document.addEventListener("DOMContentLoaded", () => {
    injectStoreShell();
    bindShellEvents();
    bindNavDropdown();
    updateCartUI();
    initPDP();
  });

  window.PapperchkStore = { addToCart, openCartDrawer, openCheckout, openCallbackModal, estimateDeliveryFromGhatkopar };
})();
