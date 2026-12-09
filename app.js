/*
  KUONGEZA BIDHAA NA PICHA:
  1. Weka picha ndani ya folda ya assets, kwa mfano assets/kiatu-kipya.jpg.
  2. Ongeza bidhaa kwenye orodha ya products hapa chini na uweke njia ya picha
     kwenye image: "assets/kiatu-kipya.jpg".
  3. Hifadhi app.js na uonyeshe upya ukurasa. HTML ya bidhaa hutengenezwa yenyewe.
*/

const SHOP_CONTACT = {
  phone: "+255 755 315 397", // Mfano tu — weka namba halisi ya duka
  whatsapp: "255676845373", // Mfano tu — tarakimu za namba bila + au nafasi
  email: "kisokashoes@example.com", // Mfano tu — badilisha kabla ya kuchapisha
  location: "Arusha, Tanzania" // Mfano tu — weka eneo halisi
};

const products = [
  {
    id: "loafer-weusi",
    name: "Loafer Nyeusi ya Kawaida",
    category: "Men's Official",
    price: 50000,
    size:[40,41,42,43,44,45],
    image: "assets/loafer-weusi.jpg",
    description: "Chaguo la nadhifu kwa siku za kazi."
  },
  {
    id: "loafer-mapambo",
    name: "Loafer Nyeusi Yenye Mapambo",
    category: "Men's Official",
    price: 50000,
    size:[40,41,42,43,44,45],
    image: "assets/loafer-mapambo.jpg",
    description: "Muonekano wa ofisini wenye mguso wa kipekee."
  },
  {
    id: "retro-nyeupe",
    name: "Sneaker Nyeupe na Nyekundu",
    category: "Jordan",
    price: 55000,
    size:[40,41,42,43,44,45],
    image: "assets/sneaker-nyeupe.jpg",
    description: "Rangi nyepesi inayokamilisha mtindo wa mtaani."
  },
  {
    id: "retro-kijani",
    name: "Sneaker ya Kijani",
    category: "Jordan",
    price: 55000,
    size:[40,41,42,43,44,45],
    image: "assets/sneaker-kijani.jpg",
    description: "Rangi ya kijani kwa mwonekano unaojitofautisha."
  },
  {
    id: "retro-nyeusi",
    name: "Sneaker Nyeusi",
    category: "Nike",
    price: 55000,
    size:[40,41,42,43,44,45],
    image: "assets/sneaker-nyeusi.jpg",
    description: "Rangi nyeusi rahisi kuoanisha na mavazi mengi."
  },
  {
    id: "retro-nyekundu",
    name: "Sneaker Nyekundu",
    category: "Nike",
    price: 55000,
    size:[40,41,42,43,44,45],
    image: "assets/sneaker-nyekundu.jpg",
    description: "Rangi nyekundu kwa hatua zenye ujasiri."
  }
  {
    id
];

const categoryDetails = {
  "Jordan": { kicker: "MITINDO YA MTAANI", image: "assets/sneaker-kijani.jpg", alt: "Sneaker ya kijani" },
  "Nike": { kicker: "RANGI ZENYE NGUVU", image: "assets/sneaker-nyekundu.jpg", alt: "Sneaker nyekundu" },
  "Men's Official": { kicker: "NADHIFU KILA SIKU", image: "assets/loafer-weusi.jpg", alt: "Loafer nyeusi" }
};

const productGrid = document.querySelector("#product-grid");
const filterList = document.querySelector("#filter-list");
const categoryGrid = document.querySelector("#category-grid");
const productCount = document.querySelector("#product-count");
const productsTitle = document.querySelector("#products-title");
const pageParams = new URLSearchParams(window.location.search);
const requestedCategory = pageParams.get("kundi");
let activeCategory = getCategories().includes(requestedCategory) ? requestedCategory : "Zote";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function moneyTsh(amount) {
  return `TSh ${Number(amount).toLocaleString("en-TZ")}`;
}

function getCategories() {
  const preferredOrder = ["Jordan", "Nike", "Men's Official"];
  return [...new Set(products.map(product => product.category))].sort((first, second) => {
    const firstOrder = preferredOrder.indexOf(first);
    const secondOrder = preferredOrder.indexOf(second);
    return (firstOrder < 0 ? preferredOrder.length : firstOrder)
      - (secondOrder < 0 ? preferredOrder.length : secondOrder);
  });
}

function renderFilters() {
  if (!filterList) return;
  const categories = ["Zote", ...getCategories()];
  filterList.innerHTML = categories.map(category => `
    <button class="filter-button${activeCategory === category ? " is-active" : ""}"
      type="button" data-filter="${escapeHtml(category)}"
      aria-pressed="${activeCategory === category}">${escapeHtml(category === "Zote" ? "Bidhaa zote" : category)}</button>
  `).join("");

  filterList.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => showCategory(button.dataset.filter));
  });
}

function renderCategories() {
  if (!categoryGrid) return;
  const categories = getCategories();
  categoryGrid.innerHTML = categories.map((category, index) => {
    const details = categoryDetails[category] || {
      kicker: "ANGALIA CHAGUO", image: products.find(item => item.category === category)?.image || "assets/mkusanyiko-viatu.jpg", alt: category
    };
    const count = products.filter(product => product.category === category).length;
    const destination = `bidhaa.html?kundi=${encodeURIComponent(category)}`;
    return `
      <a class="category-card" href="${destination}" aria-label="Ona viatu vya kundi ${escapeHtml(category)}">
        <img src="${escapeHtml(details.image)}" alt="${escapeHtml(details.alt)}" loading="lazy">
        <span class="category-number">0${index + 1} / 0${categories.length}</span>
        <span class="category-arrow" aria-hidden="true">↗</span>
        <span class="category-content"><span><span class="category-kicker">${escapeHtml(details.kicker)}</span><b>${escapeHtml(category)}</b></span><span class="category-count">Jozi ${count}</span></span>
      </a>`;
  }).join("");
}

function renderProducts() {
  if (!productGrid || !productsTitle || !productCount) return;
  const visibleProducts = activeCategory === "Zote"
    ? products
    : products.filter(product => product.category === activeCategory);
  productCount.textContent = `Bidhaa ${visibleProducts.length}`;
  productsTitle.innerHTML = activeCategory === "Zote"
    ? "Viatu <span>vyetu.</span>"
    : `${escapeHtml(activeCategory)} <span>— viatu vyetu.</span>`;

  if (visibleProducts.length === 0) {
    productGrid.innerHTML = '<p class="empty-state">Bado hakuna bidhaa kwenye kundi hili. <b>Ongeza bidhaa kwenye orodha ya products ndani ya app.js.</b></p>';
    return;
  }

  productGrid.innerHTML = visibleProducts.map((product, index) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
        <span class="product-category">${escapeHtml(product.category)}</span>
        <span class="product-index">0${index + 1}</span>
      </div>
      <div class="product-info">
        <div class="product-title-row"><h3 class="product-title">${escapeHtml(product.name)}</h3><span class="product-arrow" aria-hidden="true">↗</span></div>
        <p class="product-description">${escapeHtml(product.description)}</p>
        <div class="product-price-row"><span><b class="product-price">${moneyTsh(product.price)}</b><small class="sample-price">bei ya mfano</small></span>
          <button class="buy-button" type="button" data-buy="${escapeHtml(product.id)}">Nunua Sasa <span aria-hidden="true">→</span></button></div>
      </div>
    </article>`).join("");

  productGrid.querySelectorAll("[data-buy]").forEach(button => {
    button.addEventListener("click", () => goToContact(button.dataset.buy));
  });
}

function showCategory(category) {
  activeCategory = category;
  renderFilters();
  renderProducts();
}

function goToContact(productId) {
  const product = products.find(item => item.id === productId);
  if (product) {
    window.location.href = `mawasiliano.html?bidhaa=${encodeURIComponent(product.id)}`;
  } else {
    window.location.href = "mawasiliano.html";
  }
}

function populateContact() {
  const phoneText = document.querySelector("#phone-text");
  const phoneLink = document.querySelector("#phone-link");
  const locationText = document.querySelector("#location-text");
  const emailText = document.querySelector("#email-text");
  const emailLink = document.querySelector("#email-link");
  const whatsapp = document.querySelector("#whatsapp-link");
  if (!phoneText || !phoneLink || !locationText || !emailText || !emailLink || !whatsapp) return;

  const digits = SHOP_CONTACT.phone.replace(/[^\d+]/g, "");
  phoneText.textContent = SHOP_CONTACT.phone;
  phoneLink.href = `tel:${digits}`;
  locationText.textContent = SHOP_CONTACT.location;
  emailText.textContent = SHOP_CONTACT.email;
  emailLink.href = `mailto:${SHOP_CONTACT.email}`;
  whatsapp.href = `https://wa.me/${SHOP_CONTACT.whatsapp}`;

  const selectedProduct = products.find(product => product.id === pageParams.get("bidhaa"));
  if (selectedProduct) {
    const message = `Habari KISOKA SHOES, naulizia ${selectedProduct.name} (${moneyTsh(selectedProduct.price)}). Je, bado ipo?`;
    document.querySelector("#order-note").textContent = `Unaulizia: ${selectedProduct.name} — ${moneyTsh(selectedProduct.price)} (bei ya mfano).`;
    whatsapp.href = `https://wa.me/${SHOP_CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
  }
}

const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fungua menyu" : "Funga menyu");
    mainNav.classList.toggle("is-open", !isOpen);
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Fungua menyu");
  }));
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
populateContact();
renderCategories();
renderFilters();
renderProducts();
