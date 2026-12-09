const menuToggle = document.querySelector(".site-nav__toggle");
const menuList = document.getElementById("site-menu");

if (menuToggle && menuList) {
  const desktopMenu = window.matchMedia("(min-width: 48rem)");

  const setMenu = (expanded) => {
    menuToggle.hidden = desktopMenu.matches;
    menuToggle.setAttribute("aria-expanded", String(!desktopMenu.matches && expanded));
    menuList.hidden = !desktopMenu.matches && !expanded;
  };

  setMenu(false);
  desktopMenu.addEventListener("change", () => {
    const focusWasInMenu = menuList.contains(document.activeElement);
    const focusWasOnToggle = document.activeElement === menuToggle;
    setMenu(false);
    if (!desktopMenu.matches && focusWasInMenu) menuToggle.focus();
    if (desktopMenu.matches && focusWasOnToggle) menuList.querySelector("a").focus();
  });
  menuToggle.addEventListener("click", () => setMenu(menuList.hidden));
  const navigation = menuToggle.closest("nav");
  navigation.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !navigation.contains(event.relatedTarget)) setMenu(false);
  });
  navigation.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !desktopMenu.matches && !menuList.hidden) {
      setMenu(false);
      menuToggle.focus();
    }
  });
}

/* JavaScript для модального окна, форм, товара, категорий и фильтров каталога. */

const dialog = document.getElementById("order-dialog");
const closeButtons = document.querySelectorAll("[data-close-dialog]");

/* Открытие модального окна через делегирование: работает и для карточек,
   которые JavaScript добавляет на странице категории. */
if (dialog) {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open-dialog]");
    if (!button) return;

    const selectedProduct = dialog.querySelector("[data-selected-product]");
    if (selectedProduct) {
      selectedProduct.value = button.dataset.product || "";
    }
    const selectedLabel = dialog.querySelector("[data-selected-label]");
    if (selectedLabel) {
      selectedLabel.textContent = selectedProduct?.value || "";
      selectedLabel.hidden = !selectedProduct?.value;
    }
    const message = dialog.querySelector("[data-form-message]");
    if (message) {
      message.textContent = "";
      message.classList.remove("order-form__message--visible");
    }
    dialog.showModal();
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      dialog.close();
    });
  });
}

/* Проверка и демонстрационная отправка форм */
const forms = document.querySelectorAll("[data-request-form]");

forms.forEach((form) => {
  form.addEventListener("invalid", (event) => {
    event.target.setAttribute("aria-invalid", "true");
  }, true);

  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.removeAttribute("aria-invalid");
      form.querySelector("[data-form-message]").classList.remove("order-form__message--visible");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const message = form.querySelector("[data-form-message]");
    if (message) {
      message.textContent = "Заявка заполнена. Это демонстрация, данные не отправляются на сервер.";
      message.classList.add("order-form__message--visible");
    }

    form.reset();
    form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
  });
});

/* Данные для одной страницы товара */
const legacyProducts = {
  "instagram-creator": {
    title: "Instagram · Creator Start",
    platform: "Instagram",
    platformKey: "instagram",
    audience: "12,4 тыс.",
    description: "Демонстрационный профиль для визуального контента и публикаций.",
    content: "Визуальный контент",
    price: "2 175 ₽",
    image: "images/instagram.svg",
    visualClass: "instagram"
  },
  "tiktok-creator": {
    title: "TikTok · Video Start",
    platform: "TikTok",
    platformKey: "tiktok",
    audience: "8,2 тыс.",
    description: "Демонстрационный профиль для коротких видео и публикаций.",
    content: "Короткие видео",
    price: "1 800 ₽",
    image: "images/tiktok.svg",
    visualClass: "tiktok"
  },
  "telegram-channel": {
    title: "Telegram · Channel Start",
    platform: "Telegram",
    platformKey: "telegram",
    audience: "4,6 тыс.",
    description: "Демонстрационный канал для тематических публикаций.",
    content: "Посты и обновления",
    price: "2 400 ₽",
    image: "images/telegram.svg",
    visualClass: "telegram"
  },
  "snapchat-profile": {
    title: "Snapchat · Profile Start",
    platform: "Snapchat",
    platformKey: "snapchat",
    audience: "3,1 тыс.",
    description: "Демонстрационный профиль для визуальных историй.",
    content: "Истории и фото",
    price: "1 200 ₽",
    image: "images/snapchat.svg",
    visualClass: "snapchat"
  },
  "whatsapp-business": {
    title: "WhatsApp · Business Profile",
    platform: "WhatsApp",
    platformKey: "whatsapp",
    audience: "—",
    description: "Демонстрационный профиль для общения.",
    content: "Переписка",
    price: "900 ₽",
    image: "images/whatsapp.svg",
    visualClass: "whatsapp"
  },
  "instagram-visual": {
    title: "Instagram · Visual Brand",
    platform: "Instagram",
    platformKey: "instagram",
    audience: "6,8 тыс.",
    description: "Демонстрационный профиль для портфолио и творческого проекта.",
    content: "Визуальный контент",
    price: "2 100 ₽",
    image: "images/instagram.svg",
    visualClass: "instagram"
  },
  "facebook-page": {
    title: "Facebook · Community Page",
    platform: "Facebook",
    platformKey: "facebook",
    audience: "5,7 тыс.",
    description: "Демонстрационная страница для публикаций и общения с сообществом.",
    content: "Публикации и сообщество",
    price: "1 500 ₽",
    image: "images/facebook.svg",
    visualClass: "facebook"
  },
  "discord-community": {
    title: "Discord · Community Hub",
    platform: "Discord",
    platformKey: "discord",
    audience: "2,9 тыс.",
    description: "Демонстрационное сообщество для тематических обсуждений.",
    content: "Обсуждения",
    price: "1 900 ₽",
    image: "images/discord.svg",
    visualClass: "discord"
  }
};

const productPage = document.querySelector("[data-product-id]");

if (productPage) {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("item") || productPage.dataset.productId;
  const product = Object.hasOwn(legacyProducts, productId) ? legacyProducts[productId] : legacyProducts["instagram-creator"];

  document.querySelector("[data-product-title]").textContent = product.title;
  document.querySelector("[data-product-platform]").textContent = product.platform;
  document.querySelector("[data-product-platform-short]").textContent = product.platform;
  document.querySelector("[data-product-description]").textContent = product.description;
  document.querySelector("[data-product-price]").textContent = product.price;
  document.querySelector("[data-detail-platform]").textContent = product.platform;
  document.querySelector("[data-detail-audience]").textContent = product.audience;
  document.querySelector('[data-detail-row="platform"]').textContent = product.platform;
  document.querySelector('[data-detail-row="audience"]').textContent = product.audience;
  document.querySelector('[data-detail-row="content"]').textContent = product.content;
  document.querySelector('[data-detail-row="price"]').textContent = product.price;

  const image = document.querySelector("[data-product-image]");
  image.src = product.image;
  image.alt = "Иконка " + product.platform;

  const orderButton = productPage.querySelector("[data-open-dialog]");
  orderButton.dataset.product = product.title;
}

/* Отдельная страница категории. Платформа выбирается через ?platform=... */
const categoryPage = document.querySelector("[data-category-page]");

if (categoryPage) {
  const categories = {
    instagram: {
      title: "Instagram",
      description: "Подборка демонстрационных профилей Instagram для визуального контента и творческих проектов."
    },
    tiktok: {
      title: "TikTok",
      description: "Демонстрационные карточки TikTok для коротких видео и публикаций."
    },
    telegram: {
      title: "Telegram",
      description: "Демонстрационные каналы Telegram для тематических постов и обновлений."
    },
    snapchat: {
      title: "Snapchat",
      description: "Демонстрационные профили Snapchat для историй и визуального контента."
    },
    whatsapp: {
      title: "WhatsApp",
      description: "Демонстрационный бизнес-профиль WhatsApp для общения с аудиторией."
    },
    facebook: {
      title: "Facebook",
      description: "Демонстрационная страница Facebook для публикаций и тематического сообщества."
    },
    discord: {
      title: "Discord",
      description: "Демонстрационное сообщество Discord для обсуждений и общения участников."
    }
  };

  const params = new URLSearchParams(window.location.search);
  const requestedPlatform = params.get("platform") || "instagram";
  const platformKey = Object.hasOwn(categories, requestedPlatform) ? requestedPlatform : "instagram";
  const category = categories[platformKey];
  const categoryProducts = Object.entries(legacyProducts).filter(([, product]) => product.platformKey === platformKey);

  const title = categoryPage.querySelector("[data-category-title]");
  const description = categoryPage.querySelector("[data-category-description]");
  const count = categoryPage.querySelector("[data-category-count]");
  const grid = categoryPage.querySelector("[data-category-products]");

  if (title) title.textContent = category.title;
  if (description) description.textContent = category.description;
  if (count) count.textContent = `${categoryProducts.length} ${categoryProducts.length === 1 ? "предложение" : "предложения"}`;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  if (grid) {
    grid.innerHTML = categoryProducts.map(([id, product], index) => `
      <article class="product-card ${index === 0 ? "product-card--featured" : "product-card--compact"}" data-platform="${escapeHtml(product.platformKey)}">
        <div class="product-card__visual product-card__visual--${escapeHtml(product.visualClass)}">
          <span class="product-card__badge product-card__badge--muted">Категория</span>
          <img class="product-card__icon" src="${escapeHtml(product.image)}" alt="Иконка ${escapeHtml(product.platform)}" width="76" height="76">
          <span class="product-card__platform">${escapeHtml(product.platform)}</span>
        </div>
        <div class="product-card__body">
          <p class="product-card__eyebrow">ДЕМО-КАРТОЧКА</p>
          <h3 class="product-card__title">${escapeHtml(product.title)}</h3>
          <p class="product-card__description">${escapeHtml(product.description)}</p>
          <div class="product-card__facts"><span>Аудитория</span><strong>${escapeHtml(product.audience)}</strong></div>
          <div class="product-card__bottom">
            <div class="product-card__price"><span>Цена-пример</span><strong>${escapeHtml(product.price)}</strong></div>
            <div class="product-card__actions">
              <a class="button button--small button--outline" href="product.html?item=${encodeURIComponent(id)}">Подробнее</a>
              <button class="button button--small button--primary" type="button" data-open-dialog data-product="${escapeHtml(product.title)}">Заказать</button>
            </div>
          </div>
        </div>
      </article>
    `).join("");
  }

  categoryPage.querySelectorAll("[data-category-link]").forEach((link) => {
    if (link.dataset.categoryLink === platformKey) {
      link.classList.add("category-chip--active");
      link.setAttribute("aria-current", "page");
    }
  });
}

/* Фильтр каталога: платформа и максимальная цена применяются без перезагрузки. */
const catalogFilters = document.querySelector("[data-catalog-filters]");

if (catalogFilters) {
  const platformSelect = catalogFilters.querySelector("[data-platform-filter]");
  const priceRange = catalogFilters.querySelector("[data-price-filter]");
  const priceOutput = catalogFilters.querySelector("[data-price-output]");
  const summary = catalogFilters.querySelector("[data-filter-summary]");
  const count = document.querySelector("[data-visible-count]");
  const emptyState = document.querySelector("[data-catalog-empty]");
  const cards = [...document.querySelectorAll("[data-catalog-card]")];
  const resetButton = catalogFilters.querySelector("[data-filter-reset]");

  const formatPrice = (value) => `${Number(value).toLocaleString("ru-RU")} ₽`;

  const applyCatalogFilters = () => {
    const selectedPlatform = platformSelect.value;
    const maxPrice = Number(priceRange.value);
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesPlatform = selectedPlatform === "all" || card.dataset.platform === selectedPlatform;
      const matchesPrice = Number(card.dataset.price) <= maxPrice;
      const isVisible = matchesPlatform && matchesPrice;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    const summaryText = `Показано ${visibleCount} из ${cards.length} предложений`;
    if (priceOutput) priceOutput.textContent = formatPrice(maxPrice);
    if (summary) summary.textContent = summaryText;
    if (count) count.textContent = `${visibleCount} из ${cards.length} предложений`;
    if (emptyState) emptyState.hidden = visibleCount !== 0;
  };

  platformSelect.addEventListener("change", applyCatalogFilters);
  priceRange.addEventListener("input", applyCatalogFilters);
  resetButton.addEventListener("click", () => {
    platformSelect.value = "all";
    priceRange.value = priceRange.max;
    applyCatalogFilters();
  });
  applyCatalogFilters();
}

/* Кнопка возврата к началу страницы. */
const backToTopButton = document.querySelector("[data-back-to-top]");

if (backToTopButton) {
  const updateBackToTopVisibility = () => {
    backToTopButton.classList.toggle("is-visible", window.scrollY > 400);
  };

  window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
  updateBackToTopVisibility();

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  });
}


const productOutput = document.querySelector("[data-product-summary]");
if (productOutput) productOutput.textContent = createProductSummary(products[0]);

if (new URLSearchParams(location.search).has("debug")) {
  const product = products[0];
  console.info("Товар:", createProductSummary(product));
  console.info("Цена, скидка и цена со скидкой:", formatPrice(product.price),
    formatPrice(calculateDiscount(product.price, product.discountPercent)), formatPrice(getProductPrice(product)));
}


const stats = document.querySelector("[data-product-stats]");
if (stats) stats.textContent = "В наличии: " + countAvailableProducts(products) + " из " + products.length
  + " · Средняя цена: " + formatPrice(Math.round(calculateAveragePrice(products)));

if (new URLSearchParams(location.search).has("debug")) {
  console.table(getPreparedProducts(products));
  console.info("Названия:", getProductTitles(products));
}
