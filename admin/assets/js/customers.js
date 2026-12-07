(() => {
  const body = document.body;
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mobileScrim = document.getElementById("mobileScrim");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const notificationToggle = document.getElementById("notificationToggle");
  const profileToggle = document.getElementById("profileToggle");
  const notificationMenu = document.getElementById("notificationMenu");
  const profileMenu = document.getElementById("profileMenu");
  const popovers = [notificationMenu, profileMenu];
  const customerSearch = document.getElementById("customerSearch");
  const searchWrap = customerSearch.closest(".customers-global-search");
  const statusFilter = document.getElementById("customerStatusFilter");
  const sortControl = document.getElementById("customersSort");
  const tableBody = document.getElementById("customersTableBody");
  const pagination = document.getElementById("customersPagination");
  const detailsModal = document.getElementById("customerDetailsModal");
  const toastRegion = document.getElementById("toastRegion");
  const pageSize = 6;

  const customers = [
    { id: "CUS-1201", name: "Olivia Bennett", email: "olivia.bennett@example.com", phone: "(555) 010-2042", orders: 2, spent: 136, registered: "2025-03-16", status: "Active", city: "Seattle, WA", history: [{ id: "KN-2048", date: "2026-12-03", items: "Cloud-soft cotton set", total: 68, status: "Processing" }, { id: "KN-2044", date: "2026-12-01", items: "Cloud-soft cotton set", total: 68, status: "Delivered" }] },
    { id: "CUS-1202", name: "Noah Williams", email: "noah.williams@example.com", phone: "(555) 010-2043", orders: 2, spent: 84.5, registered: "2025-05-22", status: "Active", city: "Austin, TX", history: [{ id: "KN-2047", date: "2026-12-03", items: "Little explorer romper", total: 42.5, status: "Shipped" }, { id: "KN-2039", date: "2026-11-18", items: "Everyday Explorer Tee", total: 42, status: "Delivered" }] },
    { id: "CUS-1203", name: "Sarah Mitchell", email: "sarah.mitchell@example.com", phone: "(555) 010-2041", orders: 1, spent: 82.44, registered: "2026-01-08", status: "Active", city: "Portland, OR", history: [{ id: "KN-2052", date: "2026-12-06", items: "Explorer Tee, Baby Romper", total: 82.44, status: "Processing" }] },
    { id: "CUS-1204", name: "Mia Collins", email: "mia.collins@example.com", phone: "(555) 010-2047", orders: 1, spent: 68, registered: "2024-11-02", status: "Active", city: "Columbus, OH", history: [{ id: "KN-2044", date: "2026-12-01", items: "Cloud-soft cotton set", total: 68, status: "Delivered" }] },
    { id: "CUS-1205", name: "Ava Thompson", email: "ava.thompson@example.com", phone: "(555) 010-2045", orders: 1, spent: 54, registered: "2025-09-11", status: "Active", city: "Madison, WI", history: [{ id: "KN-2046", date: "2026-12-02", items: "Everyday knit cardigan", total: 54, status: "Delivered" }] },
    { id: "CUS-1206", name: "Ethan Parker", email: "ethan.parker@example.com", phone: "(555) 010-2046", orders: 1, spent: 38, registered: "2026-02-14", status: "Active", city: "Raleigh, NC", history: [{ id: "KN-2045", date: "2026-12-02", items: "Play-all-day set", total: 38, status: "Pending" }] },
    { id: "CUS-1207", name: "Sofia Ramirez", email: "sofia.ramirez@example.com", phone: "(555) 010-2049", orders: 2, spent: 40.6, registered: "2025-07-30", status: "Active", city: "Phoenix, AZ", history: [{ id: "KN-2042", date: "2026-11-29", items: "First Steps Bodysuit", total: 40.6, status: "Delivered" }, { id: "KN-2036", date: "2026-11-12", items: "Baby essentials set", total: 0, status: "Cancelled" }] },
    { id: "CUS-1208", name: "Liam Carter", email: "liam.carter@example.com", phone: "(555) 010-2048", orders: 1, spent: 0, registered: "2024-08-19", status: "Inactive", city: "Minneapolis, MN", history: [{ id: "KN-2043", date: "2026-11-30", items: "Weekend Play Overalls", total: 0, status: "Cancelled" }] },
    { id: "CUS-1209", name: "Priya Shah", email: "priya.shah@example.com", phone: "(555) 010-2044", orders: 1, spent: 55, registered: "2025-12-04", status: "Active", city: "Denver, CO", history: [{ id: "KN-2040", date: "2026-11-20", items: "Petal Pocket Tunic, Leggings", total: 55, status: "Delivered" }] },
    { id: "CUS-1210", name: "Ella James", email: "ella.james@example.com", phone: "(555) 010-2050", orders: 1, spent: 45, registered: "2025-01-25", status: "Active", city: "Nashville, TN", history: [{ id: "KN-2041", date: "2026-11-28", items: "Fresh Start Hoodie", total: 45, status: "Delivered" }] },
    { id: "CUS-1211", name: "Harper Lee", email: "harper.lee@example.com", phone: "(555) 010-2051", orders: 3, spent: 142, registered: "2024-06-10", status: "Active", city: "Brooklyn, NY", history: [{ id: "KN-2037", date: "2026-11-14", items: "Meadow Dress", total: 48, status: "Delivered" }, { id: "KN-2018", date: "2026-09-02", items: "Soft cotton cardigan", total: 54, status: "Delivered" }, { id: "KN-2006", date: "2026-07-12", items: "Playwear bundle", total: 40, status: "Delivered" }] },
    { id: "CUS-1212", name: "Mateo Brooks", email: "mateo.brooks@example.com", phone: "(555) 010-2052", orders: 0, spent: 0, registered: "2026-10-05", status: "Inactive", city: "Chicago, IL", history: [] }
  ];

  let currentPage = 1;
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

  const formatMoney = (value) => `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const formatDate = (dateString) => new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const statusClass = (status) => status.toLowerCase();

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

  const updateSummary = () => {
    document.getElementById("totalCustomersValue").textContent = String(customers.length);
    document.getElementById("activeCustomersValue").textContent = String(customers.filter((customer) => customer.status === "Active").length);
    document.getElementById("inactiveCustomersValue").textContent = String(customers.filter((customer) => customer.status === "Inactive").length);
    document.getElementById("customerLifetimeValue").textContent = formatMoney(customers.reduce((sum, customer) => sum + customer.spent, 0));
  };

  const getFilteredCustomers = () => {
    const query = customerSearch.value.trim().toLowerCase();
    const status = statusFilter.value;
    const filtered = customers.filter((customer) => {
      const matchesQuery = !query || [customer.name, customer.email, customer.phone].some((value) => value.toLowerCase().includes(query));
      return matchesQuery && (!status || customer.status === status);
    });
    const sorters = {
      "name-asc": (a, b) => a.name.localeCompare(b.name),
      "name-desc": (a, b) => b.name.localeCompare(a.name),
      "orders-desc": (a, b) => b.orders - a.orders || a.name.localeCompare(b.name),
      "spent-desc": (a, b) => b.spent - a.spent || a.name.localeCompare(b.name),
      "spent-asc": (a, b) => a.spent - b.spent || a.name.localeCompare(b.name),
      "registered-desc": (a, b) => b.registered.localeCompare(a.registered),
      "registered-asc": (a, b) => a.registered.localeCompare(b.registered)
    };
    filtered.sort(sorters[sortControl.value] || sorters["name-asc"]);
    return filtered;
  };

  const renderCustomerRow = (customer) => {
    const row = makeElement("tr");
    row.dataset.customerId = customer.id;
    const initials = customer.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
    const tones = ["", "peach", "mint", "blue", "yellow", "rose"];
    const tone = tones[customers.indexOf(customer) % tones.length];

    row.append(makeElement("td", "customer-id", customer.id));
    const identityCell = makeElement("td");
    const identity = makeElement("div", "customer-table-cell");
    identity.append(makeElement("span", `customer-table-avatar ${tone}`, initials));
    const copy = makeElement("span", "customer-table-copy");
    copy.append(makeElement("strong", "", customer.name));
    identity.append(copy);
    identityCell.append(identity);
    row.append(identityCell, makeElement("td", "", customer.email), makeElement("td", "", customer.phone), makeElement("td", "", String(customer.orders)), makeElement("td", "customer-order-total", formatMoney(customer.spent)), makeElement("td", "", formatDate(customer.registered)));

    const statusCell = makeElement("td");
    const statusButton = makeElement("button", `customer-status-toggle status-${statusClass(customer.status)}`, customer.status);
    statusButton.type = "button";
    statusButton.dataset.action = "toggle-status";
    statusButton.dataset.customerId = customer.id;
    statusButton.setAttribute("aria-label", `Set ${customer.name} to ${customer.status === "Active" ? "inactive" : "active"}`);
    statusCell.append(statusButton);
    row.append(statusCell);

    const actionsCell = makeElement("td");
    const actions = makeElement("span", "customer-actions");
    actions.append(makeIconButton("view", `View ${customer.name}`, "eye"));
    actionsCell.append(actions);
    row.append(actionsCell);
    return row;
  };

  const renderPagination = (totalItems, totalPages) => {
    pagination.replaceChildren();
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
      pagination.append(button);
    };
    addButton("‹", Math.max(1, currentPage - 1), currentPage <= 1, "Previous page");
    for (let page = 1; page <= totalPages; page += 1) addButton(String(page), page, false, `Page ${page}`);
    addButton("›", Math.min(totalPages || 1, currentPage + 1), currentPage >= totalPages, "Next page");
    const start = totalItems ? (currentPage - 1) * pageSize + 1 : 0;
    const end = Math.min(currentPage * pageSize, totalItems);
    document.getElementById("customersPageCount").textContent = totalItems
      ? `Showing ${start}–${end} of ${totalItems} customers`
      : "No customers to show";
    if (window.lucide) window.lucide.createIcons({ nodes: [pagination] });
  };

  const render = () => {
    updateSummary();
    const filtered = getFilteredCustomers();
    const totalPages = Math.ceil(filtered.length / pageSize);
    currentPage = totalPages ? Math.min(currentPage, totalPages) : 1;
    const pageCustomers = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    document.getElementById("customersResultCount").textContent = String(filtered.length);
    tableBody.replaceChildren();
    if (filtered.length) {
      pageCustomers.forEach((customer) => tableBody.append(renderCustomerRow(customer)));
    } else {
      const row = makeElement("tr");
      const cell = makeElement("td");
      cell.colSpan = 9;
      const empty = makeElement("div", "customers-empty");
      empty.append(makeElement("strong", "", "No customers match your search"), makeElement("p", "", "Try changing the status filter or searching for a different customer."));
      const clearButton = makeElement("button", "secondary-button", "Clear filters");
      clearButton.type = "button";
      clearButton.dataset.action = "clear-filters";
      empty.append(clearButton);
      cell.append(empty);
      row.append(cell);
      tableBody.append(row);
    }
    renderPagination(filtered.length, totalPages);
    if (window.lucide) window.lucide.createIcons({ nodes: [tableBody] });
  };

  const openDetails = (customer, opener) => {
    modalOpener = opener || document.activeElement;
    document.getElementById("customerDetailsTitle").textContent = customer.name;
    document.getElementById("customerDetailsSubtitle").textContent = `${customer.id} · Joined ${formatDate(customer.registered)}`;
    const content = document.getElementById("customerDetailsContent");
    content.replaceChildren();

    const summary = makeElement("div", "customer-profile-summary");
    const initials = customer.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
    const avatar = makeElement("span", "customer-profile-avatar", initials);
    const identity = makeElement("div");
    identity.append(makeElement("strong", "", customer.name), makeElement("small", "", `${customer.orders} order${customer.orders === 1 ? "" : "s"} · ${formatMoney(customer.spent)} total spent`));
    const status = makeElement("span", `customer-status-badge customer-profile-status status-${statusClass(customer.status)}`, customer.status);
    summary.append(avatar, identity, status);

    const detailsGrid = makeElement("div", "customer-details-grid");
    const contactCard = makeElement("section", "customer-detail-card");
    contactCard.append(makeElement("h3", "", "Contact information"));
    contactCard.append(makeElement("p", "", customer.email), makeElement("p", "", customer.phone));
    const accountCard = makeElement("section", "customer-detail-card");
    accountCard.append(makeElement("h3", "", "Account overview"));
    accountCard.append(makeElement("p", "", `Customer ID: ${customer.id}`), makeElement("p", "", `Registered: ${formatDate(customer.registered)}`), makeElement("p", "", `Location: ${customer.city}`));
    detailsGrid.append(contactCard, accountCard);

    const historySection = makeElement("section", "customer-history-section");
    historySection.append(makeElement("h3", "", "Order history"));
    if (customer.history.length) {
      const historyTable = makeElement("table", "customer-history-table");
      const head = document.createElement("thead");
      const headRow = document.createElement("tr");
      ["ORDER ID", "DATE", "ITEMS", "TOTAL", "STATUS"].forEach((label) => headRow.append(makeElement("th", "", label)));
      head.append(headRow);
      const tableRows = document.createElement("tbody");
      customer.history.forEach((order) => {
        const row = document.createElement("tr");
        row.append(makeElement("td", "customer-history-id", `#${order.id}`), makeElement("td", "", formatDate(order.date)), makeElement("td", "", order.items), makeElement("td", "", formatMoney(order.total)), makeElement("td", "", ""));
        const statusCell = row.lastElementChild;
        statusCell.append(makeElement("span", `customer-history-status status-${statusClass(order.status)}`, order.status));
        tableRows.append(row);
      });
      historyTable.append(head, tableRows);
      historySection.append(historyTable);
    } else {
      historySection.append(makeElement("p", "customer-history-empty", "No sample orders are linked to this customer yet."));
    }

    content.append(summary, detailsGrid, historySection);
    detailsModal.hidden = false;
    body.classList.add("modal-open");
    if (window.lucide) window.lucide.createIcons({ nodes: [detailsModal] });
    detailsModal.querySelector("[data-close-customer-details]").focus();
  };

  const closeDetails = () => {
    detailsModal.hidden = true;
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
      customerSearch.focus();
    }
    if (event.key === "Escape") {
      closePopovers();
      closeMobileMenu();
      if (!detailsModal.hidden) closeDetails();
      if (window.matchMedia("(max-width: 600px)").matches && !customerSearch.value.trim()) searchWrap.classList.remove("search-expanded");
    }
  });
  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(`${link.dataset.module} is a visual placeholder in this preview.`);
      closeMobileMenu();
    });
  });
  document.querySelectorAll("[data-toast]").forEach((button) => {
    button.addEventListener("click", () => {
      showToast(button.dataset.toast);
      closePopovers();
    });
  });

  customerSearch.addEventListener("input", () => {
    currentPage = 1;
    render();
  });
  searchWrap.addEventListener("click", (event) => {
    if (window.matchMedia("(max-width: 600px)").matches && !searchWrap.classList.contains("search-expanded")) {
      event.preventDefault();
      searchWrap.classList.add("search-expanded");
      customerSearch.focus();
    }
  });
  customerSearch.addEventListener("blur", () => {
    if (!customerSearch.value.trim()) searchWrap.classList.remove("search-expanded");
  });
  [statusFilter, sortControl].forEach((control) => {
    control.addEventListener("change", () => {
      currentPage = 1;
      render();
    });
  });

  tableBody.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const customer = customers.find((item) => item.id === actionButton.dataset.customerId || item.id === actionButton.closest("[data-customer-id]")?.dataset.customerId);
    if (actionButton.dataset.action === "clear-filters") {
      customerSearch.value = "";
      statusFilter.value = "";
      sortControl.value = "name-asc";
      currentPage = 1;
      render();
      return;
    }
    if (!customer) return;
    if (actionButton.dataset.action === "view") {
      openDetails(customer, actionButton);
      return;
    }
    if (actionButton.dataset.action === "toggle-status") {
      const nextStatus = customer.status === "Active" ? "Inactive" : "Active";
      if (!window.confirm(`Set ${customer.name}'s status to ${nextStatus.toLowerCase()}?`)) return;
      customer.status = nextStatus;
      render();
      showToast(`${customer.name} is now ${nextStatus.toLowerCase()}.`);
    }
  });

  document.querySelectorAll("[data-close-customer-details]").forEach((button) => button.addEventListener("click", closeDetails));
  detailsModal.addEventListener("click", (event) => {
    if (event.target === detailsModal) closeDetails();
  });

  render();
})();
