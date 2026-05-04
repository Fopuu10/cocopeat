// Page-specific initialisers — auto-detect which page is loaded and run.

function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  });
  kids.flat().forEach(k => e.append(k?.nodeType ? k : document.createTextNode(k ?? '')));
  return e;
}

function productCard(p) {
  const card = document.createElement('a');
  card.href = `product.html?id=${p.id}`;
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-img">
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      <img src="${p.img}" alt="${p.name}" loading="lazy">
    </div>
    <div class="product-body">
      <div class="product-cat">${p.category}</div>
      <div class="product-title">${p.name}</div>
      <div class="product-desc">${p.short}</div>
      <div class="product-foot">
        <div class="product-price">
          ${p.oldPrice ? `<span class="old">${inr(p.oldPrice)}</span>` : ''}
          ${inr(p.price)}
        </div>
        <button class="btn-add" data-add="${p.id}">+ Add</button>
      </div>
    </div>
  `;
  card.querySelector('[data-add]').addEventListener('click', e => {
    e.preventDefault();
    addToCart(p.id, 1);
  });
  return card;
}

// ---------- Home ----------
function initHome() {
  const featured = document.querySelector('[data-featured]');
  if (!featured) return;
  PRODUCTS.slice(0, 4).forEach(p => featured.append(productCard(p)));
}

// ---------- Products listing ----------
function initProducts() {
  const grid = document.querySelector('[data-products]');
  if (!grid) return;
  const filterBar = document.querySelector('[data-filters]');
  let active = 'All';

  function render() {
    grid.innerHTML = '';
    const items = active === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === active);
    if (items.length === 0) {
      grid.innerHTML = '<p style="text-align:center;color:var(--text-soft);grid-column:1/-1;padding:40px">No products in this category yet.</p>';
      return;
    }
    items.forEach(p => grid.append(productCard(p)));
  }

  if (filterBar) {
    CATEGORIES.forEach(cat => {
      const btn = el('button', { class: 'filter-btn' + (cat === active ? ' active' : '') }, cat);
      btn.addEventListener('click', () => {
        active = cat;
        filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.textContent === cat));
        render();
      });
      filterBar.append(btn);
    });
  }
  render();
}

// ---------- Product detail ----------
function initDetail() {
  const root = document.querySelector('[data-detail]');
  if (!root) return;
  const id = new URLSearchParams(location.search).get('id');
  const p = getProduct(id);
  if (!p) {
    root.innerHTML = '<div class="empty-state"><div class="emoji">🌱</div><h3>Product not found</h3><p>Hmm, we couldn\'t find that one.</p><a href="products.html" class="btn btn-green">Browse all products</a></div>';
    return;
  }

  document.title = `${p.name} — Cocopeat Co.`;
  let qty = 1;
  let selectedOption = p.options[0];

  root.innerHTML = `
    <div class="breadcrumb"><a href="index.html">Home</a> / <a href="products.html">Products</a> / ${p.name}</div>
    <div class="product-detail">
      <div class="detail-gallery">
        <div class="detail-main-img"><img src="${p.img}" alt="${p.name}" id="mainImg"></div>
        <div class="detail-thumbs">
          ${[p.img, p.img + '&sat=-30', p.img + '&hue=20', p.img + '&blur=2'].map((src, i) => `
            <div class="detail-thumb ${i === 0 ? 'active' : ''}" data-thumb="${src}"><img src="${src}" alt=""></div>
          `).join('')}
        </div>
      </div>
      <div class="detail-info">
        <div class="product-cat" style="margin-bottom:8px">${p.category}</div>
        <h1>${p.name}</h1>
        <div class="detail-rating"><span class="stars">★★★★★</span> 4.8 · 142 reviews</div>
        <div class="detail-price">
          ${p.oldPrice ? `<span class="old">${inr(p.oldPrice)}</span>` : ''}
          ${inr(p.price)}
        </div>
        ${p.oldPrice ? `<div class="save-tag">You save ${inr(p.oldPrice - p.price)} (${Math.round((1 - p.price / p.oldPrice) * 100)}% off)</div>` : ''}
        <p class="detail-desc">${p.short}</p>

        <div class="detail-options">
          <h4>Pack size</h4>
          <div class="option-row" id="optRow">
            ${p.options.map((o, i) => `<button class="option-pill ${i === 0 ? 'active' : ''}" data-opt="${o}">${o}</button>`).join('')}
          </div>
        </div>

        <div class="qty-row">
          <h4 style="font-size:13px;text-transform:uppercase;letter-spacing:1px;color:var(--text-soft);margin-right:8px">Qty</h4>
          <div class="qty-control">
            <button id="qtyDown">−</button>
            <input type="number" id="qtyInput" value="1" min="1">
            <button id="qtyUp">+</button>
          </div>
        </div>

        <div class="detail-actions">
          <button class="btn btn-green btn-lg" id="addBtn">Add to cart</button>
          <button class="btn btn-outline btn-lg" id="buyBtn" style="color:var(--green-deep);border-color:var(--green-deep)">Buy now</button>
        </div>

        <div class="detail-meta">
          <div class="meta-item"><strong>🚚 Free shipping</strong><span>On orders ₹999+</span></div>
          <div class="meta-item"><strong>↩️ 7-day returns</strong><span>No questions asked</span></div>
          <div class="meta-item"><strong>🌱 Organic</strong><span>100% natural</span></div>
          <div class="meta-item"><strong>🔬 Lab tested</strong><span>Quality assured</span></div>
        </div>
      </div>
    </div>

    <div class="detail-tabs">
      <div class="tab-buttons">
        <button class="tab-btn active" data-tab="desc">Description</button>
        <button class="tab-btn" data-tab="specs">Specifications</button>
        <button class="tab-btn" data-tab="ship">Shipping & returns</button>
      </div>
      <div class="tab-content active" data-content="desc">
        <p>${p.desc}</p>
        <h4 style="margin-top:16px;color:var(--green-deep)">Key features</h4>
        <ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
      </div>
      <div class="tab-content" data-content="specs">
        <ul>${Object.entries(p.specs).map(([k, v]) => `<li><strong style="text-transform:capitalize;color:var(--green-deep)">${k}:</strong> ${v}</li>`).join('')}</ul>
      </div>
      <div class="tab-content" data-content="ship">
        <p><strong>Shipping:</strong> Free standard delivery on orders ₹999 and above. Standard orders ship within 1-2 business days. Delivery typically takes 3-7 business days depending on location.</p>
        <p style="margin-top:10px"><strong>Returns:</strong> 7-day no-questions-asked returns. Simply contact us and we'll arrange a pickup. Refunds processed within 3-5 business days.</p>
      </div>
    </div>
  `;

  // Thumbs
  root.querySelectorAll('[data-thumb]').forEach(t => {
    t.addEventListener('click', () => {
      root.querySelectorAll('.detail-thumb').forEach(x => x.classList.remove('active'));
      t.classList.add('active');
      document.getElementById('mainImg').src = t.dataset.thumb;
    });
  });

  // Options
  root.querySelectorAll('[data-opt]').forEach(b => {
    b.addEventListener('click', () => {
      root.querySelectorAll('.option-pill').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      selectedOption = b.dataset.opt;
    });
  });

  // Qty
  const qtyInput = document.getElementById('qtyInput');
  document.getElementById('qtyDown').addEventListener('click', () => { qty = Math.max(1, qty - 1); qtyInput.value = qty; });
  document.getElementById('qtyUp').addEventListener('click', () => { qty++; qtyInput.value = qty; });
  qtyInput.addEventListener('change', () => { qty = Math.max(1, parseInt(qtyInput.value) || 1); qtyInput.value = qty; });

  // Add / Buy
  document.getElementById('addBtn').addEventListener('click', () => addToCart(p.id, qty, selectedOption));
  document.getElementById('buyBtn').addEventListener('click', () => {
    addToCart(p.id, qty, selectedOption);
    setTimeout(() => location.href = 'checkout.html', 400);
  });

  // Tabs
  root.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      root.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      root.querySelector(`[data-content="${btn.dataset.tab}"]`).classList.add('active');
    });
  });
}

// ---------- Cart page ----------
function initCart() {
  const root = document.querySelector('[data-cart-page]');
  if (!root) return;

  function render() {
    const cart = getCart();
    if (cart.length === 0) {
      root.innerHTML = `
        <div class="empty-state">
          <div class="emoji">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet.</p>
          <a href="products.html" class="btn btn-green">Start shopping</a>
        </div>
      `;
      return;
    }

    const t = cartTotals();
    root.innerHTML = `
      <div class="cart-grid">
        <div class="cart-items"></div>
        <div class="summary">
          <h3>Order summary</h3>
          <div class="summary-row"><span>Subtotal</span><span>${inr(t.subtotal)}</span></div>
          <div class="summary-row"><span>Shipping</span><span>${t.shipping === 0 ? 'FREE' : inr(t.shipping)}</span></div>
          <div class="summary-row"><span>GST (5%)</span><span>${inr(t.tax)}</span></div>
          <div class="summary-row total"><span>Total</span><span>${inr(t.total)}</span></div>
          <a href="checkout.html" class="btn btn-green btn-block btn-lg" style="margin-top:18px">Proceed to checkout →</a>
          <a href="products.html" style="display:block;text-align:center;margin-top:14px;color:var(--text-soft);font-size:14px">Continue shopping</a>
          ${t.subtotal < 999 ? `<p style="margin-top:18px;font-size:13px;color:var(--earth-dark);text-align:center">Add ${inr(999 - t.subtotal)} more for free shipping 🚚</p>` : ''}
        </div>
      </div>
    `;

    const list = root.querySelector('.cart-items');
    cart.forEach(item => {
      const p = getProduct(item.id);
      if (!p) return;
      const div = el('div', { class: 'cart-item' });
      div.innerHTML = `
        <div class="cart-item-img"><img src="${p.img}" alt="${p.name}"></div>
        <div>
          <div class="cart-item-title">${p.name}</div>
          <div class="cart-item-meta">${item.option || p.options[0]} · ${inr(p.price)} each</div>
          <div class="cart-item-actions">
            <div class="qty-control">
              <button data-q="-">−</button>
              <input type="number" value="${item.qty}" min="1">
              <button data-q="+">+</button>
            </div>
            <button class="remove-btn">Remove</button>
          </div>
        </div>
        <div class="cart-item-price">${inr(p.price * item.qty)}</div>
      `;
      div.querySelector('[data-q="-"]').addEventListener('click', () => { updateQty(item.id, item.qty - 1, item.option); render(); });
      div.querySelector('[data-q="+"]').addEventListener('click', () => { updateQty(item.id, item.qty + 1, item.option); render(); });
      div.querySelector('input').addEventListener('change', e => { updateQty(item.id, parseInt(e.target.value) || 1, item.option); render(); });
      div.querySelector('.remove-btn').addEventListener('click', () => { removeFromCart(item.id, item.option); render(); });
      list.append(div);
    });
  }
  render();
}

// ---------- Checkout ----------
function initCheckout() {
  const root = document.querySelector('[data-checkout]');
  if (!root) return;
  const cart = getCart();
  if (cart.length === 0) {
    location.href = 'cart.html';
    return;
  }
  const t = cartTotals();

  // Render summary
  const summary = root.querySelector('[data-summary]');
  if (summary) {
    summary.innerHTML = `
      <h3>Your order</h3>
      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px">
        ${cart.map(item => {
          const p = getProduct(item.id);
          return `
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:50px;height:50px;border-radius:8px;overflow:hidden;flex-shrink:0">
                <img src="${p.img}" alt="" style="width:100%;height:100%;object-fit:cover">
              </div>
              <div style="flex:1;font-size:14px">
                <div style="font-weight:600;color:var(--green-deep)">${p.name}</div>
                <div style="color:var(--text-soft);font-size:12px">Qty ${item.qty} · ${item.option || ''}</div>
              </div>
              <div style="font-weight:700">${inr(p.price * item.qty)}</div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="summary-row"><span>Subtotal</span><span>${inr(t.subtotal)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${t.shipping === 0 ? 'FREE' : inr(t.shipping)}</span></div>
      <div class="summary-row"><span>GST (5%)</span><span>${inr(t.tax)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${inr(t.total)}</span></div>
    `;
  }

  // Payment option toggle
  root.querySelectorAll('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      root.querySelectorAll('.payment-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      opt.querySelector('input').checked = true;
    });
  });
  // Default-select first
  root.querySelector('.payment-option')?.classList.add('active');
  root.querySelector('.payment-option input')?.click();

  // Submit
  const form = root.querySelector('form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const orderId = 'CP' + Date.now().toString(36).toUpperCase();
    const orderData = {
      id: orderId,
      cart: cart,
      totals: t,
      customer: {
        name: form.querySelector('[name=name]').value,
        email: form.querySelector('[name=email]').value,
        phone: form.querySelector('[name=phone]').value,
        address: form.querySelector('[name=address]').value,
        city: form.querySelector('[name=city]').value,
        pincode: form.querySelector('[name=pincode]').value,
      },
      payment: form.querySelector('input[name=payment]:checked')?.value || 'cod',
      placedAt: new Date().toISOString(),
    };
    sessionStorage.setItem('cocopeat_last_order', JSON.stringify(orderData));
    clearCart();
    location.href = 'confirmation.html';
  });
}

// ---------- Confirmation ----------
function initConfirmation() {
  const root = document.querySelector('[data-confirm]');
  if (!root) return;
  const data = JSON.parse(sessionStorage.getItem('cocopeat_last_order') || 'null');
  if (!data) {
    root.innerHTML = `
      <div class="empty-state">
        <div class="emoji">🤔</div>
        <h3>No recent order found</h3>
        <p>Looks like you got here without placing an order.</p>
        <a href="products.html" class="btn btn-green">Browse products</a>
      </div>
    `;
    return;
  }
  const paymentLabel = { cod: 'Cash on Delivery', upi: 'UPI', card: 'Card' }[data.payment] || data.payment;
  root.innerHTML = `
    <div class="confirm-card">
      <div class="confirm-icon">✓</div>
      <h1>Thanks for your order, ${data.customer.name.split(' ')[0]}!</h1>
      <p>We've received your order and will start preparing it shortly. A confirmation has been sent to <strong>${data.customer.email}</strong>.</p>
      <div class="order-id">Order #${data.id}</div>
      <div style="text-align:left;background:var(--green-pale);padding:20px;border-radius:12px;margin-bottom:24px">
        <div style="font-weight:700;color:var(--green-deep);margin-bottom:10px">Delivery to</div>
        <div style="color:var(--text-soft);font-size:14px;line-height:1.7">
          ${data.customer.name}<br>
          ${data.customer.address}<br>
          ${data.customer.city} - ${data.customer.pincode}<br>
          ${data.customer.phone}
        </div>
        <hr style="margin:14px 0;border:none;border-top:1px solid rgba(0,0,0,0.08)">
        <div style="display:flex;justify-content:space-between;font-size:14px"><span>Payment</span><strong>${paymentLabel}</strong></div>
        <div style="display:flex;justify-content:space-between;font-size:14px;margin-top:4px"><span>Total</span><strong>${inr(data.totals.total)}</strong></div>
      </div>
      <a href="products.html" class="btn btn-green">Continue shopping</a>
      <a href="index.html" style="display:block;margin-top:14px;color:var(--text-soft);font-size:14px">Back to home</a>
    </div>
  `;
}

// ---------- Mobile nav ----------
function initNav() {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }
}

// ---------- Boot ----------
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHome();
  initProducts();
  initDetail();
  initCart();
  initCheckout();
  initConfirmation();
});
