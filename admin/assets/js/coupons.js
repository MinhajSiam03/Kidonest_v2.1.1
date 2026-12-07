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
  const couponSearch = document.getElementById("couponSearch");
  const searchWrap = couponSearch.closest(".coupons-global-search");
  const statusFilter = document.getElementById("couponStatusFilter");
  const typeFilter = document.getElementById("couponTypeFilter");
  const sortControl = document.getElementById("couponsSort");
  const tableBody = document.getElementById("couponsTableBody");
  const pagination = document.getElementById("couponsPagination");
  const modal = document.getElementById("couponModal");
  const form = document.getElementById("couponForm");
  const errorRegion = document.getElementById("couponFormError");
  const toastRegion = document.getElementById("toastRegion");
  const pageSize = 6;

  const coupons = [
    { id: 1, code: "WINTER15", type: "percentage", value: 15, minimum: 25, usageLimit: 200, usedCount: 124, expiry: "2027-01-31", status: "Active" },
    { id: 2, code: "TINY10", type: "fixed", value: 10, minimum: 50, usageLimit: 100, usedCount: 65, expiry: "2027-02-14", status: "Active" },
    { id: 3, code: "PLAY20", type: "percentage", value: 20, minimum: 75, usageLimit: 150, usedCount: 148, expiry: "2027-01-15", status: "Active" },
    { id: 4, code: "FIRST5", type: "fixed", value: 5, minimum: 30, usageLimit: 0, usedCount: 215, expiry: "2027-03-01", status: "Active" },
    { id: 5, code: "SPRING25", type: "percentage", value: 25, minimum: 80, usageLimit: 80, usedCount: 33, expiry: "2027-04-15", status: "Active" },
    { id: 6, code: "SHIPFREE", type: "fixed", value: 8, minimum: 60, usageLimit: 300, usedCount: 291, expiry: "2027-02-02", status: "Active" },
    { id: 7, code: "VIP30", type: "percentage", value: 30, minimum: 120, usageLimit: 50, usedCount: 50, expiry: "2027-01-05", status: "Active" },
    { id: 8, code: "SUMMER12", type: "percentage", value: 12, minimum: 45, usageLimit: 250, usedCount: 250, expiry: "2026-09-01", status: "Inactive" },
    { id: 9, code: "BACK2SCHOOL", type: "percentage", value: 15, minimum: 65, usageLimit: 200, usedCount: 200, expiry: "2026-10-10", status: "Inactive" },
    { id: 10, code: "HELLO8", type: "fixed", value: 8, minimum: 40, usageLimit: 120, usedCount: 98, expiry: "2026-12-30", status: "Active" },
    { id: 11, code: "COZY40", type: "percentage", value: 40, minimum: 150, usageLimit: 25, usedCount: 12, expiry: "2027-02-28", status: "Active" },
    { id: 12, code: "FAMILY15", type: "percentage", value: 15, minimum: 90, usageLimit: 120, usedCount: 32, expiry: "2026-11-18", status: "Inactive" }
  ];

  let currentPage = 1;
  let nextId = 13;
  let editingCouponId = null;
  let modalOpener = null;

  if (window.lucide) window.lucide.createIcons();

  const makeElement = (tagName, className, text) => {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const makeActionButton = (action, label, icon, extraClass = "") => {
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

  const formatMoney = (value) => `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const formatDate = (dateString) => new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const todayString = () => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  };
  const typeLabel = (type) => type === "percentage" ? "Percentage" : "Fixed amount";
  const valueLabel = (coupon) => coupon.type === "percentage" ? `${coupon.value}%` : formatMoney(coupon.value);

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
    const now = todayString();
    const soon = new Date();
    soon.setDate(soon.getDate() + 30);
    const soonString = `${soon.getFullYear()}-${String(soon.getMonth() + 1).padStart(2, "0")}-${String(soon.getDate()).padStart(2, "0")}`;
    document.getElementById("totalCouponsValue").textContent = String(coupons.length);
    document.getElementById("activeCouponsValue").textContent = String(coupons.filter((coupon) => coupon.status === "Active").length);
    document.getElementById("couponRedemptionsValue").textContent = String(coupons.reduce((sum, coupon) => sum + coupon.usedCount, 0));
    document.getElementById("couponsExpiringValue").textContent = String(coupons.filter((coupon) => coupon.status === "Active" && coupon.expiry >= now && coupon.expiry <= soonString).length);
  };

  const getFilteredCoupons = () => {
    const query = couponSearch.value.trim().toUpperCase();
    const status = statusFilter.value;
    const type = typeFilter.value;
    const filtered = coupons.filter((coupon) => (!query || coupon.code.includes(query)) && (!status || coupon.status === status) && (!type || coupon.type === type));
    const sorters = {
      "code-asc": (a, b) => a.code.localeCompare(b.code),
      "code-desc": (a, b) => b.code.localeCompare(a.code),
      "value-desc": (a, b) => b.value - a.value || a.code.localeCompare(b.code),
      "value-asc": (a, b) => a.value - b.value || a.code.localeCompare(b.code),
      "expiry-asc": (a, b) => a.expiry.localeCompare(b.expiry),
      "expiry-desc": (a, b) => b.expiry.localeCompare(a.expiry),
      "used-desc": (a, b) => b.usedCount - a.usedCount || a.code.localeCompare(b.code)
    };
    filtered.sort(sorters[sortControl.value] || sorters["code-asc"]);
    return filtered;
  };

  const renderCouponRow = (coupon) => {
    const row = makeElement("tr");
    row.dataset.couponId = String(coupon.id);
    row.append(
      makeElement("td", "", ""),
      makeElement("td", "coupon-type-label", typeLabel(coupon.type)),
      makeElement("td", "coupon-discount-value", valueLabel(coupon)),
      makeElement("td", "", coupon.minimum === 0 ? "No minimum" : formatMoney(coupon.minimum)),
      makeElement("td", "", coupon.usageLimit === 0 ? "Unlimited" : coupon.usageLimit.toLocaleString("en-US")),
      makeElement("td", "coupon-usage-count", coupon.usedCount.toLocaleString("en-US")),
      makeElement("td", "", formatDate(coupon.expiry))
    );
    row.firstElementChild.append(makeElement("span", "coupon-code", coupon.code));

    const statusCell = makeElement("td");
    const statusButton = makeElement("button", `coupon-status-toggle status-${coupon.status.toLowerCase()}`, coupon.status);
    statusButton.type = "button";
    statusButton.dataset.action = "toggle-status";
    statusButton.setAttribute("aria-label", `${coupon.status === "Active" ? "Deactivate" : "Activate"} coupon ${coupon.code}`);
    statusCell.append(statusButton);
    row.append(statusCell);

    const actionsCell = makeElement("td");
    const actions = makeElement("span", "coupon-actions");
    actions.append(
      makeActionButton("edit", `Edit coupon ${coupon.code}`, "pencil"),
      makeActionButton("delete", `Delete coupon ${coupon.code}`, "trash-2", "delete-coupon-button")
    );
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
    document.getElementById("couponsPageCount").textContent = totalItems
      ? `Showing ${start}–${end} of ${totalItems} coupons`
      : "No coupons to show";
    if (window.lucide) window.lucide.createIcons({ nodes: [pagination] });
  };

  const render = () => {
    updateSummary();
    const filtered = getFilteredCoupons();
    const totalPages = Math.ceil(filtered.length / pageSize);
    currentPage = totalPages ? Math.min(currentPage, totalPages) : 1;
    const pageCoupons = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    document.getElementById("couponsResultCount").textContent = String(filtered.length);
    tableBody.replaceChildren();
    if (filtered.length) {
      pageCoupons.forEach((coupon) => tableBody.append(renderCouponRow(coupon)));
    } else {
      const row = makeElement("tr");
      const cell = makeElement("td");
      cell.colSpan = 9;
      const empty = makeElement("div", "coupons-empty");
      empty.append(makeElement("strong", "", "No coupons match your search"), makeElement("p", "", "Try changing the filters or searching for another coupon code."));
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

  const setValueLabel = () => {
    const isPercentage = document.getElementById("couponType").value === "percentage";
    const label = document.getElementById("couponValueLabel");
    label.replaceChildren(document.createTextNode(`Discount value (${isPercentage ? "%" : "$"}) `), makeElement("b", "", "*"));
    document.getElementById("couponValue").placeholder = isPercentage ? "15" : "10.00";
    document.getElementById("couponValue").max = isPercentage ? "100" : "";
  };

  const closeModal = () => {
    modal.hidden = true;
    body.classList.remove("modal-open");
    editingCouponId = null;
    errorRegion.hidden = true;
    form.reset();
    document.getElementById("couponUsedCount").value = "0";
    if (modalOpener) modalOpener.focus();
  };

  const openModal = (coupon, opener) => {
    editingCouponId = coupon ? coupon.id : null;
    modalOpener = opener || document.activeElement;
    errorRegion.hidden = true;
    form.reset();
    document.getElementById("couponModalTitle").textContent = coupon ? "Edit coupon" : "Add coupon";
    document.getElementById("couponModalSubtitle").textContent = coupon
      ? `Update the details for ${coupon.code}.`
      : "Set up a fictional sample promotion.";
    document.getElementById("saveCouponButton").textContent = coupon ? "Save changes" : "Save coupon";
    document.getElementById("couponCode").value = coupon ? coupon.code : "";
    document.getElementById("couponType").value = coupon ? coupon.type : "percentage";
    document.getElementById("couponValue").value = coupon ? String(coupon.value) : "";
    document.getElementById("couponMinimum").value = coupon ? String(coupon.minimum) : "0";
    document.getElementById("couponUsageLimit").value = coupon ? String(coupon.usageLimit) : "0";
    document.getElementById("couponUsedCount").value = coupon ? String(coupon.usedCount) : "0";
    document.getElementById("couponExpiry").value = coupon ? coupon.expiry : "";
    document.getElementById("couponStatus").value = coupon ? coupon.status : "Active";
    setValueLabel();
    modal.hidden = false;
    body.classList.add("modal-open");
    if (window.lucide) window.lucide.createIcons({ nodes: [modal] });
    document.getElementById("couponCode").focus();
  };

  const validateCoupon = (coupon) => {
    const code = document.getElementById("couponCode").value.trim().toUpperCase();
    const type = document.getElementById("couponType").value;
    const value = Number(document.getElementById("couponValue").value);
    const minimum = Number(document.getElementById("couponMinimum").value || 0);
    const usageLimit = Number(document.getElementById("couponUsageLimit").value || 0);
    const usedCount = coupon ? coupon.usedCount : 0;
    const expiry = document.getElementById("couponExpiry").value;
    const status = document.getElementById("couponStatus").value;
    if (!/^[A-Z0-9][A-Z0-9_-]{2,19}$/.test(code)) return { error: "Enter a unique code with 3–20 letters, numbers, hyphens, or underscores." };
    if (coupons.some((item) => item.code === code && item.id !== coupon?.id)) return { error: "That coupon code is already in use." };
    if (!Number.isFinite(value) || value <= 0 || (type === "percentage" && value > 100)) return { error: type === "percentage" ? "Percentage discounts must be greater than 0 and no more than 100%." : "Enter a fixed discount greater than 0." };
    if (!Number.isFinite(minimum) || minimum < 0) return { error: "Minimum order amount cannot be negative." };
    if (!Number.isInteger(usageLimit) || usageLimit < 0) return { error: "Usage limit must be a whole number of 0 or more." };
    if (usageLimit > 0 && usageLimit < usedCount) return { error: "Usage limit cannot be lower than the coupon's used count." };
    if (!expiry || !/^\d{4}-\d{2}-\d{2}$/.test(expiry) || Number.isNaN(new Date(`${expiry}T00:00:00`).getTime())) return { error: "Choose a valid expiry date." };
    if (status === "Active" && expiry < todayString()) return { error: "An active coupon must expire today or later." };
    return { coupon: { id: coupon ? coupon.id : nextId, code, type, value, minimum, usageLimit, usedCount, expiry, status } };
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
      couponSearch.focus();
    }
    if (event.key === "Escape") {
      closePopovers();
      closeMobileMenu();
      if (!modal.hidden) closeModal();
      if (window.matchMedia("(max-width: 600px)").matches && !couponSearch.value.trim()) searchWrap.classList.remove("search-expanded");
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

  couponSearch.addEventListener("input", () => {
    currentPage = 1;
    render();
  });
  searchWrap.addEventListener("click", (event) => {
    if (window.matchMedia("(max-width: 600px)").matches && !searchWrap.classList.contains("search-expanded")) {
      event.preventDefault();
      searchWrap.classList.add("search-expanded");
      couponSearch.focus();
    }
  });
  couponSearch.addEventListener("blur", () => {
    if (!couponSearch.value.trim()) searchWrap.classList.remove("search-expanded");
  });
  [statusFilter, typeFilter, sortControl].forEach((control) => {
    control.addEventListener("change", () => {
      currentPage = 1;
      render();
    });
  });

  document.getElementById("addCouponButton").addEventListener("click", (event) => openModal(null, event.currentTarget));
  document.getElementById("couponType").addEventListener("change", setValueLabel);
  document.querySelectorAll("[data-close-coupon-modal]").forEach((button) => button.addEventListener("click", closeModal));
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  tableBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "clear-filters") {
      couponSearch.value = "";
      statusFilter.value = "";
      typeFilter.value = "";
      sortControl.value = "code-asc";
      currentPage = 1;
      render();
      return;
    }
    const row = button.closest("[data-coupon-id]");
    const coupon = coupons.find((item) => String(item.id) === row?.dataset.couponId);
    if (!coupon) return;
    if (button.dataset.action === "edit") {
      openModal(coupon, button);
      return;
    }
    if (button.dataset.action === "toggle-status") {
      const nextStatus = coupon.status === "Active" ? "Inactive" : "Active";
      if (nextStatus === "Active" && coupon.expiry < todayString()) {
        showToast(`Update the expiry date before activating ${coupon.code}.`);
        return;
      }
      if (!window.confirm(`${nextStatus === "Active" ? "Activate" : "Deactivate"} coupon ${coupon.code}?`)) return;
      coupon.status = nextStatus;
      render();
      showToast(`${coupon.code} is now ${nextStatus.toLowerCase()}.`);
      return;
    }
    if (button.dataset.action === "delete") {
      if (!window.confirm(`Delete coupon ${coupon.code}? This action cannot be undone.`)) return;
      coupons.splice(coupons.indexOf(coupon), 1);
      render();
      showToast(`${coupon.code} was deleted.`);
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const coupon = coupons.find((item) => item.id === editingCouponId);
    const result = validateCoupon(coupon);
    if (result.error) {
      errorRegion.textContent = result.error;
      errorRegion.hidden = false;
      showToast(result.error);
      return;
    }
    if (coupon) {
      Object.assign(coupon, result.coupon);
      showToast(`${coupon.code} was updated.`);
    } else {
      coupons.push(result.coupon);
      nextId += 1;
      showToast(`${result.coupon.code} was created.`);
    }
    currentPage = 1;
    closeModal();
    render();
  });

  render();
})();
