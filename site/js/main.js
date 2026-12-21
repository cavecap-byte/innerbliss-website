/* Inner Bliss: festive-season draft. Shared UI, vanilla JS, no dependencies.
   Orders and bookings go to WhatsApp (their existing FPS / PayMe / Alipay process), no shop platform needed. */

/* ---------- currency: prices are set and paid in HK$, US$ is a display option ---------- */
// The HK$ is pegged to the US$ (7.75 to 7.85), so a fixed rate stays within about 1%
const HKD_PER_USD = 7.8;
const CUR_KEY = "ib-cur";
// Saved choice first, otherwise by the browser's time zone: Hong Kong, Macau and mainland China start in HK$
let CUR = (() => {
  try { const c = localStorage.getItem(CUR_KEY); if (c === "HKD" || c === "USD") return c; } catch (e) {}
  try { return /^Asia\/(Hong_Kong|Macau|Shanghai|Urumqi)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone) ? "HKD" : "USD"; } catch (e) { return "HKD"; }
})();

const fmtHKD = (n) => "HK$" + Math.round(n).toLocaleString("en-US");
const fmtUSD = (n) => "US$" + Math.round(n / HKD_PER_USD).toLocaleString("en-US");
const fmtCur = (n) => (CUR === "USD" ? fmtUSD(n) : fmtHKD(n));
const altCur = (s) => ` <span class="alt-cur">${s}</span>`;   // a plain space, so a wrapped line starts flush
const numIn = (c, n) => (c === "USD" ? Math.round(n / HKD_PER_USD) : Math.round(n)).toLocaleString("en-US");
const MONEY = {
  plain: (n) => fmtCur(n),                                                     // menus, dates, cart lines, buttons
  // product and service prices: both currencies, the chosen one first (Yina, 26 Oct 2026: "dual pricing")
  main: (n) => fmtCur(n) + altCur(CUR === "USD" ? fmtHKD(n) : fmtUSD(n)),
  hkd: (n) => fmtHKD(n) + (CUR === "USD" ? altCur("≈ " + fmtUSD(n)) : ""),     // what is paid (cart total) and HK$ vouchers
  num: (n) => numIn(CUR, n),                                                   // "HK$200 to 400"
  // a price range (the DIY bracelet: HK$280 to 450 depending on the design), both currencies like "main"
  range: (n, hi) => fmtCur(n) + " to " + numIn(CUR, hi) + altCur(CUR === "USD" ? `${fmtHKD(n)} to ${numIn("HKD", hi)}` : `${fmtUSD(n)} to ${numIn("USD", hi)}`),
};
// Every price is a .money span, so switching currency rewrites them in place (no reload)
const money = (n, kind = "plain", hi = n) => `<span class="money" data-hkd="${n}" data-hi="${hi}" data-kind="${kind}">${MONEY[kind](n, hi)}</span>`;
function applyMoney() {
  document.querySelectorAll(".money").forEach((el) => { el.innerHTML = MONEY[el.dataset.kind || "plain"](+el.dataset.hkd, +(el.dataset.hi || el.dataset.hkd)); });
  document.querySelectorAll(".cur-select").forEach((el) => { el.value = CUR; });
}
function setCurrency(c) {
  CUR = c === "USD" ? "USD" : "HKD";
  try { localStorage.setItem(CUR_KEY, CUR); } catch (e) {}
  applyMoney();
  updateCartUI();
}
// Self-hosted photos ("images/...", made by tools/photos.py) come in four widths; remote URLs retain CDN resizing support
const LOCAL_W = [160, 360, 600, 900];
const img = (u, w) => /^https?:/.test(u)
  ? u + (u.includes("?") ? "&" : "?") + "width=" + w + "&quality=70"
  : `${u}-${LOCAL_W.find((x) => x >= w) || 900}.webp`;
const tbc = (s) => `<mark class="tbc">${s}</mark>`;
const WA_ICON = `<svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`;
const BADGES = { festive: "Festive edition", "one-of-a-kind": "One of a kind" };
const ALL_ITEMS = () => PRODUCTS.concat(VOUCHERS);
// Tumbled-set photos are printed cards with stone names near the edges, so they are shown whole, never cropped.
// A product can also set its own fit: "top" keeps the square crop but anchors it high (zodiac bracelet cards are tall).
const WHOLE_PHOTO_CATS = ["tumbled"];
const photoFit = (p) => p.photoFit || (WHOLE_PHOTO_CATS.includes(p.cat) ? "whole" : "");

/* ---------- shared chrome ---------- */
// One menu item: label + a one-line description (Yina: "people should understand quickly what that is")
const menuItem = (href, label, desc, glyph = "") =>
  `<a class="mi" href="${href}">${glyph ? `<span class="mi-ico">${glyph}</span>` : ""}<span class="mi-txt"><span class="mi-label">${label}</span><span class="mi-desc">${desc}</span></span></a>`;
const subLinks = (subs) => subs ? `<div class="mi-subs">${subs.map(([l, h]) => `<a href="${h}">${l}</a>`).join("")}</div>` : "";

// Upcoming dates follow the shop calendar in Hong Kong, regardless of visitor time zone.
function upcomingEvents() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Hong_Kong", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return EVENTS.filter((e) => e.workshop === "candle-making"
    ? Date.now() < Date.parse(e.date + "T15:00:00+08:00")
    : e.date >= today);
}
function nextEvent() {
  return upcomingEvents()[0];
}
const eventTime = (e) => `${e.time} HKT`;

function menuContent() {
  const services = SERVICES.map((s) => menuItem(`services.html#${s.slug}`, s.name, s.short, s.glyph)).join("");
  const shopGroups = SHOP_MENU.map((g) => `
    <div class="mega-col">
      ${g.href && g.href !== "shop.html" ? `<a class="group-title" href="${g.href}">${g.icon} ${g.title}</a>` : `<div class="group-title">${g.icon} ${g.title}</div>`}
      ${g.items.map((i) => `<div class="mi-wrap">${menuItem(i.href, i.label, i.desc)}${subLinks(i.subs)}</div>`).join("")}
    </div>`).join("");
  const intents = `
    <div class="mega-col intent-col">
      <a class="group-title" href="shop.html?by=intention">✦ Shop by intention</a>
      <p class="group-sub">Start with what you need. We match the stones.</p>
      <div class="intent-menu">${Object.entries(INTENTIONS).map(([k, i]) =>
        `<a class="im" href="shop.html?intent=${k}"><span class="im-dot g-${k}">${i.glyph}</span><span><b>${i.name}</b><small>${i.tag}</small></span></a>`).join("")}</div>
    </div>`;
  const workshops = WORKSHOPS.map((w) => menuItem(`workshops.html#${w.slug}`, w.name, w.short + (w.price ? ` · ${money(w.price)}` : ""), w.glyph)).join("");
  const e = nextEvent();
  const d = e && new Date(e.date + "T12:00:00");
  const mon = d?.toLocaleString("en-US", { month: "short" });
  const next = e ? `
    <div class="next-card">
      <span class="next-kicker">Next date</span>
      <span class="next-date">${e.day} ${d.getDate()} ${mon}</span>
      <span class="mi-label">${e.title}</span>
      <span class="mi-desc">${eventTime(e)} · Mui Wo shop</span>
      ${bookingButton(e, "btn-primary")}
    </div>` : "<p>New workshop dates will be posted here.</p>";
  return { services, shopGroups, intents, workshops, next };
}

function renderChrome(active) {
  const isActive = (k) => (active === k ? ' class="active"' : "");
  const m = menuContent();
  const privateItem = menuItem("workshops.html#private", "Private &amp; group events", MENU_DESC.private, "🎄");
  const askCard = `<a class="mi ask-card" href="${wa("Hi Yina! I'm not sure which session is right for me. ")}" target="_blank" rel="noopener">
    <span class="mi-txt"><span class="mi-label">Not sure which?</span><span class="mi-desc">Ask Yina on WhatsApp and she'll suggest one</span></span></a>`;

  const dropServices = `
    <div class="nav-drop">
      <div class="mega-head"><div><span class="mega-title">Healing sessions</span><span class="mega-sub">With certified healers Yina and Josh, in Mui Wo or online</span></div>
        <a class="mega-link" href="services.html">All services, prices and booking →</a></div>
      <div class="mega-grid">${m.services}${askCard}</div>
    </div>`;
  const dropShop = `
    <div class="nav-drop">
      <div class="mega-cols">${m.shopGroups}${m.intents}</div>
      <div class="mega-foot"><a href="shop.html">Browse all products →</a><a class="nav-festive" href="gifts.html">🎁 Gift guide →</a></div>
    </div>`;
  const dropWorkshops = `
    <div class="nav-drop">
      <div class="mega-cols two">
        <div class="mega-col"><div class="group-title">🕯 Workshops in Mui Wo</div>${m.workshops}
          <div class="group-title group-gap">🎄 For groups</div>${privateItem}</div>
        <div class="mega-col next-col">${m.next}<a class="mega-link" href="workshops.html#dates">All upcoming dates →</a></div>
      </div>
    </div>`;

  // In the header from 440px up; on small phones it sits at the top of the menu instead
  const curPick = `<label class="cur-pick"><select class="cur-select" aria-label="Show prices in" onchange="setCurrency(this.value)">
    <option value="HKD">HK$</option><option value="USD">US$</option></select></label>`;

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <div class="announce">🕯 Seaside workshops now booking &nbsp;·&nbsp; <strong>Free shipping in Hong Kong</strong> &nbsp;·&nbsp; Order easily on WhatsApp</div>
      <div class="site-header">
        <div class="header-inner">
          <a class="logo" href="index.html" aria-label="Inner Bliss Designs home">
            <img class="logo-mark" src="assets/logo-mark.png" alt="" width="483" height="213">
            <span class="logo-word">Inner Bliss <em>Designs</em><small>Mui Wo · Lantau Island</small></span>
          </a>
          <nav class="main-nav" aria-label="Main">
            <div class="nav-item"><a href="services.html"${isActive("services")}>Services <span class="caret">▾</span></a>${dropServices}</div>
            <div class="nav-item"><a href="shop.html"${isActive("shop")}>Shop <span class="caret">▾</span></a>${dropShop}</div>
            <div class="nav-item"><a href="workshops.html"${isActive("workshops")}>Workshops <span class="caret">▾</span></a>${dropWorkshops}</div>
            <div class="nav-item"><a href="gifts.html" class="nav-festive${active === "gifts" ? " active" : ""}">Gifts</a></div>
            <div class="nav-item"><a href="about.html"${isActive("about")}>About</a></div>
            <div class="nav-item"><a href="contact.html"${isActive("contact")}>Contact</a></div>
          </nav>
          <div class="header-actions">
            ${curPick}
            <button class="cart-btn" onclick="openCart()" aria-label="Open your order">🛍<span class="cart-count" id="cart-count">0</span></button>
            <button class="menu-btn" onclick="document.getElementById('m-nav').classList.toggle('open')" aria-label="Menu">☰</button>
          </div>
        </div>
        <nav class="mobile-nav" id="m-nav" aria-label="Mobile">
          <div class="m-cur"><span>Show prices in</span>${curPick}</div>
          <a class="m-top" href="index.html"><span class="mi-label">Home</span></a>
          <details><summary class="m-top"><span class="mi-label">Services</span><span class="mi-desc">${MENU_DESC.services}</span></summary>
            <div class="m-sub">${m.services}<a class="m-all" href="services.html">All services, prices and booking →</a></div></details>
          <details><summary class="m-top"><span class="mi-label">Shop</span><span class="mi-desc">${MENU_DESC.shop}</span></summary>
            <div class="m-sub">${m.shopGroups}${m.intents}<a class="m-all" href="shop.html">Browse all products →</a></div></details>
          <details><summary class="m-top"><span class="mi-label">Workshops</span><span class="mi-desc">${MENU_DESC.workshops}</span></summary>
            <div class="m-sub">${m.workshops}${privateItem}<a class="m-all" href="workshops.html#dates">All upcoming dates →</a></div></details>
          <a class="m-top nav-festive" href="gifts.html"><span class="mi-label">Gifts</span><span class="mi-desc">${MENU_DESC.gifts}</span></a>
          <a class="m-top" href="about.html"><span class="mi-label">About Us</span><span class="mi-desc">${MENU_DESC.about}</span></a>
          <a class="m-top" href="contact.html"><span class="mi-label">Contact Us</span><span class="mi-desc">${MENU_DESC.contact}</span></a>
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
            <p class="footer-quote">"Healing ripples outward, one heart at a time."</p>
          </div>
          <div><div class="f-head">Explore</div>
            <a href="services.html">Services</a><a href="shop.html">Shop</a><a href="workshops.html">Workshops</a>
            <a href="gifts.html">Gifts</a><a href="about.html">About Us</a>
          </div>
          <div><div class="f-head">Say hello</div>
            <a href="${wa("Hi Inner Bliss! ")}" target="_blank" rel="noopener">WhatsApp ${SHOP.whatsappDisplay}</a>
            <a href="mailto:${SHOP.email}">Email us</a>
            <a href="${SHOP.instagram}" target="_blank" rel="noopener">Instagram</a>
            <a href="contact.html#delivery">Delivery &amp; payment</a>
          </div>
        </div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} Inner Bliss Designs · Mui Wo, Lantau Island, Hong Kong</span><span>Pay by FPS · PayMe · Alipay</span></div>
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
          <label><input type="radio" name="delivery" value="hk" checked> Hong Kong delivery <span>free</span></label>
          <label><input type="radio" name="delivery" value="overseas"> Overseas <span>quoted on WhatsApp</span></label>
        </fieldset>
        <div class="cart-total"><span>Total</span><span id="cart-subtotal">HK$0</span></div>
        <button id="cart-pay" class="btn btn-primary btn-block" onclick="openCheckout()" hidden>Pay by card</button>
        <button id="cart-whatsapp" class="btn btn-primary btn-block btn-wa" onclick="sendOrder()">${WA_ICON} Send order on WhatsApp</button>
        <small id="cart-payment-note" role="status"></small>
      </div>
    </aside>
    <div class="toast" id="toast"></div>`);
  document.addEventListener("change", (e) => { if (e.target.name === "delivery") updateCartUI(); });
  initTbc();
  applyMoney();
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
  const available = availableStock(id, opts);
  if (available !== null && (line?.qty || 0) >= available) {
    toast(available === 0 ? "This option is sold out." : "Your cart already has all the available stock.");
    return;
  }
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

let shopStock = null;
const shopStockReady = loadShopStock().then(stock => {
  shopStock = stock;
  updateCartUI();
  if (!stock) return;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", enableOnlineBooking, { once: true });
  } else {
    enableOnlineBooking();
  }
});

function enableOnlineBooking() {
  document.querySelectorAll("[data-candle-date]").forEach(link => {
    const date = link.dataset.candleDate;
    if (!(shopStock["workshop:" + date] > 0)) {
      link.replaceWith("No seats available");
      return;
    }
    link.href = "checkout.html?workshop=" + encodeURIComponent(date);
    link.removeAttribute("target");
    link.textContent = "Book & pay";
  });
  document.querySelectorAll("[data-online-copy]").forEach(el => {
    el.textContent = el.dataset.onlineCopy;
  });
}

function availableStock(id, opts) {
  return shopStock === null ? null : shopStock[JSON.stringify([id, opts])] || 0;
}

function openCheckout() {
  const lines = cartLines().map(({ id, opts, qty }) => ({ id, opts, qty }));
  const delivery = deliveryChoice();
  const payload = JSON.stringify({ lines, delivery });
  const prior = JSON.parse(sessionStorage.getItem('ib-checkout') || 'null');
  const id = prior?.payload === payload ? prior.id : crypto.randomUUID();
  sessionStorage.setItem('ib-checkout', JSON.stringify({ id, payload }));
  location.href = 'checkout.html';
}

function updateCartUI() {
  const lines = cartLines();
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
  const items = document.getElementById("cart-items");
  if (!items) return;
  const subtotal = lines.reduce((s, l) => s + linePrice(l.p, l.opts) * l.qty, 0);
  const online = shopStock !== null && deliveryChoice() !== 'overseas';
  const unavailable = lines.find(line => availableStock(line.id, line.opts) < line.qty);
  const pay = document.getElementById('cart-pay');
  pay.hidden = !online;
  pay.disabled = Boolean(online && unavailable);
  document.getElementById('cart-whatsapp').hidden = online;
  document.getElementById('cart-payment-note').textContent = online
    ? unavailable ? unavailable.p.name + ' is unavailable in that quantity.' : 'Pay securely in HK$ with Stripe.'
    : 'Send your order on WhatsApp. We’ll confirm stock, delivery and payment details before you pay.';
  document.getElementById("cart-foot").style.display = lines.length ? "" : "none";
  items.innerHTML = lines.length ? lines.map((l) => {
    const thumb = l.p.images.length ? `<img class="${photoFit(l.p)}" src="${img(l.p.images[0], 160)}" alt="" loading="lazy">` : `<div class="voucher-thumb">🎁</div>`;
    return `<div class="cart-item">${thumb}
      <div><div class="ci-name">${l.p.name}</div>
        ${l.opts.length ? `<div class="ci-opts">${l.opts.join(" · ")}</div>` : ""}
        <div class="ci-price">${money(linePrice(l.p, l.opts))}</div>
        <div class="ci-qty"><button onclick="changeQty(${l.i},-1)" aria-label="One less">−</button>${l.qty}<button onclick="changeQty(${l.i},1)" aria-label="One more">+</button></div>
      </div></div>`;
  }).join("") : `<div class="cart-empty">Your order is empty.<br><a href="gifts.html">Browse gifts →</a></div>`;
  document.getElementById("cart-subtotal").innerHTML = money(subtotal, "hkd");
}

function sendOrder() {
  const lines = cartLines();
  if (!lines.length) return;
  const d = { pickup: "Pick up in Mui Wo", hk: "Hong Kong delivery", overseas: "Overseas delivery (please quote shipping)" }[deliveryChoice()];
  const total = lines.reduce((s, l) => s + linePrice(l.p, l.opts) * l.qty, 0);
  const msg = "Hi Inner Bliss! I'd like to order:\n" +
    lines.map((l) => `• ${l.qty} × ${l.p.name}${l.opts.length ? " (" + l.opts.join(", ") + ")" : ""}: ${fmtHKD(linePrice(l.p, l.opts) * l.qty)}`).join("\n") +
    `\nTotal: ${fmtHKD(total)}${CUR === "USD" ? ` (about ${fmtUSD(total)})` : ""}\nDelivery: ${d}\nMy name: `;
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
  // no price yet (new pieces from Yina's photos): the product page asks on WhatsApp instead
  const action = p.price == null || p.quote ? `<a class="card-add" href="${href}">See the piece</a>`
    : p.options.length ? `<a class="card-add" href="${href}">Choose options</a>`
    : `<button class="card-add" onclick="addToCart(${p.id})">Add to order</button>`;
  return `<div class="card">
    ${badge}
    <a href="${href}"><img class="card-img ${photoFit(p)}" src="${img(u, 600)}" srcset="${img(u, 360)} 360w, ${img(u, 600)} 600w"
      sizes="(min-width: 720px) 280px, 50vw" alt="${p.name}" loading="lazy" width="600" height="600"></a>
    <div class="card-body">
      <a class="card-name" href="${href}">${p.name}</a>
      <div class="card-sub">${p.draft ? tbc(p.subtitle) : p.subtitle}</div>
      <div class="card-price">${p.price == null ? tbc("Price to come") : p.quote ? money(p.price, "range", p.priceMax) : (p.priceMax > p.price ? "from " : "") + money(p.price, "main")}</div>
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
  if (w && w.price) return money(w.price);
  return "Confirm workshop & price on WhatsApp";
}
function bookingButton(e, style) {
  const date = e.workshop === "candle-making" ? ` data-candle-date="${e.date}"` : "";
  return `<a class="btn ${style} btn-sm" href="${workshopEnquiry(e)}"${date} target="_blank" rel="noopener">Book on WhatsApp</a>`;
}

function eventRow(e) {
  const d = new Date(e.date + "T12:00:00");
  const mon = d.toLocaleString("en-US", { month: "short" });
  const link = e.workshop ? `workshops.html#${e.workshop}` : (e.service ? `services.html#${e.service}` : "workshops.html#dates");
  return `<div class="event-row">
    <div class="event-date"><span class="ed-day">${d.getDate()}</span><span class="ed-mon">${mon}</span></div>
    <div class="event-info"><a href="${link}" class="event-title">${e.title}</a>
      <div class="event-meta">${e.day} · ${eventTime(e)} · Mui Wo shop · ${eventPrice(e)}</div></div>
    ${bookingButton(e, "btn-ghost")}
  </div>`;
}

/* ---------- sticky mobile add-to-order (product page) ---------- */
function initStickyATC() {
  const bar = document.getElementById("sticky-atc");
  const anchor = document.getElementById("atc-main");
  if (!bar || !anchor) return;
  // only once the button has been scrolled past, not while it's still below the first fold.
  // A scroll listener (not IntersectionObserver) so a jump straight back to the top also hides it.
  let queued = false;
  const update = () => { queued = false; bar.classList.toggle("show", anchor.getBoundingClientRect().bottom < 0); };
  window.addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}
