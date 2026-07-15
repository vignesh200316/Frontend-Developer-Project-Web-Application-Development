// ============================================================
// StoreFront — Product Catalog Demo
// Vanilla JS: dynamic rendering, search/filter, cart state,
// event-driven UI updates. No frameworks, no build step.
// ============================================================

const PRODUCTS = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 59.99, icon: "🎧" },
  { id: 2, name: "Smart Watch", category: "Electronics", price: 129.0, icon: "⌚" },
  { id: 3, name: "Mechanical Keyboard", category: "Electronics", price: 89.5, icon: "⌨️" },
  { id: 4, name: "Portable Speaker", category: "Electronics", price: 45.0, icon: "🔊" },
  { id: 5, name: "Yoga Mat", category: "Sportswear", price: 24.99, icon: "🧘" },
  { id: 6, name: "Running Shoes", category: "Sportswear", price: 74.0, icon: "👟" },
  { id: 7, name: "Adjustable Dumbbells", category: "Sportswear", price: 149.0, icon: "🏋️" },
  { id: 8, name: "Insulated Water Bottle", category: "Sportswear", price: 19.5, icon: "🧴" },
  { id: 9, name: "Ceramic Cookware Set", category: "Home & Kitchen", price: 99.0, icon: "🍳" },
  { id: 10, name: "Stand Mixer", category: "Home & Kitchen", price: 189.0, icon: "🥣" },
  { id: 11, name: "Air Purifier", category: "Home & Kitchen", price: 119.0, icon: "🌬️" },
  { id: 12, name: "Scented Candle Set", category: "Home & Kitchen", price: 22.0, icon: "🕯️" },
  { id: 13, name: "Bestselling Novel", category: "Books", price: 14.99, icon: "📖" },
  { id: 14, name: "Data Science Handbook", category: "Books", price: 34.5, icon: "📘" },
  { id: 15, name: "Sketchbook", category: "Books", price: 9.99, icon: "📓" },
  { id: 16, name: "Moisturizing Cream", category: "Beauty", price: 27.0, icon: "🧴" },
  { id: 17, name: "Vitamin C Serum", category: "Beauty", price: 32.0, icon: "🧪" },
];

const state = {
  searchTerm: "",
  activeCategory: "All",
  cart: {}, // productId -> quantity
};

// ---------- DOM references ----------
const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const categoryFiltersEl = document.getElementById("category-filters");
const resultsCountEl = document.getElementById("results-count");
const emptyStateEl = document.getElementById("empty-state");

const cartToggle = document.getElementById("cart-toggle");
const cartClose = document.getElementById("cart-close");
const cartPanel = document.getElementById("cart-panel");
const cartOverlay = document.getElementById("cart-overlay");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// ---------- Rendering ----------
function getCategories() {
  return ["All", ...new Set(PRODUCTS.map((p) => p.category))];
}

function renderCategoryChips() {
  categoryFiltersEl.innerHTML = "";
  getCategories().forEach((cat) => {
    const chip = document.createElement("button");
    chip.className = "category-chip" + (cat === state.activeCategory ? " active" : "");
    chip.textContent = cat;
    chip.addEventListener("click", () => {
      state.activeCategory = cat;
      renderCategoryChips();
      renderProducts();
    });
    categoryFiltersEl.appendChild(chip);
  });
}

function getFilteredProducts() {
  return PRODUCTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(state.searchTerm.toLowerCase());
    const matchesCategory = state.activeCategory === "All" || p.category === state.activeCategory;
    return matchesSearch && matchesCategory;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  grid.innerHTML = "";

  resultsCountEl.textContent = `${filtered.length} product${filtered.length !== 1 ? "s" : ""} found`;
  emptyStateEl.hidden = filtered.length !== 0;

  filtered.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-thumb">${p.icon}</div>
      <div class="product-category">${p.category}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-price">$${p.price.toFixed(2)}</div>
      <button class="add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
    `;
    grid.appendChild(card);
  });

  // Event delegation would also work here; direct binding is fine at this scale.
  grid.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      addToCart(id);
      btn.textContent = "Added ✓";
      btn.classList.add("added");
      setTimeout(() => {
        btn.textContent = "Add to Cart";
        btn.classList.remove("added");
      }, 900);
    });
  });
}

// ---------- Cart logic ----------
function addToCart(productId) {
  state.cart[productId] = (state.cart[productId] || 0) + 1;
  renderCart();
}

function changeQty(productId, delta) {
  const newQty = (state.cart[productId] || 0) + delta;
  if (newQty <= 0) {
    delete state.cart[productId];
  } else {
    state.cart[productId] = newQty;
  }
  renderCart();
}

function renderCart() {
  const entries = Object.entries(state.cart);
  const totalItems = entries.reduce((sum, [, qty]) => sum + qty, 0);
  cartCountEl.textContent = totalItems;

  cartItemsEl.innerHTML = "";
  if (entries.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Your cart is empty. Add a product to get started.</p>`;
    cartTotalEl.textContent = "$0.00";
    return;
  }

  let total = 0;
  entries.forEach(([idStr, qty]) => {
    const product = PRODUCTS.find((p) => p.id === Number(idStr));
    const lineTotal = product.price * qty;
    total += lineTotal;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <div class="cart-item-name">${product.icon} ${product.name}</div>
        <div class="cart-item-meta">$${product.price.toFixed(2)} each</div>
      </div>
      <div class="qty-controls">
        <button data-action="dec" data-id="${product.id}">−</button>
        <span>${qty}</span>
        <button data-action="inc" data-id="${product.id}">+</button>
      </div>
    `;
    cartItemsEl.appendChild(row);
  });

  cartItemsEl.querySelectorAll("button[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const delta = btn.dataset.action === "inc" ? 1 : -1;
      changeQty(id, delta);
    });
  });

  cartTotalEl.textContent = `$${total.toFixed(2)}`;
}

// ---------- Cart panel open/close ----------
function openCart() {
  cartPanel.classList.add("open");
  cartOverlay.hidden = false;
  cartPanel.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartPanel.classList.remove("open");
  cartOverlay.hidden = true;
  cartPanel.setAttribute("aria-hidden", "true");
}

cartToggle.addEventListener("click", (e) => {
  e.preventDefault();
  openCart();
});
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

checkoutBtn.addEventListener("click", () => {
  const totalItems = Object.values(state.cart).reduce((a, b) => a + b, 0);
  if (totalItems === 0) {
    alert("Your cart is empty — add a product first.");
    return;
  }
  alert(`Checkout complete! ${totalItems} item(s) — total ${cartTotalEl.textContent}. (Demo only)`);
  state.cart = {};
  renderCart();
  closeCart();
});

// ---------- Search ----------
let debounceTimer;
searchInput.addEventListener("input", (e) => {
  clearTimeout(debounceTimer);
  const value = e.target.value;
  debounceTimer = setTimeout(() => {
    state.searchTerm = value;
    renderProducts();
  }, 150);
});

// ---------- Init ----------
renderCategoryChips();
renderProducts();
renderCart();
