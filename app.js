// ===== INIT Lucide =====
window.addEventListener("DOMContentLoaded", () => {
  if (window.lucide && lucide.createIcons) lucide.createIcons();
});

// ===== Mobile Menu =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// ===== Cart Functionality (from your base, adapted) =====
let cart = [];
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalElem = document.getElementById("cart-total");
const cartPopup = document.getElementById("cart-popup");
const whatsappCheckoutBtn = document.getElementById("whatsapp-checkout");

// Local Storage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function loadCart() {
  const saved = localStorage.getItem("cart");
  if (saved) {
    cart = JSON.parse(saved);
    updateCart();
  }
}

// Add to Cart
document.querySelectorAll(".add-to-cart").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.getAttribute("data-name");
    const price = parseFloat(btn.getAttribute("data-price"));
    const image = btn.getAttribute("data-image") || "images/placeholder.jpg";

    const found = cart.find((i) => i.name === name);
    if (found) found.quantity += 1;
    else cart.push({ name, price, quantity: 1, image });

    updateCart();
    saveCart();
    showCartPopup();
    flyToCart(btn.closest(".product-card")?.querySelector("img"));
  });
});

// Update Cart UI
function updateCart() {
  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty</p>";
    cartTotalElem.textContent = "0";
    localStorage.setItem("cart", JSON.stringify([]));
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item, idx) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-img" />
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p>$${(item.price * item.quantity).toFixed(2)}</p>
        <div class="cart-controls">
          <button class="qty-btn" onclick="changeQuantity(${idx}, -1)">−</button>
          <span class="qty">${item.quantity}</span>
          <button class="qty-btn" onclick="changeQuantity(${idx}, 1)">+</button>
        </div>
        <button class="remove-btn" onclick="removeItem(${idx})">Remove</button>
      </div>
    </div>
  `
    )
    .join("");

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  cartTotalElem.textContent = total.toFixed(2);
  saveCart();
}

// Quantity + Remove (exposed globally for inline handlers)
window.changeQuantity = function (i, d) {
  cart[i].quantity += d;
  if (cart[i].quantity <= 0) cart.splice(i, 1);
  updateCart();
};
window.removeItem = function (i) {
  cart.splice(i, 1);
  updateCart();
};

// Popup
function showCartPopup() {
  cartPopup.style.opacity = "1";
  cartPopup.style.transform = "translate(-50%, -50%) scale(1)";
  cartPopup.style.pointerEvents = "auto";

  setTimeout(() => {
    cartPopup.style.opacity = "0";
    cartPopup.style.transform = "translate(-50%, -50%) scale(0.95)";
    cartPopup.style.pointerEvents = "none";
  }, 1200);
}

// WhatsApp Checkout
whatsappCheckoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  let msg = "Hello! I want to purchase the following items:%0A";
  cart.forEach((it) => {
    msg += `- ${it.name} x ${it.quantity} = $${(it.price * it.quantity).toFixed(
      2
    )}%0A`;
  });
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  msg += `%0ATotal: $${total.toFixed(2)}`;
  const url = `https://wa.me/233548829295?text=${msg}`;
  window.open(url, "_blank");
});

// Checkout Sidebar
const cartIcon = document.getElementById("cart-icon");
const checkoutSidebar = document.getElementById("checkout-sidebar");
const closeCheckout = document.getElementById("close-checkout");

cartIcon.addEventListener("click", () =>
  checkoutSidebar.classList.add("active")
);
closeCheckout.addEventListener("click", () =>
  checkoutSidebar.classList.remove("active")
);

// Load
window.addEventListener("DOMContentLoaded", loadCart);
