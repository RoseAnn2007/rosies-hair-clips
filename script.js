"use strict";

/* =====================================================
   ROSIE'S HAIRPIN - script.js
   1. Settings & Product Data     5. Cart & Totals
   2. Helpers & State             6. Promo Code
   3. Navigation (login first)    7. Validation, Login, Register
   4. Collections & Products      8. Checkout, Receipt, Records
===================================================== */


/* ---------- 1. SETTINGS & PRODUCT DATA ---------- */
const DELIVERY_FEE = 50;
const FREE_DELIVERY_MIN = 500;

const PROMOS = {
  ROSIE10: { type: "percent", value: 10, label: "10% off" },
  PINK20:  { type: "fixed",   value: 20, label: "₱20 off" }
};

// Collections (classification), in the order they appear in the shop
const CATEGORIES = [
  { key: "sets",      name: "Sweet Sets",           icon: "🎁", blurb: "Cute clip bundles, perfect for gifting" },
  { key: "stars",     name: "Starry Sparkles",      icon: "⭐", blurb: "Twinkly star-shaped clips" },
  { key: "aesthetic", name: "Dreamy Aesthetic",     icon: "✨", blurb: "Soft, pretty clips for that aesthetic look" },
  { key: "everyday",  name: "Daily Dainty",         icon: "📎", blurb: "Simple snap clips for everyday wear" },
  { key: "bows",      name: "Ribbon & Bow Dreams",  icon: "🎀", blurb: "Soft ribbons and statement bows" },
  { key: "flowers",   name: "Blooms & Pearls",      icon: "🌸", blurb: "Roses, petals and pearly touches" },
  { key: "fruits",    name: "Sweet Treats",         icon: "🍓", blurb: "Strawberries, apples and yummy shapes" },
  { key: "chars",     name: "Little Cuties",        icon: "🧸", blurb: "Hearts, bears and sweet little faces" }
];

// Each row: [photo number, name, collection, price, stock, description]
// The photo file is images/<number>.jpg. Edit any row to rename or reprice.
const RAW = [
  // ----- 🎁 Sweet Sets -----
  [4,  "Blush Pink Gift Set",          "sets", 105, 6,  "A sweet blush-pink set, ready to give as a gift."],
  [9,  "Honey Teddy Bear Set",         "sets", 125, 5,  "Cuddly teddy bear clips in warm honey tones."],
  [12, "Rainbow Candy Clip Set",       "sets", 100, 8,  "A colorful candy-style mix of snap clips."],
  [25, "Mint & Pink Pastel Set",       "sets", 150, 10, "Fresh mint green and soft pink clips together."],
  [26, "Pink Blossom Set",             "sets", 125, 8,  "Pretty pink blossom clips in one little bundle."],
  [27, "Pink & Black Edge Set",        "sets", 90, 5,  "Pink and black clips with a stylish edge."],
  [28, "Icy Blue Snowflake Set",       "sets", 120, 9,  "Cool icy blue clips for a fresh, clean look."],
  [29, "Pastel Star Mix Set",          "sets", 110, 8,  "Soft pastel clips with dreamy star details."],
  [31, "Pink Flower Garden Set",       "sets", 135, 4,  "A garden of pink flower clips in one set."],
  [33, "Sunny Yellow Cutie Set",       "sets", 100, 9,  "Happy yellow clips that brighten any day."],
  [45, "Scalloped Pastel Set",         "sets", 160, 8,  "Scalloped-edge clips in soft pastel shades."],

  // ----- ⭐ Starry Sparkles -----
  [5,  "Rainbow Star Clips",           "stars", 45, 11, "Bright rainbow stars in playful colors."],
  [10, "Rainbow Star Pop Clips",       "stars", 40, 9,  "Fun multicolor star clips that pop."],
  [17, "Golden Star Sparkle Clips",    "stars", 55, 5,  "Golden star clips with a little sparkle."],
  [39, "Sky Blue Star Clips",          "stars", 50, 7,  "Cool sky blue stars with a soft shine."],
  [42, "Snow White Star Clips",        "stars", 60, 5,  "Clean snow white stars that match everything."],
  [49, "Blue Starfish Pearl Clips",    "stars", 60, 5,  "Sparkly blue starfish clips with pearls."],

  // ----- ✨ Dreamy Aesthetic -----
  [6,  "Pink Petal Pastel Clips",      "aesthetic", 45, 7,  "Pastel pink clips with soft, dreamy details."],
  [15, "Pastel Flower Card Clips",     "aesthetic", 80, 9,  "Cheerful pastel flower clips on a cute card."],
  [18, "Blue & Pink Cloud Clips",      "aesthetic", 55, 6,  "Dreamy blue and pink clips like soft clouds."],
  [22, "Pastel Rainbow Clips",         "aesthetic", 60, 7,  "Soft pastel clips in every sweet color."],
  [24, "Soft Pastel Mix Clips",        "aesthetic", 60, 9,  "A pretty mix of pastel clips for every mood."],
  [38, "Flash Drive Cutie Clips",      "aesthetic", 55, 11, "Slim candy-colored bar clips for bangs and sides."],
  [41, "Silver Sparkle Clips",         "aesthetic", 45, 7,  "Shiny silver clips with a little sparkle."],

  // ----- 📎 Daily Dainty -----
  [1,  "Classic Black & White Clips",  "everyday", 35, 12, "Simple everyday clips in black and white."],
  [2,  "Polka Pink Snap Clips",        "everyday", 35, 8,  "Cute pink snap clips for daily styling."],
  [3,  "Peach Blush Snap Clips",       "everyday", 35, 10, "Soft peach and blush clips for a gentle look."],
  [8,  "Butter Cream Snap Clips",      "everyday", 35, 0,  "Minimal butter and cream clips."],

  // ----- 🎀 Ribbon & Bow Dreams -----
  [7,  "Pink Ribbon Snap Clips",       "bows", 45, 10, "Lovely pink ribbon snap clips for a cute finish."],
  [13, "Cherry Red Bow Clips",         "bows", 55, 6,  "Romantic cherry red bows for a standout style."],
  [14, "White Satin Ribbon Bow",       "bows", 85, 4,  "A big, dreamy white satin ribbon bow."],
  [19, "Red Heart Bow Clips",          "bows", 55, 7,  "Red bow and heart clips for a sweet pop of color."],
  [44, "Pastel Ribbon Bow Clips",      "bows", 60, 6,  "Pastel clips with tiny ribbon bows."],
  [48, "Dreamy Pink Bow Clip",         "bows", 75, 5,  "A soft pink statement bow with a dreamy touch."],

  // ----- 🌸 Blooms & Pearls -----
  [11, "Pink Rose Flower Clip",        "flowers", 65, 4,  "A delicate pink rose-inspired clip."],
  [30, "Lilac Flower Mini Clips",      "flowers", 55, 10, "Dainty lilac flower mini clips."],
  [35, "Pink Petal Duo Clips",         "flowers", 50, 6,  "A pair of soft pink petal clips."],
  [47, "Cream Pearl Clips",            "flowers", 50, 6,  "Soft cream clips with a pearly finish."],

  // ----- 🍓 Sweet Treats -----
  [16, "Strawberry Pink Clips",        "fruits", 60, 8, "Cute strawberry clips in pinky colors."],
  [20, "Fruit & Flower Mini Clips",    "fruits", 65, 9, "Playful fruit and flower mini clips."],
  [21, "Avocado Green Clips",          "fruits", 55, 6, "Fresh green avocado-style clips."],
  [23, "Apple Clip Pair",              "fruits", 50, 7, "A cute pair of apple-shaped clips."],
  [32, "Cute Fish Treat Clips",        "fruits", 45, 5, "Fun fish-shaped clips in sweet colors."],
  [37, "Strawberry Red Snap Clips",    "fruits", 55, 6, "Bright red strawberry snap clips."],
  [50, "Strawberry Red Clip Set",      "fruits", 60, 8, "Juicy red strawberry clips, a sweet pick."],

  // ----- 🧸 Little Cuties -----
  [34, "Heart Charm Clips",            "chars", 50, 7, "Sweet little heart charm clips."],
  [36, "Cloud White Cutie Clips",      "chars", 40, 0, "Soft white clips that match anything."],
  [40, "Peach Cream Cutie Clips",      "chars", 45, 6, "Cute peach and cream character clips."],
  [43, "Honey Bear Clips",             "chars", 55, 7, "Honey-colored bear clips with a sweet face."],
  [46, "Sunny Face Flower Clips",      "chars", 55, 6, "Smiling flower clips in sunny colors."]
];

const products = RAW.map(([id, name, cat, price, stock, desc]) => ({
  id, name, cat, price, stock, desc, image: `images/${id}.jpg`
}));


/* ---------- 2. HELPERS & STATE ---------- */
const $ = id => document.getElementById(id);
const peso = n => "₱" + Number(n).toFixed(2);
const findProduct = id => products.find(p => p.id === Number(id));
const catOf = key => CATEGORIES.find(c => c.key === key);

// Escape text before putting it into HTML (prevents script injection)
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const store = {
  get(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
};

function toast(message) {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
}

let cart     = store.get("rosiesCart2", {});
let wishlist = store.get("rosiesWishlist2", []);
let orders   = store.get("rosiesOrders", []);
let users    = store.get("rosiesUsers", []);
let session  = store.get("rosiesSession", null);
let promo    = store.get("rosiesPromo", null);
const filters = { q: "", cat: "all", sort: "default", wishOnly: false };

const currentUser = () => users.find(u => u.email === session) || null;


/* ---------- 3. NAVIGATION (LOGIN IS ALWAYS FIRST) ---------- */
function showPage() {
  // Logged-out visitors can only see the login page
  const allowed = session ? ["shop", "cart", "about"] : ["login"];
  let name = location.hash.replace("#", "");
  if (!allowed.includes(name)) name = allowed[0];

  ["login", "shop", "cart", "about"].forEach(p => $("page-" + p).classList.toggle("show", p === name));
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === name));
  window.scrollTo({ top: 0 });
}
function goTo(page) { location.hash = page; showPage(); }
window.addEventListener("hashchange", showPage);

$("exploreBtn").addEventListener("click", e => {
  e.preventDefault();
  $("collections").scrollIntoView({ behavior: "smooth" });
});


/* ---------- 4. COLLECTIONS, SEARCH, SORT, WISHLIST, QUICK VIEW ---------- */
function renderCollections() {
  const tile = (key, icon, name, count) => `
    <button type="button" class="tile ${filters.cat === key ? "active" : ""}" data-cat="${key}" aria-pressed="${filters.cat === key}">
      <span class="t-icon">${icon}</span>
      <span class="t-name">${esc(name)}</span>
      <span class="t-count">${count} items</span>
    </button>`;

  $("collectionTiles").innerHTML =
    tile("all", "🛍", "All Products", products.length) +
    CATEGORIES.map(c => tile(c.key, c.icon, c.name, products.filter(p => p.cat === c.key).length)).join("");
}

function visibleProducts() {
  const q = filters.q.trim().toLowerCase();
  const list = products.filter(p => {
    const text = (p.name + " " + p.desc + " " + catOf(p.cat).name).toLowerCase();
    return (!q || text.includes(q))
        && (filters.cat === "all" || p.cat === filters.cat)
        && (!filters.wishOnly || wishlist.includes(p.id));
  });
  const sorters = {
    low:  (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name)
  };
  if (sorters[filters.sort]) list.sort(sorters[filters.sort]);
  return list;
}

function cardHTML(p) {
  const liked = wishlist.includes(p.id);
  const stockClass = p.stock === 0 ? "out" : p.stock <= 5 ? "low" : "";
  return `
  <article class="product">
    <div class="product-visual">
      <span class="tag ${p.stock === 0 ? "out" : ""}">${p.stock > 0 ? "♡ Available" : "Sold Out"}</span>
      <button type="button" class="heart ${liked ? "on" : ""}" onclick="toggleWish(${p.id})"
              aria-label="${liked ? "Remove from" : "Add to"} wishlist" aria-pressed="${liked}">${liked ? "♥" : "♡"}</button>
      <button type="button" class="view-btn" onclick="openView(${p.id})" aria-label="Quick view ${esc(p.name)}">
        <img src="${p.image}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.display='none'">
      </button>
    </div>
    <div class="product-info">
      <span class="category">${esc(catOf(p.cat).name)}</span>
      <h3>${esc(p.name)}</h3>
      <div class="desc">${esc(p.desc)}</div>
      <div class="price-row">
        <span class="price">${peso(p.price)}</span>
        <span class="stock ${stockClass}">${p.stock > 0 ? "● " + p.stock + " left" : "● Unavailable"}</span>
      </div>
      <button type="button" class="add" ${p.stock === 0 ? "disabled" : ""} onclick="addToCart(${p.id})">
        ${p.stock === 0 ? "Currently Unavailable" : "＋ Add to Cart"}
      </button>
    </div>
  </article>`;
}

function renderProducts() {
  const list = visibleProducts();
  $("wishCount").textContent = wishlist.length;
  $("resultCount").textContent = `Showing ${list.length} of ${products.length} products`;

  if (!list.length) {
    $("productArea").innerHTML = '<div class="empty">No products found. Try another search or collection. ♡</div>';
    return;
  }

  // Grouped by collection when browsing "All" with no search/sort/wishlist
  const grouped = filters.cat === "all" && !filters.q.trim() && filters.sort === "default" && !filters.wishOnly;

  $("productArea").innerHTML = grouped
    ? CATEGORIES.map(c => {
        const items = list.filter(p => p.cat === c.key);
        return items.length ? `
        <section class="group" aria-label="${esc(c.name)}">
          <div class="group-head">
            <span class="group-icon">${c.icon}</span>
            <div><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p></div>
            <span class="group-count">${items.length} items</span>
          </div>
          <div class="products">${items.map(cardHTML).join("")}</div>
        </section>` : "";
      }).join("")
    : `<div class="products">${list.map(cardHTML).join("")}</div>`;
}

function toggleWish(id) {
  wishlist = wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id];
  store.set("rosiesWishlist2", wishlist);
  toast(wishlist.includes(id) ? "Added to wishlist ♥" : "Removed from wishlist");
  renderProducts();
  if ($("viewModal").classList.contains("show")) openView(id);
}

function openView(id) {
  const p = findProduct(id);
  const liked = wishlist.includes(p.id);
  $("viewContent").innerHTML = `
    <div class="v-img"><img src="${p.image}" alt="${esc(p.name)}"></div>
    <div class="v-info">
      <span class="category">${catOf(p.cat).icon} ${esc(catOf(p.cat).name)}</span>
      <h3>${esc(p.name)}</h3>
      <p class="v-desc">${esc(p.desc)}</p>
      <div class="v-price">${peso(p.price)}</div>
      <span class="stock ${p.stock === 0 ? "out" : p.stock <= 5 ? "low" : ""}">${p.stock > 0 ? "● " + p.stock + " left in stock" : "● Unavailable"}</span>
      <div class="v-actions">
        <button type="button" class="add" ${p.stock === 0 ? "disabled" : ""} onclick="addToCart(${p.id})">
          ${p.stock === 0 ? "Currently Unavailable" : "＋ Add to Cart"}
        </button>
        <button type="button" class="pill-btn" onclick="toggleWish(${p.id})">${liked ? "♥ Saved" : "♡ Save"}</button>
        <button type="button" class="pill-btn" onclick="closeView()">Close</button>
      </div>
    </div>`;
  $("viewModal").classList.add("show");
}
function closeView() { $("viewModal").classList.remove("show"); }

// Events
$("searchInput").addEventListener("input", e => { filters.q = e.target.value; renderProducts(); });
$("sortSelect").addEventListener("change", e => { filters.sort = e.target.value; renderProducts(); });
$("collectionTiles").addEventListener("click", e => {
  const btn = e.target.closest("[data-cat]");
  if (!btn) return;
  filters.cat = btn.dataset.cat;
  renderCollections();
  renderProducts();
  $("catalog").scrollIntoView({ behavior: "smooth" });
});
$("wishToggle").addEventListener("click", e => {
  filters.wishOnly = !filters.wishOnly;
  e.currentTarget.setAttribute("aria-pressed", filters.wishOnly);
  renderProducts();
});
$("viewModal").addEventListener("click", e => { if (e.target.id === "viewModal") closeView(); });


/* ---------- 5. CART & TOTALS ---------- */
const saveCart = () => store.set("rosiesCart2", cart);

function addToCart(id) {
  const p = findProduct(id);
  if ((cart[id] || 0) >= p.stock) { toast("Maximum available stock reached."); return; }
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
  toast(p.name + " added to your cart! ♡");
}

function changeQty(id, amount) {
  const p = findProduct(id);
  const newQty = (cart[id] || 0) + amount;
  if (newQty <= 0) delete cart[id];
  else if (newQty <= p.stock) cart[id] = newQty;
  else toast("You have reached the available stock.");
  saveCart();
  renderCart();
}

function removeItem(id) {
  delete cart[id];
  saveCart();
  renderCart();
  toast("Product removed from cart.");
}

// Subtotal, promo discount, delivery fee and grand total
function calcTotals() {
  const sub = Object.entries(cart).reduce((sum, [id, qty]) => sum + findProduct(id).price * qty, 0);
  if (!sub) return { sub: 0, discount: 0, delivery: 0, total: 0 };

  const rule = PROMOS[promo];
  const discount = rule ? (rule.type === "percent" ? Math.round(sub * rule.value) / 100 : Math.min(rule.value, sub)) : 0;
  const delivery = sub >= FREE_DELIVERY_MIN ? 0 : DELIVERY_FEE;
  return { sub, discount, delivery, total: sub - discount + delivery };
}

function renderCart() {
  const entries = Object.entries(cart);
  $("cartCount").textContent = entries.reduce((s, [, q]) => s + q, 0);

  $("cartItems").innerHTML = entries.length ? entries.map(([id, qty]) => {
    const p = findProduct(id);
    return `
    <div class="cart-item">
      <div class="cart-thumb"><img src="${p.image}" alt="${esc(p.name)}"></div>
      <div>
        <b>${esc(p.name)}</b>
        <small>${peso(p.price)} each</small>
        <div class="qty">
          <button type="button" onclick="changeQty(${p.id},-1)" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button type="button" onclick="changeQty(${p.id},1)" aria-label="Increase quantity">+</button>
          <button type="button" class="remove" onclick="removeItem(${p.id})">Remove</button>
        </div>
      </div>
      <b>${peso(p.price * qty)}</b>
    </div>`;
  }).join("") : '<div class="empty">Your shopping bag is empty. 🎀<br><br><a class="pill-btn" href="#shop">Start Shopping</a></div>';

  const t = calcTotals();
  $("subtotal").textContent = peso(t.sub);
  $("discount").textContent = "-" + peso(t.discount);
  $("delivery").textContent = t.sub && t.delivery === 0 ? "FREE" : peso(t.delivery);
  $("total").textContent = peso(t.total);

  $("freeShipHint").textContent = !t.sub ? ""
    : t.delivery === 0 ? "🎉 You got FREE delivery!"
    : `Add ${peso(FREE_DELIVERY_MIN - t.sub)} more to get free delivery.`;
}

$("goCheckoutBtn").addEventListener("click", () => {
  if (!Object.keys(cart).length) { toast("Please add products to your cart first."); return; }
  $("checkout").scrollIntoView({ behavior: "smooth" });
});


/* ---------- 6. PROMO CODE ---------- */
function applyPromo() {
  const code = $("promoInput").value.trim().toUpperCase();
  const msg = $("promoMsg");

  if (!code) { promo = null; store.set("rosiesPromo", null); msg.textContent = ""; renderCart(); return; }

  if (!PROMOS[code]) {
    promo = null;
    store.set("rosiesPromo", null);
    msg.textContent = "Invalid promo code.";
    msg.className = "promo-msg bad";
  } else {
    promo = code;
    store.set("rosiesPromo", code);
    msg.textContent = `✔ ${code} applied: ${PROMOS[code].label}`;
    msg.className = "promo-msg ok";
  }
  renderCart();
}
$("applyPromoBtn").addEventListener("click", applyPromo);
$("promoInput").addEventListener("keydown", e => { if (e.key === "Enter") applyPromo(); });


/* ---------- 7. VALIDATION, LOGIN, REGISTER ---------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Each validator returns an error message, or "" when the value is valid
const validators = {
  customerName:    v => v.trim().length < 3 ? "Please enter your full name (at least 3 characters)." : "",
  customerPhone:   v => /^(09|\+639)\d{9}$/.test(v.replace(/[\s-]/g, "")) ? "" : "Enter a valid PH mobile number (e.g. 09123456789).",
  customerAddress: v => v.trim().length < 10 ? "Please enter your complete address (house no., street, barangay, city)." : "",
  loginEmail:      v => EMAIL_RE.test(v.trim()) ? "" : "Enter a valid email address.",
  loginPassword:   v => v ? "" : "Please enter your password.",
  regName:         v => v.trim().length < 2 ? "Please enter your name." : "",
  regEmail:        v => EMAIL_RE.test(v.trim()) ? "" : "Enter a valid email address.",
  regPassword:     v => v.length < 6 ? "Password must be at least 6 characters." : "",
  regConfirm:      v => v !== $("regPassword").value ? "Passwords do not match." : ""
};

function showError(id, message) {
  $("err-" + id).textContent = message;
  $(id).classList.toggle("invalid", !!message);
  return !message;
}
function validate(ids) {
  return ids.map(id => showError(id, validators[id]($(id).value))).every(Boolean);
}
document.querySelectorAll("[data-validate]").forEach(input => {
  input.addEventListener("blur", () => showError(input.id, validators[input.id](input.value)));
  input.addEventListener("input", () => {
    if (input.classList.contains("invalid")) showError(input.id, validators[input.id](input.value));
  });
});

function switchTab(tab) {
  const isLogin = tab === "login";
  $("loginForm").hidden = !isLogin;
  $("registerForm").hidden = isLogin;
  $("tabLogin").classList.toggle("active", isLogin);
  $("tabRegister").classList.toggle("active", !isLogin);
  $("tabLogin").setAttribute("aria-selected", isLogin);
  $("tabRegister").setAttribute("aria-selected", !isLogin);
}
$("tabLogin").addEventListener("click", () => switchTab("login"));
$("tabRegister").addEventListener("click", () => switchTab("register"));

function loginAs(email) {
  session = email;
  store.set("rosiesSession", session);
  refreshAuth();
  goTo("shop");
  toast("Welcome, " + currentUser().name + "! ♡");
}

$("registerForm").addEventListener("submit", e => {
  e.preventDefault();
  if (!validate(["regName", "regEmail", "regPassword", "regConfirm"])) return;

  const email = $("regEmail").value.trim().toLowerCase();
  if (users.some(u => u.email === email)) {
    $("registerError").textContent = "This email is already registered. Please login.";
    return;
  }
  users.push({ name: $("regName").value.trim(), email, password: $("regPassword").value });
  store.set("rosiesUsers", users);
  e.target.reset();
  $("registerError").textContent = "";
  loginAs(email);
});

$("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  if (!validate(["loginEmail", "loginPassword"])) return;

  const email = $("loginEmail").value.trim().toLowerCase();
  const user = users.find(u => u.email === email && u.password === $("loginPassword").value);
  if (!user) { $("loginError").textContent = "Incorrect email or password."; return; }

  e.target.reset();
  $("loginError").textContent = "";
  loginAs(email);
});

$("demoBtn").addEventListener("click", () => {
  const email = "demo@rosie.com";
  if (!users.some(u => u.email === email)) {
    users.push({ name: "Demo Customer", email, password: "demo123" });
    store.set("rosiesUsers", users);
  }
  loginAs(email);
});

$("logoutBtn").addEventListener("click", () => {
  session = null;
  store.set("rosiesSession", null);
  refreshAuth();
  goTo("login");
  toast("You have been logged out.");
});

// Updates everything that depends on who is logged in
function refreshAuth() {
  const user = currentUser();
  document.body.classList.toggle("logged-out", !user);
  $("userChip").textContent = user ? "👤 " + user.name.split(" ")[0] : "";
  $("heroName").textContent = user ? user.name.split(" ")[0].toUpperCase() : "FRIEND";
  if (user && !$("customerName").value) $("customerName").value = user.name;
  renderOrders();
}


/* ---------- 8. CHECKOUT, RECEIPT, ORDER RECORDS ---------- */
document.querySelectorAll('input[name="payment"]').forEach(radio => {
  radio.addEventListener("change", () => {
    const notes = {
      "Cash on Delivery": "Pay in cash when your order arrives.",
      "GCash": "GCash selected. Complete your payment separately through your GCash app.",
      "Maya": "Maya selected. Complete your payment separately through your Maya app."
    };
    $("paymentNote").textContent = notes[radio.value];
  });
});

const saveStock = () => store.set("rosiesStock2", products.map(p => ({ id: p.id, stock: p.stock })));

function loadStock() {
  store.get("rosiesStock2", []).forEach(s => {
    const p = findProduct(s.id);
    if (p && Number.isInteger(s.stock) && s.stock >= 0) p.stock = s.stock;
  });
  // keep the saved cart within available stock
  Object.keys(cart).forEach(id => {
    const p = findProduct(id);
    if (!p || p.stock === 0) delete cart[id];
    else if (cart[id] > p.stock) cart[id] = p.stock;
  });
  saveCart();
}

$("checkoutForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const user = currentUser();
  if (!user) { goTo("login"); return; }

  const entries = Object.entries(cart);
  if (!entries.length) { toast("Your cart is empty."); return; }

  if (!validate(["customerName", "customerPhone", "customerAddress"])) {
    toast("Please fix the highlighted fields.");
    return;
  }

  for (const [id, qty] of entries) {
    if (qty > findProduct(id).stock) { toast("Please check the available stock."); renderProducts(); return; }
  }

  const t = calcTotals();
  const order = {
    number: "ROS-" + Date.now().toString().slice(-8),
    date: new Date().toLocaleString(),
    email: user.email,
    name: $("customerName").value.trim(),
    phone: $("customerPhone").value.trim(),
    address: $("customerAddress").value.trim(),
    payment: document.querySelector('input[name="payment"]:checked').value,
    promo: promo,
    items: entries.map(([id, qty]) => {
      const p = findProduct(id);
      return { name: p.name, price: p.price, qty };
    }),
    subtotal: t.sub, discount: t.discount, delivery: t.delivery, total: t.total
  };

  entries.forEach(([id, qty]) => { findProduct(id).stock -= qty; });
  orders.unshift(order);
  store.set("rosiesOrders", orders);
  saveStock();

  cart = {};
  promo = null;
  store.set("rosiesPromo", null);
  saveCart();
  $("promoInput").value = "";
  $("promoMsg").textContent = "";

  this.reset();
  $("customerName").value = user.name;
  $("paymentNote").textContent = "Pay in cash when your order arrives.";

  renderProducts();
  renderCart();
  renderOrders();
  showReceipt(order);
});

function showReceipt(order) {
  const rows = order.items.map(i => `
    <tr>
      <td>${esc(i.name)}<br><small>${i.qty} × ${peso(i.price)}</small></td>
      <td>${peso(i.qty * i.price)}</td>
    </tr>`).join("");

  $("receiptContent").innerHTML = `
    <div class="receipt-head">
      <div style="font-size:35px">🎀</div>
      <h2>ROSIE'S HAIRPIN</h2>
      <small>CUTE FINDS • PACKED WITH LOVE</small>
      <p style="margin-top:15px;font-weight:bold">OFFICIAL ORDER RECEIPT</p>
      <small>${esc(order.number)}</small>
    </div>
    <div style="font-size:12px;line-height:2;margin-top:15px">
      <b>Date:</b> ${esc(order.date)}<br>
      <b>Customer:</b> ${esc(order.name)}<br>
      <b>Phone:</b> ${esc(order.phone)}<br>
      <b>Address:</b> ${esc(order.address)}<br>
      <b>Payment:</b> ${esc(order.payment)}
    </div>
    <table>
      ${rows}
      <tr><td>Subtotal</td><td>${peso(order.subtotal)}</td></tr>
      ${order.discount ? `<tr><td>Discount (${esc(order.promo)})</td><td>-${peso(order.discount)}</td></tr>` : ""}
      <tr><td>Delivery Fee</td><td>${order.delivery === 0 ? "FREE" : peso(order.delivery)}</td></tr>
      <tr style="font-weight:800;color:#bd4c83;font-size:15px"><td>TOTAL</td><td>${peso(order.total)}</td></tr>
    </table>
    <div style="text-align:center;font-size:11px;line-height:2;color:#987b8b">
      Thank you for shopping at ROSIE'S HAIRPIN! ♡<br>Please keep this receipt for your records.
    </div>
    <div class="receipt-actions">
      <button type="button" class="print" onclick="window.print()">🖨 Print Receipt</button>
      <button type="button" class="close" onclick="closeReceipt()">Close</button>
    </div>`;
  $("receiptModal").classList.add("show");
}

function closeReceipt() { $("receiptModal").classList.remove("show"); }
$("receiptModal").addEventListener("click", e => { if (e.target.id === "receiptModal") closeReceipt(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeReceipt(); closeView(); } });

// Order records (only the logged-in user's orders)
const myOrders = () => orders.filter(o => o.email === session);

function renderOrders() {
  const mine = myOrders();
  $("orderRecords").innerHTML = mine.length ? mine.map(o => `
    <div class="record">
      <div>
        <b>${esc(o.number)} - ${esc(o.name)}</b>
        <small>${esc(o.date)} | ${o.items.length} product line(s) | ${esc(o.payment)}</small>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <b style="color:#bd4c83">${peso(o.total)}</b>
        <button type="button" onclick="viewReceipt('${esc(o.number)}')">View Receipt</button>
      </div>
    </div>`).join("")
    : '<div class="empty">No orders yet. Your first order will appear here. ♡</div>';
}

function viewReceipt(number) {
  const order = orders.find(o => o.number === number);
  if (order) showReceipt(order);
}

$("clearRecordsBtn").addEventListener("click", () => {
  if (!myOrders().length) { toast("No order records to clear."); return; }
  if (confirm("Are you sure you want to delete all of your order records?")) {
    orders = orders.filter(o => o.email !== session);
    store.set("rosiesOrders", orders);
    renderOrders();
    toast("Order records cleared.");
  }
});


/* ---------- START THE APP ---------- */
function init() {
  loadStock();

  if (promo && PROMOS[promo]) {
    $("promoInput").value = promo;
    $("promoMsg").textContent = `✔ ${promo} applied: ${PROMOS[promo].label}`;
    $("promoMsg").className = "promo-msg ok";
  } else {
    promo = null;
  }

  renderCollections();
  renderProducts();
  renderCart();
  refreshAuth();
  showPage();
}
init();