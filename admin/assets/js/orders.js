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
  const ordersSearch = document.getElementById("ordersSearch");
  const searchWrap = ordersSearch.closest(".orders-global-search");
  const orderStatusFilter = document.getElementById("orderStatusFilter");
  const paymentStatusFilter = document.getElementById("paymentStatusFilter");
  const ordersSort = document.getElementById("ordersSort");
  const ordersTableBody = document.getElementById("ordersTableBody");
  const ordersPagination = document.getElementById("ordersPagination");
  const detailsModal = document.getElementById("orderDetailsModal");
  const toastRegion = document.getElementById("toastRegion");
  const pageSize = 6;

  const orders = [
    { id: "KN-2052", date: "2026-12-06", status: "Processing", paymentStatus: "Paid", paymentMethod: "Visa ending 4242", paymentReference: "SAMPLE-PAY-2052", shipping: 0, tax: 5.44, discount: 0, customer: { name: "Sarah Mitchell", email: "sarah.mitchell@example.com", phone: "(555) 010-2041" }, address: { line1: "18 Willow Creek Lane", line2: "Apt 2B", city: "Portland", region: "OR", postalCode: "97205", country: "United States" }, note: "Please leave the parcel with the front desk.", items: [{ name: "Everyday Explorer Tee", sku: "KN-BOY-104", quantity: 2, price: 24, image: "../assets/kids-boys.jpg" }, { name: "Cloud-Knit Baby Romper", sku: "KN-BAB-031", quantity: 1, price: 29, image: "../assets/kids-little.jpg" }] },
    { id: "KN-2051", date: "2026-12-05", status: "Pending", paymentStatus: "Pending", paymentMethod: "Cash on delivery", paymentReference: "SAMPLE-PAY-2051", shipping: 4.5, tax: 2.88, discount: 0, customer: { name: "Olivia Bennett", email: "olivia.bennett@example.com", phone: "(555) 010-2042" }, address: { line1: "406 Maple Street", line2: "", city: "Seattle", region: "WA", postalCode: "98109", country: "United States" }, note: "", items: [{ name: "Sunny Days Cotton Dress", sku: "KN-GIR-208", quantity: 1, price: 36, image: "../assets/kids-girls.jpg" }] },
    { id: "KN-2050", date: "2026-12-05", status: "Shipped", paymentStatus: "Paid", paymentMethod: "PayPal", paymentReference: "SAMPLE-PAY-2050", shipping: 0, tax: 3.36, discount: 3, customer: { name: "Noah Williams", email: "noah.williams@example.com", phone: "(555) 010-2043" }, address: { line1: "92 Cedar Avenue", line2: "", city: "Austin", region: "TX", postalCode: "78704", country: "United States" }, note: "Gift wrap requested.", items: [{ name: "Star Print Play Set", sku: "KN-NEW-317", quantity: 1, price: 42, image: "../assets/kids-play.jpg" }] },
    { id: "KN-2049", date: "2026-12-04", status: "Delivered", paymentStatus: "Paid", paymentMethod: "Mastercard ending 1881", paymentReference: "SAMPLE-PAY-2049", shipping: 0, tax: 4.32, discount: 0, customer: { name: "Priya Shah", email: "priya.shah@example.com", phone: "(555) 010-2044" }, address: { line1: "231 Birch Way", line2: "Unit 5", city: "Denver", region: "CO", postalCode: "80206", country: "United States" }, note: "", items: [{ name: "Petal Pocket Tunic", sku: "KN-GIR-226", quantity: 1, price: 34, image: "../assets/kids-girls.jpg" }, { name: "Tiny Meadow Leggings", sku: "KN-GIR-241", quantity: 1, price: 21, image: "../assets/kids-girls.jpg" }] },
    { id: "KN-2048", date: "2026-12-03", status: "Processing", paymentStatus: "Paid", paymentMethod: "Visa ending 4242", paymentReference: "SAMPLE-PAY-2048", shipping: 0, tax: 0, discount: 0, customer: { name: "Olivia Bennett", email: "olivia.bennett@example.com", phone: "(555) 010-2042" }, address: { line1: "406 Maple Street", line2: "", city: "Seattle", region: "WA", postalCode: "98109", country: "United States" }, note: "", items: [{ name: "Cloud-soft cotton set", sku: "KN-SET-118", quantity: 1, price: 68, image: "../assets/kids-little.jpg" }] },
    { id: "KN-2047", date: "2026-12-03", status: "Shipped", paymentStatus: "Paid", paymentMethod: "Apple Pay", paymentReference: "SAMPLE-PAY-2047", shipping: 0, tax: 0, discount: 0, customer: { name: "Noah Williams", email: "noah.williams@example.com", phone: "(555) 010-2043" }, address: { line1: "92 Cedar Avenue", line2: "", city: "Austin", region: "TX", postalCode: "78704", country: "United States" }, note: "", items: [{ name: "Little explorer romper", sku: "KN-ROM-201", quantity: 1, price: 42.5, image: "../assets/kids-boys.jpg" }] },
    { id: "KN-2046", date: "2026-12-02", status: "Delivered", paymentStatus: "Paid", paymentMethod: "Visa ending 4242", paymentReference: "SAMPLE-PAY-2046", shipping: 0, tax: 0, discount: 0, customer: { name: "Ava Thompson", email: "ava.thompson@example.com", phone: "(555) 010-2045" }, address: { line1: "57 Meadow Park Road", line2: "", city: "Madison", region: "WI", postalCode: "53703", country: "United States" }, note: "", items: [{ name: "Everyday knit cardigan", sku: "KN-CAR-116", quantity: 1, price: 54, image: "../assets/kids-girls.jpg" }] },
    { id: "KN-2045", date: "2026-12-02", status: "Pending", paymentStatus: "Pending", paymentMethod: "Cash on delivery", paymentReference: "SAMPLE-PAY-2045", shipping: 0, tax: 0, discount: 0, customer: { name: "Ethan Parker", email: "ethan.parker@example.com", phone: "(555) 010-2046" }, address: { line1: "700 Parkview Drive", line2: "Apt 14", city: "Raleigh", region: "NC", postalCode: "27601", country: "United States" }, note: "Ring the doorbell once.", items: [{ name: "Play-all-day set", sku: "KN-PLY-309", quantity: 1, price: 38, image: "../assets/kids-play.jpg" }] },
    { id: "KN-2044", date: "2026-12-01", status: "Delivered", paymentStatus: "Paid", paymentMethod: "PayPal", paymentReference: "SAMPLE-PAY-2044", shipping: 0, tax: 0, discount: 0, customer: { name: "Mia Collins", email: "mia.collins@example.com", phone: "(555) 010-2047" }, address: { line1: "15 Orchard Place", line2: "", city: "Columbus", region: "OH", postalCode: "43215", country: "United States" }, note: "", items: [{ name: "Cloud-soft cotton set", sku: "KN-SET-118", quantity: 1, price: 68, image: "../assets/kids-little.jpg" }] },
    { id: "KN-2043", date: "2026-11-30", status: "Cancelled", paymentStatus: "Refunded", paymentMethod: "Visa ending 4242", paymentReference: "SAMPLE-REF-2043", shipping: 0, tax: 0, discount: 0, customer: { name: "Liam Carter", email: "liam.carter@example.com", phone: "(555) 010-2048" }, address: { line1: "128 Lakeview Terrace", line2: "", city: "Minneapolis", region: "MN", postalCode: "55401", country: "United States" }, note: "Cancelled at customer request.", items: [{ name: "Weekend Play Overalls", sku: "KN-NEW-329", quantity: 1, price: 48, image: "../assets/kids-play.jpg" }] },
    { id: "KN-2042", date: "2026-11-29", status: "Processing", paymentStatus: "Paid", paymentMethod: "Mastercard ending 1881", paymentReference: "SAMPLE-PAY-2042", shipping: 0, tax: 3.6, discount: 2, customer: { name: "Sofia Ramirez", email: "sofia.ramirez@example.com", phone: "(555) 010-2049" }, address: { line1: "304 Sunflower Court", line2: "Suite 8", city: "Phoenix", region: "AZ", postalCode: "85004", country: "United States" }, note: "", items: [{ name: "First Steps Ribbed Bodysuit", sku: "KN-BAB-057", quantity: 2, price: 19, image: "../assets/kids-little.jpg" }] },
    { id: "KN-2041", date: "2026-11-28", status: "Cancelled", paymentStatus: "Refunded", paymentMethod: "PayPal", paymentReference: "SAMPLE-REF-2041", shipping: 0, tax: 0, discount: 0, customer: { name: "Ella James", email: "ella.james@example.com", phone: "(555) 010-2050" }, address: { line1: "63 Garden Row", line2: "", city: "Nashville", region: "TN", postalCode: "37203", country: "United States" }, note: "Address could not be verified.", items: [{ name: "Fresh Start Hoodie", sku: "KN-NEW-344", quantity: 1, price: 45, image: "../assets/kids-play.jpg" }] }
  ];

  let currentPage = 1;
  let currentOrderId = null;
  let modalOpener = null;

  if (window.lucide) window.lucide.createIcons();

  const makeElement = (tagName, className, text) => {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const makeIconButton = (action, label, icon) => {
    const button = makeElement("button", "product-action-button");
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

  const getTotals = (order) => {
    const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return {
      subtotal,
      shipping: order.shipping,
      tax: order.tax,
      discount: order.discount,
      total: subtotal + order.shipping + order.tax - order.discount
    };
  };

  const formatMoney = (value) => `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const formatDate = (dateString) => new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  const slug = (value) => value.toLowerCase().replace(/\s+/g, "-");

  const updateSummary = () => {
    document.getElementById("totalOrdersValue").textContent = String(orders.length);
    document.getElementById("pendingOrdersValue").textContent = String(orders.filter((order) => order.status === "Pending").length);
    document.getElementById("processingOrdersValue").textContent = String(orders.filter((order) => order.status === "Processing").length);
    const paidRevenue = orders.filter((order) => order.paymentStatus === "Paid").reduce((sum, order) => sum + getTotals(order).total, 0);
    document.getElementById("paidRevenueValue").textContent = formatMoney(paidRevenue);
  };

  const getFilteredOrders = () => {
    const query = ordersSearch.value.trim().toLowerCase();
    const status = orderStatusFilter.value;
    const paymentStatus = paymentStatusFilter.value;
    const filtered = orders.filter((order) => {
      const matchesQuery = !query || order.id.toLowerCase().includes(query) || order.customer.name.toLowerCase().includes(query);
      return matchesQuery && (!status || order.status === status) && (!paymentStatus || order.paymentStatus === paymentStatus);
    });
    const sorters = {
      "date-desc": (a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id),
      "date-asc": (a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id),
      "total-desc": (a, b) => getTotals(b).total - getTotals(a).total,
      "total-asc": (a, b) => getTotals(a).total - getTotals(b).total,
      "customer-asc": (a, b) => a.customer.name.localeCompare(b.customer.name)
    };
    filtered.sort(sorters[ordersSort.value] || sorters["date-desc"]);
    return filtered;
  };

  const renderOrderRow = (order) => {
    const row = makeElement("tr");
    row.dataset.orderId = order.id;
    const numberCell = makeElement("td");
    numberCell.append(makeElement("span", "management-order-number", `#${order.id}`));
    const customerCell = makeElement("td");
    const customer = makeElement("div", "customer-order-cell");
    const avatarTone = ["", "peach", "mint", "blue", "yellow"][orders.indexOf(order) % 5];
    customer.append(makeElement("span", `customer-order-avatar ${avatarTone}`, order.customer.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase()));
    const customerCopy = makeElement("span", "customer-order-copy");
    customerCopy.append(makeElement("strong", "", order.customer.name), makeElement("small", "", order.customer.email));
    customer.append(customerCopy);
    customerCell.append(customer);
    const dateCell = makeElement("td", "order-date", formatDate(order.date));
    const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
    const itemsCell = makeElement("td", "order-items-count", `${itemCount} item${itemCount === 1 ? "" : "s"}`);
    const totalCell = makeElement("td", "order-total", formatMoney(getTotals(order).total));
    const paymentCell = makeElement("td");
    paymentCell.append(makeElement("span", `payment-badge payment-${slug(order.paymentStatus)}`, order.paymentStatus));
    const statusCell = makeElement("td");
    const statusSelect = makeElement("select", `order-status-select status-${slug(order.status)}`);
    statusSelect.dataset.orderStatusId = order.id;
    statusSelect.setAttribute("aria-label", `Update status for order ${order.id}`);
    ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"].forEach((status) => {
      const option = makeElement("option", "", status);
      option.value = status;
      option.selected = status === order.status;
      statusSelect.append(option);
    });
    statusCell.append(statusSelect);
    const actionsCell = makeElement("td");
    const actions = makeElement("span", "order-actions");
    actions.append(makeIconButton("view", `View order ${order.id}`, "eye"));
    actionsCell.append(actions);
    row.append(numberCell, customerCell, dateCell, itemsCell, totalCell, paymentCell, statusCell, actionsCell);
    return row;
  };

  const renderPagination = (totalItems, totalPages) => {
    ordersPagination.replaceChildren();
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
      ordersPagination.append(button);
    };
    addButton("‹", Math.max(1, currentPage - 1), currentPage <= 1, "Previous page");
    for (let page = 1; page <= totalPages; page += 1) addButton(String(page), page, false, `Page ${page}`);
    addButton("›", Math.min(totalPages || 1, currentPage + 1), currentPage >= totalPages, "Next page");
    const start = totalItems ? (currentPage - 1) * pageSize + 1 : 0;
    const end = Math.min(currentPage * pageSize, totalItems);
    document.getElementById("ordersPageCount").textContent = totalItems
      ? `Showing ${start}–${end} of ${totalItems} orders`
      : "No orders to show";
    if (window.lucide) window.lucide.createIcons({ nodes: [ordersPagination] });
  };

  const render = () => {
    updateSummary();
    const filtered = getFilteredOrders();
    const totalPages = Math.ceil(filtered.length / pageSize);
    currentPage = totalPages ? Math.min(currentPage, totalPages) : 1;
    const pageOrders = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    document.getElementById("ordersResultCount").textContent = String(filtered.length);
    ordersTableBody.replaceChildren();
    if (filtered.length) {
      pageOrders.forEach((order) => ordersTableBody.append(renderOrderRow(order)));
    } else {
      const row = makeElement("tr");
      const cell = makeElement("td");
      cell.colSpan = 8;
      const empty = makeElement("div", "orders-empty");
      empty.append(makeElement("strong", "", "No orders match your search"), makeElement("p", "", "Try changing the filters or searching for a different order or customer."));
      const clearButton = makeElement("button", "secondary-button", "Clear filters");
      clearButton.type = "button";
      clearButton.dataset.action = "clear-filters";
      empty.append(clearButton);
      cell.append(empty);
      row.append(cell);
      ordersTableBody.append(row);
    }
    renderPagination(filtered.length, totalPages);
    if (window.lucide) window.lucide.createIcons({ nodes: [ordersTableBody] });
  };

  const appendDetailLine = (container, label, value, className) => {
    const line = makeElement("div", `order-total-line${className ? ` ${className}` : ""}`);
    line.append(makeElement("span", "", label), makeElement("strong", "", value));
    container.append(line);
  };

  const openDetails = (order, opener) => {
    currentOrderId = order.id;
    modalOpener = opener || document.activeElement;
    document.getElementById("orderDetailsTitle").textContent = `Order #${order.id}`;
    document.getElementById("orderDetailsSubtitle").textContent = `Placed ${formatDate(order.date)} · ${order.items.reduce((sum, item) => sum + item.quantity, 0)} items`;
    const content = document.getElementById("orderDetailsContent");
    content.replaceChildren();

    const totals = getTotals(order);
    const summary = makeElement("div", "order-details-summary");
    const orderCopy = makeElement("div");
    orderCopy.append(makeElement("strong", "", `Order #${order.id}`), makeElement("small", "", `Order date · ${formatDate(order.date)}`));
    const statuses = makeElement("div", "order-details-statuses");
    statuses.append(
      makeElement("span", `order-status-badge status-${slug(order.status)}`, order.status),
      makeElement("span", `payment-badge payment-${slug(order.paymentStatus)}`, order.paymentStatus)
    );
    summary.append(orderCopy, statuses);

    const infoGrid = makeElement("div", "order-details-grid");
    const customerCard = makeElement("section", "order-detail-card");
    customerCard.append(makeElement("h3", "", "Customer information"));
    customerCard.append(makeElement("p", "", order.customer.name), makeElement("p", "", order.customer.email), makeElement("p", "", order.customer.phone));
    const addressCard = makeElement("section", "order-detail-card");
    addressCard.append(makeElement("h3", "", "Delivery address"));
    const addressLines = [
      order.address.line1,
      order.address.line2,
      `${order.address.city}, ${order.address.region} ${order.address.postalCode}`,
      order.address.country
    ].filter(Boolean);
    addressLines.forEach((line) => addressCard.append(makeElement("p", "", line)));
    infoGrid.append(customerCard, addressCard);

    const itemSection = makeElement("section", "order-items-section");
    itemSection.append(makeElement("h3", "", "Ordered products"));
    const itemTable = makeElement("table", "order-detail-items");
    const itemHead = document.createElement("thead");
    const itemHeadRow = document.createElement("tr");
    ["PRODUCT", "QTY", "PRICE", "TOTAL"].forEach((label) => itemHeadRow.append(makeElement("th", "", label)));
    itemHead.append(itemHeadRow);
    const itemBody = document.createElement("tbody");
    order.items.forEach((item) => {
      const row = document.createElement("tr");
      const productCell = makeElement("td");
      const product = makeElement("span", "order-item-product");
      const image = makeElement("img");
      image.src = item.image;
      image.alt = "";
      const copy = makeElement("span");
      copy.append(makeElement("strong", "", item.name), makeElement("small", "", item.sku));
      product.append(image, copy);
      productCell.append(product);
      row.append(productCell, makeElement("td", "", String(item.quantity)), makeElement("td", "", formatMoney(item.price)), makeElement("td", "", formatMoney(item.price * item.quantity)));
      itemBody.append(row);
    });
    itemTable.append(itemHead, itemBody);
    itemSection.append(itemTable);

    const detailGrid = makeElement("div", "order-details-grid");
    const paymentCard = makeElement("section", "order-detail-card");
    paymentCard.append(makeElement("h3", "", "Payment details"));
    paymentCard.append(makeElement("p", "", `Method: ${order.paymentMethod}`), makeElement("p", "", `Payment status: ${order.paymentStatus}`), makeElement("p", "", `Reference: ${order.paymentReference}`));
    const totalsCard = makeElement("section", "order-detail-card");
    totalsCard.append(makeElement("h3", "", "Order totals"));
    const totalsList = makeElement("div", "order-totals");
    appendDetailLine(totalsList, "Subtotal", formatMoney(totals.subtotal));
    appendDetailLine(totalsList, "Shipping", totals.shipping === 0 ? "Free" : formatMoney(totals.shipping));
    appendDetailLine(totalsList, "Tax", formatMoney(totals.tax));
    if (totals.discount) appendDetailLine(totalsList, "Discount", `−${formatMoney(totals.discount)}`, "discount");
    appendDetailLine(totalsList, "Total", formatMoney(totals.total), "grand-total");
    totalsCard.append(totalsList);
    detailGrid.append(paymentCard, totalsCard);

    content.append(summary, infoGrid, itemSection, detailGrid);
    if (order.note) {
      const note = makeElement("div", "order-note");
      note.append(makeElement("strong", "", "Order note: "), document.createTextNode(order.note));
      content.append(note);
    }
    detailsModal.hidden = false;
    body.classList.add("modal-open");
    if (window.lucide) window.lucide.createIcons({ nodes: [detailsModal] });
    detailsModal.querySelector("[data-close-order-details]").focus();
  };

  const closeDetails = () => {
    detailsModal.hidden = true;
    body.classList.remove("modal-open");
    currentOrderId = null;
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
      ordersSearch.focus();
    }
    if (event.key === "Escape") {
      closePopovers();
      closeMobileMenu();
      if (!detailsModal.hidden) closeDetails();
      if (window.matchMedia("(max-width: 600px)").matches && !ordersSearch.value.trim()) searchWrap.classList.remove("search-expanded");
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

  ordersSearch.addEventListener("input", () => {
    currentPage = 1;
    render();
  });
  searchWrap.addEventListener("click", (event) => {
    if (window.matchMedia("(max-width: 600px)").matches && !searchWrap.classList.contains("search-expanded")) {
      event.preventDefault();
      searchWrap.classList.add("search-expanded");
      ordersSearch.focus();
    }
  });
  ordersSearch.addEventListener("blur", () => {
    if (!ordersSearch.value.trim()) searchWrap.classList.remove("search-expanded");
  });
  [orderStatusFilter, paymentStatusFilter, ordersSort].forEach((control) => {
    control.addEventListener("change", () => {
      currentPage = 1;
      render();
    });
  });

  ordersTableBody.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    if (actionButton.dataset.action === "clear-filters") {
      ordersSearch.value = "";
      orderStatusFilter.value = "";
      paymentStatusFilter.value = "";
      ordersSort.value = "date-desc";
      currentPage = 1;
      render();
      return;
    }
    const row = actionButton.closest("[data-order-id]");
    const order = orders.find((item) => item.id === row?.dataset.orderId);
    if (order && actionButton.dataset.action === "view") openDetails(order, actionButton);
  });

  ordersTableBody.addEventListener("change", (event) => {
    const statusSelect = event.target.closest("[data-order-status-id]");
    if (!statusSelect) return;
    const order = orders.find((item) => item.id === statusSelect.dataset.orderStatusId);
    if (!order) return;
    const previousStatus = order.status;
    const nextStatus = statusSelect.value;
    if (nextStatus === previousStatus) return;
    if (!window.confirm(`Update order #${order.id} from ${previousStatus} to ${nextStatus}?`)) {
      render();
      return;
    }
    order.status = nextStatus;
    render();
    showToast(`Order #${order.id} status updated to ${nextStatus}.`);
  });

  document.querySelectorAll("[data-close-order-details]").forEach((button) => button.addEventListener("click", closeDetails));
  detailsModal.addEventListener("click", (event) => {
    if (event.target === detailsModal) closeDetails();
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
