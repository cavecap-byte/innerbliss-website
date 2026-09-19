/* Inner Bliss relaunch prototype — shared UI. Vanilla JS, no dependencies. */

const HKD_TO_USD = 7.82;                 // display-only approximation
const FREE_SHIP_HKD = 940;               // ≈ US$120 proposed worldwide free-shipping threshold

const fmtHKD = (n) => "HK$" + Math.round(n).toLocaleString("en-US");
const fmtUSD = (n) => "≈ US$" + Math.round(n / HKD_TO_USD).toLocaleString("en-US");
const stars = (r) => "★★★★★".slice(0, Math.round(r)) + "☆☆☆☆☆".slice(Math.round(r));

/* ---------- shared chrome ---------- */
function renderChrome(active) {
  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <div class="note-proto">Design prototype for innerblissdesigns.com — <a href="rationale.html">read the thinking &amp; findings behind it →</a></div>
      <div class="announce">Free HK delivery over <strong>HK$400</strong> &nbsp;·&nbsp; Flat US$12 worldwide &nbsp;·&nbsp; <strong>Free worldwide over US$120</strong></div>
      <div class="site-header">
        <div class="header-inner">
          <a class="logo" href="index.html" aria-label="Inner Bliss Designs home">
            <img class="logo-mark" src="assets/logo-mark.png" alt="" width="483" height="213">
            <span class="logo-word">Inner Bliss <em>Designs</em><small>Lantau Island · Hong Kong</small></span>
          </a>
          <nav class="main-nav">
            <a href="collection.html" ${active === "shop" ? 'class="active"' : ""}>Intentions</a>
            <a href="collection.html?group=jewelry">Jewelry</a>
            <a href="collection.html?group=rituals">Candles &amp; Rituals</a>
            <a href="quiz.html" ${active === "quiz" ? 'class="active"' : ""}>Crystal Quiz</a>
            <a href="guide.html" ${active === "guide" ? 'class="active"' : ""}>Crystal Meanings</a>
            <a href="about.html" ${active === "about" ? 'class="active"' : ""}>Workshops</a>
          </nav>
          <div class="header-actions">
            <span class="currency-pill">HKD · US$</span>
            <button class="cart-btn" onclick="openCart()" aria-label="Open cart">🛍<span class="cart-count" id="cart-count">0</span></button>
            <button class="menu-btn" onclick="document.getElementById('m-nav').classList.toggle('open')" aria-label="Menu">☰</button>
          </div>
        </div>
        <nav class="mobile-nav" id="m-nav">
          <a href="collection.html">Shop by Intention</a>
          <a href="collection.html?group=jewelry">Jewelry</a>
          <a href="collection.html?group=rituals">Candles &amp; Rituals</a>
          <a href="quiz.html">Crystal Quiz</a>
          <a href="guide.html">Crystal Meanings</a>
          <a href="about.html">Workshops &amp; Healing</a>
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
              <img src="assets/logo-full.png" alt="Inner Bliss Designs" width="483" height="360">
            </a>
            <p>Handcrafted crystal jewelry &amp; ritual tools, made by certified healers in Mui Wo, Lantau Island, Hong Kong.</p>
            <p style="font-family:var(--serif);font-style:italic;opacity:0.95">"Healing ripples outward — one heart at a time."</p>
          </div>
          <div><div class="f-head">Shop</div>
            <a href="collection.html">By Intention</a><a href="collection.html?group=jewelry">Jewelry</a>
            <a href="collection.html?group=rituals">Candles &amp; Rituals</a><a href="collection.html?group=stones">Crystals &amp; Stones</a>
          </div>
          <div><div class="f-head">Learn</div>
            <a href="guide.html">Crystal Meanings</a><a href="quiz.html">Find Your Crystal</a>
            <a href="about.html">Our Story</a><a href="about.html">Workshops</a>
          </div>
          <div><div class="f-head">Care</div>
            <a href="#">Shipping &amp; Returns</a><a href="#">Bracelet Sizing</a>
            <a href="#">Bliss Bucks Loyalty</a><a href="#">Contact</a>
          </div>
        </div>
        <div class="footer-bottom"><span>© 2026 Inner Bliss Designs · Hong Kong</span><span>30-day returns · Genuine stones, never dyed · Insured shipping</span></div>
      </div></div>`;
  }
  document.body.insertAdjacentHTML("beforeend", `
    <div class="drawer-overlay" onclick="closeCart()"></div>
    <aside class="cart-drawer" aria-label="Cart">
      <div class="cart-head"><h3>Your ritual</h3><button onclick="closeCart()" style="font-size:20px">✕</button></div>
      <div class="ship-progress" id="ship-progress"></div>
      <div class="cart-items" id="cart-items"></div>
      <div class="cart-foot">
        <div class="cart-total"><span>Subtotal</span><span id="cart-subtotal">HK$0</span></div>
        <small>Shipping shown upfront at the next step — no surprises at checkout.</small>
        <button class="btn btn-primary btn-block" onclick="toast('Checkout is mocked in this prototype')">Checkout securely</button>
      </div>
    </aside>
    <div class="toast" id="toast"></div>`);
  updateCartUI();
}

/* ---------- cart ---------- */
const cartGet = () => JSON.parse(localStorage.getItem("ib-cart") || "[]");
const cartSet = (c) => { localStorage.setItem("ib-cart", JSON.stringify(c)); updateCartUI(); };

function addToCart(id, silent) {
  const c = cartGet();
  const line = c.find((l) => l.id === id);
  if (line) line.qty += 1; else c.push({ id, qty: 1 });
  cartSet(c);
  if (!silent) openCart();
}
function changeQty(id, d) {
  let c = cartGet();
  const line = c.find((l) => l.id === id);
  if (!line) return;
  line.qty += d;
  if (line.qty <= 0) c = c.filter((l) => l.id !== id);
  cartSet(c);
}
function openCart() { document.body.classList.add("cart-open"); }
function closeCart() { document.body.classList.remove("cart-open"); }

function updateCartUI() {
  const c = cartGet();
  const count = c.reduce((s, l) => s + l.qty, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
  const items = document.getElementById("cart-items");
  if (!items) return;
  let subtotal = 0;
  if (!c.length) {
    items.innerHTML = `<div class="cart-empty">Your cart is empty.<br>Start with our <a href="quiz.html" style="color:var(--teal);font-weight:700">2-minute crystal quiz</a>.</div>`;
  } else {
    items.innerHTML = c.map((l) => {
      const p = PRODUCTS.find((x) => x.id === l.id);
      if (!p) return "";
      subtotal += p.price * l.qty;
      return `<div class="cart-item">
        <img src="${p.images[0]}" alt="${p.name}" loading="lazy">
        <div><div class="ci-name">${p.name}</div>
          <div class="ci-price">${fmtHKD(p.price)} <span style="opacity:.7">${fmtUSD(p.price)}</span></div>
          <div class="ci-qty"><button onclick="changeQty(${p.id},-1)">−</button>${l.qty}<button onclick="changeQty(${p.id},1)">+</button></div>
        </div></div>`;
    }).join("");
  }
  document.getElementById("cart-subtotal").textContent = fmtHKD(subtotal);
  const prog = document.getElementById("ship-progress");
  const remaining = FREE_SHIP_HKD - subtotal;
  const pct = Math.min(100, (subtotal / FREE_SHIP_HKD) * 100);
  prog.innerHTML = remaining > 0
    ? `You're <strong>${fmtHKD(remaining)}</strong> away from <strong>free worldwide shipping</strong><div class="bar"><div class="fill" style="width:${pct}%"></div></div>`
    : `🎉 You've unlocked <strong>free worldwide shipping</strong><div class="bar"><div class="fill" style="width:100%"></div></div>`;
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
  const badge = p.badge ? `<span class="card-badge badge-${p.badge}">${p.badge === "one-of-a-kind" ? "One of a kind" : "Bestseller"}</span>` : "";
  return `<div class="card">
    ${badge}
    <a href="product.html"><img class="card-img" src="${p.images[0]}" alt="${p.name}" loading="lazy" width="450" height="450"></a>
    <div class="card-body">
      <a class="card-name" href="product.html">${p.name}</a>
      <div class="card-sub">${p.subtitle}</div>
      <div class="card-stars">${stars(p.rating)}<span>${p.rating} (${p.reviews})</span></div>
      <div class="card-price">${fmtHKD(p.price)}<span class="usd">${fmtUSD(p.price)}</span>${p.compare ? `<span class="was">${fmtHKD(p.compare)}</span>` : ""}</div>
    </div>
    <button class="card-add" onclick="addToCart(${p.id})">Add to cart</button>
  </div>`;
}

function renderGrid(elId, list) {
  const el = document.getElementById(elId);
  if (el) el.innerHTML = list.map(productCard).join("");
}

/* ---------- sticky mobile ATC (PDP) ---------- */
function initStickyATC() {
  const bar = document.getElementById("sticky-atc");
  const anchor = document.getElementById("atc-main");
  if (!bar || !anchor || !("IntersectionObserver" in window)) return;
  // only once the button has been scrolled past — not while it's still below the first fold
  new IntersectionObserver(([e]) => bar.classList.toggle("show", !e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 }).observe(anchor);
}
