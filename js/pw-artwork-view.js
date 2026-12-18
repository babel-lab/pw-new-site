/* =========================================================
   PW Artwork View
   作品檢視模式切換

   Created: 2026-12-07
   Updated: 2026-12-07

   - 僅供 HTML Demo / Marketing Preview 使用
   - React Clean Build 不包含此 JS
   - 支援一排 1 / 2 / 3 個作品
   - 透過 Modifier Class 切換排列
   - 不直接操作 CSS Style
   - 由 SCSS 負責 RWD 與作品排列
   ========================================================= */

(function () {
  "use strict";

  function initArtworkView() {
    const sections = document.querySelectorAll(".artist-artwork");

    sections.forEach(function (section) {
      const view = section.querySelector(".pw-artwork-view");

      const artworkList = section.querySelector(".artwork-list");

      if (!view || !artworkList) return;

      // 避免重複初始化
      if (view.dataset.artworkViewInitialized === "true") {
        return;
      }

      const buttons = view.querySelectorAll(
        ".pw-artwork-view__button[data-artwork-columns]",
      );

      if (!buttons.length) return;

      view.dataset.artworkViewInitialized = "true";

      const validColumns = ["1", "2", "3"];

      /**
       * 更新作品檢視模式
       */
      function setArtworkColumns(columns) {
        if (!validColumns.includes(columns)) return;

        // 移除原本的欄數 Modifier Class
        artworkList.classList.remove(
          "artwork-list--cols-2",
          "artwork-list--cols-3",
        );

        // 依欄數加入 Modifier Class
        // 一欄使用預設 artwork-list
        if (columns === "2" || columns === "3") {
          artworkList.classList.add("artwork-list--cols-" + columns);
        }

        // 記錄目前欄數
        artworkList.dataset.artworkColumns = columns;

        // 更新所有按鈕狀態
        buttons.forEach(function (button) {
          const isActive = button.dataset.artworkColumns === columns;

          button.classList.toggle("is-active", isActive);

          button.setAttribute("aria-pressed", String(isActive));
        });
      }

      // 初始化預設欄數
      setArtworkColumns("1");

      // 按鈕事件
      view.addEventListener("click", function (event) {
        const button = event.target.closest(
          ".pw-artwork-view__button[data-artwork-columns]",
        );

        if (!button || !view.contains(button)) return;

        setArtworkColumns(button.dataset.artworkColumns);
      });
    });
  }

  // DOM Ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initArtworkView, {
      once: true,
    });
  } else {
    initArtworkView();
  }
})();
