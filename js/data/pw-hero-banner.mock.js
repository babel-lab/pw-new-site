export const pwHeroBannerMockData = [
  {
    id: "latest",
    label: "最新展覽",
    items: [
      {
        id: "latest-virtual-garden",
        badge: "最新展覽",
        titleLines: ["虛實花園・沉浸式新媒體展"],
        organizer: "POST WINGS 波翼藝術",
        dateText: "2026/04/15 - 2026/07/15",
        dateTime: "2026-04-15",
        description:
          "以虛擬展間、動態影像與互動裝置重新詮釋花園意象，讓觀者在數位空間中穿梭於自然、記憶與當代科技之間。",
        href: "https://virtual.metaassets.asia/exhibitions/LiChienYi",
        media: {
          type: "image",
          src: "https://cdn.metaassets.asia/exhibitions/banner_55_20251212073814.jpg",
          alt: "虛實花園・沉浸式新媒體展主視覺",
        },
      },
    ],
  },
  {
    id: "artist",
    label: "藝術家個展",
    isDefault: true,
    items: [
      {
        id: "artist-liao-review",
        badge: "藏家特展",
        titleLines: ["歲月流光・智慧降低 攝影回顧特展", "演繹當代老書哲學"],
        organizer: "中華文創學會",
        dateText: "2026/05/01 - 2026/06/30",
        dateTime: "2026-05-01",
        description:
          "廖文良 Wen-Liang, Liao 2022 年——威尼斯第 59 屆雙年藝術展 2021 年——ART TAICHUNG 2021 台中藝術博覽會 2016 年——全球第一本結合 AR 科技的新書 ...",
        href: "https://virtual.metaassets.asia/exhibitions/IvyA",
        // 正常 Banner：以本次指定影片作為前端測試素材
        media: {
          type: "video",
          src: "https://news.postwings.art/uploads/banners/Lo-Chun-Hui-Banner-v14-loop.mp4",
          alt: "展覽主視覺",
        },
        // Hover Banner 為獨立且選填的媒體欄位 (image 或 video)
        // 無設定時可省略 hoverMedia 或回傳 null
        hoverMedia: {
          type: "video",
          src: "./img/IvyA-hover-5s.mp4",
        },
      },
      {
        id: "artist-peace-snake",
        badge: "藝術家個展",
        titleLines: ["守護平安蛇", "靈性與金屬光澤的當代寓言"],
        organizer: "波翼藝術策展團隊",
        dateText: "2026/06/01 - 2026/08/20",
        dateTime: "2026-06-01",
        description:
          "以蛇形符號、透明材質與柔和色面構成守護意象，作品在童話感與當代雕塑語彙之間取得平衡。",
        href: "https://virtual.metaassets.asia/exhibitions/LI",
        media: {
          type: "image",
          src: "https://cdn.metaassets.asia/exhibitions/banner_26_20251222041457.jpg",
          alt: "守護平安蛇展覽主視覺",
        },
        // Hover 圖片：暫用現有圖片網址作為測試素材。
        hoverMedia: {
          type: "image",
          src: "https://cdn.metaassets.asia/exhibitions/banner_55_20251212073814.jpg",
        },
      },
      {
        id: "artist-golden-cow",
        badge: "藝術家個展",
        titleLines: ["金雪花牛", "傳統吉祥符號的當代再造"],
        organizer: "PW Contemporary Art",
        dateText: "2026/07/10 - 2026/09/10",
        dateTime: "2026-07-10",
        description:
          "以金色、紅色與雕塑量體重新轉譯吉祥動物圖像，展現民俗記憶、消費符號與當代藝術之間的張力。",
        href: "https://virtual.metaassets.asia/exhibitions/Witkin",
        media: {
          type: "video",
          src: "https://cdn.metaassets.asia/trade-banners/banner_20260429101350_69f1d9debd9f7.mp4",
          poster:
            "https://cdn.metaassets.asia/exhibitions/banner_11_20230324062043.jpg",
          alt: "金雪花牛展覽影片主視覺",
        },
        // Hover 圖片：暫用現有圖片網址作為測試素材。
        hoverMedia: {
          type: "image",
          src: "https://cdn.metaassets.asia/exhibitions/banner_11_20230324062043.jpg",
        },
      },
    ],
  },
  {
    id: "collector",
    label: "藏家收藏展",
    items: [
      {
        id: "collector-light-memory",
        badge: "藏家收藏展",
        titleLines: ["光的記憶", "私人收藏中的抽象風景"],
        organizer: "私人收藏協會",
        dateText: "2026/03/20 - 2026/05/20",
        dateTime: "2026-03-20",
        description:
          "從藏家多年收藏脈絡出發，聚焦抽象風景、色域繪畫與時間感，呈現私人收藏如何形塑個人美學史。",
        href: "https://virtual.metaassets.asia/exhibitions/Tsung",
        media: {
          type: "image",
          src: "https://cdn.metaassets.asia/exhibitions/banner_13_20230324081954.jpg",
          alt: "光的記憶藏家收藏展主視覺",
        },
      },
      {
        id: "collector-silent-object",
        badge: "藏家收藏展",
        titleLines: ["靜物以外", "物件、空間與觀看方式"],
        organizer: "POST WINGS Collection",
        dateText: "2026/08/01 - 2026/10/01",
        dateTime: "2026-08-01",
        description:
          "選件橫跨平面、雕塑與複合媒材，透過物件與空間關係，重新思考收藏如何被觀看、保存與再展示。",
        href: "https://virtual.metaassets.asia/exhibitions/TELI",
        media: {
          type: "image",
          src: "https://cdn.metaassets.asia/exhibitions/banner_15_20230330022746.jpg",
          alt: "靜物以外藏家收藏展主視覺",
        },
      },
    ],
  },
];
