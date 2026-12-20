const WHATSAPP_NUMBER = "60123456789";
const DELIVERY_FEE = 5.0;
const CART_KEY = "junior_shop_cart_v1";
const CUSTOMER_KEY = "junior_shop_customer_v1";

const PRODUCTS = [
  { id: 1, name: "Product 1 Name", price: 25.0, desc: "Short description, size, or colors.", image: "images/product-1.webp" },
  { id: 2, name: "Product 2 Name", price: 39.0, desc: "Short description, material, or stock.", image: "images/product-2.webp" },
  { id: 3, name: "Product 3 Name", price: 45.0, desc: "Short description and key features.", image: "images/product-3.webp" },
  { id: 4, name: "Product 4 Name", price: 18.0, desc: "Ready stock — campus pickup available.", image: "images/product-4.webp" }
];

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  if (!badge) return;
  badge.textContent = getCart().reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) cart.push({ ...product, qty: 1 });
  }
  saveCart(cart);
}

function updateQty(productId, delta) {
  let cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  saveCart(cart);
}

function getTotals(cart = getCart()) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = cart.length > 0 ? DELIVERY_FEE : 0;
  return { subtotal, delivery, total: subtotal + delivery };
}

function getCustomer() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOMER_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCustomer(customer) {
  localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
}

document.addEventListener("DOMContentLoaded", updateCartBadge);