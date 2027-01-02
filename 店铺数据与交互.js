/* =========================================================
   Joy 的手作工坊 — 移动端独立羊毛毡作品志 · 数据与交互
   ========================================================= */

const SHOP_CONFIG = {
  shopName: "Joy 的手作工坊",
  ownerName: "店主 Joy",
  ownerBio: "每只作品都由我亲自沟通与戳制",
  wechatId: "JoyHandmade_01", // 改成你的真实微信号
  wechatQrImage: "./素材/Joy微信二维码.jpg",
  ownerAvatar: "./素材/店主Joy头像.jpg",
  customPhrase: "Joy你好！我想发毛孩子照片来图定制羊毛毡~"
};

/* 5 件精选在售作品 */
const PRODUCTS = [
  {
    id: "caramel-bear",
    title: "焦糖小熊挂件",
    spec: "H 6 cm",
    price: 68,
    image: "./素材/焦糖小熊主图.jpg",
    gallery: [
      "./素材/焦糖小熊主图.jpg",
      "./素材/草莓兔兔手持实拍.jpg",
      "./素材/云朵小猫挂饰.jpg",
      "./素材/柯基屁屁胸针.jpg"
    ],
    summary: "本月限量五只，系灰绿手工针织小围巾，附赠棉麻防尘布袋。",
    options: [
      { label: "钥匙扣款", extra: 0 },
      { label: "包包挂绳款", extra: 0 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "strawberry-bunny",
    title: "草莓兔兔摆件",
    spec: "H 8 cm",
    note: "捧着红草莓的掌心小兔，静静守在书桌或窗台一角。",
    price: 88,
    image: "./素材/草莓兔兔手持实拍.jpg",
    gallery: [
      "./素材/草莓兔兔手持实拍.jpg",
      "./素材/草莓兔兔摆件.jpg",
      "./素材/焦糖小熊主图.jpg",
      "./素材/云朵小猫挂饰.jpg"
    ],
    summary: "高约 8 厘米，捧着红草莓的圆滚滚小兔，静静守在书桌或床头一角。",
    options: [
      { label: "桌面摆件款", extra: 0 },
      { label: "木质底座款 (+¥12)", extra: 12 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "cloud-cat",
    title: "云朵小猫挂件",
    spec: "H 5.5 cm",
    note: "软绵腮红白猫，缀小铜铃",
    price: 58,
    image: "./素材/云朵小猫挂饰.jpg",
    gallery: [
      "./素材/云朵小猫挂饰.jpg",
      "./素材/焦糖小熊主图.jpg",
      "./素材/柯基屁屁胸针.jpg",
      "./素材/草莓兔兔手持实拍.jpg"
    ],
    summary: "高约 5.5 厘米，云朵般轻软的腮红小白猫，缀一枚清脆小铜铃。",
    options: [
      { label: "钥匙扣款", extra: 0 },
      { label: "包包挂绳款", extra: 0 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "corgi-brooch",
    title: "柯基屁屁胸针",
    spec: "W 5 cm",
    note: "爱心小短尾，配防刮别针",
    price: 45,
    image: "./素材/柯基屁屁胸针.jpg",
    gallery: [
      "./素材/柯基屁屁胸针.jpg",
      "./素材/奶油小羊耳机套.jpg",
      "./素材/草莓兔兔手持实拍.jpg",
      "./素材/云朵小猫挂饰.jpg"
    ],
    summary: "宽约 5 厘米，爱心小短尾配防刮别针，别在针织衫或围巾上很俏皮。",
    options: [
      { label: "经典胸针款", extra: 0 },
      { label: "磁吸徽章款 (+¥6)", extra: 6 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "sheep-airpods",
    title: "奶油小羊耳机套",
    spec: "AirPods 全系",
    note: "蓬松卷毛全包裹，兼顾轻柔手感与日常防摔保护。",
    price: 76,
    image: "./素材/奶油小羊耳机套.jpg",
    gallery: [
      "./素材/奶油小羊耳机套.jpg",
      "./素材/云朵小猫挂饰.jpg",
      "./素材/草莓兔兔手持实拍.jpg",
      "./素材/焦糖小熊主图.jpg"
    ],
    summary: "适用 AirPods 全系，软糯卷毛小羊保护套，蓬松手感兼顾日常防摔保护。",
    options: [
      { label: "AirPods Pro / 2", extra: 0 },
      { label: "AirPods 3 / 4", extra: 0 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  }
];

/* =========================================================
   状态与导航历史栈
   ========================================================= */
const state = {
  view: "home", // home | detail | custom | cart | checkout
  history: [],
  activeProductId: "caramel-bear",
  activeGalleryIdx: 0,
  activeOptionIdx: 0,
  checkoutItems: [],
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
    // 忽略无痕模式异常
  }
}

/* 全页唯一一枚「手作」方形朱印（版权页落款） */
const CRAFT_SEAL_SVG = `
  <svg viewBox="0 0 36 36" class="craft-seal" role="img" aria-label="手作朱印">
    <path d="M2.6 3.0 L33.4 2.6 L33.2 33.4 L2.8 33.0 Z" fill="none" stroke="#C6482E" stroke-width="1.5"/>
    <text x="18" y="15.8" text-anchor="middle" fill="#C6482E" font-family="'Noto Serif SC', serif" font-size="11.5" font-weight="600">手</text>
    <text x="18" y="28.6" text-anchor="middle" fill="#C6482E" font-family="'Noto Serif SC', serif" font-size="11.5" font-weight="600">作</text>
  </svg>
`;

const BACK_ICON = `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function renderPrice(amount, sizePx, suffix = "") {
  return `<span class="price-wrap" style="font-size:${sizePx}px"><span class="yen">¥</span><span class="amount">${amount}</span>${suffix ? `<span class="suffix">${suffix}</span>` : ""}</span>`;
}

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
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      document.execCommand("copy");
      ta.remove();
    }
    showToast(successMsg);
  } catch {
    showToast("复制失败，请长按文字手动复制哦");
  }
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function navigate(nextView, opts = {}) {
  if (nextView === "home") {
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
  render();
  window.scrollTo(0, 0);
}

function goBack() {
  const target = state.history.pop() || "home";
  navigate(target, { isBack: true });
}

function addToCart(product, option) {
  const opt = option || product.options[0];
  const unitPrice = product.price + opt.extra;
  const existing = state.cart.find(
    (c) => c.productId === product.id && c.optionLabel === opt.label
  );
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      productId: product.id,
      title: product.title,
      optionLabel: opt.label,
      unitPrice,
      qty: 1,
      image: product.image
    });
  }
  saveStorage("joy_cart", state.cart);
  showToast(`已将「${product.title}」加入购物袋`);
  render();
}

/* =========================================================
   顶部刊头
   ========================================================= */
function renderHeader() {
  const header = document.getElementById("app-header");
  const cartCount = getCartCount();

  if (state.view !== "home") {
    const titleMap = {
      detail: "作品详情",
      custom: "来图定制",
      cart: "购物袋",
      checkout: "微信下单"
    };
    header.innerHTML = `
      <div class="header-inner">
        <button type="button" class="back-link" id="btn-back">${BACK_ICON}返回</button>
        <span class="subpage-title">${titleMap[state.view] || ""}</span>
        ${
          state.view === "cart"
            ? `<span class="header-spacer" aria-hidden="true"></span>`
            : `<button type="button" class="nav-link" id="btn-top-cart">购物袋${cartCount > 0 ? `<span class="bag-count">(${cartCount})</span>` : ""}</button>`
        }
      </div>
    `;
    document.getElementById("btn-back").onclick = () => goBack();
    const topCart = document.getElementById("btn-top-cart");
    if (topCart) topCart.onclick = () => navigate("cart");
    return;
  }

  header.innerHTML = `
    <div class="header-inner">
      <button type="button" class="brand-btn" id="btn-brand-home" aria-label="返回 Joy 的手作工坊首页">
        <h1 class="brand-wordmark"><span class="brand-en">Joy</span>的手作工坊</h1>
      </button>
      <nav class="header-nav" aria-label="主导航">
        <button type="button" class="nav-link" id="btn-nav-custom">定制</button>
        <button type="button" class="nav-link" id="btn-top-cart">购物袋${cartCount > 0 ? `<span class="bag-count">(${cartCount})</span>` : ""}</button>
      </nav>
    </div>
  `;

  document.getElementById("btn-brand-home").onclick = () => navigate("home");
  document.getElementById("btn-nav-custom").onclick = () => navigate("custom");
  document.getElementById("btn-top-cart").onclick = () => navigate("cart");
}

/* =========================================================
   首页（Iteration 10 移动端独立手作作品志）
   ========================================================= */
function renderHome() {
  const main = document.getElementById("app-main");
  const hero = getProduct("caramel-bear");
  const bunny = getProduct("strawberry-bunny");
  const cat = getProduct("cloud-cat");
  const corgi = getProduct("corgi-brooch");
  const sheep = getProduct("sheep-airpods");

  main.innerHTML = `
    <!-- 1. 封面开篇 -->
    <section class="cover-opening" aria-label="工坊引言">
      <h2 class="cover-display">手戳的温度，<br>软乎乎的小物</h2>
      <p class="cover-lead">
        以澳洲美丽奴羊毛在窗边缓慢戳制，没有流水线，每只小动物皆有独一无二的神态。
      </p>
    </section>

    <!-- 2. 全出血本月主推：焦糖小熊挂件 -->
    <section class="hero-section" id="hero-card" aria-label="本月主推作品">
      <div class="hero-bleed-frame">
        <img src="${hero.image}" alt="${hero.title}" fetchpriority="high" decoding="async">
      </div>
      <div class="hero-caption">
        <div class="meta-split-row">
          <span class="kicker-vermilion">本月主推</span>
          <span class="spec-code">${hero.spec}</span>
        </div>
        <h3 class="hero-title">${hero.title}</h3>
        <p class="hero-desc">${hero.summary}</p>
        <div class="action-bar">
          ${renderPrice(hero.price, 22)}
          <button type="button" class="btn-solid" id="btn-hero-buy">带小熊回家</button>
        </div>
      </div>
    </section>

    <!-- 3. 本月现货 -->
    <section class="catalog-section" aria-label="本月现货">
      <div class="section-bar">
        <h2 class="section-label">本月现货</h2>
        <span class="section-count">4 PIECES</span>
      </div>

      <div class="plate-stack">
        <!-- 主图版：草莓兔兔摆件 -->
        <article class="plate-card" data-product-id="${bunny.id}">
          <div class="plate-photo ratio-bunny">
            <img src="${bunny.image}" alt="${bunny.title}" loading="lazy" decoding="async">
          </div>
          <div class="plate-head">
            <h3 class="plate-title">${bunny.title}</h3>
            <span class="spec-code">${bunny.spec}</span>
          </div>
          <p class="plate-desc">${bunny.note}</p>
          <div class="plate-buy">
            ${renderPrice(bunny.price, 19)}
            <button type="button" class="btn-line" data-quick-add="${bunny.id}">加入购物袋</button>
          </div>
        </article>

        <!-- 双列小品：云朵小猫 & 柯基屁屁 -->
        <div class="plate-duo-grid">
          <article class="plate-card" data-product-id="${cat.id}">
            <div class="plate-photo ratio-duo">
              <img src="${cat.image}" alt="${cat.title}" loading="lazy" decoding="async">
            </div>
            <h3 class="plate-title">${cat.title}</h3>
            <p class="plate-desc">${cat.note}</p>
            <div class="plate-buy">
              ${renderPrice(cat.price, 17)}
              <button type="button" class="btn-line btn-line-sm" data-quick-add="${cat.id}">+ 购物袋</button>
            </div>
          </article>

          <article class="plate-card" data-product-id="${corgi.id}">
            <div class="plate-photo ratio-duo">
              <img src="${corgi.image}" alt="${corgi.title}" loading="lazy" decoding="async">
            </div>
            <h3 class="plate-title">${corgi.title}</h3>
            <p class="plate-desc">${corgi.note}</p>
            <div class="plate-buy">
              ${renderPrice(corgi.price, 17)}
              <button type="button" class="btn-line btn-line-sm" data-quick-add="${corgi.id}">+ 购物袋</button>
            </div>
          </article>
        </div>

        <!-- 宽幅图版：奶油小羊耳机套 -->
        <article class="plate-card" data-product-id="${sheep.id}">
          <div class="plate-photo ratio-wide">
            <img src="${sheep.image}" alt="${sheep.title}" loading="lazy" decoding="async">
          </div>
          <div class="plate-head">
            <h3 class="plate-title">${sheep.title}</h3>
            <span class="spec-code">${sheep.spec}</span>
          </div>
          <p class="plate-desc">${sheep.note}</p>
          <div class="plate-buy">
            ${renderPrice(sheep.price, 19)}
            <button type="button" class="btn-line" data-quick-add="${sheep.id}">加入购物袋</button>
          </div>
        </article>
      </div>
    </section>

    <!-- 4. 暖亚麻色带：毛孩子来图定制 -->
    <section class="custom-band" id="custom-banner" aria-label="毛孩子来图定制">
      <div class="custom-band-meta">
        <span class="kicker-vermilion">一对一私人定制</span>
        <span class="spec-code">7–14 DAYS</span>
      </div>
      <h2 class="custom-band-title">毛孩子来图定制</h2>

      <div class="custom-photo-frame">
        <img src="./素材/定制对照实拍.jpg" alt="真实柴犬照片与手工羊毛毡成品对照实拍" loading="lazy" decoding="async">
      </div>

      <div class="custom-two-col">
        <div>
          <h3 class="mini-heading">定制方式</h3>
          <p class="custom-note">
            添加 Joy 微信发来毛孩子正侧面照，一对一确认毛色与神态；制作中发实拍进度，满意后寄出。
          </p>
        </div>
        <div>
          <h3 class="mini-heading">参考价目</h3>
          <div class="tier-list">
            <div class="tier-row"><span>宠物挂件</span>${renderPrice(158, 15, "起")}</div>
            <div class="tier-row"><span>桌面摆件</span>${renderPrice(198, 15, "起")}</div>
            <div class="tier-row"><span>立体相框</span>${renderPrice(268, 15, "起")}</div>
          </div>
        </div>
      </div>

      <div class="custom-footer-row">
        <span class="custom-footer-note">微信一对一沟通排期</span>
        <button type="button" class="btn-solid" id="btn-custom-go">预约来图定制</button>
      </div>
    </section>

    <!-- 5. 书籍版权页落款（全站唯一朱印） -->
    <footer class="monograph-colophon" aria-label="工坊手记与联络">
      <div class="colophon-brand">
        ${CRAFT_SEAL_SVG}
        <div>
          <p class="colophon-name">Joy 的手作工坊</p>
          <p class="colophon-sub">独立羊毛毡工作室</p>
        </div>
      </div>

      <p class="colophon-care">
        请勿用力揉搓或水洗，表面浮毛以小剪刀轻修即可恢复平整。每件作品均附棉麻防尘袋，寄出前发送实物确认照。
      </p>

      <div class="colophon-wx-bar">
        <div class="wx-inline">
          <span class="wx-label">店主微信</span>
          <span class="wx-id">${SHOP_CONFIG.wechatId}</span>
        </div>
        <button type="button" class="btn-line" id="btn-copy-wx-footer">复制微信号</button>
      </div>
    </footer>
  `;

  const goHero = () => navigate("detail", { productId: hero.id });
  document.getElementById("hero-card").onclick = goHero;
  document.getElementById("btn-hero-buy").onclick = (e) => {
    e.stopPropagation();
    goHero();
  };
  document.getElementById("custom-banner").onclick = () => navigate("custom");
  document.getElementById("btn-custom-go").onclick = (e) => {
    e.stopPropagation();
    navigate("custom");
  };
  document.getElementById("btn-copy-wx-footer").onclick = () =>
    copyText(SHOP_CONFIG.wechatId, `微信号 ${SHOP_CONFIG.wechatId} 已复制`);

  main.querySelectorAll("[data-product-id]").forEach((card) => {
    card.onclick = () => navigate("detail", { productId: card.dataset.productId });
  });

  main.querySelectorAll("[data-quick-add]").forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const prod = getProduct(btn.dataset.quickAdd);
      addToCart(prod, prod.options[0]);
    };
  });
}

/* =========================================================
   作品详情页（含底部固定加购/微信下单栏）
   ========================================================= */
function renderDetail() {
  const main = document.getElementById("app-main");
  const footerHost = document.getElementById("detail-footer-host");
  const product = getProduct(state.activeProductId);
  const selectedOpt = product.options[state.activeOptionIdx] || product.options[0];
  const finalPrice = product.price + selectedOpt.extra;

  main.innerHTML = `
    <section aria-label="作品多图展示">
      <div class="gallery-bleed">
        <img src="${product.gallery[state.activeGalleryIdx]}" alt="${product.title}">
        <span class="gallery-counter">${state.activeGalleryIdx + 1} / ${product.gallery.length}</span>
      </div>
      <div class="gallery-thumbs">
        ${product.gallery
          .map(
            (src, idx) => `
            <button type="button" class="gallery-thumb ${idx === state.activeGalleryIdx ? "is-active" : ""}" data-thumb="${idx}" aria-label="查看第 ${idx + 1} 张图片">
              <img src="${src}" alt="${product.title} 缩略图 ${idx + 1}">
            </button>
          `
          )
          .join("")}
      </div>
    </section>

    <section class="detail-section">
      <div class="meta-split-row">
        <span class="kicker-vermilion">手工现货</span>
        <span class="spec-code">${product.spec}</span>
      </div>
      <h1 class="detail-title">${product.title}</h1>
      ${renderPrice(finalPrice, 24)}
      <p class="hero-desc" style="margin:0">${product.summary}</p>

      <div class="detail-block">
        <div class="meta-split-row">
          <span class="section-label" style="color:var(--pine)">款式与包装</span>
          <span class="wx-label">已选：${selectedOpt.label}</span>
        </div>
        <div class="option-grid">
          ${product.options
            .map(
              (opt, idx) => `
              <button type="button" class="option-chip ${idx === state.activeOptionIdx ? "is-active" : ""}" data-opt="${idx}">
                ${opt.label}
              </button>
            `
            )
            .join("")}
        </div>
      </div>

      <div class="paper-panel">
        <p class="colophon-care" style="margin:0">
          每只玩偶均为纯手工反复戳制，会有轻微独一无二的小差异。拍下后可加 Joy 微信看实物细节图，满意再寄出。
        </p>
      </div>
    </section>
  `;

  footerHost.innerHTML = `
    <div class="detail-footer" role="region" aria-label="下单操作">
      <button type="button" class="btn-line" id="btn-add-cart">加入购物袋</button>
      <button type="button" class="btn-solid" id="btn-buy-wechat">加 Joy 微信下单</button>
    </div>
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

/* =========================================================
   来图定制页（加微信私聊）
   ========================================================= */
function renderCustom() {
  const main = document.getElementById("app-main");
  main.innerHTML = `
    <div class="subpage-body">
      <section class="paper-panel" aria-label="来图定制说明">
        <div class="custom-photo-frame" style="margin-bottom:16px">
          <img src="./素材/定制对照实拍.jpg" alt="真实宠物照片与羊毛毡成品对照">
        </div>
        <div class="meta-split-row">
          <span class="kicker-vermilion">一对一私人定制</span>
          <span class="spec-code">7–14 DAYS</span>
        </div>
        <h1 class="detail-title" style="margin:8px 0 10px">把家里的毛孩子留成手作</h1>
        <p class="custom-note" style="margin-bottom:16px">
          无需繁琐填表，直接添加 Joy 微信发送毛孩子的正面与侧面照片，一对一沟通毛色、尺寸与配饰；制作途中随时发实拍确认。
        </p>
        <div class="tier-list" style="padding-top:14px;border-top:1px solid var(--rule)">
          <div class="tier-row"><span>宠物挂件</span>${renderPrice(158, 16, "起")}</div>
          <div class="tier-row"><span>桌面摆件</span>${renderPrice(198, 16, "起")}</div>
          <div class="tier-row"><span>立体相框</span>${renderPrice(268, 16, "起")}</div>
        </div>
      </section>

      <section class="wechat-card" aria-label="添加 Joy 微信私聊定制">
        <div class="owner-row">
          <img src="${SHOP_CONFIG.ownerAvatar}" alt="${SHOP_CONFIG.ownerName}" class="owner-avatar">
          <div>
            <p class="colophon-name" style="font-size:14.5px">${SHOP_CONFIG.ownerName}</p>
            <p class="colophon-sub">${SHOP_CONFIG.ownerBio}</p>
          </div>
        </div>

        <div class="qr-frame">
          <img src="${SHOP_CONFIG.wechatQrImage}" alt="Joy 微信个人二维码">
        </div>
        <p class="custom-note" style="color:var(--pine);font-weight:500">
          长按保存二维码，微信扫一扫加 Joy 私聊定制
        </p>

        <div class="copy-strip">
          <div style="min-width:0">
            <span class="wx-label" style="display:block">Joy 微信号</span>
            <span class="wx-id">${SHOP_CONFIG.wechatId}</span>
          </div>
          <button type="button" class="btn-solid" id="btn-copy-wx-custom" style="min-height:36px;padding:0 14px;font-size:12px">复制微信号</button>
        </div>

        <div class="phrase-box">
          <p class="phrase-text">“${SHOP_CONFIG.customPhrase}”</p>
          <button type="button" class="btn-line btn-full" id="btn-copy-phrase">一键复制定制咨询话术</button>
        </div>
      </section>
    </div>
  `;

  document.getElementById("btn-copy-wx-custom").onclick = () =>
    copyText(SHOP_CONFIG.wechatId, `微信号 ${SHOP_CONFIG.wechatId} 已复制`);
  document.getElementById("btn-copy-phrase").onclick = () =>
    copyText(SHOP_CONFIG.customPhrase, "定制咨询话术已复制，加上微信直接粘贴即可");
}

/* =========================================================
   购物袋页
   ========================================================= */
function renderCart() {
  const main = document.getElementById("app-main");
  if (state.cart.length === 0) {
    main.innerHTML = `
      <div class="empty-state">
        <p class="detail-title" style="font-size:18px">购物袋还是空的</p>
        <p class="custom-note">去看看本月现做的小玩偶，或直接预约毛孩子来图定制。</p>
        <div style="display:flex;gap:12px;margin-top:8px;flex-wrap:wrap;justify-content:center">
          <button type="button" class="btn-solid" id="btn-go-home">浏览本月现货</button>
          <button type="button" class="btn-line" id="btn-go-custom">来图定制</button>
        </div>
      </div>
    `;
    document.getElementById("btn-go-home").onclick = () => navigate("home");
    document.getElementById("btn-go-custom").onclick = () => navigate("custom");
    return;
  }

  const total = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  main.innerHTML = `
    <div class="subpage-body">
      <section aria-label="已选手作清单">
        ${state.cart
          .map(
            (item, idx) => `
            <article class="cart-row">
              <img src="${item.image}" alt="${item.title}" class="cart-thumb">
              <div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between">
                <div>
                  <h2 class="plate-title" style="font-size:15.5px">${item.title}</h2>
                  <p class="plate-desc" style="margin-top:3px">款式：${item.optionLabel}</p>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px">
                  ${renderPrice(item.unitPrice * item.qty, 17)}
                  <div class="qty-ctrl">
                    <button type="button" data-dec="${idx}" aria-label="减少数量">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-inc="${idx}" aria-label="增加数量">+</button>
                  </div>
                </div>
              </div>
            </article>
          `
          )
          .join("")}
      </section>

      <section class="paper-panel" style="display:flex;flex-direction:column;gap:16px">
        <div class="meta-split-row">
          <span class="custom-note">预估合计（共 ${getCartCount()} 件）</span>
          ${renderPrice(total, 22)}
        </div>
        <button type="button" class="btn-solid btn-full" id="btn-cart-checkout">去加 Joy 微信私聊付款</button>
      </section>
    </div>
  `;

  main.querySelectorAll("[data-dec]").forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.dec);
      if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
      else state.cart.splice(idx, 1);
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

/* =========================================================
   微信加好友私聊付款页
   ========================================================= */
function renderCheckout() {
  const main = document.getElementById("app-main");
  const items =
    state.checkoutItems.length > 0
      ? state.checkoutItems
      : [
          {
            productId: "caramel-bear",
            title: "焦糖小熊挂件",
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
    <div class="subpage-body">
      <section class="paper-panel" style="display:flex;flex-direction:column;gap:14px" aria-label="订单清单">
        <span class="kicker-vermilion">订单摘要</span>
        ${items
          .map(
            (item) => `
            <div style="display:flex;align-items:center;gap:12px">
              <img src="${item.image}" alt="${item.title}" class="cart-thumb" style="width:56px;height:56px">
              <div style="flex:1;min-width:0">
                <div class="meta-split-row">
                  <h2 class="plate-title" style="font-size:15px">${item.title}</h2>
                  ${renderPrice(item.unitPrice * item.qty, 16)}
                </div>
                <p class="plate-desc" style="margin-top:2px">款式：${item.optionLabel} · 数量 ×${item.qty}</p>
              </div>
            </div>
          `
          )
          .join("")}
        <div class="meta-split-row" style="padding-top:12px;border-top:1px solid var(--rule)">
          <span class="custom-note">预估总计</span>
          ${renderPrice(total, 22)}
        </div>
        <button type="button" class="btn-line btn-full" id="btn-copy-order">一键复制订单清单发给 Joy</button>
      </section>

      <section class="wechat-card" aria-label="微信扫码加好友付款">
        <div class="owner-row">
          <img src="${SHOP_CONFIG.ownerAvatar}" alt="${SHOP_CONFIG.ownerName}" class="owner-avatar">
          <div>
            <p class="colophon-name" style="font-size:14.5px">${SHOP_CONFIG.ownerName}</p>
            <p class="colophon-sub">加好友后发送订单清单，确认现货与收件地址即可付款</p>
          </div>
        </div>

        <div class="qr-frame">
          <img src="${SHOP_CONFIG.wechatQrImage}" alt="Joy 微信个人二维码">
        </div>
        <p class="custom-note" style="color:var(--pine);font-weight:500">
          长按保存二维码，打开微信扫一扫添加好友
        </p>

        <div class="copy-strip">
          <div style="min-width:0">
            <span class="wx-label" style="display:block">Joy 微信号</span>
            <span class="wx-id">${SHOP_CONFIG.wechatId}</span>
          </div>
          <button type="button" class="btn-solid" id="btn-copy-wx-checkout" style="min-height:36px;padding:0 14px;font-size:12px">复制微信号</button>
        </div>
      </section>

      <button type="button" class="btn-line btn-full" id="btn-back-home-checkout">返回首页继续逛</button>
    </div>
  `;

  document.getElementById("btn-copy-order").onclick = () =>
    copyText(orderSummaryText, "订单清单已复制，发给 Joy 即可确认付款");
  document.getElementById("btn-copy-wx-checkout").onclick = () =>
    copyText(SHOP_CONFIG.wechatId, `微信号 ${SHOP_CONFIG.wechatId} 已复制`);
  document.getElementById("btn-back-home-checkout").onclick = () => navigate("home");
}

/* =========================================================
   总渲染入口
   ========================================================= */
function initSmoothImages(root) {
  root.querySelectorAll("img").forEach((img) => {
    if (img.complete && img.naturalWidth > 0) return;
    img.classList.add("img-fade");
    const reveal = () => img.classList.add("is-loaded");
    img.addEventListener("load", reveal, { once: true });
    img.addEventListener("error", reveal, { once: true });
  });
}

function render() {
  const main = document.getElementById("app-main");
  const footerHost = document.getElementById("detail-footer-host");

  renderHeader();
  footerHost.innerHTML = "";
  main.classList.toggle("has-detail-footer", state.view === "detail");

  if (state.view === "home") renderHome();
  else if (state.view === "detail") renderDetail();
  else if (state.view === "custom") renderCustom();
  else if (state.view === "cart") renderCart();
  else if (state.view === "checkout") renderCheckout();

  initSmoothImages(main);
}

render();
