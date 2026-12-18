const SELECTORS = {
  root: "[data-pw-hero-banner]",
  tabs: "[data-pw-hero-tabs]",
  tab: "[data-pw-hero-tab]",
  track: "[data-pw-hero-track]",
  pagination: "[data-pw-hero-pagination]",
  dot: "[data-pw-hero-dot]",
  info: "[data-pw-hero-info]",
  slide: "[data-pw-hero-slide]",
};

const CLASS_NAMES = {
  active: "is-active",
};

export function initPwHeroBannerDemo(data) {
  const root = document.querySelector(SELECTORS.root);

  if (!root || !Array.isArray(data) || data.length === 0) return;

  const tabsEl = root.querySelector(SELECTORS.tabs);
  const trackEl = root.querySelector(SELECTORS.track);
  const paginationEl = root.querySelector(SELECTORS.pagination);
  const infoEl = root.querySelector(SELECTORS.info);

  if (!tabsEl || !trackEl || !paginationEl || !infoEl) return;

  let activeCategoryId = getDefaultCategoryId(data);
  let activeIndex = 0;

  root.addEventListener("click", (event) => {
    const tab = event.target.closest(SELECTORS.tab);

    if (tab) {
      activeCategoryId = tab.dataset.categoryId;
      activeIndex = 0;
      render();
      return;
    }

    const dot = event.target.closest(SELECTORS.dot);

    if (dot) {
      activeIndex = Number(dot.dataset.slideIndex);
      render();
      return;
    }

    const slide = event.target.closest(SELECTORS.slide);

    if (slide && slide.dataset.itemIndex) {
      activeIndex = Number(slide.dataset.itemIndex);
      render();
    }
  });

  function render() {
    const category = getActiveCategory();
    const items = category.items || [];
    const currentItem = items[activeIndex];

    renderTabs(category);
    renderSlides(items);
    renderDots(items);
    renderInfo(category, currentItem);
  }

  function renderTabs(activeCategory) {
    tabsEl.innerHTML = data
      .map((category) => {
        const isActive = category.id === activeCategory.id;

        return `
        <button
          class="pw-category-tabs__button pw-hero-banner__tab${isActive ? ` ${CLASS_NAMES.active}` : ""}"
          type="button"
          role="tab"
          aria-selected="${isActive ? "true" : "false"}"
          data-pw-hero-tab
          data-category-id="${escapeAttribute(category.id)}"
        >
          ${escapeHtml(category.label)}
        </button>
      `;
      })
      .join("");
  }

  function renderSlides(items) {
    const visibleSlides = getVisibleSlides(items, activeIndex);

    trackEl.innerHTML = visibleSlides
      .map((slide) => {
        const item = items[slide.itemIndex];
        const isCurrent = slide.position === "current";
        const itemTitle = getItemTitle(item);

        return `
          <article
            class="pw-hero-banner__slide${isCurrent ? ` ${CLASS_NAMES.active}` : ""}"
            aria-hidden="${isCurrent ? "false" : "true"}"
            data-pw-hero-slide
            data-slide-position="${slide.position}"
            data-item-index="${slide.itemIndex}"
          >
            <a
              class="pw-hero-banner__media-link"
              href="${escapeAttribute(item.href || "#")}"
              aria-label="${escapeAttribute(itemTitle || "前往展覽頁面")}"
              ${isCurrent ? "" : 'tabindex="-1"'}
            >
              ${renderMedia(item, isCurrent)}
            </a>
          </article>
        `;
      })
      .join("");

    bindHoverMedia();
  }

  // 每次重建輪播後，僅為 CURRENT 的 Hover 素材綁定播放與就緒狀態。
  function bindHoverMedia() {
    const media = trackEl.querySelector(".pw-hero-banner__media--has-hover");
    if (!media) return;

    const link = media.closest(".pw-hero-banner__media-link");
    const video = media.querySelector("[data-pw-hero-hover-video]");
    const image = media.querySelector(".pw-hero-banner__hover-image");

    if (image) {
      const updateImageReady = () => {
        media.dataset.pwHeroHoverReady = String(
          image.complete && image.naturalWidth > 0,
        );
      };
      image.addEventListener("load", updateImageReady);
      image.addEventListener("error", updateImageReady);
      updateImageReady();
      return;
    }

    if (!link || !video) return;

    const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    let playbackRequest = 0;

    const stop = () => {
      playbackRequest += 1;
      media.dataset.pwHeroHoverReady = "false";
      video.pause();
      // 影片 metadata 尚未載入時，無需歸零。
      if (video.readyState > 0) video.currentTime = 0;
    };

    link.addEventListener("pointerenter", async (event) => {
      if (!fineHover.matches || event.pointerType === "touch") return;
      const request = ++playbackRequest;
      try {
        await video.play();
        // 快速移出、換頁或播放失敗時，不揭露黑畫面。
        if (
          request === playbackRequest &&
          link.isConnected &&
          link.matches(":hover")
        ) {
          media.dataset.pwHeroHoverReady = "true";
        }
      } catch {
        if (request === playbackRequest) stop();
      }
    });
    link.addEventListener("pointerleave", stop);
    video.addEventListener("error", stop);
  }

  function renderDots(items) {
    if (items.length <= 1) {
      paginationEl.innerHTML = "";
      return;
    }

    paginationEl.innerHTML = items
      .map((item, index) => {
        const isActive = index === activeIndex;

        return `
          <button
            class="pw-hero-banner__dot${isActive ? ` ${CLASS_NAMES.active}` : ""}"
            type="button"
            aria-label="切換到第 ${index + 1} 張：${escapeAttribute(getItemTitle(item))}"
            aria-current="${isActive ? "true" : "false"}"
            data-pw-hero-dot
            data-slide-index="${index}"
          ></button>
        `;
      })
      .join("");
  }

  function renderInfo(category, item) {
    if (!item) {
      infoEl.innerHTML = "";
      return;
    }

    infoEl.innerHTML = `
      <div class="pw-hero-banner__info-main">
        <span class="pw-badge pw-hero-banner__eyebrow">
          ${escapeHtml(item.badge || category.label)}
        </span>

        <div class="pw-hero-banner__heading">
          <a
    class="pw-hero-banner__title-link"
    href="${escapeAttribute(item.href || "#")}"
    aria-label="前往展覽：${escapeAttribute(getItemTitle(item))}"
  >
    <h2 class="pw-hero-banner__title">
      ${renderTitleLines(item.titleLines)}
    </h2>
  </a>

          <p class="pw-hero-banner__organizer">
            ${escapeHtml(item.organizer || "")}
          </p>

          <time
            class="pw-hero-banner__date"
            datetime="${escapeAttribute(item.dateTime || "")}"
          >
            ${escapeHtml(item.dateText || "")}
          </time>
        </div>
      </div>

      <div class="pw-hero-banner__info-aside">
        <p class="pw-hero-banner__desc">
          ${escapeHtml(item.description || "")}
        </p>
      </div>
    `;
  }

  function renderMedia(item, isCurrent) {
    const media = item.media || {};
    const itemTitle = getItemTitle(item);
    const mediaAlt = media.alt || itemTitle || "展覽主視覺";
    const loading = isCurrent ? "eager" : "lazy";
    const preload = isCurrent ? "auto" : "metadata";
    const posterAttribute = media.poster
      ? `poster="${escapeAttribute(media.poster)}"`
      : "";

    // 原有主媒體：維持 picture / video 結構與 BEM class
    const mainMedia =
      media.type === "video"
        ? `
          <video
            class="pw-hero-banner__video"
            src="${escapeAttribute(media.src || "")}"
            ${posterAttribute}
            aria-label="${escapeAttribute(mediaAlt)}"
            autoplay
            muted
            loop
            playsinline
            preload="${preload}"
          ></video>
        `
        : `
          <picture class="pw-hero-banner__picture">
            <img
              class="pw-hero-banner__image"
              src="${escapeAttribute(media.src || "")}"
              alt="${escapeAttribute(mediaAlt)}"
              loading="${loading}"
              decoding="async"
            >
          </picture>
        `;

    // 僅當前主 Banner 需要建立 Hover 媒體，避免左右預覽重複播放。
    const hover = item.hoverMedia;
    const hasHover = Boolean(
      isCurrent &&
      hover?.src &&
      (hover.type === "image" || hover.type === "video"),
    );

    const hoverMarkup = hasHover ? renderHoverMedia(hover) : "";
    const overlayMarkup = hasHover
      ? `
          <div class="pw-hero-banner__overlay" aria-hidden="true">
            <div class="pw-hero-banner__overlay-content">
              <span class="pw-hero-banner__overlay-icon"></span>
              <span class="pw-hero-banner__overlay-text">進入看展</span>
            </div>
          </div>
        `
      : "";

    return `
      <div class="pw-hero-banner__media${hasHover ? " pw-hero-banner__media--has-hover" : ""}"${hasHover ? ' data-pw-hero-hover-ready="false"' : ""}>
        ${mainMedia}
        ${hoverMarkup}
        ${overlayMarkup}
      </div>
    `;
  }

  // Hover 影片不自動播放，由 bindHoverMedia() 控制。
  function renderHoverMedia(hover) {
    if (hover.type === "video") {
      const posterAttribute = hover.poster
        ? `poster="${escapeAttribute(hover.poster)}"`
        : "";
      return `
        <video
          class="pw-hero-banner__hover-media pw-hero-banner__hover-media--video"
          src="${escapeAttribute(hover.src)}"
          ${posterAttribute}
          muted
          loop
          playsinline
          preload="metadata"
          aria-hidden="true"
          data-pw-hero-hover-video
        ></video>
      `;
    }

    return `
      <picture
        class="pw-hero-banner__hover-media pw-hero-banner__hover-media--image"
        aria-hidden="true"
      >
        <img
          class="pw-hero-banner__hover-image"
          src="${escapeAttribute(hover.src)}"
          alt=""
          decoding="async"
        >
      </picture>
    `;
  }

  function getActiveCategory() {
    return data.find((category) => category.id === activeCategoryId) || data[0];
  }

  render();
}

function getDefaultCategoryId(data) {
  return data.find((category) => category.isDefault)?.id || data[0].id;
}

function getVisibleSlides(items, activeIndex) {
  if (!items.length) {
    return [];
  }

  const itemCount = items.length;

  const safeIndex =
    activeIndex >= 0 && activeIndex < itemCount ? activeIndex : 0;

  /*
   * 只有 1 張：
   * 只輸出 CURRENT。
   */
  if (itemCount === 1) {
    return [
      {
        itemIndex: safeIndex,
        position: "current",
      },
    ];
  }

  /*
   * 2 張以上：
   * 輸出 PREV / CURRENT / NEXT。
   *
   * 2 張時：
   * PREV 與 NEXT 會自然指向同一張，
   * 因此可以在 ACTIVE 左右各露出一次。
   *
   * 3 張以上：
   * 正常取得前一張與後一張。
   */
  const prevIndex = (safeIndex - 1 + itemCount) % itemCount;

  const nextIndex = (safeIndex + 1) % itemCount;

  return [
    {
      itemIndex: prevIndex,
      position: "prev",
    },
    {
      itemIndex: safeIndex,
      position: "current",
    },
    {
      itemIndex: nextIndex,
      position: "next",
    },
  ];
}

function getItemTitle(item) {
  return Array.isArray(item.titleLines)
    ? item.titleLines.join(" ")
    : item.title || "";
}

function renderTitleLines(titleLines) {
  if (!Array.isArray(titleLines)) return "";

  return titleLines.map((line) => escapeHtml(line)).join("<br>");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value);
}
