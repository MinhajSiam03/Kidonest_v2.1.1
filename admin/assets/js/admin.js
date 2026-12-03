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
  const dateRangeToggle = document.getElementById("dateRangeToggle");
  const dateRangeMenu = document.getElementById("dateRangeMenu");
  const dateRangeLabel = document.getElementById("dateRangeLabel");
  const searchInput = document.getElementById("globalSearch");
  const orderRows = Array.from(document.querySelectorAll("#ordersTableBody tr"));
  const emptySearch = document.getElementById("emptySearch");
  const visibleOrderCount = document.getElementById("visibleOrderCount");
  const toastRegion = document.getElementById("toastRegion");
  const popovers = [notificationMenu, profileMenu, dateRangeMenu];

  if (window.lucide) {
    window.lucide.createIcons();
  }

  const setPopover = (button, popover, open) => {
    popover.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  };

  const closePopovers = (except) => {
    popovers.forEach((popover) => {
      if (popover !== except && !popover.hidden) {
        popover.hidden = true;
        const button = {
          notificationMenu: notificationToggle,
          profileMenu: profileToggle,
          dateRangeMenu: dateRangeToggle
        }[popover.id];
        button.setAttribute("aria-expanded", "false");
      }
    });
  };

  const showToast = (message) => {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastRegion.append(toast);
    window.setTimeout(() => toast.remove(), 3200);
  };

  const closeMobileMenu = () => {
    body.classList.remove("mobile-menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    mobileMenuToggle.setAttribute("aria-label", "Open navigation menu");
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

  dateRangeToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = dateRangeMenu.hidden;
    closePopovers(dateRangeMenu);
    setPopover(dateRangeToggle, dateRangeMenu, open);
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".popover-wrap") && !event.target.closest(".date-range-button") && !event.target.closest(".date-popover")) {
      closePopovers();
    }
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      searchInput.focus();
    }
    if (event.key === "Escape") {
      closePopovers();
      closeMobileMenu();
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

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;
    orderRows.forEach((row) => {
      const matches = !query || row.dataset.search.includes(query);
      row.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    emptySearch.hidden = visibleCount > 0;
    visibleOrderCount.textContent = String(visibleCount);
  });

  const salesData = {
    7: {
      labels: ["Nov 27", "Nov 28", "Nov 29", "Nov 30", "Dec 01", "Dec 02", "Dec 03"],
      values: [1850, 2420, 1980, 3120, 2680, 3510, 2860],
      total: "$18,420"
    },
    30: {
      labels: ["Nov 04", "Nov 09", "Nov 14", "Nov 19", "Nov 24", "Nov 29", "Dec 03"],
      values: [11200, 13800, 12400, 16700, 15300, 19500, 18420],
      total: "$116,780"
    },
    90: {
      labels: ["Sep 05", "Sep 19", "Oct 03", "Oct 17", "Oct 31", "Nov 14", "Nov 28"],
      values: [28400, 31200, 29700, 36500, 34200, 41100, 38700],
      total: "$286,940"
    }
  };

  let salesChart = null;
  const renderChart = (range) => {
    const canvas = document.getElementById("salesChart");
    const chartData = salesData[range];
    document.getElementById("chartTotal").textContent = chartData.total;
    if (!window.Chart) {
      canvas.insertAdjacentHTML("afterend", '<div class="chart-fallback">Chart preview is unavailable while the chart library is offline.</div>');
      canvas.hidden = true;
      return;
    }
    if (salesChart) salesChart.destroy();

    const context = canvas.getContext("2d");
    const fill = context.createLinearGradient(0, 0, 0, 190);
    fill.addColorStop(0, "rgba(200, 118, 94, 0.18)");
    fill.addColorStop(1, "rgba(200, 118, 94, 0.015)");
    salesChart = new window.Chart(context, {
      type: "line",
      data: {
        labels: chartData.labels,
        datasets: [{
          label: "Sample revenue",
          data: chartData.values,
          borderColor: "#c8765e",
          backgroundColor: fill,
          borderWidth: 2,
          fill: true,
          tension: 0.38,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointHoverBackgroundColor: "#c8765e",
          pointHoverBorderColor: "#fff",
          pointHoverBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { intersect: false, mode: "index" },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#302d2c",
            padding: 9,
            displayColors: false,
            titleFont: { family: "DM Sans", size: 9, weight: "500" },
            bodyFont: { family: "DM Sans", size: 10, weight: "700" },
            callbacks: { label: (contextItem) => ` $${contextItem.parsed.y.toLocaleString()} sample revenue` }
          }
        },
        scales: {
          x: {
            grid: { display: false, drawTicks: false },
            border: { display: false },
            ticks: { color: "#a09da0", font: { family: "DM Sans", size: 8 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 7, padding: 8 }
          },
          y: {
            beginAtZero: true,
            grid: { color: "#f1efed", drawTicks: false },
            border: { display: false, dash: [3, 4] },
            ticks: {
              color: "#a09da0",
              font: { family: "DM Sans", size: 8 },
              padding: 8,
              maxTicksLimit: 5,
              callback: (value) => `$${Number(value) >= 1000 ? `${Number(value) / 1000}k` : value}`
            }
          }
        }
      }
    });
  };

  dateRangeMenu.querySelectorAll("[data-range]").forEach((button) => {
    button.addEventListener("click", () => {
      const range = button.dataset.range;
      dateRangeLabel.textContent = button.textContent;
      setPopover(dateRangeToggle, dateRangeMenu, false);
      renderChart(range);
    });
  });

  document.getElementById("chartMetricToggle").addEventListener("click", () => {
    showToast("Revenue is the only chart metric in this preview.");
  });

  if (window.Chart) {
    renderChart(7);
  } else {
    renderChart(7);
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 600) closeMobileMenu();
  });

  if (sidebar) {
    sidebar.addEventListener("click", (event) => {
      if (event.target.closest(".nav-link.active")) closeMobileMenu();
    });
  }
})();
