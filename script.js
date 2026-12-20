/**
 * NOVA TECH — Multi-View Dark Luxury Electronics Studio (Pure Vanilla JS)
 * Founded and curated by Mubeen.
 * 100% static GitHub Pages compatible — all asset paths are relative (./public/assets/...).
 */

'use strict';

/* ==========================================================================
   1. CONSTANTS & STORAGE KEYS
   ========================================================================== */
const FREE_DELIVERY_THRESHOLD = 50000;
const STANDARD_DELIVERY_FEE = 1500;
const STORAGE_KEYS = {
  cart: 'novatech_cart_v2',
  wishlist: 'novatech_wishlist_v2',
  orders: 'novatech_orders_v2',
  compare: 'novatech_compare_v2',
  reviews: 'novatech_customer_reviews_v1',
};

const VIEW_TITLES = {
  storefront: 'Storefront',
  catalog: 'Signature Catalog',
  lab: '3D Interior Lab',
  compare: 'Compare Studio',
  team: 'About Mubeen',
  orders: 'Saved & Orders',
  about: 'About & Care',
};

const IMAGES = {
  smartphone: './public/assets/products/smartphone.jpg',
  laptop: './public/assets/products/laptop.jpg',
  headphones: './public/assets/products/headphones.jpg',
  smartwatch: './public/assets/products/smartwatch.jpg',
  accessories: './public/assets/products/accessories.jpg',
};

/* ==========================================================================
   2. FOUNDER PROFILE
   ========================================================================== */

/* ==========================================================================
   3. PRODUCT & 3D INTERNAL LAYER DATA (12 Flagship Models in PKR)
   ========================================================================== */
const CATEGORIES = [
  { name: 'Smartphones', image: IMAGES.smartphone, description: 'Titanium optics' },
  { name: 'Laptops', image: IMAGES.laptop, description: 'Reference ultrabooks' },
  { name: 'Headphones', image: IMAGES.headphones, description: 'Studio acoustics' },
  { name: 'Smartwatches', image: IMAGES.smartwatch, description: 'Sapphire horology' },
  { name: 'Accessories', image: IMAGES.accessories, description: 'Power & audio' },
];

const INTERIOR_BLUEPRINTS = {
  Smartphones: {
    shape: 'shape-phone',
    layers: [
      { key: 'chassis', name: 'Titanium Unibody', desc: 'CNC-milled Grade 5 titanium frame with brushed champagne chamfer.', cls: 'layer-chassis', tag: 'CHASSIS' },
      { key: 'battery', name: 'Silicon-Carbon Cell', desc: 'High-density 5,400 mAh dual-cell battery with thermal graphite tape.', cls: 'layer-battery', tag: 'BATTERY', extra: 'battery' },
      { key: 'pcb', name: 'Neural Logic Board', desc: 'Stacked gold-trace PCB housing the flagship 3nm processor & ISP die.', cls: 'layer-pcb', tag: 'LOGIC PCB', extra: 'chip', chipLabel: 'NOVA S1' },
      { key: 'thermal', name: 'Vapor Chamber', desc: 'Micro-etched copper thermal plate for sustained zero-throttle cooling.', cls: 'layer-thermal', tag: 'COOLING' },
      { key: 'glass', name: 'Sapphire LTPO Glass', desc: '120Hz OLED emitter matrix bonded beneath anti-reflective ceramic glass.', cls: 'layer-glass', tag: 'DISPLAY' },
    ],
  },
  Laptops: {
    shape: 'shape-laptop',
    layers: [
      { key: 'chassis', name: 'Billet Aluminum Base', desc: 'Anodized obsidian unibody shell engineered for torsional rigidity.', cls: 'layer-chassis', tag: 'UNIBODY' },
      { key: 'battery', name: '99Wh Reserve Pack', desc: 'Six-cell balanced lithium-polymer battery delivering 18-hour autonomy.', cls: 'layer-battery', tag: '99WH PACK', extra: 'battery' },
      { key: 'pcb', name: 'Unified Compute Board', desc: 'Gold-shielded motherboard with unified memory & PCIe Gen 4 storage.', cls: 'layer-pcb', tag: 'MAINBOARD', extra: 'chip', chipLabel: 'M-PRO X' },
      { key: 'thermal', name: 'Dual Vapor Array', desc: 'Silent copper heat pipes pulling warmth away from keyboard deck.', cls: 'layer-thermal', tag: 'THERMAL' },
      { key: 'glass', name: 'Reference OLED Panel', desc: 'Factory-calibrated 3.2K glass display rated Delta E < 0.8.', cls: 'layer-glass', tag: 'OLED GLASS' },
    ],
  },
  Headphones: {
    shape: 'shape-headphones',
    layers: [
      { key: 'chassis', name: 'Anodized Ear Cup', desc: 'Damped acoustic aluminum shell eliminating standing resonance.', cls: 'layer-chassis', tag: 'SHELL' },
      { key: 'battery', name: '48h Audio Cell', desc: 'Low-ripple lithium battery isolated to prevent floor noise.', cls: 'layer-battery', tag: 'POWER', extra: 'battery' },
      { key: 'pcb', name: 'Lossless DAC Board', desc: '32-bit adaptive ANC DSP & balanced Bluetooth 5.4 amplifier.', cls: 'layer-pcb', tag: 'DSP / DAC', extra: 'chip', chipLabel: 'DSP 32' },
      { key: 'thermal', name: 'Acoustic Mesh Ring', desc: 'Precision-tuned rear airflow port with dual copper voice coils.', cls: 'layer-thermal', tag: 'DRIVER' },
      { key: 'glass', name: 'Beryllium Diaphragm', desc: '45mm ultra-stiff dome driver for effortless transient clarity.', cls: 'layer-glass', tag: 'MEMBRANE' },
    ],
  },
  Smartwatches: {
    shape: 'shape-smartwatch',
    layers: [
      { key: 'chassis', name: 'Titanium Case Back', desc: '100m water-resistant sapphire sensor window with ECG electrodes.', cls: 'layer-chassis', tag: 'CASEBACK' },
      { key: 'battery', name: '5-Day Power Core', desc: 'Curved titanium-framed cell optimized for dual-frequency GPS.', cls: 'layer-battery', tag: 'BATTERY', extra: 'battery' },
      { key: 'pcb', name: 'Chronos SiP Engine', desc: 'Ultra-compact system-in-package driving health & barometer sensors.', cls: 'layer-pcb', tag: 'SIP BOARD', extra: 'chip', chipLabel: 'NT-W4' },
      { key: 'thermal', name: 'Haptic Crown Coil', desc: 'Linear resonant actuator paired with magnetic induction ring.', cls: 'layer-thermal', tag: 'ACTUATOR' },
      { key: 'glass', name: 'Flat Sapphire Crystal', desc: 'Scratch-proof crystal protecting the 2,000-nit LTPO dial.', cls: 'layer-glass', tag: 'SAPPHIRE' },
    ],
  },
  Accessories: {
    shape: 'shape-accessories',
    layers: [
      { key: 'chassis', name: 'Matte Alloy Shell', desc: 'Flame-retardant soft-touch obsidian housing with gold hinge.', cls: 'layer-chassis', tag: 'ENCLOSURE' },
      { key: 'battery', name: 'Qi2 Induction Coil', desc: 'Copper spiral wireless energy receiver and capacitor bank.', cls: 'layer-battery', tag: 'COIL', extra: 'battery' },
      { key: 'pcb', name: 'GaN Power Controller', desc: 'High-efficiency Gallium Nitride IC managing thermal output.', cls: 'layer-pcb', tag: 'GAN PCB', extra: 'chip', chipLabel: 'GAN 100' },
      { key: 'thermal', name: 'Graphite Heat Sink', desc: 'Potted thermal compound ensuring cool rapid power transfer.', cls: 'layer-thermal', tag: 'SHIELD' },
      { key: 'glass', name: 'Acoustic / Port Seal', desc: 'IP55 gasket-sealed top diffuser and gold-plated contacts.', cls: 'layer-glass', tag: 'SEAL' },
    ],
  },
};

const PRODUCTS = [
  {
    id: 1, name: 'Aura X1 Pro Titanium', category: 'Smartphones', price: 279900, originalPrice: 319900,
    rating: 4.9, reviews: 184, tagline: 'Grade 5 titanium frame, 1-inch pro camera sensor, 120Hz OLED.',
    description: 'Engineered with a brushed titanium chassis and chamfered champagne edges, the Aura X1 Pro delivers flagship low-light photography, all-day silicon-carbon battery stamina, and silent vapor cooling.',
    image: IMAGES.smartphone, imageStyle: 'object-position: 50% 48%;', tintClass: 'tint-obsidian',
    finishes: ['Obsidian Titanium', 'Brushed Champagne', 'Graphite Matte'],
    specs: [
      { label: 'Display', value: '6.7" LTPO OLED, 120Hz' }, { label: 'Storage', value: '512GB UFS 4.0' },
      { label: 'Camera', value: '50MP Triple Sapphire' }, { label: 'Battery', value: '5,400 mAh · 80W' },
    ], featuredRank: 1,
  },
  {
    id: 2, name: 'Aura S1 Compact', category: 'Smartphones', price: 189900, originalPrice: 214900,
    rating: 4.8, reviews: 96, tagline: 'Pocket-proportioned flagship with matte glass back and 65W charging.',
    description: 'All the acoustic clarity and camera precision of the Aura lineage in a balanced 6.2-inch silhouette crafted for single-handed comfort.',
    image: IMAGES.smartphone, imageStyle: 'object-position: 64% 38%; transform: scale(1.16);', tintClass: 'tint-graphite',
    finishes: ['Graphite Matte', 'Obsidian Titanium'],
    specs: [
      { label: 'Display', value: '6.2" AMOLED, 120Hz' }, { label: 'Storage', value: '256GB UFS 4.0' },
      { label: 'Camera', value: '50MP Main + Telephoto' }, { label: 'Weight', value: '176g Anodized Alloy' },
    ], featuredRank: 5,
  },
  {
    id: 3, name: 'Aura X1 Fold Reserve', category: 'Smartphones', price: 419900, originalPrice: 469900,
    rating: 4.9, reviews: 52, tagline: 'Zero-gap titanium hinge unfolding into a 7.8-inch studio canvas.',
    description: 'Precision-machined gears allow 400,000 smooth folds inside an ultra-slim body finished with champagne accent detailing.',
    image: IMAGES.smartphone, imageStyle: 'object-position: 36% 62%; transform: scale(1.22);', tintClass: 'tint-bronze',
    finishes: ['Bronze Obsidian', 'Champagne Gold'],
    specs: [
      { label: 'Display', value: '7.8" Foldable OLED' }, { label: 'Memory', value: '16GB · 1TB Storage' },
      { label: 'Hinge', value: 'Liquid Titanium Alloy' }, { label: 'Rating', value: 'IPX8 Water Resistant' },
    ], featuredRank: 7,
  },
  {
    id: 4, name: 'Slate 15 Pro OLED', category: 'Laptops', price: 384900, originalPrice: 439900,
    rating: 4.9, reviews: 141, tagline: 'Anodized space-black workstation with 18-hour silent battery life.',
    description: 'Milled from a single billet of aerospace aluminum, the Slate 15 Pro pairs a factory-calibrated 3.2K OLED panel with whisper-quiet sustained performance.',
    image: IMAGES.laptop, imageStyle: 'object-position: 50% 50%;', tintClass: 'tint-obsidian',
    finishes: ['Space Obsidian', 'Champagne Edge'],
    specs: [
      { label: 'Display', value: '15.3" 3.2K OLED, 120Hz' }, { label: 'Memory', value: '32GB Unified RAM' },
      { label: 'Storage', value: '1TB PCIe Gen 4 SSD' }, { label: 'Battery', value: 'Up to 18 Hours' },
    ], featuredRank: 2,
  },
  {
    id: 5, name: 'Slate 13 Air', category: 'Laptops', price: 264900, originalPrice: 299900,
    rating: 4.8, reviews: 118, tagline: 'Featherweight 1.12kg ultrabook sculpted for quiet travel.',
    description: 'Fanless efficiency, tactile backlit scissor keys, and an anti-reflective sapphire-coated display keep creative work calm anywhere.',
    image: IMAGES.laptop, imageStyle: 'object-position: 60% 42%; transform: scale(1.16);', tintClass: 'tint-graphite',
    finishes: ['Graphite Black', 'Warm Champagne'],
    specs: [
      { label: 'Display', value: '13.4" 2.8K Matte IPS' }, { label: 'Weight', value: '1.12 kg' },
      { label: 'Storage', value: '512GB NVMe SSD' }, { label: 'Wireless', value: 'Wi-Fi 7 · Thunderbolt 4' },
    ], featuredRank: 6,
  },
  {
    id: 6, name: 'Slate Studio 16 Max', category: 'Laptops', price: 489900, originalPrice: 549900,
    rating: 5.0, reviews: 64, tagline: 'Color-accurate reference laptop with 6-speaker spatial chamber.',
    description: 'Built for film grading, architectural rendering, and mastering suites with Delta E < 0.8 color accuracy and vapor chamber cooling.',
    image: IMAGES.laptop, imageStyle: 'object-position: 38% 58%; transform: scale(1.18);', tintClass: 'tint-bronze',
    finishes: ['Obsidian Gold', 'Raw Graphite'],
    specs: [
      { label: 'Display', value: '16.0" Mini-LED Reference' }, { label: 'Memory', value: '64GB Unified RAM' },
      { label: 'Storage', value: '2TB NVMe SSD' }, { label: 'Audio', value: '6-Driver Studio Array' },
    ], featuredRank: 8,
  },
  {
    id: 7, name: 'Sonata ANC Studio', category: 'Headphones', price: 89900, originalPrice: 113900,
    rating: 4.9, reviews: 217, tagline: 'Lambskin memory cushions, champagne hinges, lossless USB-C audio.',
    description: 'Custom 45mm beryllium-coated drivers deliver uncolored studio staging while adaptive noise cancellation silences cabin hum.',
    image: IMAGES.headphones, imageStyle: 'object-position: 50% 50%;', tintClass: 'tint-obsidian',
    finishes: ['Obsidian & Champagne', 'Graphite Slate'],
    specs: [
      { label: 'Drivers', value: '45mm Beryllium Dynamic' }, { label: 'Battery', value: '48 Hours (ANC On)' },
      { label: 'Codecs', value: 'LDAC · aptX Lossless' }, { label: 'Materials', value: 'Lambskin & Aluminum' },
    ], featuredRank: 3,
  },
  {
    id: 8, name: 'Sonata Reference Lite', category: 'Headphones', price: 58900, originalPrice: 69900,
    rating: 4.7, reviews: 132, tagline: 'All-day commuter over-ears with crisp voice isolation and fast charge.',
    description: 'Lightweight machined yokes distribute clamping force evenly for six-hour focus sessions with multipoint laptop/phone switching.',
    image: IMAGES.headphones, imageStyle: 'object-position: 62% 45%; transform: scale(1.18);', tintClass: 'tint-sapphire',
    finishes: ['Midnight Obsidian', 'Brushed Bronze'],
    specs: [
      { label: 'Drivers', value: '40mm Titanium Dome' }, { label: 'Battery', value: '55 Hours Wireless' },
      { label: 'Mics', value: '6-Mic Beamforming' }, { label: 'Weight', value: '248g' },
    ], featuredRank: 9,
  },
  {
    id: 9, name: 'Chronos Ultra Titanium', category: 'Smartwatches', price: 114900, originalPrice: 134900,
    rating: 4.9, reviews: 163, tagline: 'Flat sapphire crystal, champagne crown, 5-day expedition battery.',
    description: 'Inspired by mechanical dive watches yet driven by dual-frequency GPS, ECG sensors, and 100m water resistance.',
    image: IMAGES.smartwatch, imageStyle: 'object-position: 50% 48%;', tintClass: 'tint-obsidian',
    finishes: ['Dark Titanium', 'Champagne Crown'],
    specs: [
      { label: 'Case', value: '46mm Grade 5 Titanium' }, { label: 'Crystal', value: 'Flat Sapphire Glass' },
      { label: 'Water', value: '10 ATM / 100m' }, { label: 'Battery', value: 'Up to 5 Days' },
    ], featuredRank: 4,
  },
  {
    id: 10, name: 'Chronos Classic 42', category: 'Smartwatches', price: 78900, originalPrice: 92900,
    rating: 4.8, reviews: 89, tagline: 'Refined 42mm dress silhouette with always-on warm minimalist dial.',
    description: 'Tailored for formal cuffs and daily wellness alike, blending subtle champagne indices with contactless convenience.',
    image: IMAGES.smartwatch, imageStyle: 'object-position: 50% 40%; transform: scale(1.22);', tintClass: 'tint-champagne',
    finishes: ['Champagne Gold', 'Obsidian Matte'],
    specs: [
      { label: 'Case', value: '42mm Brushed DLC' }, { label: 'Display', value: 'LTPO AMOLED Always-On' },
      { label: 'Sensors', value: 'ECG, SpO2, Sleep' }, { label: 'Strap', value: '20mm Quick-Release' },
    ], featuredRank: 10,
  },
  {
    id: 11, name: 'Nocturne Buds Gold', category: 'Accessories', price: 38900, originalPrice: 46900,
    rating: 4.8, reviews: 204, tagline: 'True wireless earbuds housed in a brushed champagne-hinge case.',
    description: 'Pocket-sized acoustic clarity featuring dual hybrid drivers, wind-resistant call mics, and Qi2 wireless charging.',
    image: IMAGES.accessories, imageStyle: 'object-position: 28% 28%; transform: scale(1.48);', tintClass: 'tint-obsidian',
    finishes: ['Obsidian Gold', 'Matte Graphite'],
    specs: [
      { label: 'Playtime', value: '36 Hours with Case' }, { label: 'ANC', value: 'Adaptive up to 46dB' },
      { label: 'Protection', value: 'IP55 Rated' }, { label: 'Charging', value: 'USB-C & Qi2' },
    ], featuredRank: 11,
  },
  {
    id: 12, name: 'Volt 100W GaN Kit', category: 'Accessories', price: 16900, originalPrice: 21900,
    rating: 4.9, reviews: 158, tagline: 'Compact 100W GaN adapter paired with braided champagne USB-C lead.',
    description: 'Power your Slate laptop and Aura phone simultaneously from a single matte obsidian cube with intelligent thermal protection.',
    image: IMAGES.accessories, imageStyle: 'object-position: 54% 72%; transform: scale(1.45);', tintClass: 'tint-champagne',
    finishes: ['Champagne Braided', 'Obsidian Matte'],
    specs: [
      { label: 'Output', value: '100W PD 3.1 GaN' }, { label: 'Cable', value: '2.0m Braided USB-C' },
      { label: 'Safety', value: 'Active Thermal Guard' }, { label: 'Fit', value: 'Laptops & Phones' },
    ], featuredRank: 12,
  },
];

/* ==========================================================================
   4. STATE
   ========================================================================== */
const state = {
  view: 'storefront',
  layout: 'grid',
  search: '',
  category: 'All',
  minPrice: '',
  maxPrice: 550000,
  minRating: 0,
  discountOnly: false,
  sort: 'featured',
  cart: loadStorage(STORAGE_KEYS.cart, []),
  wishlist: loadStorage(STORAGE_KEYS.wishlist, []),
  orders: loadStorage(STORAGE_KEYS.orders, []),
  compare: loadStorage(STORAGE_KEYS.compare, [1, 4, 7]),
  reviews: loadStorage(STORAGE_KEYS.reviews, []),
  activeModalProductId: null,
  activeModalTab: 'overview',
  activeFinish: '',
  labProductId: 1,
  labExploded: true,
  labOrbit: false,
  labActiveLayer: null,
  labRotX: 58,
  labRotZ: -30,
  selectedMemberId: 'mubeen',
  ordersTab: 'saved',
};

let filterTimer = null;

/* ==========================================================================
   5. HELPERS
   ========================================================================== */
const $ = (id) => document.getElementById(id);
function formatPKR(n) { return 'Rs. ' + Number(n).toLocaleString('en-PK'); }
function getDiscount(price, orig) { return orig > price ? Math.round(((orig - price) / orig) * 100) : 0; }
function findProduct(id) { return PRODUCTS.find((p) => p.id === Number(id)); }
function esc(text) { const d = document.createElement('div'); d.textContent = String(text); return d.innerHTML; }
function loadStorage(k, fallback) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fallback; } catch { return fallback; } }
function saveStorage(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }


function renderReviews() {
  const productSelect = $('review-product');
  if (!productSelect) return;
  const selectedProduct = productSelect.value || 'store';
  productSelect.innerHTML = '<option value="store">Overall NOVA TECH experience</option>' +
    PRODUCTS.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join('');
  productSelect.value = selectedProduct === 'store' || findProduct(selectedProduct) ? selectedProduct : 'store';

  const reviews = Array.isArray(state.reviews) ? [...state.reviews] : [];
  const count = reviews.length;
  const average = count ? reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / count : 0;
  $('reviews-average').textContent = count ? average.toFixed(1) : '—';
  $('reviews-average-stars').textContent = count ? '★'.repeat(Math.round(average)) + '☆'.repeat(5 - Math.round(average)) : '☆☆☆☆☆';
  $('reviews-average-stars').setAttribute('aria-label', count ? `Average rating ${average.toFixed(1)} out of 5` : 'No ratings yet');
  $('reviews-count').textContent = count === 1 ? '1 review' : `${count} reviews`;

  const sort = $('reviews-sort').value;
  reviews.sort((a, b) => sort === 'highest' ? b.rating - a.rating || b.createdAt - a.createdAt
    : sort === 'lowest' ? a.rating - b.rating || b.createdAt - a.createdAt
    : b.createdAt - a.createdAt);
  $('reviews-list').innerHTML = reviews.length ? reviews.map((r) => {
    const product = r.productId === 'store' ? 'Overall NOVA TECH experience' : (findProduct(r.productId)?.name || 'NOVA TECH product');
    const date = new Date(r.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    return `<article class="review-card">
      <div class="review-card-top"><strong>${esc(r.name)}</strong><time datetime="${new Date(r.createdAt).toISOString()}">${date}</time></div>
      <div class="review-card-stars" aria-label="${Number(r.rating)} out of 5 stars">${'★'.repeat(Number(r.rating))}${'☆'.repeat(5 - Number(r.rating))}</div>
      <p class="review-product-label">${esc(product)}</p>
      <p class="review-card-message">${esc(r.message)}</p>
    </article>`;
  }).join('') : '<p class="reviews-empty">No customer reviews yet. Be the first to share your experience.</p>';
}

function getCartTotals() {
  const subtotal = state.cart.reduce((s, e) => { const p = findProduct(e.productId); return p ? s + p.price * e.quantity : s; }, 0);
  const itemCount = state.cart.reduce((s, e) => s + e.quantity, 0);
  const bundles = [
    [1, 9, 11],
    [4, 7, 12],
    [2, 10, 8],
  ];
  const activeBundle = bundles.find((ids) => ids.every((id) => state.cart.some((entry) => entry.productId === id && entry.quantity > 0)));
  const bundleSubtotal = activeBundle
    ? activeBundle.reduce((sum, id) => {
        const entry = state.cart.find((item) => item.productId === id);
        const product = findProduct(id);
        return sum + (entry && product ? product.price * Math.min(entry.quantity, 1) : 0);
      }, 0)
    : 0;
  const discount = Math.round(bundleSubtotal * 0.10);
  const shipping = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping, itemCount };
}

function showToast(title, msg = '') {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<strong>${esc(title)}</strong>${msg ? ' · ' + esc(msg) : ''}`;
  $('toast-container').appendChild(t);
  window.setTimeout(() => {
    t.style.opacity = '0'; t.style.transform = 'translateY(8px)'; t.style.transition = 'opacity 180ms ease, transform 180ms ease';
    window.setTimeout(() => t.remove(), 200);
  }, 2600);
}

/* ==========================================================================
   6. VIEW ROUTER & SIDEBAR
   ========================================================================== */
function switchView(viewName, updateHash = true) {
  if (!VIEW_TITLES[viewName]) viewName = 'storefront';
  state.view = viewName;

  document.querySelectorAll('.app-view').forEach((sec) => {
    const active = sec.getAttribute('data-view') === viewName;
    sec.hidden = !active;
    sec.classList.toggle('active', active);
  });

  document.querySelectorAll('.sidebar-link').forEach((btn) => {
    const isActive = btn.getAttribute('data-view-link') === viewName;
    btn.classList.toggle('active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  $('topbar-view-title').textContent = VIEW_TITLES[viewName];
  closeMobileSidebar();

  if (updateHash && window.location.hash !== `#${viewName}`) {
    history.replaceState(null, '', `#${viewName}`);
  }

  if (viewName === 'lab') renderLab();
  if (viewName === 'compare') renderCompare();
  if (viewName === 'team') renderTeamView();
  if (viewName === 'orders') renderOrdersView();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}

function closeMobileSidebar() {
  $('studio-sidebar').classList.remove('is-open');
  $('open-sidebar-btn').setAttribute('aria-expanded', 'false');
}

/* ==========================================================================
   7. CARD BUILDER & 3D TILT INTERACTION
   ========================================================================== */
function buildProductCardHTML(product) {
  const discount = getDiscount(product.price, product.originalPrice);
  const isSaved = state.wishlist.includes(product.id);
  const isCompared = state.compare.includes(product.id);

  return `
    <article class="product-card tilt-card">
      <div class="product-media" data-open-product="${product.id}" role="button" tabindex="0" aria-label="View ${esc(product.name)}">
        ${discount > 0 ? `<span class="product-discount-tag tabular">-${discount}%</span>` : ''}
        <button type="button" class="product-wishlist-btn ${isSaved ? 'saved' : ''}" data-toggle-wishlist="${product.id}" aria-label="${isSaved ? 'Remove from wishlist' : 'Add to wishlist'}">
          <svg viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        <button type="button" class="product-3d-trigger" data-open-3d="${product.id}">3D Interior</button>
        <img src="${product.image}" alt="${esc(product.name)}" class="product-img ${product.tintClass}" style="${product.imageStyle}" loading="lazy" decoding="async" />
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span>${esc(product.category)}</span>
          <span class="product-rating tabular">
            <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
            ${product.rating.toFixed(1)} (${product.reviews})
          </span>
        </div>
        <h3 class="product-title" data-open-product="${product.id}">${esc(product.name)}</h3>
        <p class="product-tagline">${esc(product.tagline)}</p>
        <div class="product-price-row">
          <span class="price-current tabular">${formatPKR(product.price)}</span>
          ${product.originalPrice > product.price ? `<span class="price-original tabular">${formatPKR(product.originalPrice)}</span>` : ''}
        </div>
        <div class="product-actions">
          <button type="button" class="btn btn-primary btn-sm" data-quick-add="${product.id}">Add to Bag</button>
          <button type="button" class="compare-toggle-btn ${isCompared ? 'active' : ''}" data-toggle-compare="${product.id}">${isCompared ? 'Compared' : 'Compare'}</button>
        </div>
      </div>
    </article>
  `;
}

function attachCardTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.tilt-card').forEach((card) => {
    if (card.dataset.tiltReady === '1') return;
    card.dataset.tiltReady = '1';
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${(px * 6).toFixed(2)}deg) rotateX(${(-py * 5).toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

/* ==========================================================================
   8. RENDER STOREFRONT & CATALOG
   ========================================================================== */
function renderCategories() {
  $('categories-grid').innerHTML = CATEGORIES.map((c) => {
    const count = PRODUCTS.filter((p) => p.category === c.name).length;
    return `
      <button type="button" class="category-card" data-category-jump="${esc(c.name)}">
        <div class="category-media"><img src="${c.image}" alt="${esc(c.name)}" class="category-img" loading="lazy" decoding="async" /></div>
        <div class="category-body">
          <h3 class="category-name">${esc(c.name)}</h3>
          <p class="category-count tabular">${count} models · ${esc(c.description)}</p>
        </div>
      </button>
    `;
  }).join('');
}

function renderFeatured() {
  const trio = [1, 4, 7].map(findProduct).filter(Boolean);
  $('featured-products-grid').innerHTML = trio.map(buildProductCardHTML).join('');
  attachCardTilt();
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  const min = state.minPrice !== '' ? Number(state.minPrice) : 0;
  const max = Number(state.maxPrice) || 9999999;

  return PRODUCTS.filter((p) => {
    const okCat = state.category === 'All' || p.category === state.category;
    const okQ = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q);
    const okPrice = p.price >= min && p.price <= max;
    const okRating = p.rating >= state.minRating;
    const okDisc = !state.discountOnly || p.originalPrice > p.price;
    return okCat && okQ && okPrice && okRating && okDisc;
  }).sort((a, b) => {
    if (state.sort === 'price-asc') return a.price - b.price;
    if (state.sort === 'price-desc') return b.price - a.price;
    if (state.sort === 'name-asc') return a.name.localeCompare(b.name);
    return a.featuredRank - b.featuredRank;
  });
}

function renderCatalog(briefLoad = false) {
  const grid = $('products-grid');
  grid.classList.toggle('is-list', state.layout === 'list');

  if (briefLoad) {
    $('loading-grid').innerHTML = Array.from({ length: 3 }).map(() => `
      <div class="skeleton-card"><div class="skeleton-media"></div><div class="skeleton-body"><div class="skeleton-line short"></div><div class="skeleton-line"></div></div></div>
    `).join('');
    grid.hidden = true; $('products-empty').hidden = true; $('loading-grid').hidden = false;
    window.clearTimeout(filterTimer);
    filterTimer = window.setTimeout(() => { $('loading-grid').hidden = true; paintCatalog(); }, 130);
    return;
  }
  paintCatalog();
}

function paintCatalog() {
  const list = getFilteredProducts();
  $('results-summary').textContent = `Showing ${list.length} ${list.length === 1 ? 'device' : 'devices'}`;
  if (list.length === 0) {
    $('products-grid').innerHTML = ''; $('products-grid').hidden = true; $('products-empty').hidden = false;
    return;
  }
  $('products-empty').hidden = true; $('products-grid').hidden = false;
  $('products-grid').innerHTML = list.map(buildProductCardHTML).join('');
  attachCardTilt();
}

/* ==========================================================================
   9. INTERACTIVE 3D EXPLODED INTERIOR VISUALIZER
   ========================================================================== */
function build3DAssemblyHTML(product, activeLayerKey = null) {
  const bp = INTERIOR_BLUEPRINTS[product.category] || INTERIOR_BLUEPRINTS.Smartphones;
  return bp.layers.map((layer, idx) => {
    const isFocus = activeLayerKey === layer.key;
    let innerExtra = '';
    if (layer.extra === 'chip') innerExtra = `<div class="pcb-chip">${esc(layer.chipLabel)}</div>`;
    if (layer.extra === 'battery') innerExtra = `<div class="battery-core">NOVA CELL</div>`;
    return `
      <div class="hw-layer ${layer.cls} ${isFocus ? 'is-highlighted' : ''}" style="--layer-index:${idx};" data-layer-key="${layer.key}">
        <span class="hw-layer-tag">${esc(layer.tag)}</span>
        ${innerExtra}
        <span class="hw-layer-tag" style="align-self:flex-end; opacity:0.85;">0${idx + 1}</span>
      </div>
    `;
  }).join('');
}

function bind3DDrag(viewportEl, assemblyEl, getState, setAngles) {
  let dragging = false, startX = 0, startY = 0;

  viewportEl.onpointerdown = (e) => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    viewportEl.setPointerCapture(e.pointerId);
    assemblyEl.classList.remove('is-orbiting');
  };

  viewportEl.onpointermove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    startX = e.clientX;
    startY = e.clientY;
    const cur = getState();
    const nx = Math.max(18, Math.min(82, cur.x - dy * 0.35));
    const nz = cur.z + dx * 0.55;
    setAngles(nx, nz);
    assemblyEl.style.transform = `rotateX(${nx}deg) rotateZ(${nz}deg)`;
  };

  viewportEl.onpointerup = () => { dragging = false; };
  viewportEl.onpointercancel = () => { dragging = false; };
}

function renderLab() {
  const product = findProduct(state.labProductId) || PRODUCTS[0];
  const bp = INTERIOR_BLUEPRINTS[product.category] || INTERIOR_BLUEPRINTS.Smartphones;

  $('lab-selector').innerHTML = PRODUCTS.map((p) => `
    <button type="button" class="lab-device-btn ${p.id === product.id ? 'active' : ''}" data-lab-pick="${p.id}">
      ${esc(p.name)}
    </button>
  `).join('');

  $('lab-product-name').textContent = product.name;
  $('lab-product-cat').textContent = `${product.category} · Drag to orbit interior layers`;
  $('lab-product-price').textContent = formatPKR(product.price);

  const assembly = $('lab-assembly');
  assembly.className = `scene-3d-assembly ${bp.shape} ${state.labExploded ? 'is-exploded' : ''} ${state.labOrbit ? 'is-orbiting' : ''} ${state.labActiveLayer ? 'has-focus' : ''}`;
  assembly.innerHTML = build3DAssemblyHTML(product, state.labActiveLayer);
  if (!state.labOrbit) {
    assembly.style.transform = `rotateX(${state.labRotX}deg) rotateZ(${state.labRotZ}deg)`;
  }

  $('lab-explode-btn').classList.toggle('active', state.labExploded);
  $('lab-assemble-btn').classList.toggle('active', !state.labExploded);
  $('lab-orbit-btn').classList.toggle('active', state.labOrbit);

  $('lab-layers-list').innerHTML = bp.layers.map((layer, idx) => `
    <button type="button" class="layer-btn ${state.labActiveLayer === layer.key ? 'active' : ''}" data-focus-layer="${layer.key}">
      <strong>0${idx + 1}. ${esc(layer.name)}</strong>
      <span>${esc(layer.desc)}</span>
    </button>
  `).join('');

  bind3DDrag($('lab-viewport'), assembly, () => ({ x: state.labRotX, z: state.labRotZ }), (nx, nz) => {
    state.labOrbit = false;
    state.labRotX = nx;
    state.labRotZ = nz;
    $('lab-orbit-btn').classList.remove('active');
  });
}

/* ==========================================================================
   10. COMPARE STUDIO
   ========================================================================== */
function toggleCompare(productId) {
  const id = Number(productId);
  if (state.compare.includes(id)) {
    state.compare = state.compare.filter((x) => x !== id);
    showToast('Removed from Compare');
  } else if (state.compare.length >= 3) {
    showToast('Compare limit reached', 'Remove one device to compare another');
    return;
  } else {
    state.compare.push(id);
    showToast('Added to Compare', findProduct(id)?.name || '');
  }
  saveStorage(STORAGE_KEYS.compare, state.compare);
  updateCounts();
  renderCatalog(false);
  renderFeatured();
  if (state.view === 'compare') renderCompare();
}

function renderCompare() {
  const items = [...new Set(state.compare)].map(findProduct).filter(Boolean).slice(0, 3);
  state.compare = items.map((p) => p.id);
  saveStorage(STORAGE_KEYS.compare, state.compare);

  if (items.length === 0) {
    $('compare-container').innerHTML = `
      <div class="empty-state">
        <h3>No devices selected for comparison</h3>
        <p>Add up to 3 models from the catalog or load our flagship trio below.</p>
        <button type="button" class="btn btn-primary btn-sm" id="load-default-compare">Load Flagship Trio</button>
      </div>`;
    const btn = $('load-default-compare');
    if (btn) btn.addEventListener('click', () => {
      state.compare = [1, 4, 7]; saveStorage(STORAGE_KEYS.compare, state.compare); updateCounts(); renderCompare();
    });
    return;
  }

  const optionsHTML = (selectedId) => PRODUCTS
    .filter((p) => p.id === selectedId || !items.some((chosen) => chosen.id === p.id))
    .map((p) => `<option value="${p.id}" ${p.id === selectedId ? 'selected' : ''}>${esc(p.name)}</option>`).join('');

  const specRows = [0, 1, 2, 3].map((i) => `
    <tr>
      <th class="compare-label-col">Spec ${i + 1}</th>
      ${items.map((p) => `<td><span class="compare-spec-label">${esc(p.specs[i].label)}</span><strong>${esc(p.specs[i].value)}</strong></td>`).join('')}
    </tr>
  `).join('');

  $('compare-container').innerHTML = `
    <div class="compare-scroll" tabindex="0" aria-label="Side-by-side device comparison; scroll horizontally if needed">
      <table class="compare-table">
        <thead>
          <tr>
            <th class="compare-label-col">Device</th>
            ${items.map((p, idx) => `
              <th class="compare-device-head">
                <label class="sr-only" for="compare-select-${idx}">Comparison device ${idx + 1}</label>
                <select id="compare-select-${idx}" class="input-control select-control compare-select" data-compare-slot="${idx}">
                  ${optionsHTML(p.id)}
                </select>
                <div class="compare-image-frame">
                  <img src="${p.image}" alt="${esc(p.name)}" class="compare-prod-img ${p.tintClass}" loading="lazy" decoding="async" />
                </div>
                <strong class="compare-device-name">${esc(p.name)}</strong>
                <div class="compare-device-actions">
                  <button type="button" class="btn-link" data-open-3d="${p.id}">3D View</button>
                  <button type="button" class="drawer-remove-btn" data-toggle-compare="${p.id}">Remove</button>
                </div>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th class="compare-label-col">Price (PKR)</th>
            ${items.map((p) => `<td><span class="price-current tabular">${formatPKR(p.price)}</span><div class="price-original tabular">${formatPKR(p.originalPrice)}</div></td>`).join('')}
          </tr>
          <tr>
            <th class="compare-label-col">Category &amp; Rating</th>
            ${items.map((p) => `<td>${esc(p.category)} · <span class="tabular">${p.rating.toFixed(1)} (${p.reviews})</span></td>`).join('')}
          </tr>
          ${specRows}
          <tr>
            <th class="compare-label-col">Action</th>
            ${items.map((p) => `<td><button type="button" class="btn btn-primary btn-sm btn-full" data-quick-add="${p.id}">Add to Bag</button></td>`).join('')}
          </tr>
        </tbody>
      </table>
    </div>
  `;

  $('compare-container').querySelectorAll('[data-compare-slot]').forEach((sel) => {
    sel.addEventListener('change', () => {
      const slot = Number(sel.getAttribute('data-compare-slot'));
      const nextId = Number(sel.value);
      if (state.compare.some((id, index) => index !== slot && id === nextId)) {
        renderCompare();
        showToast('Device already selected', 'Choose a different model for this comparison slot.');
        return;
      }
      state.compare[slot] = nextId;
      saveStorage(STORAGE_KEYS.compare, state.compare);
      updateCounts();
      renderCompare();
    });
  });
}

/* ==========================================================================
   11. FOUNDER VIEW (PROFILE IS PRESENTED IN THE ABOUT SECTION)
   ========================================================================== */
function renderTeamView() {
  // Founder portrait and introduction are displayed only in the About section.
}

/* ==========================================================================
   12. SAVED WISHLIST & ORDER HISTORY VIEW
   ========================================================================== */
function renderOrdersView() {
  const isSaved = state.ordersTab === 'saved';
  $('tab-saved-btn').classList.toggle('active', isSaved);
  $('tab-history-btn').classList.toggle('active', !isSaved);
  $('saved-panel').hidden = !isSaved;
  $('history-panel').hidden = isSaved;

  if (state.wishlist.length === 0) {
    $('saved-panel').innerHTML = `<div class="empty-state"><h3>No saved items yet</h3><p>Save any device with the heart icon while browsing the catalog.</p><button type="button" class="btn btn-primary btn-sm" data-view-link="catalog">Browse Catalog</button></div>`;
  } else {
    $('saved-panel').innerHTML = `<div class="products-grid">${state.wishlist.map(findProduct).filter(Boolean).map(buildProductCardHTML).join('')}</div>`;
    attachCardTilt();
  }

  if (state.orders.length === 0) {
    $('history-panel').innerHTML = `<div class="empty-state"><h3>No orders placed yet</h3><p>Complete a demonstration checkout from your shopping bag to save a receipt here.</p></div>`;
  } else {
    $('history-panel').innerHTML = state.orders.map((ord) => `
      <article class="order-card">
        <div class="order-card-head">
          <strong>${esc(ord.id)}</strong>
          <span>${esc(ord.date)} · ${esc(ord.city)} · ${esc(ord.paymentMethod)}</span>
        </div>
        <div class="summary-line"><span>Items</span><span>${esc(ord.summary)}</span></div>
        <div class="summary-line summary-total"><span>Total Paid (Demo)</span><span class="tabular">${formatPKR(ord.total)}</span></div>
      </article>
    `).join('');
  }
}

/* ==========================================================================
   13. CART, WISHLIST, PDP MODAL & CHECKOUT
   ========================================================================== */
function updateCounts() {
  const { itemCount } = getCartTotals();
  $('cart-count').textContent = String(itemCount);
  $('wishlist-count').textContent = String(state.wishlist.length);
  $('topbar-compare-count').textContent = String(state.compare.length);
  $('sidebar-compare-count').textContent = String(state.compare.length);
  $('sidebar-orders-count').textContent = String(state.orders.length);
}

function addToCart(productId, qty = 1, finish = null) {
  const product = findProduct(productId);
  if (!product) return;
  const f = finish || product.finishes[0];
  const existing = state.cart.find((e) => e.productId === product.id && e.finish === f);
  if (existing) existing.quantity += qty; else state.cart.push({ productId: product.id, quantity: qty, finish: f });
  saveStorage(STORAGE_KEYS.cart, state.cart);
  updateCounts();
  renderCartDrawer();
  showToast('Added to bag', `${product.name} (${f})`);
}


function addBundleToCart(bundleKey) {
  const bundles = {
    ultimate: [1, 9, 11],
    creator: [4, 7, 12],
    essentials: [2, 10, 8],
  };
  const ids = bundles[bundleKey];
  if (!ids) return;
  ids.forEach((id) => {
    const product = findProduct(id);
    if (!product) return;
    const finish = product.finishes[0];
    const existing = state.cart.find((entry) => entry.productId === id && entry.finish === finish);
    if (existing) existing.quantity += 1;
    else state.cart.push({ productId: id, quantity: 1, finish });
  });
  saveStorage(STORAGE_KEYS.cart, state.cart);
  updateCounts();
  renderCartDrawer();
  showToast('Bundle added to bag', 'Your extra 10% bundle discount is applied automatically.');
}

function updateCartQty(productId, finish, delta) {
  const i = state.cart.findIndex((e) => e.productId === Number(productId) && e.finish === finish);
  if (i === -1) return;
  if (state.cart[i].quantity + delta <= 0) state.cart.splice(i, 1); else state.cart[i].quantity += delta;
  saveStorage(STORAGE_KEYS.cart, state.cart);
  updateCounts();
  renderCartDrawer();
}

function removeFromCart(productId, finish) {
  state.cart = state.cart.filter((e) => !(e.productId === Number(productId) && e.finish === finish));
  saveStorage(STORAGE_KEYS.cart, state.cart);
  updateCounts();
  renderCartDrawer();
  showToast('Removed from bag');
}

function renderCartDrawer() {
  const { subtotal, discount, shipping, total, itemCount } = getCartTotals();
  $('cart-drawer-subtitle').textContent = `${itemCount} ${itemCount === 1 ? 'item' : 'items'}`;
  if (state.cart.length === 0) {
    $('cart-footer').hidden = true;
    $('cart-items-container').innerHTML = `<div class="drawer-empty"><h3>Your bag is empty</h3><p>Explore devices in obsidian titanium and brushed gold.</p><button type="button" class="btn btn-primary btn-sm" id="cart-go-catalog">Browse Catalog</button></div>`;
    $('cart-go-catalog').addEventListener('click', () => { closeAllOverlays(); switchView('catalog'); });
    return;
  }
  $('cart-footer').hidden = false;
  $('cart-items-container').innerHTML = state.cart.map((e) => {
    const p = findProduct(e.productId); if (!p) return '';
    return `
      <div class="drawer-item">
        <img src="${p.image}" alt="${esc(p.name)}" class="drawer-item-img ${p.tintClass}" style="${p.imageStyle}" loading="lazy" decoding="async" />
        <div>
          <div class="drawer-item-top">
            <div><div class="drawer-item-title">${esc(p.name)}</div><div class="drawer-item-meta">${esc(e.finish)}</div></div>
            <button type="button" class="drawer-remove-btn" data-remove-cart="${p.id}" data-finish="${esc(e.finish)}">Remove</button>
          </div>
          <div class="drawer-item-bottom">
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-cart-qty="${p.id}" data-finish="${esc(e.finish)}" data-delta="-1">−</button>
              <span class="qty-value">${e.quantity}</span>
              <button type="button" class="qty-btn" data-cart-qty="${p.id}" data-finish="${esc(e.finish)}" data-delta="1">+</button>
            </div>
            <span class="price-current tabular">${formatPKR(p.price * e.quantity)}</span>
          </div>
        </div>
      </div>`;
  }).join('');

  $('cart-shipping-note').textContent = shipping === 0 ? 'Complimentary insured delivery unlocked.' : `Add ${formatPKR(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery.`;
  $('cart-subtotal').textContent = formatPKR(subtotal);
  $('cart-discount-line').hidden = discount === 0;
  $('cart-discount').textContent = '− ' + formatPKR(discount);
  $('cart-shipping').textContent = shipping === 0 ? 'Complimentary' : formatPKR(shipping);
  $('cart-total').textContent = formatPKR(total);
}

function toggleWishlist(productId) {
  const p = findProduct(productId); if (!p) return;
  if (state.wishlist.includes(p.id)) { state.wishlist = state.wishlist.filter((x) => x !== p.id); showToast('Removed from wishlist', p.name); }
  else { state.wishlist.push(p.id); showToast('Saved to wishlist', p.name); }
  saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
  updateCounts();
  renderFeatured();
  renderCatalog(false);
  renderWishlistDrawer();
  if (state.view === 'orders') renderOrdersView();
  if (state.activeModalProductId === p.id) renderProductModal(p.id, state.activeFinish, state.activeModalTab);
}

function renderWishlistDrawer() {
  $('wishlist-drawer-subtitle').textContent = `${state.wishlist.length} ${state.wishlist.length === 1 ? 'item' : 'items'}`;
  if (state.wishlist.length === 0) {
    $('wishlist-items-container').innerHTML = `<div class="drawer-empty"><h3>No saved items yet</h3><p>Tap the heart icon on any device to keep it handy.</p></div>`;
    return;
  }
  $('wishlist-items-container').innerHTML = state.wishlist.map((id) => {
    const p = findProduct(id); if (!p) return '';
    return `
      <div class="drawer-item">
        <img src="${p.image}" alt="${esc(p.name)}" class="drawer-item-img ${p.tintClass}" style="${p.imageStyle}" loading="lazy" decoding="async" />
        <div>
          <div class="drawer-item-top">
            <div><div class="drawer-item-title">${esc(p.name)}</div><div class="drawer-item-meta">${formatPKR(p.price)}</div></div>
            <button type="button" class="drawer-remove-btn" data-toggle-wishlist="${p.id}">Remove</button>
          </div>
          <div class="drawer-item-bottom">
            <button type="button" class="btn btn-primary btn-sm" data-move-to-cart="${p.id}">Move to Bag</button>
            <button type="button" class="btn-link" data-open-3d="${p.id}">3D View</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function closeAllOverlays() {
  $('cart-drawer').hidden = true;
  $('wishlist-drawer').hidden = true;
  $('product-modal').hidden = true;
  $('checkout-modal').hidden = true;
  $('overlay-backdrop').hidden = true;
  $('open-cart-btn').setAttribute('aria-expanded', 'false');
  $('open-wishlist-btn').setAttribute('aria-expanded', 'false');
  document.body.classList.remove('no-scroll');
  state.activeModalProductId = null;
}

function openProductModal(productId, tab = 'overview') {
  const p = findProduct(productId); if (!p) return;
  closeAllOverlays();
  state.activeModalProductId = p.id;
  state.activeFinish = p.finishes[0];
  state.activeModalTab = tab;
  renderProductModal(p.id, state.activeFinish, tab);
  $('overlay-backdrop').hidden = false;
  $('product-modal').hidden = false;
  document.body.classList.add('no-scroll');
}

function renderProductModal(productId, selectedFinish, tab) {
  const p = findProduct(productId); if (!p) return;
  const bp = INTERIOR_BLUEPRINTS[p.category] || INTERIOR_BLUEPRINTS.Smartphones;
  const saved = state.wishlist.includes(p.id);
  const savings = p.originalPrice > p.price ? p.originalPrice - p.price : 0;

  $('product-modal-content').innerHTML = `
    <div class="pdp-grid">
      <div>
        <div class="pdp-media-tabs">
          <button type="button" class="mode-btn ${tab === 'overview' ? 'active' : ''}" id="pdp-tab-photo">Studio Photo</button>
          <button type="button" class="mode-btn ${tab === '3d' ? 'active' : ''}" id="pdp-tab-3d">3D Interior</button>
        </div>
        ${tab === '3d'
          ? `<div class="scene-3d-viewport is-compact" id="pdp-3d-viewport">
               <div class="scene-3d-assembly is-exploded is-orbiting ${bp.shape}" id="pdp-3d-assembly">${build3DAssemblyHTML(p)}</div>
               <p class="stage-hint">Drag to inspect internal layers</p>
             </div>`
          : `<div class="pdp-media"><img src="${p.image}" alt="${esc(p.name)}" class="pdp-img ${p.tintClass}" style="${p.imageStyle}" decoding="async" /></div>`}
      </div>
      <div>
        <p class="pdp-meta">${esc(p.category)} · Rated ${p.rating.toFixed(1)} (${p.reviews} reviews)</p>
        <h2 class="pdp-title" id="pdp-title">${esc(p.name)}</h2>
        <div class="pdp-price-row">
          <span class="price-current tabular">${formatPKR(p.price)}</span>
          ${savings > 0 ? `<span class="price-original tabular">${formatPKR(p.originalPrice)}</span><span class="pdp-savings tabular">Save ${formatPKR(savings)}</span>` : ''}
        </div>
        <p class="pdp-desc">${esc(p.description)}</p>
        <div class="pdp-finishes">
          <p class="pdp-finishes-label">Finish: <strong id="pdp-finish-name">${esc(selectedFinish)}</strong></p>
          <div class="finish-list">
            ${p.finishes.map((f) => `<button type="button" class="finish-btn ${f === selectedFinish ? 'active' : ''}" data-select-finish="${esc(f)}">${esc(f)}</button>`).join('')}
          </div>
        </div>
        <div class="pdp-specs">
          <h4>Technical Highlights</h4>
          <div class="specs-list">
            ${p.specs.map((s) => `<div class="spec-item"><span>${esc(s.label)}</span><strong>${esc(s.value)}</strong></div>`).join('')}
          </div>
        </div>
        <div class="pdp-actions">
          <div class="qty-stepper"><button type="button" class="qty-btn" id="pdp-qty-dec">−</button><span class="qty-value" id="pdp-qty-val">1</span><button type="button" class="qty-btn" id="pdp-qty-inc">+</button></div>
          <button type="button" class="btn btn-primary" id="pdp-add-btn">Add to Bag</button>
          <button type="button" class="btn btn-secondary" data-toggle-wishlist="${p.id}">${saved ? 'Saved' : 'Wishlist'}</button>
        </div>
      </div>
    </div>
  `;

  $('pdp-tab-photo').onclick = () => { state.activeModalTab = 'overview'; renderProductModal(p.id, state.activeFinish, 'overview'); };
  $('pdp-tab-3d').onclick = () => { state.activeModalTab = '3d'; renderProductModal(p.id, state.activeFinish, '3d'); };

  if (tab === '3d') {
    let rx = 58, rz = -30;
    bind3DDrag($('pdp-3d-viewport'), $('pdp-3d-assembly'), () => ({ x: rx, z: rz }), (nx, nz) => { rx = nx; rz = nz; });
  }

  let qty = 1;
  $('pdp-qty-dec').onclick = () => { if (qty > 1) $('pdp-qty-val').textContent = String(--qty); };
  $('pdp-qty-inc').onclick = () => { if (qty < 10) $('pdp-qty-val').textContent = String(++qty); };
  $('pdp-add-btn').onclick = () => { addToCart(p.id, qty, state.activeFinish); closeAllOverlays(); };
  $('product-modal-content').querySelectorAll('[data-select-finish]').forEach((btn) => {
    btn.onclick = () => {
      state.activeFinish = btn.getAttribute('data-select-finish');
      $('pdp-finish-name').textContent = state.activeFinish;
      $('product-modal-content').querySelectorAll('[data-select-finish]').forEach((o) => o.classList.toggle('active', o === btn));
    };
  });
}

function openCheckoutModal() {
  if (state.cart.length === 0) { showToast('Your bag is empty'); return; }
  closeAllOverlays();
  $('checkout-form-view').hidden = false;
  $('checkout-success-view').hidden = true;
  clearCheckoutErrors();
  const { subtotal, discount, shipping, total } = getCartTotals();
  $('checkout-summary-items').innerHTML = state.cart.map((e) => {
    const p = findProduct(e.productId); if (!p) return '';
    return `<div class="summary-product"><div class="summary-product-name">${esc(p.name)} × ${e.quantity}<small>${esc(e.finish)}</small></div><span class="tabular">${formatPKR(p.price * e.quantity)}</span></div>`;
  }).join('');
  $('checkout-subtotal').textContent = formatPKR(subtotal);
  $('checkout-discount-line').hidden = discount === 0;
  $('checkout-discount').textContent = '− ' + formatPKR(discount);
  $('checkout-shipping').textContent = shipping === 0 ? 'Complimentary' : formatPKR(shipping);
  $('checkout-total').textContent = formatPKR(total);
  $('overlay-backdrop').hidden = false;
  $('checkout-modal').hidden = false;
  document.body.classList.add('no-scroll');
}

function clearCheckoutErrors() {
  ['err-name', 'err-email', 'err-phone', 'err-address'].forEach((id) => { $(id).textContent = ''; });
  ['customer-name', 'customer-email', 'customer-phone', 'customer-address'].forEach((id) => $(id).classList.remove('is-invalid'));
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  clearCheckoutErrors();
  const name = $('customer-name').value.trim();
  const email = $('customer-email').value.trim();
  const phone = $('customer-phone').value.trim();
  const city = $('customer-city').value;
  const address = $('customer-address').value.trim();
  const paymentMethod = $('checkout-form').querySelector('input[name="payment-method"]:checked')?.value || 'Cash on Delivery';

  let ok = true;
  if (name.length < 3) { $('customer-name').classList.add('is-invalid'); $('err-name').textContent = 'Enter at least 3 characters.'; ok = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('customer-email').classList.add('is-invalid'); $('err-email').textContent = 'Enter a valid email.'; ok = false; }
  if (phone.replace(/\D/g, '').length < 10) { $('customer-phone').classList.add('is-invalid'); $('err-phone').textContent = 'Enter a valid phone number.'; ok = false; }
  if (address.length < 10) { $('customer-address').classList.add('is-invalid'); $('err-address').textContent = 'Enter complete delivery address.'; ok = false; }
  if (!ok) return;

  const { subtotal, shipping, total, itemCount } = getCartTotals();
  const orderId = `NT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const summary = state.cart.map((e) => `${findProduct(e.productId)?.name || 'Item'} ×${e.quantity}`).join(', ');

  state.orders.unshift({
    id: orderId,
    date: new Date().toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' }),
    city, paymentMethod, summary, total,
  });
  saveStorage(STORAGE_KEYS.orders, state.orders);

  $('confirmation-order-id').textContent = orderId;
  $('confirmation-details').textContent = `Thank you, ${name}. Your demo order for ${itemCount} ${itemCount === 1 ? 'item' : 'items'} is saved to Order History.`;
  $('confirmation-receipt').innerHTML = `
    <div class="summary-line"><span>Customer</span><strong>${esc(name)}</strong></div>
    <div class="summary-line"><span>Address</span><span>${esc(address)}, ${esc(city)}</span></div>
    <div class="summary-line"><span>Payment</span><span>${esc(paymentMethod)}</span></div>
    <div class="summary-line"><span>Subtotal</span><span class="tabular">${formatPKR(subtotal)}</span></div>
    ${discount > 0 ? `<div class="summary-line"><span>Bundle discount (10%)</span><span class="tabular">− ${formatPKR(discount)}</span></div>` : ''}
    <div class="summary-line"><span>Delivery</span><span class="tabular">${shipping === 0 ? 'Complimentary' : formatPKR(shipping)}</span></div>
    <div class="summary-line summary-total"><span>Total</span><span class="tabular">${formatPKR(total)}</span></div>`;

  $('checkout-form-view').hidden = true;
  $('checkout-success-view').hidden = false;
  state.cart = [];
  saveStorage(STORAGE_KEYS.cart, state.cart);
  updateCounts();
  renderCartDrawer();
  $('checkout-form').reset();
  showToast('Order saved', orderId);
}

/* ==========================================================================
   14. FILTER HELPERS & EVENTS
   ========================================================================== */
function setCategory(name, goCatalog = false) {
  state.category = name;
  $('category-tabs').querySelectorAll('.cat-filter-btn').forEach((b) => b.classList.toggle('active', b.getAttribute('data-category') === name));
  if (goCatalog) switchView('catalog');
  renderCatalog(true);
}

function resetFilters() {
  state.search = ''; state.category = 'All'; state.minPrice = ''; state.maxPrice = 550000;
  state.minRating = 0; state.discountOnly = false; state.sort = 'featured';
  $('search-input').value = ''; $('global-search-input').value = ''; $('search-clear-btn').hidden = true;
  $('min-price-input').value = ''; $('max-price-input').value = ''; $('max-price-range').value = '550000';
  $('price-range-display').textContent = formatPKR(550000);
  $('discount-only-toggle').checked = false;
  $('sort-select').value = 'featured';
  const r0 = document.querySelector('input[name="min-rating"][value="0"]'); if (r0) r0.checked = true;
  setCategory('All', false);
}

function bindEvents() {
  // Mobile sidebar drawer
  $('open-sidebar-btn').addEventListener('click', () => {
    $('studio-sidebar').classList.add('is-open');
    $('open-sidebar-btn').setAttribute('aria-expanded', 'true');
  });
  $('close-sidebar-btn').addEventListener('click', closeMobileSidebar);

  // Global top search jumps straight to catalog
  $('global-search-input').addEventListener('input', (e) => {
    state.search = e.target.value;
    $('search-input').value = state.search;
    $('search-clear-btn').hidden = !state.search;
    if (state.view !== 'catalog') switchView('catalog');
    renderCatalog(false);
  });

  // Catalog sidebar filters
  $('search-input').addEventListener('input', (e) => {
    state.search = e.target.value;
    $('global-search-input').value = state.search;
    $('search-clear-btn').hidden = !state.search;
    renderCatalog(false);
  });
  $('search-clear-btn').addEventListener('click', () => {
    state.search = ''; $('search-input').value = ''; $('global-search-input').value = ''; $('search-clear-btn').hidden = true; renderCatalog(false);
  });
  $('category-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-category]'); if (b) setCategory(b.getAttribute('data-category'), false);
  });
  $('max-price-range').addEventListener('input', (e) => {
    state.maxPrice = Number(e.target.value);
    $('max-price-input').value = String(state.maxPrice);
    $('price-range-display').textContent = formatPKR(state.maxPrice);
    renderCatalog(false);
  });
  $('min-price-input').addEventListener('input', (e) => { state.minPrice = e.target.value; renderCatalog(false); });
  $('max-price-input').addEventListener('input', (e) => {
    state.maxPrice = e.target.value ? Number(e.target.value) : 550000;
    $('max-price-range').value = String(Math.min(550000, state.maxPrice));
    $('price-range-display').textContent = formatPKR(state.maxPrice);
    renderCatalog(false);
  });
  document.querySelectorAll('input[name="min-rating"]').forEach((r) => r.addEventListener('change', (e) => {
    state.minRating = Number(e.target.value); renderCatalog(false);
  }));
  $('discount-only-toggle').addEventListener('change', (e) => { state.discountOnly = e.target.checked; renderCatalog(false); });
  $('sort-select').addEventListener('change', (e) => { state.sort = e.target.value; renderCatalog(true); });
  $('reset-filters-btn').addEventListener('click', resetFilters);
  $('empty-reset-btn').addEventListener('click', resetFilters);

  // Grid / List layout toggle
  $('view-grid-btn').addEventListener('click', () => {
    state.layout = 'grid'; $('view-grid-btn').classList.add('active'); $('view-list-btn').classList.remove('active'); renderCatalog(false);
  });
  $('view-list-btn').addEventListener('click', () => {
    state.layout = 'list'; $('view-list-btn').classList.add('active'); $('view-grid-btn').classList.remove('active'); renderCatalog(false);
  });

  // 3D Lab controls
  $('lab-explode-btn').addEventListener('click', () => { state.labExploded = true; renderLab(); });
  $('lab-assemble-btn').addEventListener('click', () => { state.labExploded = false; renderLab(); });
  $('lab-orbit-btn').addEventListener('click', () => { state.labOrbit = !state.labOrbit; renderLab(); });
  $('lab-reset-btn').addEventListener('click', () => {
    state.labExploded = true; state.labOrbit = false; state.labActiveLayer = null; state.labRotX = 58; state.labRotZ = -30; renderLab();
  });
  $('lab-details-btn').addEventListener('click', () => openProductModal(state.labProductId, 'overview'));
  $('lab-add-btn').addEventListener('click', () => addToCart(state.labProductId, 1));

  // Orders sub-tabs
  $('tab-saved-btn').addEventListener('click', () => { state.ordersTab = 'saved'; renderOrdersView(); });
  $('tab-history-btn').addEventListener('click', () => { state.ordersTab = 'history'; renderOrdersView(); });

  // Drawers & modals
  $('open-cart-btn').addEventListener('click', () => { renderCartDrawer(); closeAllOverlays(); $('overlay-backdrop').hidden = false; $('cart-drawer').hidden = false; document.body.classList.add('no-scroll'); });
  $('close-cart-btn').addEventListener('click', closeAllOverlays);
  $('open-wishlist-btn').addEventListener('click', () => { renderWishlistDrawer(); closeAllOverlays(); $('overlay-backdrop').hidden = false; $('wishlist-drawer').hidden = false; document.body.classList.add('no-scroll'); });
  $('close-wishlist-btn').addEventListener('click', closeAllOverlays);
  $('close-product-modal-btn').addEventListener('click', closeAllOverlays);
  $('close-checkout-modal-btn').addEventListener('click', closeAllOverlays);
  $('overlay-backdrop').addEventListener('click', closeAllOverlays);
  $('clear-cart-btn').addEventListener('click', () => { state.cart = []; saveStorage(STORAGE_KEYS.cart, state.cart); updateCounts(); renderCartDrawer(); showToast('Bag cleared'); });
  $('proceed-checkout-btn').addEventListener('click', openCheckoutModal);
  $('checkout-form').addEventListener('submit', handleCheckoutSubmit);
  $('continue-shopping-btn').addEventListener('click', closeAllOverlays);
  $('view-orders-btn').addEventListener('click', () => { closeAllOverlays(); state.ordersTab = 'history'; switchView('orders'); });

  // Customer reviews — stored locally until a shared review backend is connected.
  $('reviews-sort').addEventListener('change', renderReviews);
  $('review-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('review-name').value.trim();
    const message = $('review-message').value.trim();
    const rating = Number($('review-rating').value);
    const productId = $('review-product').value;
    const feedback = $('review-feedback');
    feedback.classList.remove('is-success', 'is-error');
    if (name.length < 2 || message.length < 10 || message.length > 600 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      feedback.textContent = 'Please enter a name and a review of at least 10 characters, then choose a 1–5 star rating.';
      feedback.classList.add('is-error');
      return;
    }
    state.reviews.unshift({ id: `review-${Date.now()}`, name, message, rating, productId, createdAt: Date.now() });
    saveStorage(STORAGE_KEYS.reviews, state.reviews);
    $('review-form').reset();
    renderReviews();
    feedback.textContent = 'Thank you — your review has been saved in this browser.';
    feedback.classList.add('is-success');
  });

  // Newsletter
  $('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('newsletter-email').value.trim();
    const fb = $('newsletter-feedback');
    fb.classList.remove('is-success', 'is-error');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fb.textContent = 'Please enter a valid email address.'; fb.classList.add('is-error'); return;
    }
    fb.textContent = `Subscribed ${email} to NOVA TECH Private Dispatch.`; fb.classList.add('is-success');
    $('newsletter-email').value = ''; showToast('Subscribed');
  });

  // Keyboard support for product media cards and Escape-to-close overlays.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeAllOverlays(); closeMobileSidebar(); return; }
    if ((e.key === 'Enter' || e.key === ' ') &&
        e.target.matches('.product-media[role="button"][data-open-product]')) {
      e.preventDefault();
      openProductModal(e.target.getAttribute('data-open-product'), 'overview');
    }
  });

  // Delegated global clicks
  document.addEventListener('click', (e) => {
    const reviewJump = e.target.closest('[data-review-jump]');
    if (reviewJump) {
      e.preventDefault();
      switchView('about');
      const section = $('customer-reviews');
      section?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      $('review-name').focus({ preventScroll: true });
      return;
    }
    const viewBtn = e.target.closest('[data-view-link]');
    if (viewBtn) { e.preventDefault(); switchView(viewBtn.getAttribute('data-view-link')); return; }

    const catJump = e.target.closest('[data-category-jump]');
    if (catJump) { setCategory(catJump.getAttribute('data-category-jump'), true); return; }

    const labPick = e.target.closest('[data-lab-pick]');
    if (labPick) { state.labProductId = Number(labPick.getAttribute('data-lab-pick')); state.labActiveLayer = null; renderLab(); return; }

    const layerBtn = e.target.closest('[data-focus-layer]');
    if (layerBtn) {
      const k = layerBtn.getAttribute('data-focus-layer');
      state.labActiveLayer = state.labActiveLayer === k ? null : k;
      state.labExploded = true;
      renderLab(); return;
    }

    const open3d = e.target.closest('[data-open-3d]');
    if (open3d) { e.stopPropagation(); openProductModal(open3d.getAttribute('data-open-3d'), '3d'); return; }

    const wishBtn = e.target.closest('[data-toggle-wishlist]');
    if (wishBtn) { e.stopPropagation(); toggleWishlist(wishBtn.getAttribute('data-toggle-wishlist')); return; }

    const cmpBtn = e.target.closest('[data-toggle-compare]');
    if (cmpBtn) { e.stopPropagation(); toggleCompare(cmpBtn.getAttribute('data-toggle-compare')); return; }

    const quickAdd = e.target.closest('[data-quick-add]');
    if (quickAdd) { addToCart(quickAdd.getAttribute('data-quick-add'), 1); return; }

    const moveCart = e.target.closest('[data-move-to-cart]');
    if (moveCart) {
      const id = Number(moveCart.getAttribute('data-move-to-cart'));
      addToCart(id, 1);
      state.wishlist = state.wishlist.filter((x) => x !== id);
      saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
      updateCounts(); renderWishlistDrawer(); renderCatalog(false); return;
    }

    const remCart = e.target.closest('[data-remove-cart]');
    if (remCart) { removeFromCart(remCart.getAttribute('data-remove-cart'), remCart.getAttribute('data-finish')); return; }

    const qtyBtn = e.target.closest('[data-cart-qty]');
    if (qtyBtn) { updateCartQty(qtyBtn.getAttribute('data-cart-qty'), qtyBtn.getAttribute('data-finish'), Number(qtyBtn.getAttribute('data-delta'))); return; }

    const memberEl = e.target.closest('[data-member]');
    if (memberEl) { state.selectedMemberId = memberEl.getAttribute('data-member'); renderTeamView(); return; }

    const bundleBtn = e.target.closest('[data-add-bundle]');
    if (bundleBtn) { addBundleToCart(bundleBtn.getAttribute('data-add-bundle')); return; }

    const openProd = e.target.closest('[data-open-product]');
    if (openProd) { openProductModal(openProd.getAttribute('data-open-product'), 'overview'); }
  });

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (VIEW_TITLES[h]) switchView(h, false);
  });
}

/* ==========================================================================
   15. INITIALIZE
   ========================================================================== */
function init() {
  renderCategories();
  renderFeatured();
  renderCatalog(false);
  renderLab();
  renderTeamView();
  updateCounts();
  renderCartDrawer();
  renderWishlistDrawer();
  renderReviews();
  bindEvents();

  const initialHash = window.location.hash.replace('#', '');
  if (VIEW_TITLES[initialHash]) switchView(initialHash, false);
}

document.addEventListener('DOMContentLoaded', init);
