// Cart logic — uses localStorage for persistence across pages.
const CART_KEY = 'cocopeat_cart_v1';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, qty = 1, option = null) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId && item.option === option);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty, option });
  }
  saveCart(cart);
  toast('Added to cart');
}

function removeFromCart(productId, option = null) {
  const cart = getCart().filter(item => !(item.id === productId && item.option === option));
  saveCart(cart);
}

function updateQty(productId, qty, option = null) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId && i.option === option);
  if (item) {
    item.qty = Math.max(1, qty);
    saveCart(cart);
  }
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
}

function cartTotals() {
  const cart = getCart();
  let subtotal = 0, count = 0;
  cart.forEach(item => {
    const p = getProduct(item.id);
    if (p) {
      subtotal += p.price * item.qty;
      count += item.qty;
    }
  });
  const shipping = subtotal === 0 ? 0 : (subtotal >= 999 ? 0 : 49);
  const tax = Math.round(subtotal * 0.05);
  return { subtotal, shipping, tax, total: subtotal + shipping + tax, count };
}

function updateCartCount() {
  const { count } = cartTotals();
  document.querySelectorAll('[data-cart-count]').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? '' : 'none';
  });
}

function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.innerHTML = '<span>✓</span> ' + msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2200);
}

document.addEventListener('DOMContentLoaded', updateCartCount);
