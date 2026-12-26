// Default Winter Collection Products
const DEFAULT_PRODUCTS = [
  { id: 1, name: "Heavyweight Fleece Hoodie", category: "hoodies", price: 1850, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80", desc: "400gsm brushed fleece, kangaroo pocket & warm hood.", sizes: ["S", "M", "L", "XL"] },
  { id: 2, name: "Oversized Sherpa Hoodie", category: "hoodies", price: 2200, image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=600&q=80", desc: "Ultra-soft sherpa lining for freezing evenings.", sizes: ["M", "L", "XL"] },
  { id: 3, name: "Cable-Knit Wool Sweater", category: "sweaters", price: 1950, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80", desc: "Classic ribbed crew-neck wool blend sweater.", sizes: ["S", "M", "L", "XL"] },
  { id: 4, name: "Turtleneck Merino Pullover", category: "sweaters", price: 2300, image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80", desc: "Slim-fit merino wool turtleneck for layering.", sizes: ["S", "M", "L"] },
  { id: 5, name: "Insulated Puffer Jacket", category: "jackets", price: 3400, image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=600&q=80", desc: "Water-resistant shell with thermal down-fill.", sizes: ["M", "L", "XL"] },
  { id: 6, name: "Wool Trench Overcoat", category: "jackets", price: 4200, image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=600&q=80", desc: "Tailored winter overcoat with satin lining.", sizes: ["M", "L", "XL"] },
  { id: 7, name: "Thermal Chelsea Boots", category: "shoes", price: 2950, image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=600&q=80", desc: "Faux-fur lined leather boots with anti-slip sole.", sizes: ["40", "41", "42", "43", "44"] },
  { id: 8, name: "High-Top Winter Sneakers", category: "shoes", price: 2500, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80", desc: "Weatherproof suede sneakers with cushioned insole.", sizes: ["40", "41", "42", "43"] },
  { id: 9, name: "Cashmere Blend Scarf", category: "accessories", price: 850, image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=600&q=80", desc: "Soft fringed winter scarf in charcoal.", sizes: ["One Size"] },
  { id: 10, name: "Ribbed Knit Beanie", category: "accessories", price: 550, image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=600&q=80", desc: "Warm stretch-fit winter beanie.", sizes: ["One Size"] }
];

// State loaded from localStorage (bump version to refresh default images & prices)
let products = JSON.parse(localStorage.getItem("ft_products_v2")) || DEFAULT_PRODUCTS;
let cart = JSON.parse(localStorage.getItem("ft_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("ft_wishlist")) || [];
let users = JSON.parse(localStorage.getItem("ft_users")) || [
  { name: "Demo User", email: "user@example.com", phone: "0300-1234567", address: "Gulberg III, Lahore", password: "123" }
];
let currentUser = JSON.parse(localStorage.getItem("ft_currentUser")) || null;
let walletBalance = Number(localStorage.getItem("ft_wallet") ?? 5000);
let walletTx = JSON.parse(localStorage.getItem("ft_walletTx")) || [
  { title: "Welcome Bonus", amount: 5000, type: "credit", date: "Initial Balance" }
];
let orders = JSON.parse(localStorage.getItem("ft_orders")) || [];

let activeCategory = "all";
const selectedSizes = {};

function saveState() {
  localStorage.setItem("ft_products_v2", JSON.stringify(products));
  localStorage.setItem("ft_cart", JSON.stringify(cart));
  localStorage.setItem("ft_wishlist", JSON.stringify(wishlist));
  localStorage.setItem("ft_users", JSON.stringify(users));
  localStorage.setItem("ft_currentUser", JSON.stringify(currentUser));
  localStorage.setItem("ft_wallet", String(walletBalance));
  localStorage.setItem("ft_walletTx", JSON.stringify(walletTx));
  localStorage.setItem("ft_orders", JSON.stringify(orders));
}

function formatRs(num) {
  return "Rs. " + Number(num).toLocaleString();
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

// Render Products
function filterCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll(".pill").forEach(p => {
    p.classList.toggle("active", p.dataset.cat === cat);
  });
  renderProducts();
}

function selectSize(prodId, size) {
  selectedSizes[prodId] = size;
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const sort = document.getElementById("sortSelect").value;

  let list = products.filter(p => {
    const matchesCat =
      activeCategory === "all" ||
      (activeCategory === "wishlist" ? wishlist.includes(p.id) : p.category === activeCategory);
    const matchesSearch =
      !query || p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a, b) => b.price - a.price);

  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px;">No products found.</p>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const isSaved = wishlist.includes(p.id);
    const currentSize = selectedSizes[p.id] || p.sizes[0];
    return `
      <div class="product-card">
        <div class="product-img">
          <span class="cat-badge">${p.category}</span>
          <button class="wishlist-btn" onclick="toggleWishlist(${p.id})" title="Save">${isSaved ? "❤️" : "🤍"}</button>
          <img src="${p.image || ''}" alt="${p.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
          <span class="img-fallback" style="display:none;">${p.icon || '🧥'}</span>
        </div>
        <div class="product-body">
          <h3>${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="size-row">
            ${p.sizes.map(s => `<button class="size-chip ${s === currentSize ? "selected" : ""}" onclick="selectSize(${p.id}, '${s}')">${s}</button>`).join("")}
          </div>
          <div class="product-footer">
            <span class="price">${formatRs(p.price)}</span>
            <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(x => x !== id);
    showToast("Removed from Saved");
  } else {
    wishlist.push(id);
    showToast("Saved to Wishlist ❤️");
  }
  saveState();
  updateUI();
  renderProducts();
}

// Cart Logic
function addToCart(id) {
  const prod = products.find(p => p.id === id);
  if (!prod) return;
  const size = selectedSizes[id] || prod.sizes[0];
  const existing = cart.find(c => c.id === id && c.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: prod.id, name: prod.name, price: prod.price, image: prod.image, icon: prod.icon, size, qty: 1 });
  }
  saveState();
  updateUI();
  showToast(`${prod.name} (${size}) added to cart!`);
}

function updateCartQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveState();
  updateUI();
}

function toggleCart(open) {
  document.getElementById("cartDrawer").classList.toggle("open", open);
  document.getElementById("cartOverlay").classList.toggle("open", open);
}

function getCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 5000 ? 0 : 250;
  return { subtotal, shipping, total: subtotal + shipping };
}

function renderCart() {
  const container = document.getElementById("cartItems");
  if (!cart.length) {
    container.innerHTML = `<p style="text-align:center;color:var(--muted);padding:40px 0;">Your cart is empty.</p>`;
  } else {
    container.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <div class="cart-item-icon">
          ${item.image ? `<img src="${item.image}" alt="${item.name}" />` : (item.icon || "🧥")}
        </div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>Size: ${item.size} • ${formatRs(item.price)}</span>
        </div>
        <div class="qty-controls">
          <button onclick="updateCartQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="updateCartQty(${idx}, 1)">+</button>
        </div>
      </div>
    `).join("");
  }

  const { subtotal, shipping, total } = getCartTotals();
  document.getElementById("cartSubtotal").textContent = formatRs(subtotal);
  document.getElementById("cartShipping").textContent = shipping === 0 ? "FREE" : formatRs(shipping);
  document.getElementById("cartTotal").textContent = formatRs(total);
}

// Modals
function openModal(id) {
  document.getElementById(id).classList.add("open");
  if (id === "walletModal") renderWallet();
  if (id === "adminModal") renderAdmin();
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

// Checkout
function openCheckout() {
  if (!cart.length) {
    showToast("Your cart is empty!");
    return;
  }
  toggleCart(false);
  if (currentUser) {
    document.getElementById("chkName").value = currentUser.name;
    document.getElementById("chkPhone").value = currentUser.phone;
    document.getElementById("chkAddress").value = currentUser.address;
  }
  const { total } = getCartTotals();
  document.getElementById("chkOrderTotal").textContent = formatRs(total);
  document.getElementById("chkWalletBalance").textContent = formatRs(walletBalance);
  openModal("checkoutModal");
}

function togglePaymentDetails() {
  const method = document.querySelector('input[name="paymentMethod"]:checked').value;
  document.getElementById("onlinePaymentFields").classList.toggle("hidden", method !== "Online");
}

function placeOrder(e) {
  e.preventDefault();
  const method = document.querySelector('input[name="paymentMethod"]:checked').value;
  const { total } = getCartTotals();

  if (method === "Wallet") {
    if (walletBalance < total) {
      showToast("Insufficient Wallet balance! Please add funds.");
      return;
    }
    walletBalance -= total;
    walletTx.unshift({
      title: `Order Payment`,
      amount: total,
      type: "debit",
      date: new Date().toLocaleDateString()
    });
  }

  const newOrder = {
    id: "ORD-" + Math.floor(100000 + Math.random() * 900000),
    customer: document.getElementById("chkName").value,
    phone: document.getElementById("chkPhone").value,
    city: document.getElementById("chkCity").value,
    address: document.getElementById("chkAddress").value,
    email: currentUser ? currentUser.email : "Guest",
    paymentMethod: method === "Online" ? `Online (${document.getElementById("onlineGateway").value})` : method,
    items: [...cart],
    total,
    status: "Pending",
    date: new Date().toLocaleString()
  };

  orders.unshift(newOrder);
  cart = [];
  saveState();
  updateUI();
  closeModal("checkoutModal");
  showToast(`Order ${newOrder.id} placed via ${newOrder.paymentMethod}!`);
}

// Account / Auth
function openAccountModal() {
  renderAccountModal();
  openModal("accountModal");
}

function switchAuthTab(tab) {
  document.getElementById("loginForm").classList.toggle("hidden", tab !== "login");
  document.getElementById("registerForm").classList.toggle("hidden", tab !== "register");
  document.querySelectorAll("#authSection .tab-btn").forEach((b, i) => {
    b.classList.toggle("active", (tab === "login" && i === 0) || (tab === "register" && i === 1));
  });
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPassword").value;
  const user = users.find(u => u.email === email && u.password === pass);
  if (!user) {
    showToast("Invalid email or password!");
    return;
  }
  currentUser = user;
  saveState();
  updateUI();
  renderAccountModal();
  showToast(`Welcome back, ${user.name}!`);
}

function handleRegister(e) {
  e.preventDefault();
  const email = document.getElementById("regEmail").value.trim();
  if (users.some(u => u.email === email)) {
    showToast("Account with this email already exists!");
    return;
  }
  const newUser = {
    name: document.getElementById("regName").value.trim(),
    email,
    phone: document.getElementById("regPhone").value.trim(),
    address: document.getElementById("regAddress").value.trim(),
    password: document.getElementById("regPassword").value
  };
  users.push(newUser);
  currentUser = newUser;
  saveState();
  updateUI();
  renderAccountModal();
  showToast("Account created successfully!");
}

function logoutUser() {
  currentUser = null;
  saveState();
  updateUI();
  renderAccountModal();
  showToast("Logged out");
}

function renderAccountModal() {
  const authSec = document.getElementById("authSection");
  const profSec = document.getElementById("profileSection");
  if (!currentUser) {
    authSec.classList.remove("hidden");
    profSec.classList.add("hidden");
    document.getElementById("accountModalTitle").textContent = "Login / Create Account";
    return;
  }
  authSec.classList.add("hidden");
  profSec.classList.remove("hidden");
  document.getElementById("accountModalTitle").textContent = "My Profile";
  document.getElementById("profileAvatar").textContent = currentUser.name[0].toUpperCase();
  document.getElementById("profileName").textContent = currentUser.name;
  document.getElementById("profileEmail").textContent = currentUser.email;
  document.getElementById("profilePhone").textContent = currentUser.phone;
  document.getElementById("profileAddress").textContent = currentUser.address;

  const myOrders = orders.filter(o => o.email === currentUser.email);
  document.getElementById("userOrdersList").innerHTML = myOrders.length
    ? myOrders.map(o => `
        <div class="order-card">
          <div class="order-top"><span>${o.id}</span><span class="status-badge">${o.status}</span></div>
          <div>${o.items.length} item(s) • ${formatRs(o.total)} • ${o.paymentMethod}</div>
        </div>
      `).join("")
    : `<p style="color:var(--muted);font-size:0.85rem;">No orders yet.</p>`;
}

// Wallet
function renderWallet() {
  document.getElementById("walletBalanceDisplay").textContent = formatRs(walletBalance);
  document.getElementById("walletHistory").innerHTML = walletTx.map(tx => `
    <div class="tx-item">
      <div class="order-top">
        <span>${tx.title}</span>
        <strong style="color:${tx.type === "credit" ? "var(--success)" : "var(--danger)"}">
          ${tx.type === "credit" ? "+" : "-"}${formatRs(tx.amount)}
        </strong>
      </div>
      <span style="color:var(--muted);font-size:0.75rem;">${tx.date}</span>
    </div>
  `).join("");
}

function addWalletFunds(e) {
  e.preventDefault();
  const amt = Number(document.getElementById("topupAmount").value);
  if (amt < 100) return;
  walletBalance += amt;
  walletTx.unshift({
    title: "Wallet Top-Up (Online)",
    amount: amt,
    type: "credit",
    date: new Date().toLocaleDateString()
  });
  document.getElementById("topupAmount").value = "";
  saveState();
  updateUI();
  renderWallet();
  showToast(`${formatRs(amt)} added to your Wallet!`);
}

// Admin Dashboard
function switchAdminTab(tab, btn) {
  document.querySelectorAll("#adminModal .tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("adminOrdersTab").classList.toggle("hidden", tab !== "orders");
  document.getElementById("adminAddProductTab").classList.toggle("hidden", tab !== "addProduct");
  document.getElementById("adminUsersTab").classList.toggle("hidden", tab !== "users");
}

function renderAdmin() {
  document.getElementById("statProducts").textContent = products.length;
  document.getElementById("statOrders").textContent = orders.length;
  const rev = orders.reduce((s, o) => s + o.total, 0);
  document.getElementById("statRevenue").textContent = formatRs(rev);
  document.getElementById("statUsers").textContent = users.length;

  document.getElementById("adminOrdersList").innerHTML = orders.length
    ? orders.map((o, i) => `
        <div class="order-card">
          <div class="order-top">
            <span>${o.id} — ${o.customer} (${o.city})</span>
            <select onchange="updateOrderStatus(${i}, this.value)" style="padding:2px 6px;border-radius:6px;">
              <option ${o.status === "Pending" ? "selected" : ""}>Pending</option>
              <option ${o.status === "Shipped" ? "selected" : ""}>Shipped</option>
              <option ${o.status === "Delivered" ? "selected" : ""}>Delivered</option>
            </select>
          </div>
          <div>${formatRs(o.total)} • ${o.paymentMethod} • ${o.phone}</div>
        </div>
      `).join("")
    : `<p style="color:var(--muted);">No orders placed yet.</p>`;

  document.getElementById("adminUsersList").innerHTML = users.map(u => `
    <div class="order-card">
      <div class="order-top"><span>${u.name}</span><span>${u.phone}</span></div>
      <div style="color:var(--muted);">${u.email} • ${u.address}</div>
    </div>
  `).join("");
}

function updateOrderStatus(idx, status) {
  orders[idx].status = status;
  saveState();
  showToast(`Order ${orders[idx].id} marked ${status}`);
}

function adminAddProduct(e) {
  e.preventDefault();
  const cat = document.getElementById("admProdCat").value;
  const newProd = {
    id: Date.now(),
    name: document.getElementById("admProdName").value.trim(),
    category: cat,
    price: Number(document.getElementById("admProdPrice").value),
    icon: document.getElementById("admProdIcon").value || "🧥",
    desc: document.getElementById("admProdDesc").value.trim(),
    sizes: cat === "shoes" ? ["40", "41", "42", "43", "44"] : ["S", "M", "L", "XL"]
  };
  products.unshift(newProd);
  saveState();
  renderProducts();
  renderAdmin();
  e.target.reset();
  showToast(`${newProd.name} added to Winter Collection!`);
}

// Global UI Sync
function updateUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("wishlistCount").textContent = wishlist.length;
  document.getElementById("navWalletBalance").textContent = formatRs(walletBalance);
  document.getElementById("navUserLabel").textContent = currentUser ? currentUser.name.split(" ")[0] : "Account";
  renderCart();
}

// Init
updateUI();
renderProducts();
