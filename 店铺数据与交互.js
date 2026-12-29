/* =========================================================
   Joy的手作工坊 — 店铺配置、商品数据与交互逻辑
   提示：修改下方 SHOP_CONFIG 即可替换你自己的微信号、二维码和商品
   ========================================================= */

const SHOP_CONFIG = {
  shopName: "Joy的手作工坊",
  tagline: "温柔手作 · 治愈日常",
  ownerName: "店主 Joy",
  ownerBio: "每只作品都由我亲自沟通与戳制",
  wechatId: "JoyHandmade_01", // 改成你的真实微信号
  wechatQrImage: "./素材/Joy微信二维码.jpg", // 替换此图片即可换成你的真实微信二维码
  ownerAvatar: "./素材/店主Joy头像.jpg",
  customLeadTime: "约7-14天工期",
  customPhrase: "Joy你好！我想发毛孩子照片来图定制羊毛毡~"
};

const PRODUCTS = [
  {
    id: "caramel-bear",
    title: "焦糖小熊包包挂件",
    feedTitle: "焦糖小熊挂帆布包也太绝了！",
    price: 68,
    category: "包包挂件",
    isSpot: true,
    badge: "买家秀",
    badgeType: "tertiary",
    author: "@糯米团团",
    likes: 328,
    ratio: "ratio-tall",
    image: "./素材/焦糖小熊主图.jpg",
    feedImage: "./素材/买家秀帆布包.jpg",
    gallery: [
      "./素材/焦糖小熊主图.jpg",
      "./素材/买家秀帆布包.jpg",
      "./素材/云朵小猫挂饰.jpg",
      "./素材/草莓兔兔摆件.jpg"
    ],
    summary: "澳洲美丽奴羊毛慢工戳制 · 赠防尘礼盒",
    specs: ["纯羊毛手工戳制", "约 6cm", "附赠防尘袋"],
    options: [
      { label: "钥匙扣款", extra: 0 },
      { label: "包包挂绳款", extra: 0 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "strawberry-bunny",
    title: "草莓兔兔桌面摆件",
    feedTitle: "草莓兔兔桌面摆件 · 书桌治愈角",
    price: 88,
    category: "治愈摆件",
    isSpot: true,
    badge: "现货",
    badgeType: "primary",
    author: "@草莓奶冻",
    likes: 215,
    ratio: "ratio-square",
    image: "./素材/草莓兔兔摆件.jpg",
    feedImage: "./素材/草莓兔兔摆件.jpg",
    gallery: [
      "./素材/草莓兔兔摆件.jpg",
      "./素材/焦糖小熊主图.jpg",
      "./素材/云朵小猫挂饰.jpg",
      "./素材/奶油小羊耳机套.jpg"
    ],
    summary: "软乎乎的草莓小兔，放书桌或床头超治愈",
    specs: ["纯羊毛手工戳制", "约 8cm", "附赠防尘袋"],
    options: [
      { label: "桌面摆件款", extra: 0 },
      { label: "木质底座款 (+¥12)", extra: 12 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "cloud-cat",
    title: "治愈云朵小猫挂饰",
    feedTitle: "治愈云朵小猫挂饰",
    price: 58,
    category: "包包挂件",
    isSpot: true,
    badge: "",
    badgeType: "primary",
    author: "现货 · 手工戳制",
    likes: 142,
    ratio: "ratio-square",
    image: "./素材/云朵小猫挂饰.jpg",
    feedImage: "./素材/云朵小猫挂饰.jpg",
    gallery: [
      "./素材/云朵小猫挂饰.jpg",
      "./素材/买家秀帆布包.jpg",
      "./素材/焦糖小熊主图.jpg",
      "./素材/柯基屁屁胸针.jpg"
    ],
    summary: "云朵般轻盈的小白猫，挂耳机包和钥匙都好看",
    specs: ["纯羊毛手工戳制", "约 5.5cm", "附赠防尘袋"],
    options: [
      { label: "钥匙扣款", extra: 0 },
      { label: "包包挂绳款", extra: 0 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "corgi-brooch",
    title: "软乎乎柯基屁屁胸针",
    feedTitle: "软乎乎柯基屁屁胸针",
    price: 45,
    category: "包包挂件",
    isSpot: true,
    badge: "买家秀",
    badgeType: "tertiary",
    author: "别毛衣超可爱",
    likes: 189,
    ratio: "ratio-square",
    image: "./素材/柯基屁屁胸针.jpg",
    feedImage: "./素材/柯基屁屁胸针.jpg",
    gallery: [
      "./素材/柯基屁屁胸针.jpg",
      "./素材/买家秀帆布包.jpg",
      "./素材/奶油小羊耳机套.jpg",
      "./素材/草莓兔兔摆件.jpg"
    ],
    summary: "圆滚滚的柯基小屁屁，别在毛衣或围巾上超吸睛",
    specs: ["防刮安全别针", "约 5cm", "附赠防尘袋"],
    options: [
      { label: "经典胸针款", extra: 0 },
      { label: "磁吸徽章款 (+¥6)", extra: 6 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "custom-pet",
    title: "来图定制 · 毛孩子羊毛毡",
    feedTitle: "姐妹们都夸神还原的柴犬宝宝",
    price: 198,
    category: "宠物定制",
    isSpot: false,
    badge: "买家秀",
    badgeType: "tertiary",
    author: "@柴柴麻麻",
    likes: 264,
    ratio: "ratio-wide",
    image: "./素材/毛孩子定制.jpg",
    feedImage: "./素材/毛孩子定制.jpg",
    gallery: [
      "./素材/毛孩子定制.jpg",
      "./素材/焦糖小熊主图.jpg",
      "./素材/草莓兔兔摆件.jpg",
      "./素材/云朵小猫挂饰.jpg"
    ],
    summary: "发来照片，把家里的小猫小狗一针一针留住",
    specs: ["1对1微信沟通", "制作中发进度图", "预计 7-14 天"],
    options: [
      { label: "宠物挂件 (¥158起)", extra: -40 },
      { label: "桌面摆件 (¥198起)", extra: 0 },
      { label: "立体相框 (¥268起)", extra: 70 }
    ]
  },
  {
    id: "sheep-airpods",
    title: "奶油小羊耳机套",
    feedTitle: "奶油小羊耳机套 · 防摔毛绒款",
    price: 76,
    category: "治愈摆件",
    isSpot: true,
    badge: "",
    badgeType: "primary",
    author: "@小羊不困",
    likes: 96,
    ratio: "ratio-square",
    image: "./素材/奶油小羊耳机套.jpg",
    feedImage: "./素材/奶油小羊耳机套.jpg",
    gallery: [
      "./素材/奶油小羊耳机套.jpg",
      "./素材/云朵小猫挂饰.jpg",
      "./素材/草莓兔兔摆件.jpg",
      "./素材/焦糖小熊主图.jpg"
    ],
    summary: "软糯卷毛小羊保护套，手感蓬松又防摔",
    specs: ["支持 AirPods 全系", "纯羊毛手工戳制", "附赠防尘袋"],
    options: [
      { label: "AirPods Pro / 2", extra: 0 },
      { label: "AirPods 3 / 4", extra: 0 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  }
];

/* =========================================================
   状态管理（支持点赞与购物车本地保存）
   ========================================================= */
const state = {
  view: "home", // home | category | custom | cart | profile | detail | checkout
  history: [],
  filter: "全部",
  searchOpen: false,
  searchQuery: "",
  activeProductId: "caramel-bear",
  activeGalleryIdx: 0,
  activeOptionIdx: 0,
  checkoutItems: [],
  likes: loadStorage("joy_likes", ["caramel-bear", "strawberry-bunny", "corgi-brooch", "custom-pet"]),
  cart: loadStorage("joy_cart", [])
};

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 忽略无痕模式等存储异常
  }
}

/* =========================================================
   可爱小熊手作 Logo（内联 SVG）与常用图标
   ========================================================= */
const BEAR_LOGO_SVG = `
  <svg viewBox="0 0 44 44" class="brand-logo" role="img" aria-label="Joy的手作工坊小熊Logo">
    <circle cx="22" cy="22" r="21" fill="#FFEDE8" stroke="#D5C3BA" stroke-width="1.2"/>
    <circle cx="12" cy="14" r="5" fill="#C99A7B"/>
    <circle cx="12" cy="14" r="2.6" fill="#FFDBCF"/>
    <circle cx="32" cy="14" r="5" fill="#C99A7B"/>
    <circle cx="32" cy="14" r="2.6" fill="#FFDBCF"/>
    <ellipse cx="22" cy="24" rx="12.5" ry="10.5" fill="#C99A7B"/>
    <ellipse cx="22" cy="26.5" rx="5.5" ry="4" fill="#FFF7F0"/>
    <circle cx="17" cy="22" r="1.5" fill="#392E28"/>
    <circle cx="27" cy="22" r="1.5" fill="#392E28"/>
    <ellipse cx="14.5" cy="25.5" rx="2.3" ry="1.4" fill="#F4A698"/>
    <ellipse cx="29.5" cy="25.5" rx="2.3" ry="1.4" fill="#F4A698"/>
    <ellipse cx="22" cy="25" rx="1.8" ry="1.3" fill="#51443E"/>
    <path d="M20.2 27.5 Q22 29.2 23.8 27.5" fill="none" stroke="#51443E" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M35 8 L36 10.5 L38.5 11.5 L36 12.5 L35 15 L34 12.5 L31.5 11.5 L34 10.5 Z" fill="#D48C70"/>
  </svg>
`;

const ICONS = {
  search: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5" stroke-linecap="round"/></svg>`,
  back: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  sparkle: `<svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z"/></svg>`,
  paw: `<svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><circle cx="8" cy="8.5" r="2.1"/><circle cx="12" cy="6.5" r="2.1"/><circle cx="16" cy="8.5" r="2.1"/><circle cx="18.5" cy="12" r="1.8"/><path d="M12 11c-3 0-5.5 2.4-5.5 5.2 0 1.6 1.2 2.8 2.8 2.8h5.4c1.6 0 2.8-1.2 2.8-2.8C17.5 13.4 15 11 12 11z"/></svg>`,
  heart: (filled) => `<svg class="icon-sm" viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M12 20.5s-7.5-4.7-9.2-9C1.5 8.1 3.7 5 7 5c2 0 3.7 1.1 5 2.8C13.3 6.1 15 5 17 5c3.3 0 5.5 3.1 4.2 6.5-1.7 4.3-9.2 9-9.2 9z" stroke-linejoin="round"/></svg>`,
  copy: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  chat: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5A8.5 8.5 0 1 1 21 11.5z" stroke-linejoin="round"/></svg>`,
  qr: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3h-1M14 20h6v-1"/></svg>`,
  home: `<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" stroke-linejoin="round"/></svg>`,
  category: `<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>`,
  bag: `<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 8h12l1 12H5L6 8z" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
  user: `<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0" stroke-linecap="round"/></svg>`
};

/* =========================================================
   工具函数
   ========================================================= */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2200);
}

async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(successMsg);
  } catch {
    showToast("复制失败，请长按手动复制哦~");
  }
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

const TOP_TABS = ["home", "category", "custom", "cart", "profile"];

function navigate(nextView, opts = {}) {
  if (TOP_TABS.includes(nextView)) {
    state.history = [];
  } else if (nextView !== state.view && !opts.isBack) {
    state.history.push(state.view);
  }
  state.view = nextView;
  if (opts.productId) {
    state.activeProductId = opts.productId;
    state.activeGalleryIdx = 0;
    state.activeOptionIdx = 0;
  }
  if (opts.checkoutItems) {
    state.checkoutItems = opts.checkoutItems;
  }
  if (nextView !== "home") {
    state.searchOpen = false;
  }
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function goBack() {
  const target = state.history.pop() || "home";
  navigate(target, { isBack: true });
}

function toggleLike(productId) {
  const idx = state.likes.indexOf(productId);
  if (idx >= 0) {
    state.likes.splice(idx, 1);
  } else {
    state.likes.push(productId);
    showToast("已加入喜欢的小本本~");
  }
  saveStorage("joy_likes", state.likes);
  render();
}

function addToCart(product, option) {
  const unitPrice = product.price + option.extra;
  const existing = state.cart.find(
    (c) => c.productId === product.id && c.optionLabel === option.label
  );
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      productId: product.id,
      title: product.title,
      optionLabel: option.label,
      unitPrice,
      qty: 1,
      image: product.image
    });
  }
  saveStorage("joy_cart", state.cart);
  showToast(`已将「${product.title}」放进购物袋`);
  render();
}

/* =========================================================
   页面渲染
   ========================================================= */
function renderHeader() {
  const header = document.getElementById("app-header");
  const searchDrawer = document.getElementById("search-bar");
  searchDrawer.hidden = !(state.view === "home" && state.searchOpen);

  if (state.view === "detail") {
    const product = getProduct(state.activeProductId);
    const liked = state.likes.includes(product.id);
    header.innerHTML = `
      <button type="button" class="icon-circle-btn" id="btn-back" aria-label="返回">${ICONS.back}</button>
      <span class="brand-title">${SHOP_CONFIG.shopName} · 宝贝详情</span>
      <button type="button" class="icon-circle-btn ${liked ? "is-liked" : ""}" id="btn-detail-like" aria-label="收藏宝贝">${ICONS.heart(liked)}</button>
    `;
    document.getElementById("btn-back").onclick = () => goBack();
    document.getElementById("btn-detail-like").onclick = () => toggleLike(product.id);
    return;
  }

  if (state.view === "checkout") {
    header.innerHTML = `
      <button type="button" class="icon-circle-btn" id="btn-back" aria-label="返回">${ICONS.back}</button>
      <span class="brand-title">${SHOP_CONFIG.shopName} · 微信下单</span>
      <span style="width:38px"></span>
    `;
    document.getElementById("btn-back").onclick = () => goBack();
    return;
  }

  if (state.view === "custom") {
    header.innerHTML = `
      <div class="brand-group">
        ${BEAR_LOGO_SVG}
        <div>
          <h1 class="brand-title">${SHOP_CONFIG.shopName}</h1>
          <p class="brand-sub">来图定制 · 1对1私聊</p>
        </div>
      </div>
      <span class="pill pill-secondary">${SHOP_CONFIG.customLeadTime}</span>
    `;
    return;
  }

  const subMap = {
    home: SHOP_CONFIG.tagline,
    category: "按类别慢慢逛逛",
    cart: "选好后加Joy微信一键发单",
    profile: "我的收藏与工坊小档案"
  };

  header.innerHTML = `
    <div class="brand-group">
      ${BEAR_LOGO_SVG}
      <div>
        <h1 class="brand-title">${SHOP_CONFIG.shopName}</h1>
        <p class="brand-sub">${subMap[state.view] || SHOP_CONFIG.tagline}</p>
      </div>
    </div>
    ${
      state.view === "home"
        ? `<button type="button" class="icon-circle-btn" id="btn-toggle-search" aria-label="搜索手作">${ICONS.search}</button>`
        : `<button type="button" class="pill pill-secondary" id="btn-header-wechat">加Joy微信</button>`
    }
  `;

  const searchBtn = document.getElementById("btn-toggle-search");
  if (searchBtn) {
    searchBtn.onclick = () => {
      state.searchOpen = !state.searchOpen;
      renderHeader();
      if (state.searchOpen) {
        document.getElementById("search-input").focus();
      }
    };
  }
  const wechatBtn = document.getElementById("btn-header-wechat");
  if (wechatBtn) {
    wechatBtn.onclick = () => navigate("custom");
  }
}

function renderHome() {
  const main = document.getElementById("app-main");
  const hero = getProduct("caramel-bear");
  const filters = ["全部", "包包挂件", "宠物定制", "治愈摆件", "现货"];

  const filtered = PRODUCTS.filter((p) => {
    const matchFilter =
      state.filter === "全部" ||
      (state.filter === "现货" ? p.isSpot : p.category === state.filter);
    const q = state.searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.feedTitle.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  const leftCol = [];
  const rightCol = [];
  filtered.forEach((item, i) => {
    (i % 2 === 0 ? leftCol : rightCol).push(item);
  });

  const renderFeedCard = (item) => {
    const liked = state.likes.includes(item.id);
    const displayLikes = item.likes + (liked ? 1 : 0);
    return `
      <article class="card feed-card" data-product-id="${item.id}">
        <div class="feed-media ${item.ratio}">
          <img src="${item.feedImage}" alt="${item.title}" loading="lazy">
          ${item.badge ? `<span class="pill ${item.badgeType === "primary" ? "pill-primary" : "pill-tertiary"} feed-tag">${item.badge}</span>` : ""}
          <span class="feed-price-pill price price-sm">¥${item.price}</span>
        </div>
        <div class="feed-body">
          <h3 class="feed-title">${item.feedTitle}</h3>
          <div class="feed-meta">
            <span>${item.author}</span>
            <button type="button" class="like-btn ${liked ? "is-liked" : ""}" data-like-id="${item.id}" aria-label="点赞">
              ${ICONS.heart(liked)}
              <span>${displayLikes}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  };

  main.innerHTML = `
    <!-- 1. 顶部手作主视觉（融合方案一） -->
    <section aria-label="主推手作">
      <div class="section-eyebrow">
        <span class="pill pill-primary">${ICONS.sparkle}每只都是手工一针一针戳制</span>
        <span class="eyebrow-note">No.01 温暖画册</span>
      </div>
      <article class="card hero-card" id="hero-card">
        <div class="hero-media">
          <img src="${hero.image}" alt="${hero.title}">
          <span class="pill pill-secondary hero-badge">店长推荐</span>
        </div>
        <div class="hero-body">
          <div class="hero-row">
            <h2 class="hero-title">${hero.title}</h2>
            <span class="price price-md">¥${hero.price}</span>
          </div>
          <div class="hero-row" style="align-items:center">
            <p class="hero-desc">${hero.summary}</p>
            <button type="button" class="btn btn-primary" id="btn-hero-buy" style="flex-shrink:0">带小熊回家</button>
          </div>
        </div>
      </article>
    </section>

    <!-- 2. 来图定制横幅（融合方案一） -->
    <section class="card-warm custom-banner" id="custom-banner" aria-label="来图定制">
      <img src="./素材/毛孩子定制.jpg" alt="来图定制毛孩子羊毛毡" class="custom-banner-thumb">
      <div class="custom-banner-body">
        <div class="custom-banner-head">
          <h3 class="custom-banner-title">来图定制 · 毛孩子羊毛毡</h3>
          <span class="price price-sm">¥158起</span>
        </div>
        <p class="custom-banner-text">发来照片，把家里的小猫小狗一针一针留住。</p>
        <div>
          <button type="button" class="btn btn-secondary" style="padding:6px 12px;font-size:12px">
            ${ICONS.paw}加微信私聊定制
          </button>
        </div>
      </div>
    </section>

    <!-- 3. 种草筛选与双列瀑布流（来自方案二） -->
    <section aria-label="种草瀑布流" style="display:flex;flex-direction:column;gap:12px">
      <div class="chip-row">
        ${filters
          .map(
            (f) => `<button type="button" class="filter-chip ${state.filter === f ? "is-active" : ""}" data-filter="${f}">${f}</button>`
          )
          .join("")}
      </div>

      ${
        filtered.length === 0
          ? `<div class="card empty-state"><p>暂时没找到相关手作哦，试试换个关键词，或者直接加 Joy 微信来图定制~</p><button type="button" class="btn btn-primary" id="btn-empty-custom">去来图定制</button></div>`
          : `<div class="masonry-grid">
              <div class="masonry-col">${leftCol.map(renderFeedCard).join("")}</div>
              <div class="masonry-col">${rightCol.map(renderFeedCard).join("")}</div>
            </div>`
      }
    </section>
  `;

  document.getElementById("hero-card").onclick = () => navigate("detail", { productId: hero.id });
  document.getElementById("btn-hero-buy").onclick = (e) => {
    e.stopPropagation();
    navigate("detail", { productId: hero.id });
  };
  document.getElementById("custom-banner").onclick = () => navigate("custom");

  main.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.onclick = () => {
      state.filter = btn.dataset.filter;
      renderHome();
    };
  });

  main.querySelectorAll("[data-product-id]").forEach((card) => {
    card.onclick = () => navigate("detail", { productId: card.dataset.productId });
  });

  main.querySelectorAll("[data-like-id]").forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      toggleLike(btn.dataset.likeId);
    };
  });

  const emptyBtn = document.getElementById("btn-empty-custom");
  if (emptyBtn) emptyBtn.onclick = () => navigate("custom");
}

function renderCategory() {
  const main = document.getElementById("app-main");
  const groups = [
    { name: "包包挂件 & 胸针", desc: "随身携带的小可爱", items: PRODUCTS.filter((p) => p.category === "包包挂件") },
    { name: "治愈桌面摆件 & 耳机套", desc: "书桌与日常陪伴", items: PRODUCTS.filter((p) => p.category === "治愈摆件") },
    { name: "毛孩子专属定制", desc: "加Joy微信1对1来图戳制", items: PRODUCTS.filter((p) => p.category === "宠物定制") }
  ];

  main.innerHTML = groups
    .map(
      (g) => `
      <section style="display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:baseline;justify-content:space-between">
          <h2 style="margin:0;font-size:16px">${g.name}</h2>
          <span style="font-size:12px;color:var(--on-surface-variant)">${g.desc}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${g.items
            .map(
              (p) => `
              <article class="card cart-item" data-product-id="${p.id}" style="cursor:pointer">
                <img src="${p.image}" alt="${p.title}" class="cart-thumb">
                <div class="cart-info">
                  <h3 class="cart-title">${p.title}</h3>
                  <p class="cart-sub">${p.summary}</p>
                  <div class="qty-row">
                    <span class="price price-sm">¥${p.price}</span>
                    <span class="pill pill-soft">${p.isSpot ? "现货速发" : "微信定制"}</span>
                  </div>
                </div>
              </article>
            `
            )
            .join("")}
        </div>
      </section>
    `
    )
    .join("");

  main.querySelectorAll("[data-product-id]").forEach((card) => {
    card.onclick = () => {
      if (card.dataset.productId === "custom-pet") {
        navigate("custom");
      } else {
        navigate("detail", { productId: card.dataset.productId });
      }
    };
  });
}

function renderCustom() {
  const main = document.getElementById("app-main");
  main.innerHTML = `
    <!-- 1. 毛孩子定制展示与参考价 -->
    <section class="card-warm" aria-label="毛孩子来图定制展示">
      <div style="display:flex;align-items:center;gap:12px">
        <img src="./素材/毛孩子定制.jpg" alt="毛孩子羊毛毡定制成品" class="custom-banner-thumb">
        <div>
          <h2 style="margin:0 0 4px;font-size:17px;color:var(--on-secondary-container)">把你的毛孩子变成软乎乎的羊毛毡~</h2>
          <p style="margin:0;font-size:12px;color:var(--on-secondary-container)">无需繁琐填表，直接加 Joy 微信发照片沟通细节更省心。</p>
        </div>
      </div>
      <div class="price-tier-grid">
        <div class="price-tier-item">
          <span class="price-tier-label">宠物挂件</span>
          <span class="price price-sm">¥158起</span>
        </div>
        <div class="price-tier-item">
          <span class="price-tier-label">桌面摆件</span>
          <span class="price price-sm">¥198起</span>
        </div>
        <div class="price-tier-item">
          <span class="price-tier-label">立体相框</span>
          <span class="price price-sm">¥268起</span>
        </div>
      </div>
    </section>

    <!-- 2. 加 Joy 微信私聊定制主卡片 -->
    <section class="card wechat-card" aria-label="添加Joy微信私聊定制">
      <div class="qr-frame">
        <img src="${SHOP_CONFIG.wechatQrImage}" alt="Joy微信二维码">
      </div>
      <p class="qr-caption">长按保存二维码 · 微信扫一扫加Joy私聊定制</p>

      <div class="copy-row">
        <div>
          <span class="copy-label">Joy 微信号</span>
          <span class="copy-value">${SHOP_CONFIG.wechatId}</span>
        </div>
        <button type="button" class="btn btn-primary" id="btn-copy-wx-custom">
          ${ICONS.copy}一键复制微信号
        </button>
      </div>

      <div class="phrase-box">
        <p class="phrase-text">“${SHOP_CONFIG.customPhrase}”</p>
        <button type="button" class="btn btn-tonal btn-full" id="btn-copy-phrase">
          ${ICONS.chat}一键复制定制咨询话术
        </button>
      </div>
    </section>

    <!-- 3. 定制 3 步小流程 -->
    <section class="card-soft" aria-label="来图定制流程">
      <h2 style="margin:0;font-size:15px">定制 3 步小流程</h2>
      <div class="step-list">
        <div class="step-item">
          <span class="step-num">1</span>
          <p>加 Joy 微信发毛孩子正面 / 侧面照片</p>
        </div>
        <div class="step-item">
          <span class="step-num">2</span>
          <p>一对一沟通尺寸、款式与报价</p>
        </div>
        <div class="step-item">
          <span class="step-num">3</span>
          <p>确认工期（约 7-14 天）并微信付款，制作中发进度图</p>
        </div>
      </div>
    </section>
  `;

  document.getElementById("btn-copy-wx-custom").onclick = () =>
    copyText(SHOP_CONFIG.wechatId, `微信号 ${SHOP_CONFIG.wechatId} 已复制，快去微信添加吧~`);
  document.getElementById("btn-copy-phrase").onclick = () =>
    copyText(SHOP_CONFIG.customPhrase, "定制咨询话术已复制，加上好友直接粘贴发给 Joy~");
}

function renderDetail() {
  const main = document.getElementById("app-main");
  const product = getProduct(state.activeProductId);
  const selectedOpt = product.options[state.activeOptionIdx] || product.options[0];
  const finalPrice = product.price + selectedOpt.extra;

  main.innerHTML = `
    <!-- 商品画廊 -->
    <section aria-label="商品图片展示">
      <div class="gallery-main">
        <img src="${product.gallery[state.activeGalleryIdx]}" alt="${product.title}">
        <span class="gallery-counter">${state.activeGalleryIdx + 1} / ${product.gallery.length}</span>
      </div>
      <div class="gallery-thumbs">
        ${product.gallery
          .map(
            (src, idx) => `
            <button type="button" class="gallery-thumb ${idx === state.activeGalleryIdx ? "is-active" : ""}" data-thumb="${idx}">
              <img src="${src}" alt="缩略图 ${idx + 1}">
            </button>
          `
          )
          .join("")}
      </div>
    </section>

    <!-- 价格与工艺信息 -->
    <section class="card card-padded" style="display:flex;flex-direction:column;gap:8px">
      <div style="display:flex;align-items:baseline;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="price price-lg">¥${finalPrice}</span>
          <span class="pill pill-secondary">${product.isSpot ? "现货速发" : "接单手作"}</span>
        </div>
        <span style="font-size:12px;color:var(--on-surface-variant)">Joy亲手戳制</span>
      </div>
      <h1 style="margin:0;font-size:18px">${product.title}</h1>
      <p style="margin:0;font-size:13px;color:var(--on-surface-variant)">${product.summary}</p>
      <div class="spec-pills">
        ${product.specs.map((s) => `<span class="pill pill-soft">${s}</span>`).join("")}
      </div>
    </section>

    <!-- 款式与包装选择 -->
    <section class="card card-padded">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <h2 style="margin:0;font-size:15px">选择款式与包装</h2>
        <span style="font-size:12px;color:var(--on-surface-variant)">已选：${selectedOpt.label}</span>
      </div>
      <div class="option-grid">
        ${product.options
          .map(
            (opt, idx) => `
            <button type="button" class="option-btn ${idx === state.activeOptionIdx ? "is-active" : ""}" data-opt="${idx}">
              ${opt.label}
            </button>
          `
          )
          .join("")}
      </div>
    </section>

    <!-- 手作温度提示 -->
    <section class="card-warm notice-box">
      <span style="color:var(--on-secondary-container);margin-top:2px">${ICONS.sparkle}</span>
      <div>
        <h3>手作温度小提示</h3>
        <p>每只纯手工戳制，会有轻微独一无二的小差异。每一针都藏着温暖心意，拍下后可加 Joy 微信看实物细节图哦。</p>
      </div>
    </section>
  `;

  main.querySelectorAll("[data-thumb]").forEach((btn) => {
    btn.onclick = () => {
      state.activeGalleryIdx = Number(btn.dataset.thumb);
      renderDetail();
    };
  });

  main.querySelectorAll("[data-opt]").forEach((btn) => {
    btn.onclick = () => {
      state.activeOptionIdx = Number(btn.dataset.opt);
      renderDetail();
    };
  });

  // 底部操作栏
  const footer = document.getElementById("detail-footer");
  footer.hidden = false;
  footer.innerHTML = `
    <button type="button" class="btn btn-outline" id="btn-add-cart" style="flex:1">
      加入购物袋
    </button>
    <button type="button" class="btn btn-primary" id="btn-buy-wechat" style="flex:1.45">
      ${ICONS.qr}加Joy微信下单
    </button>
  `;

  document.getElementById("btn-add-cart").onclick = () => addToCart(product, selectedOpt);
  document.getElementById("btn-buy-wechat").onclick = () => {
    navigate("checkout", {
      checkoutItems: [
        {
          productId: product.id,
          title: product.title,
          optionLabel: selectedOpt.label,
          unitPrice: finalPrice,
          qty: 1,
          image: product.image
        }
      ]
    });
  };
}

function renderCart() {
  const main = document.getElementById("app-main");
  if (state.cart.length === 0) {
    main.innerHTML = `
      <div class="card empty-state">
        <p style="font-size:15px;margin:0;color:var(--on-surface);font-weight:600">购物袋还是空空的~</p>
        <p style="font-size:12px;margin:0">去首页逛逛软乎乎的小玩偶，或者直接加 Joy 微信来图定制吧！</p>
        <div style="display:flex;gap:10px;margin-top:6px">
          <button type="button" class="btn btn-primary" id="btn-go-home">逛逛首页</button>
          <button type="button" class="btn btn-tonal" id="btn-go-custom">来图定制</button>
        </div>
      </div>
    `;
    document.getElementById("btn-go-home").onclick = () => navigate("home");
    document.getElementById("btn-go-custom").onclick = () => navigate("custom");
    return;
  }

  const total = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  main.innerHTML = `
    <section style="display:flex;flex-direction:column;gap:10px">
      ${state.cart
        .map(
          (item, idx) => `
          <article class="card cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-thumb">
            <div class="cart-info">
              <h3 class="cart-title">${item.title}</h3>
              <p class="cart-sub">款式：${item.optionLabel}</p>
              <div class="qty-row">
                <span class="price price-sm">¥${item.unitPrice * item.qty}</span>
                <div class="qty-ctrl">
                  <button type="button" data-dec="${idx}" aria-label="减少">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-inc="${idx}" aria-label="增加">+</button>
                </div>
              </div>
            </div>
          </article>
        `
        )
        .join("")}
    </section>

    <section class="card card-padded" style="display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;align-items:baseline;justify-content:space-between">
        <span style="font-weight:600">预估合计（共 ${getCartCount()} 件）</span>
        <span class="price price-md">¥${total}</span>
      </div>
      <button type="button" class="btn btn-primary btn-full" id="btn-cart-checkout">
        ${ICONS.qr}去加 Joy 微信私聊付款
      </button>
    </section>
  `;

  main.querySelectorAll("[data-dec]").forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.dec);
      if (state.cart[idx].qty > 1) {
        state.cart[idx].qty -= 1;
      } else {
        state.cart.splice(idx, 1);
      }
      saveStorage("joy_cart", state.cart);
      render();
    };
  });

  main.querySelectorAll("[data-inc]").forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.inc);
      state.cart[idx].qty += 1;
      saveStorage("joy_cart", state.cart);
      render();
    };
  });

  document.getElementById("btn-cart-checkout").onclick = () => {
    navigate("checkout", { checkoutItems: state.cart.map((x) => ({ ...x })) });
  };
}

function renderCheckout() {
  const main = document.getElementById("app-main");
  const items =
    state.checkoutItems.length > 0
      ? state.checkoutItems
      : [
          {
            productId: "caramel-bear",
            title: "焦糖小熊包包挂件",
            optionLabel: "钥匙扣款",
            unitPrice: 68,
            qty: 1,
            image: "./素材/焦糖小熊主图.jpg"
          }
        ];

  const total = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
  const orderSummaryText =
    `Joy你好！我在【${SHOP_CONFIG.shopName}】看中了以下手作：\n` +
    items.map((i) => `· ${i.title}（${i.optionLabel}）× ${i.qty} = ¥${i.unitPrice * i.qty}`).join("\n") +
    `\n合计：¥${total}，想确认一下现货/工期并付款~`;

  main.innerHTML = `
    <!-- 1. 订单摘要卡片 -->
    <section class="card card-padded" style="display:flex;flex-direction:column;gap:12px" aria-label="订单摘要">
      ${items
        .map(
          (item) => `
          <div style="display:flex;align-items:center;gap:12px">
            <img src="${item.image}" alt="${item.title}" class="cart-thumb" style="width:60px;height:60px">
            <div style="flex:1;min-width:0">
              <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px">
                <h2 style="margin:0;font-size:15px">${item.title}</h2>
                <span class="price price-sm">¥${item.unitPrice * item.qty}</span>
              </div>
              <p style="margin:3px 0 0;font-size:12px;color:var(--on-surface-variant)">款式：${item.optionLabel} · 数量 ×${item.qty}</p>
            </div>
          </div>
        `
        )
        .join("")}
      <div style="display:flex;align-items:baseline;justify-content:space-between;padding-top:8px;border-top:1px dashed var(--outline-variant)">
        <span style="font-size:13px;color:var(--on-surface-variant)">订单合计</span>
        <span class="price price-md">¥${total}</span>
      </div>
      <button type="button" class="btn btn-tonal btn-full" id="btn-copy-order">
        ${ICONS.copy}一键复制订单信息
      </button>
    </section>

    <!-- 2. 添加店主微信付款卡片 -->
    <section class="card wechat-card" aria-label="添加店主微信">
      <div class="owner-row">
        <img src="${SHOP_CONFIG.ownerAvatar}" alt="${SHOP_CONFIG.ownerName}" class="owner-avatar">
        <div style="text-align:left">
          <h2 style="margin:0;font-size:15px">${SHOP_CONFIG.ownerName}</h2>
          <p style="margin:2px 0 0;font-size:12px;color:var(--on-surface-variant)">${SHOP_CONFIG.ownerBio}</p>
        </div>
      </div>

      <div class="qr-frame">
        <img src="${SHOP_CONFIG.wechatQrImage}" alt="Joy微信二维码">
      </div>

      <p class="qr-caption">长按保存二维码 · 微信扫一扫添加Joy</p>

      <div class="copy-row">
        <div>
          <span class="copy-label">微信号</span>
          <span class="copy-value">${SHOP_CONFIG.wechatId}</span>
        </div>
        <button type="button" class="btn btn-primary" id="btn-copy-wx-checkout">
          ${ICONS.copy}一键复制微信号
        </button>
      </div>
    </section>

    <!-- 3. 温柔下单 3 步走 -->
    <section class="card-soft" aria-label="下单流程指引">
      <h2 style="margin:0;font-size:15px">温柔下单 3 步走</h2>
      <div class="step-list">
        <div class="step-item">
          <span class="step-num">1</span>
          <p>点击上方复制订单，并扫码或搜索微信号添加 Joy 好友</p>
        </div>
        <div class="step-item">
          <span class="step-num">2</span>
          <p>私聊粘贴订单信息或宠物照片，确认细节与发货时间</p>
        </div>
        <div class="step-item">
          <span class="step-num">3</span>
          <p>微信转账完成付款，Joy 开始为你手工戳制并发送实拍进度图</p>
        </div>
      </div>
      <p style="margin:12px 0 0;padding-top:10px;border-top:1px solid var(--outline-variant);font-size:12px;color:var(--on-surface-variant)">
        ♥ 独立手作小店坚持 1 对 1 沟通，制作完成后会先发实拍图给你确认，满意再寄出。
      </p>
    </section>
  `;

  document.getElementById("btn-copy-order").onclick = () =>
    copyText(orderSummaryText, "订单信息已复制！添加微信后直接粘贴发给 Joy 即可~");
  document.getElementById("btn-copy-wx-checkout").onclick = () =>
    copyText(SHOP_CONFIG.wechatId, `微信号 ${SHOP_CONFIG.wechatId} 已复制~`);
}

function renderProfile() {
  const main = document.getElementById("app-main");
  const likedProducts = PRODUCTS.filter((p) => state.likes.includes(p.id));

  main.innerHTML = `
    <section class="card card-padded" style="display:flex;align-items:center;gap:12px">
      <img src="${SHOP_CONFIG.ownerAvatar}" alt="${SHOP_CONFIG.ownerName}" class="owner-avatar" style="width:54px;height:54px">
      <div style="flex:1">
        <h2 style="margin:0;font-size:16px">${SHOP_CONFIG.shopName}</h2>
        <p style="margin:3px 0 0;font-size:12px;color:var(--on-surface-variant)">微信号：${SHOP_CONFIG.wechatId} · 欢迎来小红书/淘宝/微信找我玩</p>
      </div>
    </section>

    <section style="display:flex;flex-direction:column;gap:10px">
      <h2 style="margin:0;font-size:15px">我喜欢的手作（${likedProducts.length}）</h2>
      ${
        likedProducts.length === 0
          ? `<div class="card empty-state"><p style="margin:0">还没有点亮红心哦，去首页收藏喜欢的小玩偶吧~</p></div>`
          : likedProducts
              .map(
                (p) => `
                <article class="card cart-item" data-product-id="${p.id}" style="cursor:pointer">
                  <img src="${p.image}" alt="${p.title}" class="cart-thumb">
                  <div class="cart-info">
                    <h3 class="cart-title">${p.title}</h3>
                    <p class="cart-sub">${p.summary}</p>
                    <span class="price price-sm">¥${p.price}</span>
                  </div>
                </article>
              `
              )
              .join("")
      }
    </section>

    <section class="card-soft">
      <h2 style="margin:0 0 8px;font-size:15px">羊毛毡养护小贴士</h2>
      <p style="margin:0;font-size:12px;color:var(--on-surface-variant);line-height:1.7">
        1. 羊毛毡请勿用力揉搓或水洗，表面浮毛用小剪刀轻轻修剪即可焕然一新。<br>
        2. 随身挂件不佩戴时可放进附赠的防尘袋里保存。<br>
        3. 有任何售后或修补需求，随时微信私聊 Joy 免费指导维护哦~
      </p>
    </section>
  `;

  main.querySelectorAll("[data-product-id]").forEach((card) => {
    card.onclick = () => navigate("detail", { productId: card.dataset.productId });
  });
}

function renderBottomNav() {
  const nav = document.getElementById("bottom-nav");
  const detailFooter = document.getElementById("detail-footer");

  if (state.view === "detail" || state.view === "checkout") {
    nav.hidden = true;
    if (state.view === "checkout") detailFooter.hidden = true;
    return;
  }

  detailFooter.hidden = true;
  nav.hidden = false;

  const cartCount = getCartCount();
  const tabs = [
    { id: "home", label: "首页", icon: ICONS.home },
    { id: "category", label: "分类", icon: ICONS.category },
    { id: "custom", label: "定制", icon: ICONS.paw },
    { id: "cart", label: "购物车", icon: ICONS.bag, badge: cartCount },
    { id: "profile", label: "我的", icon: ICONS.user }
  ];

  nav.innerHTML = tabs
    .map(
      (t) => `
      <button type="button" class="nav-item ${state.view === t.id ? "is-active" : ""}" data-tab="${t.id}">
        ${t.icon}
        <span>${t.label}</span>
        ${t.badge ? `<span class="nav-badge">${t.badge}</span>` : ""}
      </button>
    `
    )
    .join("");

  nav.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.onclick = () => navigate(btn.dataset.tab);
  });
}

function render() {
  renderHeader();
  if (state.view === "home") renderHome();
  else if (state.view === "category") renderCategory();
  else if (state.view === "custom") renderCustom();
  else if (state.view === "cart") renderCart();
  else if (state.view === "profile") renderProfile();
  else if (state.view === "detail") renderDetail();
  else if (state.view === "checkout") renderCheckout();
  renderBottomNav();
}

/* 搜索框实时绑定 */
const searchInput = document.getElementById("search-input");
const searchClear = document.getElementById("search-clear");

searchInput.addEventListener("input", () => {
  state.searchQuery = searchInput.value;
  searchClear.hidden = !state.searchQuery;
  if (state.view === "home") renderHome();
});

searchClear.addEventListener("click", () => {
  state.searchQuery = "";
  searchInput.value = "";
  searchClear.hidden = true;
  if (state.view === "home") renderHome();
});

/* 初始化 */
render();
