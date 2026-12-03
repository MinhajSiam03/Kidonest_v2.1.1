(() => {
  const body = document.body;
  const sidebar = document.getElementById("sidebar");
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mobileScrim = document.getElementById("mobileScrim");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const notificationToggle = document.getElementById("notificationToggle");
  const profileToggle = document.getElementById("profileToggle");
  const notificationMenu = document.getElementById("notificationMenu");
  const profileMenu = document.getElementById("profileMenu");
  const popovers = [notificationMenu, profileMenu];
  const productSearch = document.getElementById("productSearch");
  const productSearchWrap = productSearch.closest(".product-global-search");
  const categoryFilter = document.getElementById("categoryFilter");
  const statusFilter = document.getElementById("statusFilter");
  const stockFilter = document.getElementById("stockFilter");
  const sortProducts = document.getElementById("sortProducts");
  const productTableBody = document.getElementById("productTableBody");
  const productPagination = document.getElementById("productPagination");
  const productModal = document.getElementById("productModal");
  const detailsModal = document.getElementById("detailsModal");
  const productForm = document.getElementById("productForm");
  const productImages = document.getElementById("productImages");
  const imagePreviews = document.getElementById("imagePreviews");
  const formFeedback = document.getElementById("formFeedback");
  const toastRegion = document.getElementById("toastRegion");
  const pageSize = 5;

  const products = [
    { id: "sample-101", name: "Everyday Explorer Tee", sku: "KN-BOY-104", category: "Boys", regularPrice: 24, salePrice: null, stock: 34, status: "Active", created: "2026-11-28", shortDescription: "A soft cotton tee for little adventures.", description: "Made from breathable cotton jersey with a relaxed fit and gentle seams for all-day play. Machine wash cold.", images: ["../assets/kids-boys.jpg"], featured: true },
    { id: "sample-102", name: "Sunny Days Cotton Dress", sku: "KN-GIR-208", category: "Girls", regularPrice: 36, salePrice: 31, stock: 18, status: "Active", created: "2026-11-25", shortDescription: "Lightweight, twirl-ready cotton for sunny days.", description: "A lightweight woven cotton dress with soft gathers and an easy button closure. Designed for everyday comfort.", images: ["../assets/kids-girls.jpg"], featured: true },
    { id: "sample-103", name: "Cloud-Knit Baby Romper", sku: "KN-BAB-031", category: "Baby", regularPrice: 29, salePrice: null, stock: 6, status: "Active", created: "2026-11-22", shortDescription: "A gentle knit one-piece for tiny explorers.", description: "Our fictional cloud-knit romper has a soft-touch finish, easy snap fastenings, and comfy stretch for little ones.", images: ["../assets/kids-little.jpg"], featured: false },
    { id: "sample-104", name: "Star Print Play Set", sku: "KN-NEW-317", category: "New In", regularPrice: 42, salePrice: null, stock: 27, status: "Draft", created: "2026-11-19", shortDescription: "A two-piece play set with a cheerful star print.", description: "A new sample arrival featuring a relaxed tee and pull-on shorts in a soft cotton blend.", images: ["../assets/kids-play.jpg"], featured: false },
    { id: "sample-105", name: "Little Trail Joggers", sku: "KN-BOY-119", category: "Boys", regularPrice: 32, salePrice: null, stock: 0, status: "Active", created: "2026-11-16", shortDescription: "Easy pull-on joggers made for busy days.", description: "Stretch-waist joggers with roomy pockets and a soft brushed interior. A fictional sample product.", images: ["../assets/kids-boys.jpg"], featured: false },
    { id: "sample-106", name: "Petal Pocket Tunic", sku: "KN-GIR-226", category: "Girls", regularPrice: 34, salePrice: null, stock: 41, status: "Active", created: "2026-11-12", shortDescription: "A playful tunic with a tiny floral pocket.", description: "Soft jersey fabric and an easy swing shape make this sample tunic a comfy wardrobe favorite.", images: ["../assets/kids-girls.jpg"], featured: false },
    { id: "sample-107", name: "Soft Start Muslin Wraps", sku: "KN-BAB-046", category: "Baby", regularPrice: 26, salePrice: 22, stock: 8, status: "Active", created: "2026-11-09", shortDescription: "A set of breathable muslin wraps for newborn days.", description: "Three lightweight, fictional sample muslin wraps with a soft washed finish. Gentle care recommended.", images: ["../assets/kids-little.jpg"], featured: false },
    { id: "sample-108", name: "Weekend Play Overalls", sku: "KN-NEW-329", category: "New In", regularPrice: 48, salePrice: null, stock: 13, status: "Draft", created: "2026-11-05", shortDescription: "Comfy cotton overalls ready for weekend play.", description: "A new sample style with adjustable shoulder straps, roomy pockets, and easy side fastenings.", images: ["../assets/kids-play.jpg"], featured: true },
    { id: "sample-109", name: "Tiny Meadow Leggings", sku: "KN-GIR-241", category: "Girls", regularPrice: 21, salePrice: null, stock: 56, status: "Archived", created: "2026-10-29", shortDescription: "Stretchy everyday leggings in a meadow print.", description: "A retired sample style made from soft stretch jersey with a comfortable pull-on waistband.", images: ["../assets/kids-girls.jpg"], featured: false },
    { id: "sample-110", name: "First Steps Ribbed Bodysuit", sku: "KN-BAB-057", category: "Baby", regularPrice: 19, salePrice: null, stock: 22, status: "Active", created: "2026-10-23", shortDescription: "A simple ribbed bodysuit for little firsts.", description: "Soft ribbed cotton with envelope shoulders and easy snap closures. Fictional catalogue sample.", images: ["../assets/kids-little.jpg"], featured: false },
    { id: "sample-111", name: "Fresh Start Hoodie", sku: "KN-NEW-344", category: "New In", regularPrice: 45, salePrice: null, stock: 3, status: "Draft", created: "2026-10-16", shortDescription: "A soft layer for cooler morning adventures.", description: "A new sample hoodie with a cozy interior, easy fit, and a front pocket for small treasures.", images: ["../assets/kids-play.jpg"], featured: false },
    { id: "sample-112", name: "Pocketful of Sunshine Shorts", sku: "KN-BOY-138", category: "Boys", regularPrice: 25, salePrice: 20, stock: 29, status: "Active", created: "2026-10-08", shortDescription: "Light cotton shorts with plenty of room to move.", description: "An easy pull-on short with a soft waistband and two practical pockets. Fictional sample item.", images: ["../assets/kids-boys.jpg"], featured: false }
  ];

  let currentPage = 1;
  let currentEditId = null;
  let detailsProductId = null;
  let temporaryImageUrls = [];
  let modalOpener = null;

  if (window.lucide) window.lucide.createIcons();

  const makeElement = (tagName, className, text) => {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const makeIconButton = (action, label, icon, extraClass) => {
    const button = makeElement("button", `product-action-button${extraClass ? ` ${extraClass}` : ""}`);
    button.type = "button";
    button.dataset.action = action;
    button.setAttribute("aria-label", label);
    button.title = label;
    const iconElement = makeElement("i");
    iconElement.setAttribute("data-lucide", icon);
    button.append(iconElement);
    return button;
  };

  const setPopover = (button, popover, open) => {
    popover.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  };

  const closePopovers = (except) => {
    popovers.forEach((popover) => {
      if (popover !== except && !popover.hidden) {
        popover.hidden = true;
        const button = popover === notificationMenu ? notificationToggle : profileToggle;
        button.setAttribute("aria-expanded", "false");
      }
    });
  };

  const showToast = (message) => {
    const toast = makeElement("div", "toast", message);
    toastRegion.append(toast);
    window.setTimeout(() => toast.remove(), 3200);
  };

  const closeMobileMenu = () => {
    body.classList.remove("mobile-menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    mobileMenuToggle.setAttribute("aria-label", "Open navigation menu");
  };

  const getStockState = (stock) => {
    if (stock === 0) return "out-of-stock";
    if (stock <= 10) return "low-stock";
    return "in-stock";
  };

  const updateSummary = () => {
    document.getElementById("totalProductsValue").textContent = String(products.length);
    document.getElementById("activeProductsValue").textContent = String(products.filter((product) => product.status === "Active").length);
    document.getElementById("draftProductsValue").textContent = String(products.filter((product) => product.status === "Draft").length);
    document.getElementById("lowStockProductsValue").textContent = String(products.filter((product) => product.stock > 0 && product.stock <= 10).length);
  };

  const getFilteredProducts = () => {
    const query = productSearch.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const status = statusFilter.value;
    const stockState = stockFilter.value;
    const filtered = products.filter((product) => {
      const matchesQuery = !query || product.name.toLowerCase().includes(query) || product.sku.toLowerCase().includes(query);
      const matchesCategory = !category || product.category === category;
      const matchesStatus = !status || product.status === status;
      const matchesStock = !stockState || getStockState(product.stock) === stockState;
      return matchesQuery && matchesCategory && matchesStatus && matchesStock;
    });

    productSearchWrap.addEventListener("click", (event) => {
      if (window.matchMedia("(max-width: 600px)").matches && !productSearchWrap.classList.contains("search-expanded")) {
        event.preventDefault();
        productSearchWrap.classList.add("search-expanded");
        productSearch.focus();
      }
    });
    productSearch.addEventListener("blur", () => {
      if (!productSearch.value.trim()) productSearchWrap.classList.remove("search-expanded");
    });

    const sorters = {
      "created-desc": (a, b) => b.created.localeCompare(a.created),
      "name-asc": (a, b) => a.name.localeCompare(b.name),
      "name-desc": (a, b) => b.name.localeCompare(a.name),
      "price-asc": (a, b) => (a.salePrice ?? a.regularPrice) - (b.salePrice ?? b.regularPrice),
      "price-desc": (a, b) => (b.salePrice ?? b.regularPrice) - (a.salePrice ?? a.regularPrice),
      "stock-asc": (a, b) => a.stock - b.stock,
      "stock-desc": (a, b) => b.stock - a.stock
    };
    filtered.sort(sorters[sortProducts.value] || sorters["created-desc"]);
    return filtered;
  };

  const formatPrice = (value) => `$${Number(value).toFixed(2)}`;

  const formatDate = (dateString) => new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  const renderProductRow = (product) => {
    const row = makeElement("tr");
    row.dataset.productId = product.id;

    const productCell = makeElement("td");
    const productCopy = makeElement("span", "table-product-copy");
    const productName = makeElement("strong", "", product.name);
    const productDescription = makeElement("small", "", product.shortDescription);
    productCopy.append(productName, productDescription);
    const productWrap = makeElement("div", "table-product");
    if (product.images.length) {
      const image = makeElement("img", "table-product-image");
      image.src = product.images[0];
      image.alt = "";
      image.loading = "lazy";
      image.addEventListener("error", () => {
        image.replaceWith(makeElement("span", "table-product-placeholder"));
      }, { once: true });
      productWrap.append(image);
    } else {
      productWrap.append(makeElement("span", "table-product-placeholder"));
    }
    productWrap.append(productCopy);
    productCell.append(productWrap);

    const skuCell = makeElement("td");
    skuCell.append(makeElement("span", "product-sku", product.sku));
    const categoryCell = makeElement("td", "", product.category);
    const priceCell = makeElement("td");
    if (product.salePrice !== null) {
      const price = makeElement("span", "product-price", formatPrice(product.salePrice));
      const original = makeElement("del", "product-original-price", formatPrice(product.regularPrice));
      priceCell.append(price, original);
    } else {
      priceCell.append(makeElement("span", "product-price", formatPrice(product.regularPrice)));
    }

    const stockCell = makeElement("td");
    stockCell.append(makeElement("span", "product-stock", String(product.stock)));
    if (product.stock === 0) stockCell.append(makeElement("small", "product-stock-note out", "Out of stock"));
    else if (product.stock <= 10) stockCell.append(makeElement("small", "product-stock-note", "Low stock"));

    const statusCell = makeElement("td");
    const statusSelect = makeElement("select", `product-status-select status-${product.status.toLowerCase()}`);
    statusSelect.id = `product-status-${product.id}`;
    statusSelect.name = `productStatus-${product.id}`;
    statusSelect.dataset.statusProductId = product.id;
    statusSelect.setAttribute("aria-label", `Change status for ${product.name}`);
    ["Active", "Draft", "Archived"].forEach((status) => {
      const option = makeElement("option", "", status);
      option.value = status;
      option.selected = product.status === status;
      statusSelect.append(option);
    });
    statusCell.append(statusSelect);

    const createdCell = makeElement("td", "", formatDate(product.created));
    const actionsCell = makeElement("td");
    const actions = makeElement("span", "product-actions");
    actions.append(
      makeIconButton("view", `View ${product.name}`, "eye"),
      makeIconButton("edit", `Edit ${product.name}`, "pencil"),
      makeIconButton("delete", `Delete ${product.name}`, "trash-2", "delete")
    );
    actionsCell.append(actions);
    row.append(productCell, skuCell, categoryCell, priceCell, stockCell, statusCell, createdCell, actionsCell);
    return row;
  };

  const renderPagination = (totalItems, totalPages) => {
    productPagination.replaceChildren();
    const previous = makeElement("button", "pagination-button");
    previous.type = "button";
    previous.setAttribute("aria-label", "Previous page");
    previous.disabled = currentPage <= 1;
    previous.append(makeElement("i"));
    previous.firstElementChild.setAttribute("data-lucide", "chevron-left");
    previous.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage -= 1;
        render();
      }
    });
    productPagination.append(previous);

    for (let page = 1; page <= totalPages; page += 1) {
      const pageButton = makeElement("button", "pagination-button", String(page));
      pageButton.type = "button";
      pageButton.setAttribute("aria-label", `Page ${page}`);
      if (page === currentPage) pageButton.setAttribute("aria-current", "page");
      pageButton.addEventListener("click", () => {
        currentPage = page;
        render();
      });
      productPagination.append(pageButton);
    }

    const next = makeElement("button", "pagination-button");
    next.type = "button";
    next.setAttribute("aria-label", "Next page");
    next.disabled = currentPage >= totalPages;
    next.append(makeElement("i"));
    next.firstElementChild.setAttribute("data-lucide", "chevron-right");
    next.addEventListener("click", () => {
      if (currentPage < totalPages) {
        currentPage += 1;
        render();
      }
    });
    productPagination.append(next);

    const start = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
    const end = Math.min(currentPage * pageSize, totalItems);
    document.getElementById("productPageCount").textContent = totalItems
      ? `Showing ${start}–${end} of ${totalItems} products`
      : "No products to show";
    if (window.lucide) window.lucide.createIcons({ nodes: [productPagination] });
  };

  const render = () => {
    updateSummary();
    const filtered = getFilteredProducts();
    const totalPages = Math.ceil(filtered.length / pageSize);
    currentPage = totalPages ? Math.min(currentPage, totalPages) : 1;
    const start = (currentPage - 1) * pageSize;
    const pageProducts = filtered.slice(start, start + pageSize);

    document.getElementById("productResultCount").textContent = String(filtered.length);
    productTableBody.replaceChildren();
    if (filtered.length === 0) {
      const row = makeElement("tr");
      const cell = makeElement("td");
      cell.colSpan = 8;
      const empty = makeElement("div", "product-empty-state");
      const icon = makeElement("span", "product-empty-icon");
      const iconElement = makeElement("i");
      iconElement.setAttribute("data-lucide", "search-x");
      icon.append(iconElement);
      empty.append(icon, makeElement("strong", "", "No products match your search"), makeElement("p", "", "Try changing the filters or searching for a different product."));
      const clearButton = makeElement("button", "secondary-button", "Clear filters");
      clearButton.type = "button";
      clearButton.dataset.action = "clear-filters";
      empty.append(clearButton);
      cell.append(empty);
      row.append(cell);
      productTableBody.append(row);
    } else {
      pageProducts.forEach((product) => productTableBody.append(renderProductRow(product)));
    }

    renderPagination(filtered.length, totalPages);
    if (window.lucide) window.lucide.createIcons({ nodes: [productTableBody] });
  };

  const clearTemporaryImages = () => {
    temporaryImageUrls.forEach((url) => URL.revokeObjectURL(url));
    temporaryImageUrls = [];
  };

  const renderImagePreviews = (urls) => {
    imagePreviews.replaceChildren();
    urls.forEach((url, index) => {
      const wrap = makeElement("span", "image-preview-wrap");
      const image = makeElement("img", "image-preview");
      image.src = url;
      image.alt = `Product image preview ${index + 1}`;
      wrap.append(image);
      imagePreviews.append(wrap);
    });
  };

  const resetProductForm = () => {
    clearTemporaryImages();
    productForm.reset();
    productImages.value = "";
    imagePreviews.replaceChildren();
    formFeedback.textContent = "";
    productForm.querySelectorAll(".form-control").forEach((control) => {
      control.disabled = false;
      control.setCustomValidity("");
    });
  };

  const closeProductModal = () => {
    productModal.hidden = true;
    body.classList.remove("modal-open");
    resetProductForm();
    currentEditId = null;
    if (modalOpener) modalOpener.focus();
  };

  const openProductModal = (product, opener) => {
    resetProductForm();
    modalOpener = opener || document.activeElement;
    currentEditId = product ? product.id : null;
    document.getElementById("productModalTitle").textContent = product ? "Edit product" : "Add new product";
    document.getElementById("productModalSubtitle").textContent = product
      ? "Update this fictional sample catalogue item."
      : "Add details for your fictional sample catalogue.";
    document.getElementById("saveProductButton").innerHTML = product
      ? '<i data-lucide="check"></i>Save changes'
      : '<i data-lucide="check"></i>Save product';

    if (product) {
      document.getElementById("productName").value = product.name;
      document.getElementById("productSku").value = product.sku;
      document.getElementById("productCategory").value = product.category;
      document.getElementById("regularPrice").value = product.regularPrice;
      document.getElementById("salePrice").value = product.salePrice ?? "";
      document.getElementById("stockQuantity").value = product.stock;
      document.getElementById("productStatus").value = product.status;
      document.getElementById("shortDescription").value = product.shortDescription;
      document.getElementById("fullDescription").value = product.description;
      document.getElementById("featuredProduct").checked = product.featured;
      renderImagePreviews(product.images);
    }

    productModal.hidden = false;
    body.classList.add("modal-open");
    if (window.lucide) window.lucide.createIcons({ nodes: [productModal] });
    document.getElementById("productName").focus();
  };

  const appendDetail = (container, label, value, fullWidth) => {
    const item = makeElement("div", `details-item${fullWidth ? " full-width" : ""}`);
    item.append(makeElement("small", "", label), makeElement("strong", "", value));
    container.append(item);
  };

  const openDetailsModal = (product, opener) => {
    detailsProductId = product.id;
    modalOpener = opener || document.activeElement;
    const content = document.getElementById("detailsContent");
    content.replaceChildren();
    const heading = makeElement("div", "details-product-heading");
    if (product.images.length) {
      const image = makeElement("img");
      image.src = product.images[0];
      image.alt = "";
      heading.append(image);
    }
    const title = makeElement("div");
    title.append(makeElement("h3", "", product.name), makeElement("p", "", `${product.sku} · ${product.category}`));
    heading.append(title);
    const grid = makeElement("div", "details-grid");
    appendDetail(grid, "Status", product.status, false);
    appendDetail(grid, "Stock", `${product.stock} units`, false);
    appendDetail(grid, "Regular price", formatPrice(product.regularPrice), false);
    appendDetail(grid, "Sale price", product.salePrice === null ? "Not on sale" : formatPrice(product.salePrice), false);
    appendDetail(grid, "Created", formatDate(product.created), false);
    appendDetail(grid, "Featured", product.featured ? "Yes" : "No", false);
    const shortDescription = makeElement("div", "details-item full-width");
    shortDescription.append(makeElement("small", "", "Short description"), makeElement("p", "", product.shortDescription));
    grid.append(shortDescription);
    const fullDescription = makeElement("div", "details-item full-width");
    fullDescription.append(makeElement("small", "", "Full description"), makeElement("p", "", product.description || "No full description added."));
    grid.append(fullDescription);
    if (product.images.length > 1) {
      const imageItem = makeElement("div", "details-item full-width");
      imageItem.append(makeElement("small", "", "Product images"));
      const images = makeElement("div", "details-images");
      product.images.forEach((url, index) => {
        const image = makeElement("img");
        image.src = url;
        image.alt = `Product image ${index + 1}`;
        images.append(image);
      });
      imageItem.append(images);
      grid.append(imageItem);
    }
    content.append(heading, grid);
    detailsModal.hidden = false;
    body.classList.add("modal-open");
    if (window.lucide) window.lucide.createIcons({ nodes: [detailsModal] });
    detailsModal.querySelector("[data-close-details-modal]").focus();
  };

  const closeDetailsModal = () => {
    detailsModal.hidden = true;
    body.classList.remove("modal-open");
    detailsProductId = null;
    if (modalOpener) modalOpener.focus();
  };

  const localToday = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  };

  sidebarToggle.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 600px)").matches) {
      closeMobileMenu();
      return;
    }
    const collapsed = body.classList.toggle("sidebar-collapsed");
    sidebarToggle.setAttribute("aria-label", collapsed ? "Expand sidebar" : "Collapse sidebar");
    sidebarToggle.title = collapsed ? "Expand sidebar" : "Collapse sidebar";
  });

  mobileMenuToggle.addEventListener("click", () => {
    const open = body.classList.toggle("mobile-menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", String(open));
    mobileMenuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });
  mobileScrim.addEventListener("click", closeMobileMenu);

  notificationToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = notificationMenu.hidden;
    closePopovers(notificationMenu);
    setPopover(notificationToggle, notificationMenu, open);
  });
  profileToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = profileMenu.hidden;
    closePopovers(profileMenu);
    setPopover(profileToggle, profileMenu, open);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".popover-wrap")) closePopovers();
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      productSearch.focus();
    }
    if (event.key === "Escape") {
      closePopovers();
      closeMobileMenu();
      if (!productModal.hidden) closeProductModal();
      if (!detailsModal.hidden) closeDetailsModal();
      if (window.matchMedia("(max-width: 600px)").matches && !productSearch.value.trim()) productSearchWrap.classList.remove("search-expanded");
    }
  });

  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(`${link.dataset.module} is a visual placeholder in Phase 1.`);
      closeMobileMenu();
    });
  });
  document.querySelectorAll("[data-toast]").forEach((button) => {
    button.addEventListener("click", () => {
      showToast(button.dataset.toast);
      closePopovers();
    });
  });

  document.getElementById("addProductButton").addEventListener("click", (event) => openProductModal(null, event.currentTarget));
  document.querySelectorAll("[data-close-product-modal]").forEach((button) => button.addEventListener("click", closeProductModal));
  document.querySelectorAll("[data-close-details-modal]").forEach((button) => button.addEventListener("click", closeDetailsModal));
  productModal.addEventListener("click", (event) => {
    if (event.target === productModal) closeProductModal();
  });
  detailsModal.addEventListener("click", (event) => {
    if (event.target === detailsModal) closeDetailsModal();
  });

  document.getElementById("editFromDetails").addEventListener("click", (event) => {
    const product = products.find((item) => item.id === detailsProductId);
    if (!product) {
      closeDetailsModal();
      showToast("This sample product is no longer available.");
      return;
    }
    const opener = modalOpener;
    detailsModal.hidden = true;
    body.classList.remove("modal-open");
    openProductModal(product, opener || event.currentTarget);
  });

  productImages.addEventListener("change", () => {
    clearTemporaryImages();
    const files = Array.from(productImages.files);
    if (files.length > 5) {
      productImages.value = "";
      renderImagePreviews([]);
      formFeedback.textContent = "Choose no more than 5 product images.";
      return;
    }
    const invalidFile = files.find((file) => !file.type.startsWith("image/") || file.size > 5 * 1024 * 1024);
    if (invalidFile) {
      productImages.value = "";
      renderImagePreviews([]);
      formFeedback.textContent = "Select image files no larger than 5 MB each.";
      return;
    }
    formFeedback.textContent = "";
    temporaryImageUrls = files.map((file) => URL.createObjectURL(file));
    const existing = currentEditId ? products.find((product) => product.id === currentEditId)?.images || [] : [];
    renderImagePreviews(temporaryImageUrls.length ? temporaryImageUrls : existing);
  });

  productForm.addEventListener("input", () => {
    formFeedback.textContent = "";
    document.getElementById("productSku").setCustomValidity("");
    document.getElementById("salePrice").setCustomValidity("");
  });

  productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameField = document.getElementById("productName");
    const skuField = document.getElementById("productSku");
    const regularPriceField = document.getElementById("regularPrice");
    const salePriceField = document.getElementById("salePrice");
    const stockField = document.getElementById("stockQuantity");
    skuField.setCustomValidity("");
    salePriceField.setCustomValidity("");
    formFeedback.textContent = "";

    const normalizedSku = skuField.value.trim().toUpperCase();
    const duplicateSku = products.some((product) => product.sku.toUpperCase() === normalizedSku && product.id !== currentEditId);
    if (duplicateSku) {
      skuField.setCustomValidity("This SKU is already used by another sample product.");
      formFeedback.textContent = "That SKU is already in use. Enter a unique SKU.";
      skuField.reportValidity();
      return;
    }

    const regularPrice = Number(regularPriceField.value);
    const salePriceValue = salePriceField.value.trim();
    const salePrice = salePriceValue === "" ? null : Number(salePriceValue);
    if (salePrice !== null && salePrice >= regularPrice) {
      salePriceField.setCustomValidity("Sale price must be lower than the regular price.");
      formFeedback.textContent = "Sale price must be lower than regular price.";
      salePriceField.reportValidity();
      return;
    }

    if (!productForm.reportValidity()) {
      formFeedback.textContent = "Check the required fields and correct any highlighted values.";
      return;
    }

    const previousProduct = currentEditId ? products.find((product) => product.id === currentEditId) : null;
    const selectedImages = temporaryImageUrls.length
      ? temporaryImageUrls.slice()
      : previousProduct?.images || [];
    const productData = {
      id: currentEditId || `local-${Date.now()}`,
      name: nameField.value.trim(),
      sku: normalizedSku,
      category: document.getElementById("productCategory").value,
      regularPrice,
      salePrice,
      stock: Number(stockField.value),
      status: document.getElementById("productStatus").value,
      created: previousProduct?.created || localToday(),
      shortDescription: document.getElementById("shortDescription").value.trim(),
      description: document.getElementById("fullDescription").value.trim(),
      images: selectedImages,
      featured: document.getElementById("featuredProduct").checked
    };

    if (previousProduct) {
      const oldTemporaryImages = previousProduct.images.filter((url) => url.startsWith("blob:") && !selectedImages.includes(url));
      oldTemporaryImages.forEach((url) => URL.revokeObjectURL(url));
      Object.assign(previousProduct, productData);
    } else {
      products.unshift(productData);
    }
    temporaryImageUrls = [];
    currentPage = 1;
    render();
    closeProductModal();
    showToast(previousProduct ? "Sample product updated." : "Sample product added.");
  });

  productTableBody.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    if (actionButton.dataset.action === "clear-filters") {
      productSearch.value = "";
      categoryFilter.value = "";
      statusFilter.value = "";
      stockFilter.value = "";
      sortProducts.value = "created-desc";
      currentPage = 1;
      render();
      return;
    }

    const row = actionButton.closest("[data-product-id]");
    const product = products.find((item) => item.id === row?.dataset.productId);
    if (!product) return;
    if (actionButton.dataset.action === "view") openDetailsModal(product, actionButton);
    if (actionButton.dataset.action === "edit") openProductModal(product, actionButton);
    if (actionButton.dataset.action === "delete") {
      if (!window.confirm(`Delete “${product.name}” from this sample catalogue? This cannot be undone in this page session.`)) return;
      product.images.filter((url) => url.startsWith("blob:")).forEach((url) => URL.revokeObjectURL(url));
      products.splice(products.indexOf(product), 1);
      currentPage = 1;
      render();
      showToast("Sample product deleted.");
    }
  });

  productTableBody.addEventListener("change", (event) => {
    const statusSelect = event.target.closest("[data-status-product-id]");
    if (!statusSelect) return;
    const product = products.find((item) => item.id === statusSelect.dataset.statusProductId);
    if (!product) return;
    product.status = statusSelect.value;
    render();
    showToast(`${product.name} status changed to ${product.status}.`);
  });

  productSearch.addEventListener("input", () => {
    currentPage = 1;
    render();
  });
  [categoryFilter, statusFilter, stockFilter, sortProducts].forEach((control) => {
    control.addEventListener("change", () => {
      currentPage = 1;
      render();
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 600) closeMobileMenu();
  });

  if (sidebar) {
    sidebar.addEventListener("click", (event) => {
      if (event.target.closest(".nav-link.active")) closeMobileMenu();
    });
  }

  render();
})();
