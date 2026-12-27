const ageGate = document.getElementById("ageGate");
const ageYes = document.getElementById("ageYes");
const ageNo = document.getElementById("ageNo");
const ageDeniedMessage = document.getElementById("ageDeniedMessage");
const ageExit = document.getElementById("ageExit");

if (ageGate && ageYes && ageNo) {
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
    ageYes.hidden = true;
    ageNo.hidden = true;
    ageDeniedMessage.hidden = false;
    ageExit.hidden = false;
    ageExit.focus();
  });

  ageExit.addEventListener("click", () => {
    window.close();
    if (!window.closed) {
      ageDeniedMessage.textContent = "Browser tidak mengizinkan tab ditutup otomatis. Silakan tutup tab ini untuk keluar.";
    }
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
const LIQUID_CATALOG = Array.isArray(window.VAPESMART_LIQUID_CATALOG)
  ? window.VAPESMART_LIQUID_CATALOG
  : [];
const liquidProductGroups = new Map();

LIQUID_CATALOG.forEach((product) => {
  PRODUCT_CATALOG.set(product.id, { ...product, visual: "orange", initials: product.brand.slice(0, 2).toUpperCase() });
  const groupKey = `${product.brand}\u001f${product.name}`;
  if (!liquidProductGroups.has(groupKey)) {
    liquidProductGroups.set(groupKey, {
      brand: product.brand,
      name: product.name,
      category: product.category,
      brewer: product.brewer,
      variants: [],
    });
  }
  liquidProductGroups.get(groupKey).variants.push(product);
});
const liquidProductList = Array.from(liquidProductGroups.values()).sort((left, right) =>
  `${left.brand} ${left.name}`.localeCompare(`${right.brand} ${right.name}`, "id"),
);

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

function getProductDisplayName(product) {
  return product.package ? `${product.brand} — ${product.name}` : product.name;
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
  name.textContent = getProductDisplayName(product);
  if (product.package || product.nicotine) {
    const variant = document.createElement("span");
    variant.textContent = [product.type, product.package, product.nicotine].filter(Boolean).join(" · ");
    details.append(name, variant);
  } else {
    details.append(name);
  }
  const quantity = document.createElement("span");
  quantity.textContent = `${item.quantity} × ${formatPrice(product.price)}`;
  details.append(quantity);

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

const catalogGrid = document.getElementById("catalogGrid");
const catalogSearch = document.getElementById("catalogSearch");
const catalogType = document.getElementById("catalogType");
const catalogCount = document.getElementById("catalogCount");
const catalogPagination = document.getElementById("catalogPagination");

if (catalogGrid && catalogSearch && catalogType && catalogCount && catalogPagination) {
  const productsPerPage = 24;
  let catalogPage = 1;

  function getFilteredLiquidProducts() {
    const searchTerm = catalogSearch.value.trim().toLocaleLowerCase("id");
    const selectedType = catalogType.value;
    return liquidProductList.filter((group) => {
      const variants = group.variants.filter((variant) => selectedType === "all" || variant.type === selectedType);
      group.visibleVariants = variants;
      const searchableText = [group.brand, group.name, group.category, group.brewer, ...variants.map((variant) => variant.profile)]
        .join(" ")
        .toLocaleLowerCase("id");
      return variants.length > 0 && (!searchTerm || searchableText.includes(searchTerm));
    });
  }

  function createLiquidCard(group) {
    const card = document.createElement("article");
    card.className = "product-card catalog-product-card";

    const category = document.createElement("em");
    category.textContent = group.category.replace(/^Liquid\s*-\s*/i, "");

    const image = document.createElement("div");
    image.className = "product-image liquid-catalog-image";
    image.setAttribute("role", "img");
    image.setAttribute("aria-label", `Slot foto produk ${group.name}`);
    const imagePlaceholder = document.createElement("span");
    imagePlaceholder.className = "liquid-image-placeholder";
    imagePlaceholder.textContent = "Foto produk";
    image.append(imagePlaceholder);

    const info = document.createElement("div");
    info.className = "product-info catalog-product-info";
    const brand = document.createElement("small");
    brand.textContent = group.brand;
    const name = document.createElement("h3");
    name.textContent = group.name;

    const variantLabel = document.createElement("label");
    variantLabel.className = "catalog-variant-label";
    const variantLabelText = document.createElement("span");
    variantLabelText.textContent = "Tipe, ukuran & nikotin";
    const select = document.createElement("select");
    select.className = "catalog-variant-select";
    select.setAttribute("aria-label", `Pilih varian ${group.name}`);
    group.visibleVariants.forEach((variant) => {
      const option = document.createElement("option");
      option.value = variant.id;
      option.textContent = `${variant.type} · ${variant.package} · ${variant.nicotine}`;
      select.append(option);
    });
    variantLabel.append(variantLabelText, select);

    const priceRow = document.createElement("div");
    priceRow.className = "catalog-price-row";
    const price = document.createElement("strong");
    price.textContent = formatPrice(group.visibleVariants[0].price);
    const addButton = document.createElement("button");
    addButton.className = "plus";
    addButton.type = "button";
    addButton.dataset.addToCart = group.visibleVariants[0].id;
    addButton.setAttribute("aria-label", `Tambah ${group.name} ke keranjang`);
    addButton.textContent = "+";
    priceRow.append(price, addButton);

    select.addEventListener("change", () => {
      const selectedProduct = PRODUCT_CATALOG.get(select.value);
      price.textContent = formatPrice(selectedProduct.price);
      addButton.dataset.addToCart = selectedProduct.id;
    });

    info.append(brand, name, variantLabel, priceRow);
    card.append(category, image, info);
    return card;
  }

  function renderCatalogPagination(pageCount) {
    catalogPagination.replaceChildren();
    catalogPagination.hidden = pageCount <= 1;
    if (pageCount <= 1) {
      return;
    }

    const addPageButton = (label, page, current) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "catalog-page-button";
      button.textContent = label;
      button.disabled = page === catalogPage || page < 1 || page > pageCount;
      if (current) {
        button.setAttribute("aria-current", "page");
        button.setAttribute("aria-label", `Halaman ${page}, saat ini`);
      } else if (label === "Sebelumnya" || label === "Berikutnya") {
        button.setAttribute("aria-label", label);
      } else {
        button.setAttribute("aria-label", `Halaman ${page}`);
      }
      button.addEventListener("click", () => {
        catalogPage = page;
        renderLiquidCatalog();
      });
      catalogPagination.append(button);
    };

    addPageButton("Sebelumnya", catalogPage - 1, false);
    const firstPage = Math.max(1, catalogPage - 2);
    const lastPage = Math.min(pageCount, catalogPage + 2);
    for (let page = firstPage; page <= lastPage; page += 1) {
      addPageButton(String(page), page, page === catalogPage);
    }
    addPageButton("Berikutnya", catalogPage + 1, false);
  }

  function renderLiquidCatalog() {
    const filteredProducts = getFilteredLiquidProducts();
    const pageCount = Math.ceil(filteredProducts.length / productsPerPage);
    catalogPage = Math.min(Math.max(catalogPage, 1), Math.max(pageCount, 1));
    const firstIndex = (catalogPage - 1) * productsPerPage;
    const pageProducts = filteredProducts.slice(firstIndex, firstIndex + productsPerPage);
    const visibleVariantCount = filteredProducts.reduce((total, group) => total + group.visibleVariants.length, 0);

    catalogCount.textContent = `${filteredProducts.length} keluarga produk · ${visibleVariantCount} varian`;
    catalogGrid.replaceChildren();
    pageProducts.forEach((group) => catalogGrid.append(createLiquidCard(group)));

    if (filteredProducts.length === 0) {
      const empty = document.createElement("p");
      empty.className = "catalog-empty";
      empty.textContent = "Produk tidak ditemukan. Coba kata kunci atau tipe nikotin lain.";
      catalogGrid.append(empty);
    }
    renderCatalogPagination(pageCount);
  }

  catalogSearch.addEventListener("input", () => {
    catalogPage = 1;
    renderLiquidCatalog();
  });
  catalogType.addEventListener("change", () => {
    catalogPage = 1;
    renderLiquidCatalog();
  });
  catalogGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add-to-cart]");
    if (button) {
      addProductToCart(button.dataset.addToCart, button);
    }
  });

  if (LIQUID_CATALOG.length === 0) {
    catalogCount.textContent = "Data katalog liquid tidak tersedia.";
    catalogGrid.textContent = "Katalog gagal dimuat. Muat ulang halaman atau hubungi admin.";
  } else {
    renderLiquidCatalog();
  }
}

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
let locationRequestId = 0;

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
    locationRequestId += 1;
    selectedLocationUrl = "";
    if (locationButton) {
      locationButton.disabled = false;
      locationButton.textContent = "Ambil lokasi GPS";
    }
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
    const requestId = ++locationRequestId;
    selectedLocationUrl = "";
    updateDeliveryFields();
    locationButton.disabled = true;
    locationButton.textContent = "Mengambil lokasi...";
    updateLocationStatus("Meminta izin lokasi dari browser...");

    const finishLocationRequest = (message, mapUrl) => {
      if (requestId !== locationRequestId) {
        return;
      }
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
    locationRequestId += 1;
    locationButton.disabled = false;
    locationButton.textContent = "Ambil lokasi GPS";
    selectedLocationUrl = "";
    updateLocationStatus("Tautan lokasi dihapus. Isi alamat secara manual atau ambil lokasi kembali.");
    updateDeliveryFields();
  });
}

const checkoutForm = document.getElementById("checkoutForm");
if (checkoutForm) {
  const phoneInput = checkoutForm.elements.namedItem("phone");
  const validatePhoneNumber = () => {
    if (!phoneInput || !phoneInput.value.trim()) {
      if (phoneInput) {
        phoneInput.setCustomValidity("");
      }
      return;
    }

    const phoneValue = phoneInput.value.trim();
    const digitCount = phoneValue.replace(/\D/g, "").length;
    const hasValidFormat = /^\+?[0-9][0-9\s()-]*$/.test(phoneValue);
    phoneInput.setCustomValidity(
      !hasValidFormat
        ? "Gunakan angka dan pemisah umum seperti spasi, tanda kurung, atau tanda hubung."
        : digitCount >= 8 && digitCount <= 15
          ? ""
          : "Masukkan nomor WhatsApp dengan 8 sampai 15 digit.",
    );
  };

  if (phoneInput) {
    phoneInput.addEventListener("input", validatePhoneNumber);
  }
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (cartItems.length === 0) {
      announceCart("Keranjang kosong. Tambahkan produk sebelum checkout.");
      return;
    }
    validatePhoneNumber();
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
      const variant = product.package
        ? ` [${[product.type, product.package, product.nicotine].filter(Boolean).join(" · ")}]`
        : "";
      return `${index + 1}. ${getProductDisplayName(product)}${variant} (${item.quantity} x ${formatPrice(product.price)}) = ${formatPrice(product.price * item.quantity)}`;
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
  const closeMobileNav = () => {
    mobileNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileNav();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileNav.classList.contains("open")) {
      closeMobileNav();
      menuButton.focus();
    }
  });
}

const header = document.querySelector(".header");
const sectionNavLinks = Array.from(
  document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-nav a[href^="#"]'),
);
const sectionNavLinksById = new Map();

sectionNavLinks.forEach((link) => {
  const sectionId = link.hash.slice(1);
  if (document.getElementById(sectionId)) {
    if (!sectionNavLinksById.has(sectionId)) {
      sectionNavLinksById.set(sectionId, []);
    }
    sectionNavLinksById.get(sectionId).push(link);
  }
});

function updateActiveSectionLink() {
  const sectionIds = Array.from(sectionNavLinksById.keys());
  if (sectionIds.length === 0) {
    return;
  }

  const activationOffset = header.offsetHeight + 20;
  const visibleSection = sectionIds
    .map((sectionId) => document.getElementById(sectionId))
    .filter((section) => section.getBoundingClientRect().top <= activationOffset)
    .pop();
  const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const activeSectionId = atPageEnd
    ? sectionIds[sectionIds.length - 1]
    : visibleSection
      ? visibleSection.id
      : sectionIds[0];

  sectionNavLinksById.forEach((links, sectionId) => {
    links.forEach((link) => {
      const isActive = sectionId === activeSectionId;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  });
}

function updateHeaderScrollState() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
  updateActiveSectionLink();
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

document.querySelectorAll("[data-coil-slider]").forEach((slider) => {
  const slides = Array.from(slider.querySelectorAll("[data-coil-slide]"));
  const previousButton = slider.querySelector(".coil-gallery-prev");
  const nextButton = slider.querySelector(".coil-gallery-next");
  let activeIndex = slides.findIndex((slide) => slide.classList.contains("is-active"));

  function showCoilSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.hidden = !isActive;
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.setAttribute("aria-label", `${slideIndex + 1} dari ${slides.length}`);
    });
  }

  previousButton.addEventListener("click", () => showCoilSlide(activeIndex - 1));
  nextButton.addEventListener("click", () => showCoilSlide(activeIndex + 1));
  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showCoilSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showCoilSlide(activeIndex + 1);
    }
  });
  showCoilSlide(activeIndex < 0 ? 0 : activeIndex);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.setInterval(() => {
      const sliderBounds = slider.getBoundingClientRect();
      const isInViewport = sliderBounds.bottom > 0 && sliderBounds.top < window.innerHeight;
      if (
        document.hidden ||
        document.body.classList.contains("age-locked") ||
        slider.matches(":hover") ||
        slider.contains(document.activeElement) ||
        !isInViewport
      ) {
        return;
      }
      showCoilSlide(activeIndex + 1);
    }, 5000);
  }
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
