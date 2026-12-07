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
  const categorySearch = document.getElementById("categorySearch");
  const searchWrap = categorySearch.closest(".category-global-search");
  const statusFilter = document.getElementById("categoryStatusFilter");
  const parentFilter = document.getElementById("parentFilter");
  const sortCategories = document.getElementById("sortCategories");
  const categoryTableBody = document.getElementById("categoryTableBody");
  const categoryPagination = document.getElementById("categoryPagination");
  const categoryModal = document.getElementById("categoryModal");
  const detailsModal = document.getElementById("categoryDetailsModal");
  const categoryForm = document.getElementById("categoryForm");
  const categoryImage = document.getElementById("categoryImage");
  const categoryImagePreview = document.getElementById("categoryImagePreview");
  const formFeedback = document.getElementById("categoryFormFeedback");
  const toastRegion = document.getElementById("toastRegion");
  const pageSize = 6;

  const categories = [
    { id: "main-boys", name: "Boys", slug: "boys", parentId: null, productCount: 126, status: "Active", image: "../assets/kids-boys.jpg" },
    { id: "main-girls", name: "Girls", slug: "girls", parentId: null, productCount: 148, status: "Active", image: "../assets/kids-girls.jpg" },
    { id: "main-baby", name: "Baby", slug: "baby", parentId: null, productCount: 93, status: "Active", image: "../assets/kids-little.jpg" },
    { id: "main-new-in", name: "New In", slug: "new-in", parentId: null, productCount: 37, status: "Active", image: "../assets/kids-play.jpg" },
    { id: "sub-boys-tops", name: "Tops & Tees", slug: "boys-tops-tees", parentId: "main-boys", productCount: 42, status: "Active", image: "../assets/kids-boys.jpg" },
    { id: "sub-boys-bottoms", name: "Bottoms", slug: "boys-bottoms", parentId: "main-boys", productCount: 31, status: "Active", image: "" },
    { id: "sub-girls-dresses", name: "Dresses", slug: "girls-dresses", parentId: "main-girls", productCount: 54, status: "Active", image: "../assets/kids-girls.jpg" },
    { id: "sub-girls-playwear", name: "Playwear", slug: "girls-playwear", parentId: "main-girls", productCount: 28, status: "Inactive", image: "" },
    { id: "sub-baby-clothing", name: "Baby Clothing", slug: "baby-clothing", parentId: "main-baby", productCount: 47, status: "Active", image: "../assets/kids-little.jpg" },
    { id: "sub-baby-accessories", name: "Accessories", slug: "baby-accessories", parentId: "main-baby", productCount: 19, status: "Active", image: "" },
    { id: "sub-new-arrivals", name: "Just Arrived", slug: "just-arrived", parentId: "main-new-in", productCount: 24, status: "Active", image: "../assets/kids-play.jpg" },
    { id: "sub-new-season", name: "Seasonal Picks", slug: "seasonal-picks", parentId: "main-new-in", productCount: 13, status: "Inactive", image: "" }
  ];

  let currentPage = 1;
  let currentEditId = null;
  let detailsCategoryId = null;
  let temporaryImageUrl = "";
  let modalOpener = null;
  let slugEdited = false;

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

  const parentName = (category) => categories.find((item) => item.id === category.parentId)?.name || "";

  const updateSummary = () => {
    document.getElementById("totalCategoriesValue").textContent = String(categories.length);
    document.getElementById("activeCategoriesValue").textContent = String(categories.filter((item) => item.status === "Active").length);
    document.getElementById("subcategoryCountValue").textContent = String(categories.filter((item) => item.parentId).length);
    document.getElementById("assignedProductsValue").textContent = String(categories.reduce((total, item) => total + item.productCount, 0));
  };

  const updateParentOptions = () => {
    const selected = parentFilter.value;
    const currentOptions = [...parentFilter.options].slice(2);
    currentOptions.forEach((option) => option.remove());
    const parents = categories.filter((item) => !item.parentId).sort((a, b) => a.name.localeCompare(b.name));
    parents.forEach((parent) => {
      const option = makeElement("option", "", parent.name);
      option.value = parent.id;
      parentFilter.append(option);
    });
    parentFilter.value = categories.some((item) => item.id === selected && !item.parentId) ? selected : "";
  };

  const updateFormParentOptions = (category) => {
    const select = document.getElementById("categoryParent");
    select.replaceChildren(new Option("No parent (main category)", ""));
    categories.filter((item) => !item.parentId && item.id !== category?.id)
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach((parent) => select.add(new Option(parent.name, parent.id)));
    if (category?.parentId) select.value = category.parentId;
  };

  const getFilteredCategories = () => {
    const query = categorySearch.value.trim().toLowerCase();
    const status = statusFilter.value;
    const parent = parentFilter.value;
    const filtered = categories.filter((category) => {
      const matchesName = !query || category.name.toLowerCase().includes(query);
      const matchesStatus = !status || category.status === status;
      const matchesParent = !parent
        || (parent === "root" ? !category.parentId : category.parentId === parent);
      return matchesName && matchesStatus && matchesParent;
    });
    const sorters = {
      "name-asc": (a, b) => a.name.localeCompare(b.name),
      "name-desc": (a, b) => b.name.localeCompare(a.name),
      "products-desc": (a, b) => b.productCount - a.productCount,
      "products-asc": (a, b) => a.productCount - b.productCount,
      "status-asc": (a, b) => a.status.localeCompare(b.status) || a.name.localeCompare(b.name)
    };
    filtered.sort(sorters[sortCategories.value] || sorters["name-asc"]);
    return filtered;
  };

  const renderCategoryRow = (category) => {
    const row = makeElement("tr");
    row.dataset.categoryId = category.id;
    const categoryCell = makeElement("td");
    const categoryWrap = makeElement("div", "category-cell");
    if (category.image) {
      const image = makeElement("img", "category-image");
      image.src = category.image;
      image.alt = "";
      image.loading = "lazy";
      image.addEventListener("error", () => {
        image.replaceWith(makeElement("span", "category-placeholder"));
      }, { once: true });
      categoryWrap.append(image);
    } else {
      const placeholder = makeElement("span", "category-placeholder");
      placeholder.append(makeElement("i"));
      placeholder.firstElementChild.setAttribute("data-lucide", "shapes");
      categoryWrap.append(placeholder);
    }
    const copy = makeElement("span", "category-copy");
    copy.append(makeElement("strong", "", category.name), makeElement("small", "", category.parentId ? "Subcategory" : "Main category"));
    categoryWrap.append(copy);
    categoryCell.append(categoryWrap);

    const slugCell = makeElement("td");
    slugCell.append(makeElement("span", "category-slug", category.slug));
    const parentCell = makeElement("td");
    if (category.parentId) {
      parentCell.append(makeElement("span", "category-parent", parentName(category)));
    } else {
      parentCell.append(makeElement("span", "category-parent", "—"));
    }
    const productCountCell = makeElement("td");
    productCountCell.append(makeElement("span", "category-product-count", String(category.productCount)));
    const statusCell = makeElement("td");
    const statusButton = makeElement("button", `category-status ${category.status.toLowerCase()}`, category.status);
    statusButton.type = "button";
    statusButton.dataset.action = "toggle-status";
    statusButton.setAttribute("aria-label", `${category.status === "Active" ? "Deactivate" : "Activate"} ${category.name}`);
    statusCell.append(statusButton);
    const actionsCell = makeElement("td");
    const actions = makeElement("span", "category-actions");
    actions.append(
      makeIconButton("view", `View ${category.name}`, "eye"),
      makeIconButton("edit", `Edit ${category.name}`, "pencil"),
      makeIconButton("delete", `Delete ${category.name}`, "trash-2", "delete")
    );
    actionsCell.append(actions);
    row.append(categoryCell, slugCell, parentCell, productCountCell, statusCell, actionsCell);
    return row;
  };

  const renderPagination = (totalItems, totalPages) => {
    categoryPagination.replaceChildren();
    const addPageButton = (label, page, disabled, ariaLabel) => {
      const button = makeElement("button", "pagination-button", label);
      button.type = "button";
      button.disabled = disabled;
      button.setAttribute("aria-label", ariaLabel);
      if (page === currentPage && label !== "‹" && label !== "›") button.setAttribute("aria-current", "page");
      button.addEventListener("click", () => {
        currentPage = page;
        render();
      });
      categoryPagination.append(button);
    };
    addPageButton("‹", Math.max(1, currentPage - 1), currentPage <= 1, "Previous page");
    for (let page = 1; page <= totalPages; page += 1) addPageButton(String(page), page, false, `Page ${page}`);
    addPageButton("›", Math.min(totalPages || 1, currentPage + 1), currentPage >= totalPages, "Next page");
    const start = totalItems ? (currentPage - 1) * pageSize + 1 : 0;
    const end = Math.min(currentPage * pageSize, totalItems);
    document.getElementById("categoryPageCount").textContent = totalItems
      ? `Showing ${start}–${end} of ${totalItems} categories`
      : "No categories to show";
    if (window.lucide) window.lucide.createIcons({ nodes: [categoryPagination] });
  };

  const render = () => {
    updateSummary();
    updateParentOptions();
    const filtered = getFilteredCategories();
    const totalPages = Math.ceil(filtered.length / pageSize);
    currentPage = totalPages ? Math.min(currentPage, totalPages) : 1;
    const pageCategories = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    document.getElementById("categoryResultCount").textContent = String(filtered.length);
    categoryTableBody.replaceChildren();
    if (filtered.length) {
      pageCategories.forEach((category) => categoryTableBody.append(renderCategoryRow(category)));
    } else {
      const row = makeElement("tr");
      const cell = makeElement("td");
      cell.colSpan = 6;
      const empty = makeElement("div", "category-empty");
      empty.append(makeElement("strong", "", "No categories match your search"), makeElement("p", "", "Try changing the filters or searching for a different category."));
      const clearButton = makeElement("button", "secondary-button", "Clear filters");
      clearButton.type = "button";
      clearButton.dataset.action = "clear-filters";
      empty.append(clearButton);
      cell.append(empty);
      row.append(cell);
      categoryTableBody.append(row);
    }
    renderPagination(filtered.length, totalPages);
    if (window.lucide) window.lucide.createIcons({ nodes: [categoryTableBody] });
  };

  const clearTemporaryImage = () => {
    if (temporaryImageUrl) URL.revokeObjectURL(temporaryImageUrl);
    temporaryImageUrl = "";
  };

  const renderImagePreview = (url) => {
    categoryImagePreview.replaceChildren();
    if (!url) return;
    const image = makeElement("img");
    image.src = url;
    image.alt = "Category image preview";
    categoryImagePreview.append(image, makeElement("span", "", "Image preview"));
  };

  const resetCategoryForm = () => {
    clearTemporaryImage();
    categoryForm.reset();
    categoryImage.value = "";
    categoryImagePreview.replaceChildren();
    formFeedback.textContent = "";
    categoryForm.querySelectorAll(".form-control").forEach((control) => control.setCustomValidity(""));
    slugEdited = false;
  };

  const closeCategoryModal = () => {
    categoryModal.hidden = true;
    body.classList.remove("modal-open");
    resetCategoryForm();
    currentEditId = null;
    if (modalOpener) modalOpener.focus();
  };

  const slugify = (value) => value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  const openCategoryModal = (category, opener) => {
    resetCategoryForm();
    modalOpener = opener || document.activeElement;
    currentEditId = category ? category.id : null;
    document.getElementById("categoryModalTitle").textContent = category ? "Edit category" : "Add category";
    document.getElementById("categoryModalSubtitle").textContent = category
      ? "Update this fictional sample catalogue collection."
      : "Add a collection to your fictional sample catalogue.";
    document.getElementById("saveCategoryButton").innerHTML = category
      ? '<i data-lucide="check"></i>Save changes'
      : '<i data-lucide="check"></i>Save category';
    updateFormParentOptions(category);
    if (category) {
      document.getElementById("categoryName").value = category.name;
      document.getElementById("categorySlug").value = category.slug;
      document.getElementById("categoryStatus").value = category.status;
      renderImagePreview(category.image);
    }
    categoryModal.hidden = false;
    body.classList.add("modal-open");
    if (window.lucide) window.lucide.createIcons({ nodes: [categoryModal] });
    document.getElementById("categoryName").focus();
  };

  const appendDetail = (container, label, value, fullWidth) => {
    const item = makeElement("div", `details-item${fullWidth ? " full-width" : ""}`);
    item.append(makeElement("small", "", label), makeElement("strong", "", value));
    container.append(item);
  };

  const openDetailsModal = (category, opener) => {
    detailsCategoryId = category.id;
    modalOpener = opener || document.activeElement;
    const content = document.getElementById("categoryDetailsContent");
    content.replaceChildren();
    const heading = makeElement("div", "category-details-heading");
    if (category.image) {
      const image = makeElement("img", "category-details-image");
      image.src = category.image;
      image.alt = "";
      heading.append(image);
    } else {
      const placeholder = makeElement("span", "category-details-placeholder");
      placeholder.append(makeElement("i"));
      placeholder.firstElementChild.setAttribute("data-lucide", "shapes");
      heading.append(placeholder);
    }
    const copy = makeElement("div");
    copy.append(makeElement("h3", "", category.name), makeElement("p", "", category.slug));
    heading.append(copy);
    const grid = makeElement("div", "details-grid");
    appendDetail(grid, "Parent category", parentName(category) || "Main category", false);
    appendDetail(grid, "Products", String(category.productCount), false);
    appendDetail(grid, "Status", category.status, false);
    appendDetail(grid, "Category type", category.parentId ? "Subcategory" : "Main category", false);
    content.append(heading, grid);
    detailsModal.hidden = false;
    body.classList.add("modal-open");
    if (window.lucide) window.lucide.createIcons({ nodes: [detailsModal] });
    detailsModal.querySelector("[data-close-category-details]").focus();
  };

  const closeDetailsModal = () => {
    detailsModal.hidden = true;
    body.classList.remove("modal-open");
    detailsCategoryId = null;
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
      categorySearch.focus();
    }
    if (event.key === "Escape") {
      closePopovers();
      closeMobileMenu();
      if (!categoryModal.hidden) closeCategoryModal();
      if (!detailsModal.hidden) closeDetailsModal();
      if (window.matchMedia("(max-width: 600px)").matches && !categorySearch.value.trim()) searchWrap.classList.remove("search-expanded");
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

  document.getElementById("addCategoryButton").addEventListener("click", (event) => openCategoryModal(null, event.currentTarget));
  document.querySelectorAll("[data-close-category-modal]").forEach((button) => button.addEventListener("click", closeCategoryModal));
  document.querySelectorAll("[data-close-category-details]").forEach((button) => button.addEventListener("click", closeDetailsModal));
  categoryModal.addEventListener("click", (event) => {
    if (event.target === categoryModal) closeCategoryModal();
  });
  detailsModal.addEventListener("click", (event) => {
    if (event.target === detailsModal) closeDetailsModal();
  });
  document.getElementById("editCategoryFromDetails").addEventListener("click", (event) => {
    const category = categories.find((item) => item.id === detailsCategoryId);
    if (!category) {
      closeDetailsModal();
      showToast("This sample category is no longer available.");
      return;
    }
    const opener = modalOpener;
    detailsModal.hidden = true;
    body.classList.remove("modal-open");
    openCategoryModal(category, opener || event.currentTarget);
  });

  categorySearch.addEventListener("input", () => {
    currentPage = 1;
    render();
  });
  searchWrap.addEventListener("click", (event) => {
    if (window.matchMedia("(max-width: 600px)").matches && !searchWrap.classList.contains("search-expanded")) {
      event.preventDefault();
      searchWrap.classList.add("search-expanded");
      categorySearch.focus();
    }
  });
  categorySearch.addEventListener("blur", () => {
    if (!categorySearch.value.trim()) searchWrap.classList.remove("search-expanded");
  });
  [statusFilter, parentFilter, sortCategories].forEach((control) => {
    control.addEventListener("change", () => {
      currentPage = 1;
      render();
    });
  });
  document.getElementById("categoryName").addEventListener("input", (event) => {
    if (!slugEdited) document.getElementById("categorySlug").value = slugify(event.currentTarget.value);
    formFeedback.textContent = "";
  });
  document.getElementById("categorySlug").addEventListener("input", () => {
    slugEdited = true;
    formFeedback.textContent = "";
  });
  categoryForm.addEventListener("input", () => {
    formFeedback.textContent = "";
    document.getElementById("categoryName").setCustomValidity("");
    document.getElementById("categorySlug").setCustomValidity("");
  });
  categoryImage.addEventListener("change", () => {
    clearTemporaryImage();
    const file = categoryImage.files[0];
    if (!file) {
      const existing = currentEditId ? categories.find((item) => item.id === currentEditId)?.image || "" : "";
      renderImagePreview(existing);
      return;
    }
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
      categoryImage.value = "";
      categoryImagePreview.replaceChildren();
      formFeedback.textContent = "Select an image file no larger than 5 MB.";
      showToast("The selected file is not a supported image or exceeds 5 MB.");
      return;
    }
    temporaryImageUrl = URL.createObjectURL(file);
    renderImagePreview(temporaryImageUrl);
    formFeedback.textContent = "";
  });

  categoryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameField = document.getElementById("categoryName");
    const slugField = document.getElementById("categorySlug");
    const parentId = document.getElementById("categoryParent").value || null;
    const name = nameField.value.trim();
    const slug = slugField.value.trim();
    nameField.setCustomValidity("");
    slugField.setCustomValidity("");
    formFeedback.textContent = "";
    const duplicateName = categories.some((item) => item.name.toLowerCase() === name.toLowerCase() && item.id !== currentEditId);
    const duplicateSlug = categories.some((item) => item.slug.toLowerCase() === slug.toLowerCase() && item.id !== currentEditId);
    if (duplicateName) {
      nameField.setCustomValidity("A category with this name already exists.");
      formFeedback.textContent = "That category name is already in use.";
      nameField.reportValidity();
      return;
    }
    if (duplicateSlug) {
      slugField.setCustomValidity("A category with this slug already exists.");
      formFeedback.textContent = "That slug is already in use. Choose a unique slug.";
      slugField.reportValidity();
      return;
    }
    if (!categoryForm.reportValidity()) {
      formFeedback.textContent = "Check the required fields and correct any highlighted values.";
      return;
    }
    if (parentId && !categories.some((item) => item.id === parentId && !item.parentId)) {
      formFeedback.textContent = "Choose an available main category as the parent.";
      return;
    }
    const existing = categories.find((item) => item.id === currentEditId);
    if (existing && !existing.parentId && parentId && categories.some((item) => item.parentId === existing.id)) {
      formFeedback.textContent = "Move this category’s subcategories before making it a subcategory.";
      return;
    }
    const image = temporaryImageUrl || existing?.image || "";
    const previousImage = existing?.image || "";
    const updated = {
      id: currentEditId || `local-${Date.now()}`,
      name,
      slug,
      parentId,
      productCount: existing?.productCount || 0,
      status: document.getElementById("categoryStatus").value,
      image
    };
    if (existing) {
      Object.assign(existing, updated);
      if (previousImage.startsWith("blob:") && previousImage !== image) URL.revokeObjectURL(previousImage);
      categories.filter((item) => item.parentId === existing.id).forEach((child) => {
        if (!existing.parentId) return;
        child.parentId = existing.id;
      });
    } else {
      categories.unshift(updated);
    }
    temporaryImageUrl = "";
    currentPage = 1;
    render();
    closeCategoryModal();
    showToast(existing ? "Sample category updated." : "Sample category added.");
  });

  categoryTableBody.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    if (actionButton.dataset.action === "clear-filters") {
      categorySearch.value = "";
      statusFilter.value = "";
      parentFilter.value = "";
      sortCategories.value = "name-asc";
      currentPage = 1;
      render();
      return;
    }
    const row = actionButton.closest("[data-category-id]");
    const category = categories.find((item) => item.id === row?.dataset.categoryId);
    if (!category) return;
    if (actionButton.dataset.action === "view") openDetailsModal(category, actionButton);
    if (actionButton.dataset.action === "edit") openCategoryModal(category, actionButton);
    if (actionButton.dataset.action === "toggle-status") {
      category.status = category.status === "Active" ? "Inactive" : "Active";
      render();
      showToast(`${category.name} is now ${category.status.toLowerCase()}.`);
    }
    if (actionButton.dataset.action === "delete") {
      const children = categories.filter((item) => item.parentId === category.id);
      if (children.length) {
        showToast("Move or delete its subcategories before deleting this main category.");
        return;
      }
      if (!window.confirm(`Delete “${category.name}” from this sample catalogue? This cannot be undone in this page session.`)) return;
      if (category.image.startsWith("blob:")) URL.revokeObjectURL(category.image);
      categories.splice(categories.indexOf(category), 1);
      currentPage = 1;
      render();
      showToast("Sample category deleted.");
    }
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
