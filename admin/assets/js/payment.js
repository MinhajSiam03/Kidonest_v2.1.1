(() => {
  const methods = [
    { id: "bkash", name: "bKash", type: "Mobile financial service", mark: "bK", markClass: "", gateway: true, enabled: false },
    { id: "nagad", name: "Nagad", type: "Mobile financial service", mark: "N", markClass: "nagad-mark", gateway: true, enabled: false },
    { id: "rocket", name: "Rocket", type: "Mobile financial service", mark: "R", markClass: "rocket-mark", gateway: true, enabled: false },
    { id: "cod", name: "Cash on Delivery", type: "Offline payment", mark: "COD", markClass: "cod-mark", gateway: false, enabled: true }
  ];

  const transactions = [
    { id: "TXN-2026-1207-001", orderId: "KN-2088", customer: "Olivia Bennett", email: "olivia.bennett@example.test", method: "bKash", amount: 2450, date: "2026-12-07T10:42:00", status: "Paid", reference: "BK-TEST-640128", avatar: "OB", tone: "lilac" },
    { id: "TXN-2026-1207-002", orderId: "KN-2087", customer: "Noah Williams", email: "noah.williams@example.test", method: "Cash on Delivery", amount: 1890, date: "2026-12-07T09:18:00", status: "Pending", reference: "COD-PENDING", avatar: "NW", tone: "peach" },
    { id: "TXN-2026-1206-003", orderId: "KN-2086", customer: "Ava Thompson", email: "ava.thompson@example.test", method: "Nagad", amount: 3200, date: "2026-12-06T16:35:00", status: "Failed", reference: "NG-TEST-730912", avatar: "AT", tone: "mint" },
    { id: "TXN-2026-1206-004", orderId: "KN-2085", customer: "Ethan Parker", email: "ethan.parker@example.test", method: "Rocket", amount: 1575, date: "2026-12-06T14:12:00", status: "Paid", reference: "RK-TEST-518204", avatar: "EP", tone: "blue" },
    { id: "TXN-2026-1206-005", orderId: "KN-2084", customer: "Mia Collins", email: "mia.collins@example.test", method: "bKash", amount: 2890, date: "2026-12-06T11:03:00", status: "Refunded", reference: "BK-TEST-419825", avatar: "MC", tone: "yellow" },
    { id: "TXN-2026-1205-006", orderId: "KN-2083", customer: "Liam Foster", email: "liam.foster@example.test", method: "Cash on Delivery", amount: 1340, date: "2026-12-05T17:28:00", status: "Paid", reference: "COD-COLLECTED", avatar: "LF", tone: "lilac" },
    { id: "TXN-2026-1205-007", orderId: "KN-2082", customer: "Sofia Reed", email: "sofia.reed@example.test", method: "Nagad", amount: 4250, date: "2026-12-05T13:45:00", status: "Paid", reference: "NG-TEST-306117", avatar: "SR", tone: "peach" },
    { id: "TXN-2026-1204-008", orderId: "KN-2081", customer: "Lucas Gray", email: "lucas.gray@example.test", method: "Rocket", amount: 2190, date: "2026-12-04T15:22:00", status: "Pending", reference: "RK-TEST-982601", avatar: "LG", tone: "mint" },
    { id: "TXN-2026-1204-009", orderId: "KN-2080", customer: "Grace Lee", email: "grace.lee@example.test", method: "bKash", amount: 3675, date: "2026-12-04T10:16:00", status: "Failed", reference: "BK-TEST-826430", avatar: "GL", tone: "blue" },
    { id: "TXN-2026-1203-010", orderId: "KN-2079", customer: "Jack Turner", email: "jack.turner@example.test", method: "Cash on Delivery", amount: 1780, date: "2026-12-03T18:04:00", status: "Pending", reference: "COD-PENDING", avatar: "JT", tone: "yellow" },
    { id: "TXN-2026-1203-011", orderId: "KN-2078", customer: "Amelia Brooks", email: "amelia.brooks@example.test", method: "Nagad", amount: 2460, date: "2026-12-03T12:31:00", status: "Refunded", reference: "NG-TEST-440971", avatar: "AB", tone: "lilac" },
    { id: "TXN-2026-1202-012", orderId: "KN-2077", customer: "Henry Ward", email: "henry.ward@example.test", method: "Rocket", amount: 1985, date: "2026-12-02T16:08:00", status: "Paid", reference: "RK-TEST-219403", avatar: "HW", tone: "peach" },
    { id: "TXN-2026-1202-013", orderId: "KN-2076", customer: "Ella Price", email: "ella.price@example.test", method: "bKash", amount: 5120, date: "2026-12-02T09:52:00", status: "Paid", reference: "BK-TEST-903167", avatar: "EP", tone: "mint" },
    { id: "TXN-2026-1201-014", orderId: "KN-2075", customer: "Benjamin Cole", email: "benjamin.cole@example.test", method: "Cash on Delivery", amount: 2280, date: "2026-12-01T14:39:00", status: "Paid", reference: "COD-COLLECTED", avatar: "BC", tone: "blue" },
    { id: "TXN-2026-1130-015", orderId: "KN-2074", customer: "Chloe Ross", email: "chloe.ross@example.test", method: "Nagad", amount: 3050, date: "2026-11-30T11:21:00", status: "Pending", reference: "NG-TEST-661725", avatar: "CR", tone: "yellow" }
  ];

  const methodState = Object.fromEntries(methods.map((method) => [method.id, {
    enabled: method.enabled,
    provider: "native",
    mode: "sandbox",
    merchantId: "",
    instructions: ""
  }]));
  const pageSize = 5;
  let currentPage = 1;
  let activeConfigId = null;
  let lastModalTrigger = null;

  const paymentMethods = document.getElementById("paymentMethods");
  const enabledMethodCount = document.getElementById("enabledMethodCount");
  const transactionSearch = document.getElementById("transactionSearch");
  const methodFilter = document.getElementById("transactionMethodFilter");
  const statusFilter = document.getElementById("transactionStatusFilter");
  const sortSelect = document.getElementById("transactionSort");
  const tableBody = document.getElementById("transactionsTableBody");
  const emptyState = document.getElementById("transactionEmpty");
  const pageCount = document.getElementById("transactionsPageCount");
  const pagination = document.getElementById("transactionsPagination");
  const transactionTotal = document.getElementById("transactionTotal");
  const configModal = document.getElementById("paymentConfigModal");
  const configForm = document.getElementById("paymentConfigForm");
  const configContent = document.getElementById("paymentConfigContent");
  const detailsModal = document.getElementById("transactionDetailsModal");
  const detailsContent = document.getElementById("transactionDetailsContent");
  const toastRegion = document.getElementById("toastRegion");
  const body = document.body;
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mobileScrim = document.getElementById("mobileScrim");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const sidebar = document.getElementById("sidebar");

  if (window.lucide) window.lucide.createIcons();

  const formatAmount = (amount) => `BDT ${amount.toLocaleString("en-BD")}`;
  const formatDate = (date) => new Intl.DateTimeFormat("en", {
    month: "short",
    day: "2-digit",
    year: "numeric"
  }).format(new Date(date));
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);

  const showToast = (message) => {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastRegion.append(toast);
    window.setTimeout(() => toast.remove(), 3200);
  };

  const renderMethods = () => {
    paymentMethods.innerHTML = methods.map((method) => {
      const state = methodState[method.id];
      const enabled = state.enabled;
      const configState = method.gateway
        ? '<span class="method-config-state">Setup required</span>'
        : '<span class="method-config-state is-ready">No gateway needed</span>';
      return `<article class="payment-method-card${enabled ? "" : " is-disabled"}">
        <div class="payment-method-top">
          <div class="payment-method-brand">
            <span class="payment-method-mark ${method.markClass}" aria-hidden="true">${method.mark}</span>
            <div class="payment-method-name"><h3>${method.name}</h3><p>${method.type}</p></div>
          </div>
          <div class="method-toggle-wrap">
            <span>${enabled ? "Enabled" : "Disabled"}</span>
            <button class="method-toggle" type="button" role="switch" aria-checked="${enabled}" aria-label="${enabled ? "Disable" : "Enable"} ${method.name}" data-toggle-method="${method.id}"></button>
          </div>
        </div>
        <div class="payment-method-meta">
          <span class="method-status-line${enabled ? " is-enabled" : ""}">${enabled ? "Available at checkout" : "Hidden at checkout"}</span>
          ${configState}
          <button class="method-settings-button" type="button" data-config-method="${method.id}"><i data-lucide="settings-2"></i>Settings</button>
        </div>
      </article>`;
    }).join("");
    const enabledCount = methods.filter((method) => methodState[method.id].enabled).length;
    enabledMethodCount.textContent = `${enabledCount} of ${methods.length} enabled`;
    if (window.lucide) window.lucide.createIcons({ nodes: Array.from(paymentMethods.querySelectorAll("[data-lucide]")) });
  };

  const getVisibleTransactions = () => {
    const query = transactionSearch.value.trim().toLowerCase();
    const selectedMethod = methodFilter.value;
    const selectedStatus = statusFilter.value;
    const matching = transactions.filter((transaction) => {
      const matchesSearch = !query || [
        transaction.id,
        transaction.orderId,
        transaction.customer,
        transaction.method
      ].some((value) => value.toLowerCase().includes(query));
      return matchesSearch
        && (!selectedMethod || transaction.method === selectedMethod)
        && (!selectedStatus || transaction.status === selectedStatus);
    });

    const sorters = {
      "date-desc": (a, b) => b.date.localeCompare(a.date),
      "date-asc": (a, b) => a.date.localeCompare(b.date),
      "amount-desc": (a, b) => b.amount - a.amount,
      "amount-asc": (a, b) => a.amount - b.amount,
      "customer-asc": (a, b) => a.customer.localeCompare(b.customer),
      "transaction-asc": (a, b) => a.id.localeCompare(b.id)
    };
    matching.sort(sorters[sortSelect.value] || sorters["date-desc"]);
    return matching;
  };

  const renderPagination = (pageCountValue) => {
    if (pageCountValue <= 1) {
      pagination.innerHTML = "";
      return;
    }

    const buttons = [];
    buttons.push(`<button class="pagination-button" type="button" data-page="${currentPage - 1}" aria-label="Previous page"${currentPage === 1 ? " disabled" : ""}><i data-lucide="chevron-left"></i></button>`);
    for (let page = 1; page <= pageCountValue; page += 1) {
      buttons.push(`<button class="pagination-button${page === currentPage ? " active" : ""}" type="button" data-page="${page}" aria-label="Page ${page}"${page === currentPage ? ' aria-current="page"' : ""}>${page}</button>`);
    }
    buttons.push(`<button class="pagination-button" type="button" data-page="${currentPage + 1}" aria-label="Next page"${currentPage === pageCountValue ? " disabled" : ""}><i data-lucide="chevron-right"></i></button>`);
    pagination.innerHTML = buttons.join("");
    if (window.lucide) window.lucide.createIcons({ nodes: Array.from(pagination.querySelectorAll("[data-lucide]")) });
  };

  const renderTransactions = () => {
    const matching = getVisibleTransactions();
    const pageCountValue = Math.ceil(matching.length / pageSize);
    currentPage = Math.max(1, Math.min(currentPage, pageCountValue || 1));
    const start = (currentPage - 1) * pageSize;
    const visible = matching.slice(start, start + pageSize);
    transactionTotal.textContent = `${matching.length} sample transaction${matching.length === 1 ? "" : "s"}`;
    emptyState.hidden = matching.length > 0;
    tableBody.hidden = matching.length === 0;
    tableBody.innerHTML = visible.map((transaction) => `<tr>
      <td><span class="transaction-id">${transaction.id}</span></td>
      <td><span class="transaction-order">#${transaction.orderId}</span></td>
      <td><span class="transaction-customer"><span class="transaction-avatar ${transaction.tone}">${transaction.avatar}</span>${transaction.customer}</span></td>
      <td><span class="transaction-method">${transaction.method}</span></td>
      <td><span class="transaction-amount">${formatAmount(transaction.amount)}</span></td>
      <td><span class="transaction-date">${formatDate(transaction.date)}</span></td>
      <td><span class="transaction-status status-${transaction.status.toLowerCase()}">${transaction.status}</span></td>
      <td><button class="transaction-view-button" type="button" data-transaction-id="${transaction.id}" aria-label="View transaction ${transaction.id}"><i data-lucide="eye"></i></button></td>
    </tr>`).join("");
    pageCount.textContent = matching.length
      ? `Showing ${start + 1}–${Math.min(start + pageSize, matching.length)} of ${matching.length} transactions`
      : "Showing 0 transactions";
    renderPagination(pageCountValue);
    if (window.lucide) window.lucide.createIcons({ nodes: Array.from(tableBody.querySelectorAll("[data-lucide]")) });
  };

  const openConfig = (methodId, trigger) => {
    const method = methods.find((item) => item.id === methodId);
    if (!method) return;
    activeConfigId = methodId;
    lastModalTrigger = trigger;
    const state = methodState[methodId];
    document.getElementById("paymentConfigTitle").textContent = `${method.name} settings`;
    document.getElementById("paymentConfigSubtitle").textContent = method.gateway
      ? "Prepare adapter settings for a future secure backend connection."
      : "Set delivery payment instructions for this preview.";

    if (method.gateway) {
      configContent.innerHTML = `
        <section class="config-section" aria-labelledby="gatewayConfigHeading">
          <h3 id="gatewayConfigHeading"><i data-lucide="plug-zap"></i>Gateway provider</h3>
          <div class="config-grid">
            <label class="config-field">Provider adapter
              <select name="provider" aria-label="Gateway provider">
                <option value="native">${method.name} adapter (future backend)</option>
                <option value="custom">Custom adapter (future backend)</option>
              </select>
            </label>
            <label class="config-field">Environment
              <select name="mode" aria-label="Gateway environment">
                <option value="sandbox">Sandbox</option>
                <option value="live">Live</option>
              </select>
            </label>
            <label class="config-field full-width">Merchant ID
              <input name="merchantId" type="text" autocomplete="off" placeholder="Enter a fictional merchant ID">
              <span class="config-hint">Preview value only; held in memory until this page is closed.</span>
            </label>
            <label class="config-field">API key
              <input type="password" autocomplete="off" placeholder="Configured by future secure backend" disabled>
              <span class="config-hint">Credential entry is intentionally unavailable in this frontend preview.</span>
            </label>
            <label class="config-field">API secret
              <input type="password" autocomplete="off" placeholder="Configured by future secure backend" disabled>
              <span class="config-hint">Never enter or store real secrets in this page.</span>
            </label>
          </div>
        </section>
        <section class="config-section" aria-labelledby="connectionHeading">
          <h3 id="connectionHeading"><i data-lucide="activity"></i>Connection status</h3>
          <span class="connection-state">Not connected · backend integration required</span>
        </section>
        <section class="config-section" aria-labelledby="callbackHeading">
          <h3 id="callbackHeading"><i data-lucide="webhook"></i>Webhook / callback</h3>
          <div class="config-grid">
            <label class="config-field full-width">Future callback route
              <input class="callback-path" type="text" value="/api/payments/${method.id}/callback (future PHP backend)" readonly>
              <span class="config-hint">Route is illustrative only; no webhook is registered or called by this UI.</span>
            </label>
          </div>
        </section>
        <div class="config-security-note"><i data-lucide="shield-check"></i><span>Actual gateway credentials, signing, verification, and secure configuration belong in the future PHP backend adapter. This frontend makes no payment API calls.</span></div>`;
      configContent.querySelector('[name="provider"]').value = state.provider;
      configContent.querySelector('[name="mode"]').value = state.mode;
      configContent.querySelector('[name="merchantId"]').value = state.merchantId;
    } else {
      configContent.innerHTML = `
        <section class="config-section" aria-labelledby="codSettingsHeading">
          <h3 id="codSettingsHeading"><i data-lucide="truck"></i>Delivery payment instructions</h3>
          <label class="config-field">Optional instructions shown at checkout
            <textarea name="instructions" maxlength="240" placeholder="For example: Please prepare the exact amount for the delivery rider."></textarea>
            <span class="config-hint">Up to 240 characters. Preview content is held in memory only.</span>
          </label>
        </section>
        <div class="config-security-note"><i data-lucide="info"></i><span>Cash on Delivery has no gateway connection. Enable or disable it from the payment method card.</span></div>`;
      configContent.querySelector('[name="instructions"]').value = state.instructions;
    }
    if (window.lucide) window.lucide.createIcons({ nodes: Array.from(configContent.querySelectorAll("[data-lucide]")) });
    configModal.hidden = false;
    configModal.querySelector(".product-modal").scrollTop = 0;
    configModal.querySelector(".modal-close").focus();
  };

  const closeModal = (modal) => {
    modal.hidden = true;
    if (lastModalTrigger && document.contains(lastModalTrigger)) lastModalTrigger.focus();
    lastModalTrigger = null;
  };

  const openTransactionDetails = (transaction, trigger) => {
    lastModalTrigger = trigger;
    document.getElementById("transactionDetailsTitle").textContent = `Transaction ${transaction.id}`;
    document.getElementById("transactionDetailsSubtitle").textContent = `Order #${transaction.orderId} · ${formatDate(transaction.date)}`;
    const fields = [
      ["Transaction ID", transaction.id],
      ["Order ID", `#${transaction.orderId}`],
      ["Customer", transaction.customer],
      ["Customer email", transaction.email],
      ["Payment method", transaction.method],
      ["Amount", formatAmount(transaction.amount)],
      ["Transaction date", new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(transaction.date))],
      ["Payment status", transaction.status],
      ["Sample reference", transaction.reference]
    ];
    detailsContent.innerHTML = fields.map(([label, value]) => {
      const renderedValue = label === "Payment status"
        ? `<span class="transaction-status status-${transaction.status.toLowerCase()}">${escapeHTML(value)}</span>`
        : escapeHTML(value);
      return `<div class="transaction-detail-card"><span>${escapeHTML(label)}</span><strong>${renderedValue}</strong></div>`;
    }).join("");
    detailsModal.hidden = false;
    detailsModal.querySelector(".product-modal").scrollTop = 0;
    detailsModal.querySelector(".modal-close").focus();
  };

  paymentMethods.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-toggle-method]");
    if (toggle) {
      const method = methods.find((item) => item.id === toggle.dataset.toggleMethod);
      if (!method) return;
      methodState[method.id].enabled = !methodState[method.id].enabled;
      renderMethods();
      showToast(`${method.name} ${methodState[method.id].enabled ? "enabled" : "disabled"} for this preview only.`);
      return;
    }
    const settings = event.target.closest("[data-config-method]");
    if (settings) openConfig(settings.dataset.configMethod, settings);
  });

  [transactionSearch, methodFilter, statusFilter, sortSelect].forEach((control) => {
    control.addEventListener(control === transactionSearch ? "input" : "change", () => {
      currentPage = 1;
      renderTransactions();
    });
  });

  pagination.addEventListener("click", (event) => {
    const button = event.target.closest("[data-page]");
    if (!button || button.disabled) return;
    currentPage = Number(button.dataset.page);
    renderTransactions();
  });

  tableBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-transaction-id]");
    if (!button) return;
    const transaction = transactions.find((item) => item.id === button.dataset.transactionId);
    if (transaction) openTransactionDetails(transaction, button);
  });

  configForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!activeConfigId) return;
    const method = methods.find((item) => item.id === activeConfigId);
    if (!method) return;
    if (method.gateway) {
      methodState[activeConfigId].provider = configForm.elements.provider.value;
      methodState[activeConfigId].mode = configForm.elements.mode.value;
      methodState[activeConfigId].merchantId = configForm.elements.merchantId.value.trim();
    } else {
      methodState[activeConfigId].instructions = configForm.elements.instructions.value.trim();
    }
    closeModal(configModal);
    showToast(`${method.name} preview settings updated in memory only.`);
  });

  document.querySelectorAll("[data-close-payment-config]").forEach((button) => {
    button.addEventListener("click", () => closeModal(configModal));
  });
  document.querySelectorAll("[data-close-transaction-details]").forEach((button) => {
    button.addEventListener("click", () => closeModal(detailsModal));
  });
  [configModal, detailsModal].forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal(modal);
    });
  });

  const closeMobileMenu = () => {
    body.classList.remove("mobile-menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    mobileMenuToggle.setAttribute("aria-label", "Open navigation menu");
  };
  mobileMenuToggle.addEventListener("click", () => {
    const open = body.classList.toggle("mobile-menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", String(open));
    mobileMenuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });
  mobileScrim.addEventListener("click", closeMobileMenu);
  sidebarToggle.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 600px)").matches) {
      closeMobileMenu();
      return;
    }
    const collapsed = body.classList.toggle("sidebar-collapsed");
    sidebarToggle.setAttribute("aria-label", collapsed ? "Expand sidebar" : "Collapse sidebar");
    sidebarToggle.title = collapsed ? "Expand sidebar" : "Collapse sidebar";
  });
  sidebar.addEventListener("click", (event) => {
    if (event.target.closest(".nav-link")) closeMobileMenu();
  });
  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(`${link.dataset.module} is a visual placeholder.`);
      closeMobileMenu();
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
      if (!configModal.hidden) closeModal(configModal);
      if (!detailsModal.hidden) closeModal(detailsModal);
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 600) closeMobileMenu();
  });

  renderMethods();
  renderTransactions();
})();
