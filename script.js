const ageGate = document.getElementById("ageGate");
const ageYes = document.getElementById("ageYes");
const ageNo = document.getElementById("ageNo");

if (ageGate && ageYes && ageNo) {
  const navigationEntry = performance && performance.getEntriesByType
    ? performance.getEntriesByType("navigation")[0]
    : null;
  const isReload = navigationEntry && navigationEntry.type === "reload";

  if (isReload) {
    sessionStorage.removeItem("vapesmart-age-confirmed");
  }

  const ageConfirmed = sessionStorage.getItem("vapesmart-age-confirmed") === "true";

  if (!ageConfirmed) {
    document.body.classList.add("age-locked");
    if (typeof ageGate.showModal === "function") {
      ageGate.close();
      ageGate.showModal();
    }
  } else {
    document.body.classList.remove("age-locked");
    if (ageGate.open) {
      ageGate.close();
    }
  }

  ageGate.addEventListener("cancel", (event) => {
    event.preventDefault();
  });

  ageYes.addEventListener("click", () => {
    sessionStorage.setItem("vapesmart-age-confirmed", "true");
    document.body.classList.remove("age-locked");
    ageGate.close();
    initScrollReveals();
  });

  ageNo.addEventListener("click", () => {
    window.location.replace("about:blank");
  });
}

function initScrollReveals() {
  if (!("IntersectionObserver" in window)) {
    return;
  }

  document.body.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.classList.remove("motion-paused");
        } else {
          entry.target.classList.add("motion-paused");
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
  );

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    element.classList.add("motion-paused");
    revealObserver.observe(element);
  });
}

if (!document.body.classList.contains("age-locked")) {
  initScrollReveals();
}

const CART_STORAGE_KEY = "vapesmart-cart";
const WHATSAPP_ORDER_NUMBER = "6285162936358";
const PRODUCT_CATALOG = new Map([
  ["xros-4", { id: "xros-4", brand: "VAPORESSO", name: "XROS 4 Pod Kit", price: 489000, visual: "lime", initials: "X4" }],
  ["aegis-legend-3", { id: "aegis-legend-3", brand: "GEEKVAPE", name: "Aegis Legend 3", price: 899000, visual: "purple", initials: "A3" }],
  ["hype-liquid-60", { id: "hype-liquid-60", brand: "VAPESMART LAB", name: "Hype Liquid 60ml", price: 149000, visual: "orange", initials: "VS" }],
]);

function readCart() {
  const rawCart = localStorage.getItem(CART_STORAGE_KEY);
  if (!rawCart) {
    return [];
  }

  let storedCart;
  try {
    storedCart = JSON.parse(rawCart);
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      throw error;
    }
    console.error("Data keranjang tidak dapat dibaca sebagai JSON.", error);
    return [];
  }

  if (!Array.isArray(storedCart)) {
    console.error("Data keranjang harus berupa daftar produk.");
    return [];
  }

  const validatedCart = [];
  storedCart.forEach((entry) => {
    if (
      !entry ||
      !PRODUCT_CATALOG.has(entry.id) ||
      !Number.isInteger(entry.quantity) ||
      entry.quantity < 1
    ) {
      console.warn("Item keranjang tidak valid dan dilewati.", entry);
      return;
    }

    const existing = validatedCart.find((item) => item.id === entry.id);
    if (existing) {
      existing.quantity = Math.min(99, existing.quantity + entry.quantity);
    } else {
      validatedCart.push({ id: entry.id, quantity: Math.min(99, entry.quantity) });
    }
  });
  return validatedCart;
}

let cartItems = readCart();

function formatPrice(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function getCartQuantity() {
  return cartItems.reduce((total, item) => total + item.quantity, 0);
}

function getCartSubtotal() {
  return cartItems.reduce((total, item) => {
    const product = PRODUCT_CATALOG.get(item.id);
    return total + product.price * item.quantity;
  }, 0);
}

function updateCartBadge() {
  const count = getCartQuantity();
  const badge = document.getElementById("cartCount");
  const link = document.getElementById("cartLink");

  if (badge) {
    badge.textContent = String(count);
  }
  if (link) {
    link.setAttribute("aria-label", `Keranjang, ${count} item`);
  }
}

function announceCart(message) {
  document.querySelectorAll(".cart-status").forEach((status) => {
    status.textContent = message;
  });
}

function createCartLine(item, checkoutMode) {
  const product = PRODUCT_CATALOG.get(item.id);
  const row = document.createElement("div");
  row.className = checkoutMode ? "checkout-item" : "cart-item";

  const details = document.createElement("div");
  details.className = checkoutMode ? "checkout-item-details" : "cart-item-details";
  const name = document.createElement("strong");
  name.textContent = product.name;
  const quantity = document.createElement("span");
  quantity.textContent = `${item.quantity} × ${formatPrice(product.price)}`;
  details.append(name, quantity);

  const total = document.createElement("strong");
  total.className = "cart-line-total";
  total.textContent = formatPrice(product.price * item.quantity);

  if (checkoutMode) {
    row.append(details, total);
    return row;
  }

  const visual = document.createElement("div");
  visual.className = `cart-item-visual ${product.visual}`;
  visual.setAttribute("aria-hidden", "true");
  visual.textContent = product.initials;

  const controls = document.createElement("div");
  controls.className = "quantity-controls";
  const decrease = document.createElement("button");
  decrease.type = "button";
  decrease.className = "quantity-button";
  decrease.dataset.cartAction = "decrease";
  decrease.dataset.productId = product.id;
  decrease.textContent = "\u2212";
  decrease.setAttribute("aria-label", `Kurangi ${product.name}`);
  decrease.disabled = item.quantity <= 1;
  const count = document.createElement("span");
  count.textContent = String(item.quantity);
  count.setAttribute("aria-label", "Jumlah");
  const increase = document.createElement("button");
  increase.type = "button";
  increase.className = "quantity-button";
  increase.dataset.cartAction = "increase";
  increase.dataset.productId = product.id;
  increase.textContent = "+";
  increase.setAttribute("aria-label", `Tambah ${product.name}`);
  increase.disabled = item.quantity >= 99;
  controls.append(decrease, count, increase);

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "remove-item";
  remove.dataset.cartAction = "remove";
  remove.dataset.productId = product.id;
  remove.textContent = "Hapus";

  const itemContent = document.createElement("div");
  itemContent.className = "cart-item-content";
  itemContent.append(details, controls, remove);
  row.append(visual, itemContent, total);
  return row;
}

function renderCartPage() {
  const cartItemsElement = document.getElementById("cartItems");
  if (!cartItemsElement) {
    return;
  }

  const emptyState = document.getElementById("cartEmpty");
  const layout = document.getElementById("cartLayout");
  const isEmpty = cartItems.length === 0;
  emptyState.hidden = !isEmpty;
  layout.hidden = isEmpty;

  cartItemsElement.replaceChildren();
  if (isEmpty) {
    return;
  }

  const fragment = document.createDocumentFragment();
  cartItems.forEach((item) => fragment.append(createCartLine(item, false)));
  cartItemsElement.append(fragment);
  document.getElementById("cartSubtotal").textContent = formatPrice(getCartSubtotal());
}

function renderCheckoutPage() {
  const checkoutItemsElement = document.getElementById("checkoutItems");
  if (!checkoutItemsElement) {
    return;
  }

  const emptyState = document.getElementById("checkoutEmpty");
  const layout = document.getElementById("checkoutLayout");
  const isEmpty = cartItems.length === 0;
  emptyState.hidden = !isEmpty;
  layout.hidden = isEmpty;
  checkoutItemsElement.replaceChildren();

  if (isEmpty) {
    return;
  }

  const fragment = document.createDocumentFragment();
  cartItems.forEach((item) => fragment.append(createCartLine(item, true)));
  checkoutItemsElement.append(fragment);
  const subtotal = formatPrice(getCartSubtotal());
  document.getElementById("checkoutSubtotal").textContent = subtotal;
  document.getElementById("checkoutTotal").textContent = subtotal;
}

function refreshCartUI() {
  updateCartBadge();
  renderCartPage();
  renderCheckoutPage();
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  refreshCartUI();
}

function addProductToCart(productId, button) {
  const product = PRODUCT_CATALOG.get(productId);
  if (!product) {
    throw new Error(`Produk tidak ditemukan: ${productId}`);
  }

  const item = cartItems.find((cartItem) => cartItem.id === productId);
  if (item) {
    if (item.quantity >= 99) {
      announceCart(`Jumlah maksimum ${product.name} adalah 99.`);
      return;
    }
    item.quantity += 1;
  } else {
    cartItems.push({ id: productId, quantity: 1 });
  }

  saveCart();
  announceCart(`${product.name} ditambahkan ke keranjang. Total ${getCartQuantity()} item.`);
  if (button) {
    button.classList.add("is-added");
    button.textContent = "\u2713";
    window.setTimeout(() => {
      button.classList.remove("is-added");
      button.textContent = "+";
    }, 850);
  }
}

document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
  button.addEventListener("click", () => {
    addProductToCart(button.dataset.addToCart, button);
  });
});

const cartItemsElement = document.getElementById("cartItems");
if (cartItemsElement) {
  cartItemsElement.addEventListener("click", (event) => {
    const button = event.target.closest("[data-cart-action]");
    if (!button) {
      return;
    }

    const product = PRODUCT_CATALOG.get(button.dataset.productId);
    const item = cartItems.find((cartItem) => cartItem.id === button.dataset.productId);
    if (!product || !item) {
      throw new Error("Item keranjang tidak ditemukan.");
    }

    if (button.dataset.cartAction === "increase" && item.quantity < 99) {
      item.quantity += 1;
    } else if (button.dataset.cartAction === "decrease" && item.quantity > 1) {
      item.quantity -= 1;
    } else if (button.dataset.cartAction === "remove") {
      cartItems = cartItems.filter((cartItem) => cartItem.id !== item.id);
    } else {
      return;
    }

    saveCart();
    announceCart(`${product.name}: jumlah keranjang diperbarui.`);
  });
}

document.querySelectorAll("[data-clear-cart]").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems = [];
    saveCart();
    announceCart("Keranjang dikosongkan.");
  });
});

const fulfillmentMethod = document.getElementById("fulfillmentMethod");
const deliveryAddress = document.getElementById("deliveryAddress");
const deliveryAddressField = document.getElementById("deliveryAddressField");
const locationButton = document.getElementById("useCurrentLocation");
const locationStatus = document.getElementById("locationStatus");
const clearLocationButton = document.getElementById("clearLocation");
let selectedLocationUrl = "";

function updateLocationStatus(message, mapUrl) {
  if (!locationStatus) {
    return;
  }

  if (clearLocationButton) {
    clearLocationButton.hidden = !mapUrl;
  }
  locationStatus.replaceChildren(document.createTextNode(message));
  if (mapUrl) {
    const mapLink = document.createElement("a");
    mapLink.href = mapUrl;
    mapLink.target = "_blank";
    mapLink.rel = "noopener noreferrer";
    mapLink.textContent = "Lihat lokasi di Google Maps";
    locationStatus.append(" ", mapLink);
  }
}

function updateDeliveryFields() {
  if (!fulfillmentMethod || !deliveryAddress || !deliveryAddressField) {
    return;
  }
  const isDelivery = fulfillmentMethod.value === "delivery";
  deliveryAddressField.hidden = !isDelivery;
  if (!isDelivery) {
    selectedLocationUrl = "";
    updateLocationStatus("", "");
  }
  deliveryAddress.required = isDelivery && !selectedLocationUrl;
}

if (fulfillmentMethod) {
  fulfillmentMethod.addEventListener("change", updateDeliveryFields);
  updateDeliveryFields();
}

if (locationButton && locationStatus) {
  locationButton.addEventListener("click", () => {
    selectedLocationUrl = "";
    updateDeliveryFields();
    locationButton.disabled = true;
    locationButton.textContent = "Mengambil lokasi...";
    updateLocationStatus("Meminta izin lokasi dari browser...");

    const finishLocationRequest = (message, mapUrl) => {
      locationButton.disabled = false;
      locationButton.textContent = "Ambil lokasi GPS";
      updateLocationStatus(message, mapUrl);
      updateDeliveryFields();
    };

    if (!window.isSecureContext) {
      finishLocationRequest("GPS memerlukan koneksi HTTPS atau localhost. Isi alamat secara manual.");
      return;
    }
    if (!navigator.geolocation) {
      finishLocationRequest("Browser ini tidak mendukung GPS. Isi alamat secara manual.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        if (
          !Number.isFinite(latitude) ||
          !Number.isFinite(longitude) ||
          latitude < -90 ||
          latitude > 90 ||
          longitude < -180 ||
          longitude > 180
        ) {
          finishLocationRequest("Koordinat lokasi tidak valid. Coba lagi atau isi alamat secara manual.");
          return;
        }

        selectedLocationUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
        const accuracyText = Number.isFinite(accuracy)
          ? `Lokasi berhasil diambil (akurasi sekitar ${Math.round(accuracy)} meter). `
          : "Lokasi berhasil diambil. ";
        finishLocationRequest(accuracyText, selectedLocationUrl);
      },
      (error) => {
        const errorMessages = {
          1: "Izin lokasi ditolak. Izinkan akses lokasi di browser atau isi alamat secara manual.",
          2: "Lokasi tidak tersedia. Periksa GPS atau isi alamat secara manual.",
          3: "Permintaan lokasi terlalu lama. Coba lagi atau isi alamat secara manual.",
        };
        finishLocationRequest(errorMessages[error.code] || "Lokasi gagal diambil. Isi alamat secara manual atau coba lagi.");
      },
      { enableHighAccuracy: true, maximumAge: 60000, timeout: 15000 },
    );
  });
}

if (clearLocationButton) {
  clearLocationButton.addEventListener("click", () => {
    selectedLocationUrl = "";
    updateLocationStatus("Tautan lokasi dihapus. Isi alamat secara manual atau ambil lokasi kembali.");
    updateDeliveryFields();
  });
}

const checkoutForm = document.getElementById("checkoutForm");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (cartItems.length === 0) {
      announceCart("Keranjang kosong. Tambahkan produk sebelum checkout.");
      return;
    }
    if (!checkoutForm.reportValidity()) {
      return;
    }

    const formData = new FormData(checkoutForm);
    const customerName = String(formData.get("name")).trim();
    const customerPhone = String(formData.get("phone")).trim();
    const fulfillment = formData.get("fulfillment") === "delivery" ? "Delivery" : "Ambil di toko";
    const address = String(formData.get("address") || "").trim();
    const notes = String(formData.get("notes") || "").trim();
    const orderNumber = `VS-${Date.now().toString().slice(-8)}`;
    const orderLines = cartItems.map((item, index) => {
      const product = PRODUCT_CATALOG.get(item.id);
      return `${index + 1}. ${product.name} (${item.quantity} x ${formatPrice(product.price)}) = ${formatPrice(product.price * item.quantity)}`;
    });
    const message = [
      "*PESANAN VAPESMART*",
      `Nomor pesanan: ${orderNumber}`,
      "",
      "*Detail produk:*",
      ...orderLines,
      "",
      `Subtotal: ${formatPrice(getCartSubtotal())}`,
      `Metode penerimaan: ${fulfillment}`,
      ...(fulfillment === "Delivery" && address ? [`Alamat: ${address}`] : []),
      ...(fulfillment === "Delivery" && selectedLocationUrl ? [`Lokasi Google Maps: ${selectedLocationUrl}`] : []),
      ...(fulfillment === "Delivery" ? ["Ongkos kirim: mohon konfirmasi admin"] : []),
      "",
      `Nama: ${customerName}`,
      `WhatsApp pelanggan: ${customerPhone}`,
      ...(notes ? [`Catatan: ${notes}`] : []),
      "",
      "Mohon konfirmasi ketersediaan produk, ongkos kirim (jika delivery), dan metode pembayaran. Terima kasih.",
    ].join("\n");
    const whatsappUrl = `https://wa.me/${WHATSAPP_ORDER_NUMBER}?text=${encodeURIComponent(message)}`;
    window.location.assign(whatsappUrl);
  });
}

window.addEventListener("storage", (event) => {
  if (event.key === CART_STORAGE_KEY) {
    cartItems = readCart();
    refreshCartUI();
  }
});

refreshCartUI();

const menuButton = document.getElementById("menuButton");
const mobileNav = document.getElementById("mobileNav");

if (menuButton && mobileNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const header = document.querySelector(".header");

function updateHeaderScrollState() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
updateHeaderScrollState();

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("vapesmart-theme");

function setDarkMode(enabled) {
  document.body.classList.toggle("dark-mode", enabled);
  document.querySelectorAll("[data-dark-src]").forEach((logo) => {
    logo.src = enabled ? logo.dataset.darkSrc : logo.dataset.lightSrc;
  });
  themeToggle.textContent = enabled ? "\u2600" : "\u263E";
  themeToggle.setAttribute("aria-label", enabled ? "Aktifkan light mode" : "Aktifkan dark mode");
  themeToggle.title = enabled ? "Aktifkan light mode" : "Aktifkan dark mode";
}

setDarkMode(savedTheme !== "light");
themeToggle.addEventListener("click", () => {
  const enabled = !document.body.classList.contains("dark-mode");
  setDarkMode(enabled);
  localStorage.setItem("vapesmart-theme", enabled ? "dark" : "light");
});

document.querySelectorAll(".heart").forEach((button) => {
  button.addEventListener("click", () => {
    const saved = button.classList.toggle("saved");
    button.textContent = saved ? "\u2665" : "\u2661";
  });
});

const promoSlider = document.querySelector(".promo-slider");

if (promoSlider) {
  const promoSlides = Array.from(promoSlider.querySelectorAll(".promo-slide"));
  const promoDots = Array.from(promoSlider.querySelectorAll(".promo-slide-dots button"));
  const previousPromoButton = promoSlider.querySelector(".promo-slide-prev");
  const nextPromoButton = promoSlider.querySelector(".promo-slide-next");
  let activePromoIndex = promoSlides.findIndex((slide) => slide.classList.contains("is-active"));

  function showPromo(index) {
    activePromoIndex = (index + promoSlides.length) % promoSlides.length;
    promoSlides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activePromoIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      promoDots[slideIndex].classList.toggle("is-active", isActive);
      promoDots[slideIndex].setAttribute("aria-current", String(isActive));
    });
  }

  previousPromoButton.addEventListener("click", () => showPromo(activePromoIndex - 1));
  nextPromoButton.addEventListener("click", () => showPromo(activePromoIndex + 1));
  promoDots.forEach((dot, index) => {
    dot.addEventListener("click", () => showPromo(index));
  });
}
