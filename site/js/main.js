/* Inner Bliss — festive-season draft. Shared UI, vanilla JS, no dependencies.
   Orders and bookings go to WhatsApp (their existing FPS / PayMe / Alipay process) — no shop platform needed. */

const HKD_TO_USD = 7.82;                 // display-only approximation

const fmtHKD = (n) => "HK$" + Math.round(n).toLocaleString("en-US");
const fmtUSD = (n) => "≈ US$" + Math.round(n / HKD_TO_USD).toLocaleString("en-US");
const img = (u, w) => u + (u.includes("?") ? "&" : "?") + "width=" + w + "&quality=70";
const wa = (text) => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
const tbc = (s) => `<mark class="tbc">${s}</mark>`;
const WA_ICON = `<svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`;
const BADGES = { festive: "Festive edition", "one-of-a-kind": "One of a kind" };
const ALL_ITEMS = () => PRODUCTS.concat(VOUCHERS);

/* ---------- shared chrome ---------- */
function renderChrome(active) {
  const isActive = (k) => (active === k ? ' class="active"' : "");
  const shopLinks = `
    <span class="drop-head">Jewellery</span>
    <a href="shop.html?cat=jewellery&sub=bracelets">Bracelets</a>
    <a href="shop.html?cat=jewellery&sub=necklaces">Necklaces</a>
    <a href="shop.html?cat=jewellery&sub=earrings">Earrings</a>
    <span class="drop-head">More goodies</span>
    <a href="shop.html?cat=tumbled">Tumbled Stone Sets</a>
    <a href="shop.html?cat=cleansing">Smudging &amp; Cleansing</a>
    <a href="shop.html?cat=candles">Candles</a>
    <a href="shop.html?cat=incense">Incense</a>
    <a href="shop.html?cat=tea">Tea</a>
    <a class="drop-strong" href="shop.html?by=intention">Shop by intention →</a>`;
  const serviceLinks = SERVICES.map((s) => `<a href="services.html#${s.slug}">${s.name}</a>`).join("");
  const workshopLinks = WORKSHOPS.map((w) => `<a href="workshops.html#${w.slug}">${w.name}</a>`).join("") +
    `<a href="workshops.html#private">Private &amp; group events</a><a class="drop-strong" href="workshops.html#dates">All upcoming dates →</a>`;

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <div class="note-proto">Festive-season draft, built from Yina's feedback — <a href="feedback.html">see what changed →</a>
        <button class="tbc-toggle" id="tbc-toggle" onclick="toggleTbc()"></button></div>
      <div class="announce">🕯 Festive workshops now booking &nbsp;·&nbsp; Free HK delivery over <strong>${tbc(fmtHKD(SHOP.freeDeliveryHK))}</strong> &nbsp;·&nbsp; Order easily on WhatsApp</div>
      <div class="site-header">
        <div class="header-inner">
          <a class="logo" href="index.html" aria-label="Inner Bliss Designs home">
            <img class="logo-mark" src="assets/logo-mark.png" alt="" width="483" height="213">
            <span class="logo-word">Inner Bliss <em>Designs</em><small>Mui Wo · Lantau Island</small></span>
          </a>
          <nav class="main-nav" aria-label="Main">
            <div class="nav-item"><a href="services.html"${isActive("services")}>Services <span class="caret">▾</span></a><div class="nav-drop">${serviceLinks}</div></div>
            <div class="nav-item"><a href="shop.html"${isActive("shop")}>Shop <span class="caret">▾</span></a><div class="nav-drop nav-drop-wide">${shopLinks}</div></div>
            <div class="nav-item"><a href="workshops.html"${isActive("workshops")}>Workshops <span class="caret">▾</span></a><div class="nav-drop">${workshopLinks}</div></div>
            <div class="nav-item"><a href="gifts.html" class="nav-festive${active === "gifts" ? " active" : ""}">Festive Gifts ✦</a></div>
            <div class="nav-item"><a href="about.html"${isActive("about")}>About</a></div>
            <div class="nav-item"><a href="contact.html"${isActive("contact")}>Contact</a></div>
          </nav>
          <div class="header-actions">
            <button class="cart-btn" onclick="openCart()" aria-label="Open your order">🛍<span class="cart-count" id="cart-count">0</span></button>
            <button class="menu-btn" onclick="document.getElementById('m-nav').classList.toggle('open')" aria-label="Menu">☰</button>
          </div>
        </div>
        <nav class="mobile-nav" id="m-nav" aria-label="Mobile">
          <a href="index.html">Home</a>
          <details><summary>Services</summary><div class="m-sub">${serviceLinks}<a class="drop-strong" href="services.html">All services →</a></div></details>
          <details><summary>Shop</summary><div class="m-sub">${shopLinks}</div></details>
          <details><summary>Workshops</summary><div class="m-sub">${workshopLinks}</div></details>
          <a href="gifts.html" class="nav-festive">Festive Gifts ✦</a>
          <a href="about.html">About Us</a>
          <a href="contact.html">Contact Us</a>
        </nav>
      </div>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="site-footer"><div class="footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="logo footer-logo" href="index.html" aria-label="Inner Bliss Designs home">
              <img src="assets/logo-full.png" alt="Inner Bliss Designs" width="483" height="360" loading="lazy">
            </a>
            <p>Healing sessions, workshops and handmade crystal goods from two certified healers in Mui Wo, Lantau Island.</p>
            <p class="footer-quote">"Healing ripples outward — one heart at a time."</p>
          </div>
          <div><div class="f-head">Explore</div>
            <a href="services.html">Services</a><a href="shop.html">Shop</a><a href="workshops.html">Workshops</a>
            <a href="gifts.html">Festive Gifts</a><a href="about.html">About Us</a>
          </div>
          <div><div class="f-head">Say hello</div>
            <a href="${wa("Hi Inner Bliss! ")}" target="_blank" rel="noopener">WhatsApp ${SHOP.whatsappDisplay}</a>
            <a href="mailto:${SHOP.email}">Email us</a>
            <a href="${SHOP.instagram}" target="_blank" rel="noopener">Instagram</a>
            <a href="contact.html#delivery">Delivery &amp; payment</a>
          </div>
        </div>
        <div class="footer-bottom"><span>© 2026 Inner Bliss Designs · Mui Wo, Lantau Island, Hong Kong</span><span>Pay by FPS · PayMe · Alipay</span></div>
      </div></div>`;
  }

  document.body.insertAdjacentHTML("beforeend", `
    <div class="drawer-overlay" onclick="closeCart()"></div>
    <aside class="cart-drawer" aria-label="Your order">
      <div class="cart-head"><h3>Your order</h3><button onclick="closeCart()" aria-label="Close" style="font-size:20px">✕</button></div>
      <div class="cart-items" id="cart-items"></div>
      <div class="cart-foot" id="cart-foot">
        <fieldset class="delivery-opts">
          <legend>Delivery</legend>
          <label><input type="radio" name="delivery" value="pickup"> Pick up in Mui Wo <span>free</span></label>
          <label><input type="radio" name="delivery" value="hk" checked> Hong Kong delivery <span id="hk-fee"></span></label>
          <label><input type="radio" name="delivery" value="overseas"> Overseas <span>quoted on WhatsApp</span></label>
        </fieldset>
        <div class="cart-total"><span>Total</span><span id="cart-subtotal">HK$0</span></div>
        <button class="btn btn-primary btn-block btn-wa" onclick="sendOrder()">${WA_ICON} Send order on WhatsApp</button>
        <small>Nothing is charged now. We confirm stock and delivery, then you pay by FPS, PayMe or Alipay.</small>
      </div>
    </aside>
    <div class="toast" id="toast"></div>`);
  document.addEventListener("change", (e) => { if (e.target.name === "delivery") updateCartUI(); });
  initTbc();
  updateCartUI();
}

/* ---------- placeholder highlighting (yellow = Yina to confirm) ---------- */
function initTbc() {
  try { if (localStorage.getItem("ib-tbc") === "off") document.body.classList.add("hide-tbc"); } catch (e) {}
  updateTbcBtn();
}
function toggleTbc() {
  const off = document.body.classList.toggle("hide-tbc");
  try { localStorage.setItem("ib-tbc", off ? "off" : "on"); } catch (e) {}
  updateTbcBtn();
}
function updateTbcBtn() {
  const b = document.getElementById("tbc-toggle");
  if (b) b.innerHTML = document.body.classList.contains("hide-tbc")
    ? "Show placeholders" : `<mark class="tbc">Yellow</mark> = to confirm · hide`;
}

/* ---------- cart (lines keyed by product + chosen options) ---------- */
const CART_KEY = "ib-cart-v2";
const cartGet = () => { try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch (e) { return []; } };
const cartSet = (c) => { try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) {} updateCartUI(); };
const findItem = (id) => ALL_ITEMS().find((x) => x.id === id);

function linePrice(p, opts) {
  const v = p.variants && p.variants.find((v) => v.o.join("|") === opts.join("|"));
  return v ? v.p : p.price;
}
function addToCart(id, opts = []) {
  const c = cartGet();
  const key = id + ":" + opts.join("|");
  const line = c.find((l) => l.key === key);
  if (line) line.qty += 1; else c.push({ key, id, opts, qty: 1 });
  cartSet(c);
  openCart();
}
function changeQty(i, d) {
  const c = cartGet();
  if (!c[i]) return;
  c[i].qty += d;
  if (c[i].qty <= 0) c.splice(i, 1);
  cartSet(c);
}
function openCart() { document.body.classList.add("cart-open"); }
function closeCart() { document.body.classList.remove("cart-open"); }

function cartLines() {
  return cartGet().map((l, i) => ({ ...l, i, p: findItem(l.id) })).filter((l) => l.p);
}
function deliveryChoice() {
  const el = document.querySelector('input[name="delivery"]:checked');
  return el ? el.value : "hk";
}

function updateCartUI() {
  const lines = cartLines();
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
  const items = document.getElementById("cart-items");
  if (!items) return;
  const subtotal = lines.reduce((s, l) => s + linePrice(l.p, l.opts) * l.qty, 0);
  document.getElementById("cart-foot").style.display = lines.length ? "" : "none";
  items.innerHTML = lines.length ? lines.map((l) => {
    const thumb = l.p.images.length ? `<img src="${img(l.p.images[0], 160)}" alt="" loading="lazy">` : `<div class="voucher-thumb">🎁</div>`;
    return `<div class="cart-item">${thumb}
      <div><div class="ci-name">${l.p.name}</div>
        ${l.opts.length ? `<div class="ci-opts">${l.opts.join(" · ")}</div>` : ""}
        <div class="ci-price">${fmtHKD(linePrice(l.p, l.opts))}</div>
        <div class="ci-qty"><button onclick="changeQty(${l.i},-1)" aria-label="One less">−</button>${l.qty}<button onclick="changeQty(${l.i},1)" aria-label="One more">+</button></div>
      </div></div>`;
  }).join("") : `<div class="cart-empty">Your order is empty.<br><a href="gifts.html">Browse the festive gifts →</a></div>`;
  const hkFree = subtotal >= SHOP.freeDeliveryHK;
  document.getElementById("hk-fee").innerHTML = hkFree ? "free" : `free over ${tbc(fmtHKD(SHOP.freeDeliveryHK))}`;
  document.getElementById("cart-subtotal").textContent = fmtHKD(subtotal);
}

function sendOrder() {
  const lines = cartLines();
  if (!lines.length) return;
  const d = { pickup: "Pick up in Mui Wo", hk: "Hong Kong delivery", overseas: "Overseas delivery (please quote shipping)" }[deliveryChoice()];
  const total = lines.reduce((s, l) => s + linePrice(l.p, l.opts) * l.qty, 0);
  const msg = "Hi Inner Bliss! I'd like to order:\n" +
    lines.map((l) => `• ${l.qty} × ${l.p.name}${l.opts.length ? " (" + l.opts.join(", ") + ")" : ""} — ${fmtHKD(linePrice(l.p, l.opts) * l.qty)}`).join("\n") +
    `\nTotal: ${fmtHKD(total)}\nDelivery: ${d}\nMy name: `;
  window.open(wa(msg), "_blank", "noopener");
}

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- product cards ---------- */
function productCard(p) {
  const badge = p.badge ? `<span class="card-badge badge-${p.badge}">${BADGES[p.badge]}</span>` : "";
  const href = `product.html?id=${p.id}`;
  const u = p.images[0];
  const action = p.options.length
    ? `<a class="card-add" href="${href}">Choose options</a>`
    : `<button class="card-add" onclick="addToCart(${p.id})">Add to order</button>`;
  return `<div class="card">
    ${badge}
    <a href="${href}"><img class="card-img" src="${img(u, 600)}" srcset="${img(u, 360)} 360w, ${img(u, 600)} 600w"
      sizes="(min-width: 720px) 280px, 50vw" alt="${p.name}" loading="lazy" width="600" height="600"></a>
    <div class="card-body">
      <a class="card-name" href="${href}">${p.name}</a>
      <div class="card-sub">${p.subtitle}</div>
      <div class="card-price">${p.priceMax > p.price ? "from " : ""}${fmtHKD(p.price)}<span class="usd">${fmtUSD(p.price)}</span></div>
    </div>
    ${action}
  </div>`;
}
function renderGrid(elId, list) {
  const el = document.getElementById(elId);
  if (el) el.innerHTML = list.map(productCard).join("");
}

/* ---------- events & bookings ---------- */
function eventPrice(e) {
  const w = WORKSHOPS.find((w) => w.slug === e.workshop);
  if (w && w.price) return fmtHKD(w.price);
  return tbc("HK$ price");
}
function eventRow(e) {
  const d = new Date(e.date + "T12:00:00");
  const mon = d.toLocaleString("en-US", { month: "short" });
  const link = e.workshop ? `workshops.html#${e.workshop}` : `services.html#${e.service}`;
  const book = wa(`Hi Yina! I'd like to book: ${e.title} on ${e.day} ${d.getDate()} ${mon}. Number of people: `);
  return `<div class="event-row">
    <div class="event-date">${tbc(`<span class="ed-day">${d.getDate()}</span><span class="ed-mon">${mon}</span>`)}</div>
    <div class="event-info"><a href="${link}" class="event-title">${e.title}</a>
      <div class="event-meta">${e.day} · ${tbc(e.time)} · Mui Wo atelier · ${eventPrice(e)}</div></div>
    <a class="btn btn-ghost btn-sm" href="${book}" target="_blank" rel="noopener">Book</a>
  </div>`;
}

/* ---------- sticky mobile add-to-order (product page) ---------- */
function initStickyATC() {
  const bar = document.getElementById("sticky-atc");
  const anchor = document.getElementById("atc-main");
  if (!bar || !anchor) return;
  // only once the button has been scrolled past — not while it's still below the first fold.
  // A scroll listener (not IntersectionObserver) so a jump straight back to the top also hides it.
  let queued = false;
  const update = () => { queued = false; bar.classList.toggle("show", anchor.getBoundingClientRect().bottom < 0); };
  window.addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}
