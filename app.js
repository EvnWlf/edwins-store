const PRODUCTS = [
  {
    id: 'antivirus-pro',
    title: 'Suite Antivirus Pro (1 Año)',
    category: 'ciberseguridad',
    categoryLabel: 'Ciberseguridad',
    price: 29.99,
    delivery: 'Entrega digital inmediata',
    shortDesc: 'Protección en tiempo real contra ransomware, virus y enlaces maliciosos para hasta 3 dispositivos.',
    fullDesc: 'Incluye licencia digital original por 12 meses para Windows, macOS o Android. Escudo web, protección bancaria y actualizaciones automáticas sin ralentizar tu equipo.',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`
  },
  {
    id: 'vpn-privada',
    title: 'VPN Privada Ultra-Rápida',
    category: 'ciberseguridad',
    categoryLabel: 'Ciberseguridad',
    price: 39.99,
    delivery: 'Entrega digital inmediata',
    shortDesc: 'Navega con cifrado de grado bancario en redes Wi-Fi públicas desde celular o computadora.',
    fullDesc: 'Suscripción anual con política estricta de cero registros, servidores de alta velocidad y soporte simultáneo para 5 dispositivos (PC, Mac, iOS y Android).',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`
  },
  {
    id: 'office-pro',
    title: 'Licencia Office Suite Profesional',
    category: 'software',
    categoryLabel: 'Software',
    price: 34.99,
    delivery: 'Entrega digital inmediata',
    shortDesc: 'Activación digital permanente para documentos, hojas de cálculo y presentaciones.',
    fullDesc: 'Clave de producto verificada con guía paso a paso de descarga e instalación oficial. Ideal para estudiantes, oficina y trabajo remoto.',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`
  },
  {
    id: 'cloud-backup',
    title: 'Respaldo en la Nube 1 TB',
    category: 'software',
    categoryLabel: 'Software',
    price: 45.00,
    delivery: 'Activación en 10 min',
    shortDesc: 'Copia de seguridad automática y cifrada para fotos, documentos y proyectos importantes.',
    fullDesc: 'Plan anual de 1 TB con sincronización automática desde PC y smartphone, historial de versiones y recuperación ante fallos del disco duro.',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`
  },
  {
    id: 'mantenimiento-pc',
    title: 'Mantenimiento Preventivo PC / Laptop',
    category: 'reparacion',
    categoryLabel: 'Reparación',
    price: 35.00,
    delivery: 'Servicio garantizado',
    shortDesc: 'Limpieza interna profunda, cambio de pasta térmica y reducción de temperatura.',
    fullDesc: 'Evita sobrecalentamientos y apagados repentinos. Incluye limpieza de ventiladores, disipadores, puertos y revisión de estado de disco y memoria.',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
  },
  {
    id: 'formateo-optimizacion',
    title: 'Formateo, Respaldo y Optimización',
    category: 'reparacion',
    categoryLabel: 'Reparación',
    price: 40.00,
    delivery: 'Entrega el mismo día',
    shortDesc: 'Instalación limpia del sistema operativo, drivers actualizados y respaldo seguro de datos.',
    fullDesc: 'Dejamos tu computadora como nueva: respaldo previo de archivos, instalación limpia, controladores oficiales y programas esenciales configurados.',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`
  },
  {
    id: 'auditoria-seguridad',
    title: 'Auditoría de Seguridad Personal',
    category: 'ciberseguridad',
    categoryLabel: 'Ciberseguridad',
    price: 49.00,
    delivery: 'Sesión 1 a 1',
    shortDesc: 'Revisión completa de contraseñas, verificación en dos pasos y seguridad de tu red Wi-Fi.',
    fullDesc: 'Evaluamos posibles filtraciones de tus correos, configuramos gestores de contraseñas, 2FA y blindamos tu router doméstico contra intrusos.',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`
  },
  {
    id: 'soporte-remoto',
    title: 'Soporte Técnico Remoto Express',
    category: 'soporte',
    categoryLabel: 'Soporte',
    price: 19.99,
    delivery: 'Atención en minutos',
    shortDesc: 'Resolvemos errores de sistema, lentitud, impresoras o configuración de software a distancia.',
    fullDesc: 'Sesión remota segura de hasta 45 minutos para diagnosticar y solucionar fallos en Windows, macOS o configuración de aplicaciones móviles.',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
  }
];

const PROMO_CODES = {
  EDWIN10: 0.10
};

const state = {
  category: 'all',
  search: '',
  sort: 'featured',
  cart: loadCart(),
  promoCode: null
};

function loadCart() {
  try {
    const raw = localStorage.getItem('edwins_store_cart');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('edwins_store_cart', JSON.stringify(state.cart));
  } catch {
    // Ignore storage errors
  }
}

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

// DOM Elements
const productGrid = document.getElementById('productGrid');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const filterPills = document.querySelectorAll('.filter-pill');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const quickFilterRepair = document.getElementById('quickFilterRepair');

const cartTrigger = document.getElementById('cartTrigger');
const cartBadge = document.getElementById('cartBadge');
const cartDrawer = document.getElementById('cartDrawer');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartFooter = document.getElementById('cartFooter');
const cartSubtotal = document.getElementById('cartSubtotal');
const discountRow = document.getElementById('discountRow');
const discountCodeLabel = document.getElementById('discountCodeLabel');
const cartDiscount = document.getElementById('cartDiscount');
const cartTotal = document.getElementById('cartTotal');
const promoForm = document.getElementById('promoForm');
const promoInput = document.getElementById('promoInput');
const promoFeedback = document.getElementById('promoFeedback');
const proceedCheckoutBtn = document.getElementById('proceedCheckoutBtn');

const backdrop = document.getElementById('backdrop');
const detailModal = document.getElementById('detailModal');
const detailContent = document.getElementById('detailContent');
const closeDetailBtn = document.getElementById('closeDetailBtn');

const checkoutModal = document.getElementById('checkoutModal');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const checkoutFormView = document.getElementById('checkoutFormView');
const checkoutSuccessView = document.getElementById('checkoutSuccessView');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutTotalAmount = document.getElementById('checkoutTotalAmount');
const checkoutError = document.getElementById('checkoutError');
const cardFields = document.getElementById('cardFields');
const receiptBox = document.getElementById('receiptBox');
const finishOrderBtn = document.getElementById('finishOrderBtn');
const toast = document.getElementById('toast');

document.getElementById('yearNow').textContent = new Date().getFullYear();

// Render Products
function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchCategory = state.category === 'all' || p.category === state.category;
    const matchSearch =
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.shortDesc.toLowerCase().includes(query) ||
      p.categoryLabel.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderProducts() {
  const items = getFilteredProducts();
  if (items.length === 0) {
    productGrid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  productGrid.innerHTML = items
    .map(
      (product) => `
      <article class="product-card" data-id="${product.id}">
        <div class="product-top">
          <div class="product-icon-wrap" aria-hidden="true">${product.icon}</div>
          <span class="product-category">${product.categoryLabel}</span>
        </div>
        <h3 class="product-title">${product.title}</h3>
        <p class="product-desc">${product.shortDesc}</p>
        <div class="product-meta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
          <span>${product.delivery}</span>
        </div>
        <div class="product-footer">
          <span class="product-price">${formatMoney(product.price)}</span>
          <div class="product-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-action="details" data-id="${product.id}">Detalles</button>
            <button type="button" class="btn btn-primary btn-sm" data-action="add" data-id="${product.id}">Agregar</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

// Cart Calculations
function getCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return product ? sum + product.price * item.qty : sum;
  }, 0);
  const discountRate = state.promoCode ? PROMO_CODES[state.promoCode] || 0 : 0;
  const discount = subtotal * discountRate;
  const total = Math.max(0, subtotal - discount);
  return { subtotal, discount, total };
}

function renderCart() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartBadge.textContent = totalItems;

  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <p>Tu carrito está vacío.</p>
        <p style="margin-top: 0.4rem; font-size: 0.88rem;">Agrega productos o servicios del catálogo para comenzar.</p>
      </div>
    `;
    cartFooter.classList.add('hidden');
    return;
  }

  cartFooter.classList.remove('hidden');
  cartItemsContainer.innerHTML = state.cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return '';
      return `
        <div class="cart-item">
          <div>
            <div class="cart-item-title">${product.title}</div>
            <div class="cart-item-price">${formatMoney(product.price)} c/u</div>
          </div>
          <div class="cart-item-controls">
            <button type="button" class="qty-btn" data-cart-action="dec" data-id="${product.id}" aria-label="Disminuir cantidad">-</button>
            <span class="qty-val">${item.qty}</span>
            <button type="button" class="qty-btn" data-cart-action="inc" data-id="${product.id}" aria-label="Aumentar cantidad">+</button>
            <button type="button" class="remove-btn" data-cart-action="remove" data-id="${product.id}" aria-label="Eliminar producto">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  const { subtotal, discount, total } = getCartTotals();
  cartSubtotal.textContent = formatMoney(subtotal);
  if (discount > 0 && state.promoCode) {
    discountRow.classList.remove('hidden');
    discountCodeLabel.textContent = state.promoCode;
    cartDiscount.textContent = `-${formatMoney(discount)}`;
  } else {
    discountRow.classList.add('hidden');
  }
  cartTotal.textContent = formatMoney(total);
  checkoutTotalAmount.textContent = formatMoney(total);
}

function addToCart(productId) {
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  renderCart();

  cartBadge.classList.remove('bump');
  void cartBadge.offsetWidth;
  cartBadge.classList.add('bump');

  const product = PRODUCTS.find((p) => p.id === productId);
  if (product) {
    showToast(`"${product.title}" agregado al carrito`);
  }
}

function updateCartQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveCart();
  renderCart();
}

// Toast
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

// Drawer & Modals
function openCart() {
  closeAllModals(false);
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  backdrop.classList.remove('hidden');
}

function closeAllModals(hideBackdrop = true) {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  detailModal.classList.add('hidden');
  checkoutModal.classList.add('hidden');
  if (hideBackdrop) {
    backdrop.classList.add('hidden');
  }
}

function openProductDetail(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  detailContent.innerHTML = `
    <div class="product-top" style="margin-bottom: 0.75rem;">
      <div class="product-icon-wrap" aria-hidden="true">${product.icon}</div>
      <span class="product-category">${product.categoryLabel}</span>
    </div>
    <h2 id="detailTitle" style="margin-bottom: 0.5rem;">${product.title}</h2>
    <p class="product-meta" style="margin-bottom: 0.85rem;">${product.delivery}</p>
    <p style="color: var(--ink-muted); margin-bottom: 1.25rem; font-size: 0.95rem;">${product.fullDesc}</p>
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-top: 1rem; border-top: 1px solid var(--border);">
      <strong style="font-size: 1.4rem; font-family: 'Plus Jakarta Sans', sans-serif;">${formatMoney(product.price)}</strong>
      <button type="button" class="btn btn-primary" id="modalAddBtn">Agregar al carrito</button>
    </div>
  `;

  document.getElementById('modalAddBtn').addEventListener('click', () => {
    addToCart(product.id);
    closeAllModals();
  });

  detailModal.classList.remove('hidden');
  backdrop.classList.remove('hidden');
}

function openCheckout() {
  if (state.cart.length === 0) return;
  closeAllModals(false);
  checkoutFormView.classList.remove('hidden');
  checkoutSuccessView.classList.add('hidden');
  checkoutError.classList.add('hidden');
  const { total } = getCartTotals();
  checkoutTotalAmount.textContent = formatMoney(total);
  checkoutModal.classList.remove('hidden');
  backdrop.classList.remove('hidden');
}

// Event Listeners
searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderProducts();
});

sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderProducts();
});

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    filterPills.forEach((p) => {
      p.classList.remove('active');
      p.setAttribute('aria-selected', 'false');
    });
    pill.classList.add('active');
    pill.setAttribute('aria-selected', 'true');
    state.category = pill.dataset.category;
    renderProducts();
  });
});

resetFiltersBtn.addEventListener('click', () => {
  state.category = 'all';
  state.search = '';
  state.sort = 'featured';
  searchInput.value = '';
  sortSelect.value = 'featured';
  filterPills.forEach((p) => {
    const isAll = p.dataset.category === 'all';
    p.classList.toggle('active', isAll);
    p.setAttribute('aria-selected', isAll ? 'true' : 'false');
  });
  renderProducts();
});

quickFilterRepair.addEventListener('click', () => {
  const repairPill = document.querySelector('.filter-pill[data-category="reparacion"]');
  if (repairPill) repairPill.click();
  document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
});

productGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const { action, id } = btn.dataset;
  if (action === 'add') {
    addToCart(id);
  } else if (action === 'details') {
    openProductDetail(id);
  }
});

cartItemsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-cart-action]');
  if (!btn) return;
  const { cartAction, id } = btn.dataset;
  if (cartAction === 'inc') updateCartQty(id, 1);
  if (cartAction === 'dec') updateCartQty(id, -1);
  if (cartAction === 'remove') removeFromCart(id);
});

promoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const code = promoInput.value.trim().toUpperCase();
  if (!code) return;
  if (PROMO_CODES[code]) {
    state.promoCode = code;
    promoFeedback.textContent = `Código ${code} aplicado (${PROMO_CODES[code] * 100}% de descuento).`;
    promoFeedback.classList.remove('error');
    renderCart();
  } else {
    promoFeedback.textContent = 'Código no válido. Prueba con EDWIN10.';
    promoFeedback.classList.add('error');
  }
});

cartTrigger.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', () => closeAllModals());
closeDetailBtn.addEventListener('click', () => closeAllModals());
closeCheckoutBtn.addEventListener('click', () => closeAllModals());
backdrop.addEventListener('click', () => closeAllModals());
proceedCheckoutBtn.addEventListener('click', openCheckout);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllModals();
});

// Payment method toggle
checkoutForm.addEventListener('change', (e) => {
  if (e.target.name === 'paymentMethod') {
    cardFields.classList.toggle('hidden', e.target.value !== 'tarjeta');
  }
});

// Format simulated card input
const cardNumberInput = document.getElementById('cardNumber');
cardNumberInput.addEventListener('input', (e) => {
  const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
  e.target.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
});

const cardExpiryInput = document.getElementById('cardExpiry');
cardExpiryInput.addEventListener('input', (e) => {
  const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
  e.target.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
});

// Checkout Submit
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('customerName').value.trim();
  const email = document.getElementById('customerEmail').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const method = checkoutForm.querySelector('input[name="paymentMethod"]:checked').value;

  if (!name || !email || !email.includes('@') || !phone) {
    checkoutError.textContent = 'Por favor completa tu nombre, correo válido y teléfono.';
    checkoutError.classList.remove('hidden');
    return;
  }

  if (method === 'tarjeta') {
    const digits = cardNumberInput.value.replace(/\D/g, '');
    const expiry = cardExpiryInput.value.trim();
    const cvc = document.getElementById('cardCvc').value.trim();
    if (digits.length < 12 || expiry.length < 4 || cvc.length < 3) {
      checkoutError.textContent = 'Ingresa datos de tarjeta de prueba válidos (ej. 4242 4242 4242 4242, 12/28, 123).';
      checkoutError.classList.remove('hidden');
      return;
    }
  }

  checkoutError.classList.add('hidden');
  const { total } = getCartTotals();
  const orderId = `EDW-${Math.floor(100000 + Math.random() * 900000)}`;
  const itemsList = state.cart
    .map((item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      return p ? `${item.qty}x ${p.title}` : '';
    })
    .filter(Boolean)
    .join(', ');

  receiptBox.innerHTML = `
    <div><strong>Orden:</strong> #${orderId}</div>
    <div><strong>Cliente:</strong> ${name}</div>
    <div><strong>Correo:</strong> ${email}</div>
    <div><strong>Método:</strong> ${method.toUpperCase()} (Simulado)</div>
    <div><strong>Detalle:</strong> ${itemsList}</div>
    <div><strong>Total pagado:</strong> ${formatMoney(total)}</div>
  `;

  state.cart = [];
  state.promoCode = null;
  promoInput.value = '';
  promoFeedback.textContent = '';
  saveCart();
  renderCart();

  checkoutFormView.classList.add('hidden');
  checkoutSuccessView.classList.remove('hidden');
});

finishOrderBtn.addEventListener('click', () => {
  checkoutForm.reset();
  cardFields.classList.remove('hidden');
  closeAllModals();
});

// Header Scroll & Reveal Animations
const siteHeader = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 12);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Init
renderProducts();
renderCart();
