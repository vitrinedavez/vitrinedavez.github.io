(() => {
  const config = window.STORE_CONFIG || {};
  const catalog = [];
  const registry = new Map();

  window.registerProduct = (product) => {
    if (product && typeof product === "object" && product.id) {
      registry.set(product.id, product);
    }
  };

  function loadProductFile(id) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = `data/products/${encodeURIComponent(id)}.js`;
      script.onload = resolve;
      script.onerror = () => {
        console.warn(`Não foi possível carregar o produto "${id}".`);
        resolve();
      };
      document.head.appendChild(script);
    });
  }

  async function loadCatalog() {
    const ids = Array.isArray(window.PRODUCT_FILES) ? window.PRODUCT_FILES : [];
    await Promise.all(ids.map(loadProductFile));
    ids.forEach((id) => {
      if (registry.has(id)) {
        catalog.push(registry.get(id));
      }
    });
  }

  const SOURCE_DEFINITIONS = [
    {
      key: "amazon",
      label: "Amazon",
      preposition: "na",
      aliases: ["amazon", "amazon br", "amazon.com.br"],
      hosts: ["amazon.com.br", "amazon.com", "amzn.to"],
    },
    {
      key: "shein",
      label: "Shein",
      preposition: "na",
      aliases: ["shein"],
      hosts: ["shein.com"],
    },
    {
      key: "shopee",
      label: "Shopee",
      preposition: "na",
      aliases: ["shopee", "shoppe"],
      hosts: ["shopee.com.br", "shopee.com", "shope.ee"],
    },
    {
      key: "mercadolivre",
      label: "Mercado Livre",
      preposition: "no",
      aliases: ["mercado livre", "mercadolivre", "meli"],
      hosts: ["mercadolivre.com.br", "mercadolibre.com", "meli.la"],
    },
    {
      key: "aliexpress",
      label: "AliExpress",
      preposition: "no",
      aliases: ["aliexpress", "ali express"],
      hosts: ["aliexpress.com", "aliexpress.us"],
    },
  ];

  const state = {
    category: "Todas",
    source: "Todas",
    search: "",
    sortBy: "featured",
  };

  let lastFocusedTrigger = null;

  const elements = {
    storeName: document.getElementById("store-name"),
    footerStoreName: document.getElementById("footer-store-name"),
    storeTagline: document.getElementById("store-tagline"),
    heroTitle: document.getElementById("hero-title"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    affiliateBanner: document.getElementById("affiliate-banner"),
    statTotal: document.getElementById("stat-total-products"),
    statDeals: document.getElementById("stat-deals-count"),
    statCategories: document.getElementById("stat-categories-count"),
    statSources: document.getElementById("stat-sources-count"),
    searchInput: document.getElementById("search-input"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    categoryChips: document.getElementById("category-chips"),
    sourceChips: document.getElementById("source-chips"),
    sortSelect: document.getElementById("sort-select"),
    resultsCount: document.getElementById("results-count"),
    productsGrid: document.getElementById("products-grid"),
    emptyState: document.getElementById("empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    footerCategories: document.getElementById("footer-categories"),
    modal: document.getElementById("product-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalImage: document.getElementById("modal-image"),
    modalCategory: document.getElementById("modal-category"),
    modalSource: document.getElementById("modal-source"),
    modalTitle: document.getElementById("modal-title"),
    modalRating: document.getElementById("modal-rating"),
    modalDescription: document.getElementById("modal-description"),
    modalHighlights: document.getElementById("modal-highlights"),
    modalOldPrice: document.getElementById("modal-old-price"),
    modalPrice: document.getElementById("modal-price"),
    modalDiscount: document.getElementById("modal-discount"),
    modalProductLink: document.getElementById("modal-product-link"),
  };

  const currencyFormatter = new Intl.NumberFormat(
    config.currencyLocale || "pt-BR",
    {
      style: "currency",
      currency: config.currencyCode || "BRL",
    }
  );

  const integerFormatter = new Intl.NumberFormat(
    config.currencyLocale || "pt-BR"
  );

  function formatCurrency(value) {
    return typeof value === "number" && Number.isFinite(value)
      ? currencyFormatter.format(value)
      : "Consultar preço";
  }

  function getDiscountPercent(product) {
    if (
      typeof product.oldPrice === "number" &&
      typeof product.price === "number" &&
      product.oldPrice > product.price &&
      product.oldPrice > 0
    ) {
      return Math.round(
        ((product.oldPrice - product.price) / product.oldPrice) * 100
      );
    }
    return 0;
  }

  function normalizeText(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function getRawProductUrl(product) {
    return product?.url || product?.productUrl || product?.amazonUrl || "";
  }

  function resolveSourceByName(rawSource) {
    const normalized = normalizeText(rawSource).trim();
    if (!normalized) {
      return null;
    }
    return (
      SOURCE_DEFINITIONS.find((def) =>
        def.aliases.some((alias) => normalized === alias)
      ) || {
        key: "default",
        label: String(rawSource).trim(),
        preposition: "na",
      }
    );
  }

  function resolveSourceByUrl(rawUrl) {
    try {
      const hostname = new URL(rawUrl).hostname.toLowerCase();
      return (
        SOURCE_DEFINITIONS.find((def) =>
          def.hosts.some(
            (host) => hostname === host || hostname.endsWith(`.${host}`)
          )
        ) || null
      );
    } catch {
      return null;
    }
  }

  function resolveProductSource(product) {
    const byName = resolveSourceByName(product?.source);
    if (byName) {
      return byName;
    }
    const byUrl = resolveSourceByUrl(getRawProductUrl(product));
    if (byUrl) {
      return byUrl;
    }
    return {
      key: "default",
      label: "Loja parceira",
      preposition: "na",
    };
  }

  function applySourceTag(element, sourceInfo) {
    element.className = `source-tag source-tag--${sourceInfo.key}`;
    element.textContent = sourceInfo.label;
  }

  function getStoreCtaLabel(sourceInfo) {
    if (!sourceInfo || sourceInfo.key === "default" && sourceInfo.label === "Loja parceira") {
      return "Ver oferta na loja";
    }
    return `Ver ${sourceInfo.preposition} ${sourceInfo.label}`;
  }

  function buildProductUrl(product) {
    const rawUrl = getRawProductUrl(product);
    try {
      const parsed = new URL(rawUrl || "https://www.amazon.com.br/");
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        return "#";
      }
      const tag = (config.affiliateTag || "").trim();
      const isAmazonBr =
        parsed.hostname === "amazon.com.br" ||
        parsed.hostname.endsWith(".amazon.com.br");
      if (tag && isAmazonBr) {
        parsed.searchParams.set("tag", tag);
      }
      return parsed.toString();
    } catch {
      return "#";
    }
  }

  function getCategories() {
    const unique = new Set();
    catalog.forEach((item) => {
      if (item.category) {
        unique.add(item.category);
      }
    });
    return ["Todas", ...Array.from(unique)];
  }

  function getSources() {
    const seen = new Map();
    catalog.forEach((item) => {
      const sourceInfo = resolveProductSource(item);
      if (!seen.has(sourceInfo.label)) {
        seen.set(sourceInfo.label, sourceInfo);
      }
    });
    return [{ key: "all", label: "Todas" }, ...Array.from(seen.values())];
  }

  function applyConfig() {
    if (config.storeName) {
      elements.storeName.textContent = config.storeName;
      elements.footerStoreName.textContent = config.storeName;
    }
    if (config.tagline) {
      elements.storeTagline.textContent = config.tagline;
    }
    if (config.heroTitle) {
      elements.heroTitle.textContent = config.heroTitle;
    }
    if (config.heroSubtitle) {
      elements.heroSubtitle.textContent = config.heroSubtitle;
    }
    elements.affiliateBanner.hidden = config.showAffiliateNotice === false;

    const dealsCount = catalog.filter(
      (item) => getDiscountPercent(item) > 0
    ).length;
    const categoryCount = Math.max(getCategories().length - 1, 0);
    const sourceCount = Math.max(getSources().length - 1, 0);

    elements.statTotal.textContent = String(catalog.length);
    elements.statDeals.textContent = String(dealsCount);
    elements.statCategories.textContent = String(categoryCount);
    elements.statSources.textContent = String(sourceCount);
  }

  function renderChipGroup({ container, items, activeValue, onSelect, decorateButton }) {
    container.textContent = "";
    items.forEach((item) => {
      const value = typeof item === "string" ? item : item.label;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn";
      btn.setAttribute("role", "tab");

      const isActive = activeValue === value;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));

      if (typeof decorateButton === "function") {
        decorateButton(btn, item);
      } else {
        btn.textContent = value;
      }

      btn.addEventListener("click", () => onSelect(value));
      container.appendChild(btn);
    });
  }

  function renderCategoryChips() {
    const categories = getCategories();
    renderChipGroup({
      container: elements.categoryChips,
      items: categories,
      activeValue: state.category,
      onSelect: (category) => {
        state.category = category;
        renderCategoryChips();
        renderProducts();
      },
    });

    elements.footerCategories.textContent = "";
    categories.forEach((category) => {
      if (category === "Todas") {
        return;
      }
      const footerBtn = document.createElement("button");
      footerBtn.type = "button";
      footerBtn.className = "footer-cat-btn";
      footerBtn.textContent = category;
      footerBtn.addEventListener("click", () => {
        state.category = category;
        renderCategoryChips();
        renderProducts();
        document
          .getElementById("catalogo")
          ?.scrollIntoView({ behavior: "smooth" });
      });
      elements.footerCategories.appendChild(footerBtn);
    });
  }

  function renderSourceChips() {
    const sources = getSources();
    renderChipGroup({
      container: elements.sourceChips,
      items: sources,
      activeValue: state.source,
      onSelect: (sourceLabel) => {
        state.source = sourceLabel;
        renderSourceChips();
        renderProducts();
      },
      decorateButton: (btn, sourceItem) => {
        if (sourceItem.key !== "all") {
          const dot = document.createElement("span");
          dot.className = `source-dot source-dot--${sourceItem.key}`;
          dot.setAttribute("aria-hidden", "true");
          btn.appendChild(dot);
        }
        btn.appendChild(document.createTextNode(sourceItem.label));
      },
    });
  }

  function getFilteredProducts() {
    const query = normalizeText(state.search.trim());

    const filtered = catalog.filter((product) => {
      const sourceInfo = resolveProductSource(product);

      if (state.category !== "Todas" && product.category !== state.category) {
        return false;
      }
      if (state.source !== "Todas" && sourceInfo.label !== state.source) {
        return false;
      }
      if (query) {
        const haystack = normalizeText(
          [
            product.title,
            product.category,
            sourceInfo.label,
            product.shortDescription,
            ...(Array.isArray(product.highlights) ? product.highlights : []),
          ].join(" ")
        );
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...filtered];
    switch (state.sortBy) {
      case "price-asc":
        sorted.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
        break;
      case "price-desc":
        sorted.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
        break;
      case "rating":
        sorted.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      case "discount":
        sorted.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
        break;
      case "featured":
      default:
        sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
        break;
    }

    return sorted;
  }

  function createRatingNode(product) {
    const row = document.createElement("div");
    row.className = "rating-row";

    const stars = document.createElement("span");
    stars.className = "rating-stars";
    const ratingVal =
      typeof product.rating === "number" ? product.rating.toFixed(1) : "5.0";
    stars.textContent = `★ ${ratingVal}`;

    const reviews = document.createElement("span");
    const count =
      typeof product.reviewCount === "number"
        ? integerFormatter.format(product.reviewCount)
        : "0";
    reviews.textContent = `(${count} avaliações)`;

    row.append(stars, reviews);
    return row;
  }

  function createProductCard(product) {
    const discount = getDiscountPercent(product);
    const sourceInfo = resolveProductSource(product);
    const card = document.createElement("article");
    card.className = "product-card";

    const media = document.createElement("div");
    media.className = "card-media";

    const img = document.createElement("img");
    img.src = product.image || "assets/images/kindle.svg";
    img.alt = product.title || "Produto";
    img.loading = "lazy";
    media.appendChild(img);

    const badges = document.createElement("div");
    badges.className = "card-badges";

    const sourceTag = document.createElement("span");
    applySourceTag(sourceTag, sourceInfo);
    badges.appendChild(sourceTag);

    if (discount > 0) {
      const discountBadge = document.createElement("span");
      discountBadge.className = "discount-pill";
      discountBadge.textContent = `-${discount}%`;
      badges.appendChild(discountBadge);
    }
    media.appendChild(badges);

    const body = document.createElement("div");
    body.className = "card-body";

    const metaRow = document.createElement("div");
    metaRow.className = "card-meta-row";

    const categoryTag = document.createElement("span");
    categoryTag.className = "category-tag";
    categoryTag.textContent = product.category || "Geral";
    metaRow.appendChild(categoryTag);

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = product.title || "Produto sem título";

    const rating = createRatingNode(product);

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = product.shortDescription || "";

    const pricing = document.createElement("div");
    pricing.className = "card-pricing";

    if (discount > 0) {
      const oldPrice = document.createElement("span");
      oldPrice.className = "price-old";
      oldPrice.textContent = formatCurrency(product.oldPrice);
      pricing.appendChild(oldPrice);
    }

    const priceCurrent = document.createElement("strong");
    priceCurrent.className = "price-current";
    priceCurrent.textContent = formatCurrency(product.price);
    pricing.appendChild(priceCurrent);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const storeLink = document.createElement("a");
    storeLink.className = "btn btn-store";
    storeLink.href = buildProductUrl(product);
    storeLink.target = "_blank";
    storeLink.rel = "noopener noreferrer sponsored";
    storeLink.textContent = getStoreCtaLabel(sourceInfo);

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "btn btn-secondary";
    detailsBtn.textContent = "Detalhes";
    detailsBtn.addEventListener("click", () => openModal(product, detailsBtn));

    actions.append(storeLink, detailsBtn);
    body.append(metaRow, title, rating, desc, pricing, actions);
    card.append(media, body);
    return card;
  }

  function renderProducts() {
    const items = getFilteredProducts();
    elements.productsGrid.textContent = "";

    const label = items.length === 1 ? "1 produto encontrado" : `${items.length} produtos encontrados`;
    elements.resultsCount.textContent = label;

    if (items.length === 0) {
      elements.emptyState.hidden = false;
      return;
    }

    elements.emptyState.hidden = true;
    const fragment = document.createDocumentFragment();
    items.forEach((product) => {
      fragment.appendChild(createProductCard(product));
    });
    elements.productsGrid.appendChild(fragment);
  }

  function openModal(product, triggerElement) {
    lastFocusedTrigger = triggerElement || document.activeElement;

    const discount = getDiscountPercent(product);
    const sourceInfo = resolveProductSource(product);

    elements.modalImage.src = product.image || "assets/images/kindle.svg";
    elements.modalImage.alt = product.title || "Produto";
    elements.modalCategory.textContent = product.category || "Geral";
    applySourceTag(elements.modalSource, sourceInfo);
    elements.modalTitle.textContent = product.title || "";
    elements.modalDescription.textContent = product.shortDescription || "";

    elements.modalRating.textContent = "";
    elements.modalRating.appendChild(createRatingNode(product));

    elements.modalHighlights.textContent = "";
    const highlights = Array.isArray(product.highlights)
      ? product.highlights
      : [];
    elements.modalHighlights.hidden = highlights.length === 0;
    highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      elements.modalHighlights.appendChild(li);
    });

    if (discount > 0) {
      elements.modalOldPrice.hidden = false;
      elements.modalOldPrice.textContent = formatCurrency(product.oldPrice);
      elements.modalDiscount.hidden = false;
      elements.modalDiscount.textContent = `-${discount}%`;
    } else {
      elements.modalOldPrice.hidden = true;
      elements.modalDiscount.hidden = true;
    }

    elements.modalPrice.textContent = formatCurrency(product.price);
    elements.modalProductLink.href = buildProductUrl(product);
    elements.modalProductLink.textContent = getStoreCtaLabel(sourceInfo);

    elements.modal.hidden = false;
    document.body.style.overflow = "hidden";
    elements.modalCloseBtn.focus();
  }

  function closeModal() {
    if (elements.modal.hidden) {
      return;
    }
    elements.modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function resetFilters() {
    state.category = "Todas";
    state.source = "Todas";
    state.search = "";
    state.sortBy = "featured";

    elements.searchInput.value = "";
    elements.clearSearchBtn.hidden = true;
    elements.sortSelect.value = "featured";

    renderCategoryChips();
    renderSourceChips();
    renderProducts();
  }

  function bindEvents() {
    elements.searchInput.addEventListener("input", (event) => {
      state.search = event.target.value;
      elements.clearSearchBtn.hidden = state.search.length === 0;
      renderProducts();
    });

    elements.clearSearchBtn.addEventListener("click", () => {
      state.search = "";
      elements.searchInput.value = "";
      elements.clearSearchBtn.hidden = true;
      elements.searchInput.focus();
      renderProducts();
    });

    elements.sortSelect.addEventListener("change", (event) => {
      state.sortBy = event.target.value;
      renderProducts();
    });

    elements.resetFiltersBtn.addEventListener("click", resetFilters);
    elements.modalCloseBtn.addEventListener("click", closeModal);

    elements.modal.addEventListener("click", (event) => {
      if (event.target === elements.modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    });
  }

  loadCatalog().then(() => {
    applyConfig();
    renderCategoryChips();
    renderSourceChips();
    bindEvents();
    renderProducts();
  });
})();
