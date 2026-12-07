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
  const inventorySearch = document.getElementById("inventorySearch");
  const searchWrap = inventorySearch.closest(".inventory-global-search");
  const categoryFilter = document.getElementById("inventoryCategoryFilter");
  const statusFilter = document.getElementById("inventoryStatusFilter");
  const inventorySort = document.getElementById("inventorySort");
  const inventoryTableBody = document.getElementById("inventoryTableBody");
  const inventoryPagination = document.getElementById("inventoryPagination");
  const adjustmentModal = document.getElementById("adjustmentModal");
  const historyModal = document.getElementById("productHistoryModal");
  const adjustmentForm = document.getElementById("adjustmentForm");
  const adjustmentFeedback = document.getElementById("adjustmentFeedback");
  const adjustmentType = document.getElementById("adjustmentType");
  const adjustmentQuantity = document.getElementById("adjustmentQuantity");
  const toastRegion = document.getElementById("toastRegion");
  const pageSize = 6;

  const products = [
    { id: "sample-101", name: "Everyday Explorer Tee", sku: "KN-BOY-104", category: "Boys", stock: 34, price: 24, image: "../assets/kids-boys.jpg" },
    { id: "sample-102", name: "Sunny Days Cotton Dress", sku: "KN-GIR-208", category: "Girls", stock: 18, price: 36, image: "../assets/kids-girls.jpg" },
    { id: "sample-103", name: "Cloud-Knit Baby Romper", sku: "KN-BAB-031", category: "Baby", stock: 6, price: 29, image: "../assets/kids-little.jpg" },
    { id: "sample-104", name: "Star Print Play Set", sku: "KN-NEW-317", category: "New In", stock: 27, price: 42, image: "../assets/kids-play.jpg" },
    { id: "sample-105", name: "Little Trail Joggers", sku: "KN-BOY-119", category: "Boys", stock: 0, price: 32, image: "../assets/kids-boys.jpg" },
    { id: "sample-106", name: "Petal Pocket Tunic", sku: "KN-GIR-226", category: "Girls", stock: 41, price: 34, image: "../assets/kids-girls.jpg" },
    { id: "sample-107", name: "Soft Start Muslin Wraps", sku: "KN-BAB-046", category: "Baby", stock: 8, price: 26, image: "../assets/kids-little.jpg" },
    { id: "sample-108", name: "Weekend Play Overalls", sku: "KN-NEW-329", category: "New In", stock: 13, price: 48, image: "../assets/kids-play.jpg" },
    { id: "sample-109", name: "Tiny Meadow Leggings", sku: "KN-GIR-241", category: "Girls", stock: 56, price: 21, image: "../assets/kids-girls.jpg" },
    { id: "sample-110", name: "First Steps Ribbed Bodysuit", sku: "KN-BAB-057", category: "Baby", stock: 22, price: 19, image: "../assets/kids-little.jpg" },
    { id: "sample-111", name: "Fresh Start Hoodie", sku: "KN-NEW-344", category: "New In", stock: 3, price: 45, image: "../assets/kids-play.jpg" },
    { id: "sample-112", name: "Pocketful of Sunshine Shorts", sku: "KN-BOY-138", category: "Boys", stock: 29, price: 25, image: "../assets/kids-boys.jpg" }
  ];

  const movements = [
    { id: "move-501", productId: "sample-101", type: "Increase", before: 22, after: 34, reason: "Received shipment", note: "Autumn basics restock", date: "2026-12-04T10:15:00" },
    { id: "move-502", productId: "sample-107", type: "Decrease", before: 12, after: 8, reason: "Damaged stock", note: "Four wraps removed after inspection", date: "2026-12-03T14:40:00" },
    { id: "move-503", productId: "sample-103", type: "Increase", before: 0, after: 6, reason: "Customer return", note: "Returned units passed quality check", date: "2026-12-02T11:05:00" },
    { id: "move-504", productId: "sample-111", type: "Set stock", before: 5, after: 3, reason: "Cycle count correction", note: "Shelf count updated", date: "2026-12-01T09:30:00" },
    { id: "move-505", productId: "sample-105", type: "Decrease", before: 2, after: 0, reason: "Damaged stock", note: "Sample write-off", date: "2026-11-30T16:20:00" }
  ];

  let currentPage = 1;
  let currentProductId = null;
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

  const showToast = (message) => {
    const toast = makeElement("div", "toast", message);
    toastRegion.append(toast);
    window.setTimeout(() => toast.remove(), 3200);
  };

  const setPopover = (button, popover, open) => {
    popover.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  };

  const closePopovers = (except) => {
    popovers.forEach((popover) => {
      if (popover !== except && !popover.hidden) {
        popover.hidden = true;
        (popover === notificationMenu ? notificationToggle : profileToggle).setAttribute("aria-expanded", "false");
      }
    });
  };

  const closeMobileMenu = () => {
    body.classList.remove("mobile-menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    mobileMenuToggle.setAttribute("aria-label", "Open navigation menu");
  };

  const stockState = (stock) => {
    if (stock === 0) return "out-of-stock";
    if (stock <= 10) return "low-stock";
    return "in-stock";
  };

  const stockLabel = (stock) => {
    const state = stockState(stock);
    if (state === "out-of-stock") return "Out of stock";
    if (state === "low-stock") return "Low stock";
    return "In stock";
  };

  const formatMoney = (value) => `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  const formatDateTime = (dateString) => new Date(dateString).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });

  const getProduct = (id) => products.find((product) => product.id === id);

  const getProductMovements = (productId) => movements
    .filter((movement) => movement.productId === productId)
    .sort((a, b) => b.date.localeCompare(a.date));

  const updateSummary = () => {
    const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
    const lowStock = products.filter((product) => product.stock > 0 && product.stock <= 10).length;
    const outOfStock = products.filter((product) => product.stock === 0).length;
    const inventoryValue = products.reduce((sum, product) => sum + product.stock * product.price, 0);
    document.getElementById("totalStockValue").textContent = totalStock.toLocaleString("en-US");
    document.getElementById("lowStockValue").textContent = String(lowStock);
    document.getElementById("outOfStockValue").textContent = String(outOfStock);
    document.getElementById("inventoryValue").textContent = formatMoney(inventoryValue);
  };

  const getFilteredProducts = () => {
    const query = inventorySearch.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const status = statusFilter.value;
    const filtered = products.filter((product) => {
      const matchesQuery = !query || product.name.toLowerCase().includes(query) || product.sku.toLowerCase().includes(query);
      const matchesCategory = !category || product.category === category;
      const matchesStatus = !status || stockState(product.stock) === status;
      return matchesQuery && matchesCategory && matchesStatus;
    });
    const sorters = {
      "name-asc": (a, b) => a.name.localeCompare(b.name),
      "name-desc": (a, b) => b.name.localeCompare(a.name),
      "stock-asc": (a, b) => a.stock - b.stock,
      "stock-desc": (a, b) => b.stock - a.stock,
      "value-desc": (a, b) => b.stock * b.price - a.stock * a.price,
      "value-asc": (a, b) => a.stock * a.price - b.stock * b.price
    };
    filtered.sort(sorters[inventorySort.value] || sorters["name-asc"]);
    return filtered;
  };

  const renderProductRow = (product) => {
    const row = makeElement("tr");
    row.dataset.productId = product.id;

    const productCell = makeElement("td");
    const productWrap = makeElement("div", "inventory-product");
    const image = makeElement("img", "inventory-product-image");
    image.src = product.image;
    image.alt = "";
    image.loading = "lazy";
    image.addEventListener("error", () => {
      const placeholder = makeElement("span", "table-product-placeholder");
      image.replaceWith(placeholder);
    }, { once: true });
    const productCopy = makeElement("span", "inventory-product-copy");
    productCopy.append(makeElement("strong", "", product.name), makeElement("small", "", formatMoney(product.price)));
    productWrap.append(image, productCopy);
    productCell.append(productWrap);

    const skuCell = makeElement("td");
    skuCell.append(makeElement("span", "inventory-sku", product.sku));
    const categoryCell = makeElement("td", "inventory-category", product.category);
    const stockCell = makeElement("td");
    stockCell.append(makeElement("span", "inventory-stock", String(product.stock)), makeElement("span", "inventory-stock-unit", "units"));
    const statusCell = makeElement("td");
    statusCell.append(makeElement("span", `stock-status ${stockState(product.stock)}`, stockLabel(product.stock)));
    const actionsCell = makeElement("td");
    const actions = makeElement("span", "inventory-actions");
    const adjustButton = makeIconButton("adjust", `Adjust stock for ${product.name}`, "sliders-horizontal", "adjust-action");
    adjustButton.append(makeElement("span", "", "Adjust"));
    actions.append(adjustButton, makeIconButton("history", `View stock history for ${product.name}`, "history"));
    actionsCell.append(actions);
    row.append(productCell, skuCell, categoryCell, stockCell, statusCell, actionsCell);
    return row;
  };

  const renderPagination = (totalItems, totalPages) => {
    inventoryPagination.replaceChildren();
    const addButton = (label, page, disabled, ariaLabel) => {
      const button = makeElement("button", "pagination-button", label);
      button.type = "button";
      button.disabled = disabled;
      button.setAttribute("aria-label", ariaLabel);
      if (page === currentPage && label !== "‹" && label !== "›") button.setAttribute("aria-current", "page");
      button.addEventListener("click", () => {
        currentPage = page;
        render();
      });
      inventoryPagination.append(button);
    };
    addButton("‹", Math.max(1, currentPage - 1), currentPage <= 1, "Previous page");
    for (let page = 1; page <= totalPages; page += 1) addButton(String(page), page, false, `Page ${page}`);
    addButton("›", Math.min(totalPages || 1, currentPage + 1), currentPage >= totalPages, "Next page");
    const start = totalItems ? (currentPage - 1) * pageSize + 1 : 0;
    const end = Math.min(currentPage * pageSize, totalItems);
    document.getElementById("inventoryPageCount").textContent = totalItems
      ? `Showing ${start}–${end} of ${totalItems} products`
      : "No products to show";
    if (window.lucide) window.lucide.createIcons({ nodes: [inventoryPagination] });
  };

  const renderMovementRows = (items, container, includeProduct) => {
    container.replaceChildren();
    items.forEach((movement) => {
      const product = getProduct(movement.productId);
      if (!product) return;
      const row = makeElement("tr");
      row.dataset.movementId = movement.id;
      row.append(makeElement("td", "movement-date", formatDate(movement.date)));
      if (includeProduct) row.append(makeElement("td", "movement-product", product.name));
      const typeCell = makeElement("td");
      const type = makeElement("span", `movement-type ${movement.type === "Increase" ? "increase" : movement.type === "Decrease" ? "decrease" : "set"}`);
      const icon = makeElement("i");
      icon.setAttribute("data-lucide", movement.type === "Increase" ? "arrow-up-right" : movement.type === "Decrease" ? "arrow-down-right" : "equal");
      type.append(icon, document.createTextNode(movement.type));
      typeCell.append(type);
      const change = movement.type === "Set stock"
        ? `${movement.before} → ${movement.after}`
        : `${movement.after > movement.before ? "+" : "−"}${Math.abs(movement.after - movement.before)}`;
      const changeCell = makeElement("td");
      changeCell.append(makeElement("span", `movement-change ${movement.after >= movement.before ? "positive" : "negative"}`, change));
      const reasonCell = makeElement("td");
      const reason = makeElement("span", "movement-reason");
      reason.append(document.createTextNode(movement.reason));
      if (movement.note) reason.append(makeElement("small", "", movement.note));
      reasonCell.append(reason);
      row.append(typeCell, changeCell, reasonCell);
      container.append(row);
    });
    if (window.lucide) window.lucide.createIcons({ nodes: [container] });
  };

  const renderMovementHistory = () => {
    const recent = [...movements].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
    document.getElementById("movementCount").textContent = `${movements.length} movement${movements.length === 1 ? "" : "s"}`;
    if (!recent.length) {
      const row = makeElement("tr");
      const cell = makeElement("td", "movement-empty", "No inventory movements recorded yet.");
      cell.colSpan = 5;
      row.append(cell);
      document.getElementById("movementHistoryBody").replaceChildren(row);
      return;
    }
    renderMovementRows(recent, document.getElementById("movementHistoryBody"), true);
  };

  const render = () => {
    updateSummary();
    const filtered = getFilteredProducts();
    const totalPages = Math.ceil(filtered.length / pageSize);
    currentPage = totalPages ? Math.min(currentPage, totalPages) : 1;
    const pageProducts = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    document.getElementById("inventoryResultCount").textContent = String(filtered.length);
    inventoryTableBody.replaceChildren();
    if (filtered.length) {
      pageProducts.forEach((product) => inventoryTableBody.append(renderProductRow(product)));
    } else {
      const row = makeElement("tr");
      const cell = makeElement("td");
      cell.colSpan = 6;
      const empty = makeElement("div", "inventory-empty");
      empty.append(makeElement("strong", "", "No products match your search"), makeElement("p", "", "Try changing the filters or searching with a different name or SKU."));
      const clearButton = makeElement("button", "secondary-button", "Clear filters");
      clearButton.type = "button";
      clearButton.dataset.action = "clear-filters";
      empty.append(clearButton);
      cell.append(empty);
      row.append(cell);
      inventoryTableBody.append(row);
    }
    renderPagination(filtered.length, totalPages);
    renderMovementHistory();
    if (window.lucide) window.lucide.createIcons({ nodes: [inventoryTableBody] });
  };

  const updateAdjustmentPreview = () => {
    const product = getProduct(currentProductId);
    const preview = document.getElementById("newStockPreview");
    const previewWrap = preview.closest(".stock-preview");
    const value = adjustmentQuantity.value === "" ? NaN : Number(adjustmentQuantity.value);
    if (!product || !Number.isInteger(value) || value < 0) {
      preview.textContent = "Enter a quantity to preview";
      previewWrap.classList.remove("invalid");
      return;
    }
    let result = value;
    if (adjustmentType.value === "Increase") result = product.stock + value;
    if (adjustmentType.value === "Decrease") result = product.stock - value;
    preview.textContent = `${result.toLocaleString("en-US")} units`;
    previewWrap.classList.toggle("invalid", result < 0 || (adjustmentType.value !== "Set stock" && value === 0));
  };

  const resetAdjustmentForm = () => {
    adjustmentForm.reset();
    adjustmentFeedback.textContent = "";
    document.getElementById("adjustmentQuantity").setCustomValidity("");
    document.querySelector(".stock-preview").classList.remove("invalid");
    document.getElementById("newStockPreview").textContent = "Enter a quantity to preview";
  };

  const closeAdjustmentModal = () => {
    adjustmentModal.hidden = true;
    body.classList.remove("modal-open");
    resetAdjustmentForm();
    currentProductId = null;
    if (modalOpener) modalOpener.focus();
  };

  const openAdjustmentModal = (product, opener) => {
    resetAdjustmentForm();
    currentProductId = product.id;
    modalOpener = opener || document.activeElement;
    document.getElementById("adjustmentTitle").textContent = `Adjust stock · ${product.name}`;
    document.getElementById("adjustmentSubtitle").textContent = `${product.sku} · Current stock: ${product.stock} units`;
    const summary = document.getElementById("adjustmentProductSummary");
    summary.replaceChildren();
    const image = makeElement("img");
    image.src = product.image;
    image.alt = "";
    const details = makeElement("span");
    details.append(makeElement("strong", "", product.name), makeElement("small", "", `${product.category} · ${product.sku}`));
    summary.append(image, details);
    adjustmentModal.hidden = false;
    body.classList.add("modal-open");
    updateAdjustmentFields();
    if (window.lucide) window.lucide.createIcons({ nodes: [adjustmentModal] });
    adjustmentType.focus();
  };

  const updateAdjustmentFields = () => {
    const isSet = adjustmentType.value === "Set stock";
    document.getElementById("adjustmentQuantityLabel").innerHTML = `${isSet ? "New stock level" : `Quantity to ${adjustmentType.value === "Increase" ? "add" : "remove"}`} <span class="required-mark">*</span>`;
    document.getElementById("adjustmentQuantityHint").textContent = isSet
      ? "Enter the total counted quantity; zero is allowed."
      : "Enter a whole number greater than zero.";
    adjustmentQuantity.min = isSet ? "0" : "1";
    adjustmentQuantity.placeholder = isSet ? "Enter total units" : "Enter units";
    updateAdjustmentPreview();
  };

  const openHistoryModal = (product, opener) => {
    modalOpener = opener || document.activeElement;
    document.getElementById("productHistoryTitle").textContent = `Movement history · ${product.name}`;
    document.getElementById("productHistorySubtitle").textContent = `${product.sku} · Current stock: ${product.stock} units`;
    const content = document.getElementById("productHistoryContent");
    content.replaceChildren();
    const records = getProductMovements(product.id);
    if (!records.length) {
      content.append(makeElement("div", "movement-empty", "No movements have been recorded for this sample product."));
    } else {
      const table = makeElement("table", "history-table");
      const head = document.createElement("thead");
      const headerRow = document.createElement("tr");
      ["DATE", "MOVEMENT", "CHANGE", "REASON / NOTE"].forEach((label) => headerRow.append(makeElement("th", "", label)));
      head.append(headerRow);
      const rows = document.createElement("tbody");
      renderMovementRows(records, rows, false);
      table.append(head, rows);
      content.append(table);
    }
    historyModal.hidden = false;
    body.classList.add("modal-open");
    if (window.lucide) window.lucide.createIcons({ nodes: [historyModal] });
    historyModal.querySelector("[data-close-history]").focus();
  };

  const closeHistoryModal = () => {
    historyModal.hidden = true;
    body.classList.remove("modal-open");
    if (modalOpener) modalOpener.focus();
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
      inventorySearch.focus();
    }
    if (event.key === "Escape") {
      closePopovers();
      closeMobileMenu();
      if (!adjustmentModal.hidden) closeAdjustmentModal();
      if (!historyModal.hidden) closeHistoryModal();
      if (window.matchMedia("(max-width: 600px)").matches && !inventorySearch.value.trim()) searchWrap.classList.remove("search-expanded");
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

  inventorySearch.addEventListener("input", () => {
    currentPage = 1;
    render();
  });
  searchWrap.addEventListener("click", (event) => {
    if (window.matchMedia("(max-width: 600px)").matches && !searchWrap.classList.contains("search-expanded")) {
      event.preventDefault();
      searchWrap.classList.add("search-expanded");
      inventorySearch.focus();
    }
  });
  inventorySearch.addEventListener("blur", () => {
    if (!inventorySearch.value.trim()) searchWrap.classList.remove("search-expanded");
  });
  [categoryFilter, statusFilter, inventorySort].forEach((control) => {
    control.addEventListener("change", () => {
      currentPage = 1;
      render();
    });
  });

  inventoryTableBody.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    if (actionButton.dataset.action === "clear-filters") {
      inventorySearch.value = "";
      categoryFilter.value = "";
      statusFilter.value = "";
      inventorySort.value = "name-asc";
      currentPage = 1;
      render();
      return;
    }
    const row = actionButton.closest("[data-product-id]");
    const product = getProduct(row?.dataset.productId);
    if (!product) return;
    if (actionButton.dataset.action === "adjust") openAdjustmentModal(product, actionButton);
    if (actionButton.dataset.action === "history") openHistoryModal(product, actionButton);
  });

  adjustmentType.addEventListener("change", updateAdjustmentFields);
  adjustmentQuantity.addEventListener("input", () => {
    adjustmentFeedback.textContent = "";
    updateAdjustmentPreview();
  });
  adjustmentForm.addEventListener("input", () => {
    adjustmentFeedback.textContent = "";
  });
  adjustmentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const product = getProduct(currentProductId);
    const quantity = adjustmentQuantity.value === "" ? NaN : Number(adjustmentQuantity.value);
    adjustmentFeedback.textContent = "";
    if (!product) {
      adjustmentFeedback.textContent = "This sample product is no longer available.";
      return;
    }
    if (!adjustmentForm.reportValidity()) {
      adjustmentFeedback.textContent = "Complete the required fields with a whole-number quantity.";
      return;
    }
    if (!Number.isInteger(quantity) || quantity < 0) {
      adjustmentFeedback.textContent = "Enter a whole number for the stock quantity.";
      return;
    }
    if (adjustmentType.value !== "Set stock" && quantity < 1) {
      adjustmentFeedback.textContent = "Increase and decrease adjustments must be at least one unit.";
      return;
    }
    const before = product.stock;
    let after = quantity;
    if (adjustmentType.value === "Increase") after = before + quantity;
    if (adjustmentType.value === "Decrease") after = before - quantity;
    if (after < 0) {
      adjustmentFeedback.textContent = `Cannot remove ${quantity} units; only ${before} are currently in stock.`;
      return;
    }
    if (after === before) {
      adjustmentFeedback.textContent = "The adjustment would not change the current stock level.";
      return;
    }
    product.stock = after;
    movements.unshift({
      id: `local-${Date.now()}`,
      productId: product.id,
      type: adjustmentType.value,
      before,
      after,
      reason: document.getElementById("adjustmentReason").value,
      note: document.getElementById("adjustmentNote").value.trim(),
      date: new Date().toISOString()
    });
    currentPage = 1;
    render();
    closeAdjustmentModal();
    showToast(`${product.name} stock updated to ${after} units.`);
  });

  document.querySelectorAll("[data-close-adjustment]").forEach((button) => button.addEventListener("click", closeAdjustmentModal));
  document.querySelectorAll("[data-close-history]").forEach((button) => button.addEventListener("click", closeHistoryModal));
  adjustmentModal.addEventListener("click", (event) => {
    if (event.target === adjustmentModal) closeAdjustmentModal();
  });
  historyModal.addEventListener("click", (event) => {
    if (event.target === historyModal) closeHistoryModal();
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
