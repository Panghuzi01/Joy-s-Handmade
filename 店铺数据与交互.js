/* =========================================================
   Joy 的手作工坊 — 独立羊毛毡画廊作品集 · 数据与交互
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

/* 5 件精选在售作品（零中点串联、零散装英文、每件配真实羊毛色卡指纹） */
const PRODUCTS = [
  {
    id: "caramel-bear",
    title: "焦糖小熊挂件",
    sizeLabel: "高约六厘米，限量五只",
    price: 68,
    woolColors: ["#A4663B", "#6D7C69", "#EFE5D4"],
    image: "./素材/焦糖小熊主图.jpg",
    gallery: [
      "./素材/焦糖小熊主图.jpg",
      "./素材/草莓兔兔手持实拍.jpg",
      "./素材/云朵小猫挂饰.jpg",
      "./素材/柯基屁屁胸针.jpg"
    ],
    summary: "系着灰绿手工针织小围巾，高约六厘米，附赠棉麻防尘布袋。",
    options: [
      { label: "钥匙扣款", extra: 0 },
      { label: "包包挂绳款", extra: 0 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "strawberry-bunny",
    title: "草莓兔兔摆件",
    sizeLabel: "高约八厘米",
    note: "高约八厘米，捧着小红草莓的掌心小兔，静静守在书桌或窗台一角。",
    price: 88,
    woolColors: ["#EFE6D5", "#C24A3E"],
    image: "./素材/草莓兔兔手持实拍.jpg",
    gallery: [
      "./素材/草莓兔兔手持实拍.jpg",
      "./素材/草莓兔兔摆件.jpg",
      "./素材/焦糖小熊主图.jpg",
      "./素材/云朵小猫挂饰.jpg"
    ],
    summary: "高约八厘米，捧着红草莓的圆滚滚小兔，静静守在书桌或床头一角。",
    options: [
      { label: "桌面摆件款", extra: 0 },
      { label: "木质底座款 (+¥12)", extra: 12 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "cloud-cat",
    title: "云朵小猫挂件",
    sizeLabel: "高约五点五厘米",
    note: "高约五点五厘米，软绵腮红小白猫，缀一枚清脆小铜铃。",
    price: 58,
    woolColors: ["#F3ECE0", "#E2A295"],
    image: "./素材/云朵小猫挂饰.jpg",
    gallery: [
      "./素材/云朵小猫挂饰.jpg",
      "./素材/焦糖小熊主图.jpg",
      "./素材/柯基屁屁胸针.jpg",
      "./素材/草莓兔兔手持实拍.jpg"
    ],
    summary: "高约五点五厘米，云朵般轻软的腮红小白猫，缀一枚清脆小铜铃。",
    options: [
      { label: "钥匙扣款", extra: 0 },
      { label: "包包挂绳款", extra: 0 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "corgi-brooch",
    title: "柯基屁屁胸针",
    sizeLabel: "宽约五厘米",
    note: "宽约五厘米，蓬松爱心小短尾配防刮别针，别在毛衣上格外俏皮。",
    price: 45,
    woolColors: ["#D7894E", "#EFE6D5"],
    image: "./素材/柯基屁屁胸针.jpg",
    gallery: [
      "./素材/柯基屁屁胸针.jpg",
      "./素材/奶油小羊耳机套.jpg",
      "./素材/草莓兔兔手持实拍.jpg",
      "./素材/云朵小猫挂饰.jpg"
    ],
    summary: "宽约五厘米，爱心小短尾配防刮别针，别在针织衫或围巾上很俏皮。",
    options: [
      { label: "经典胸针款", extra: 0 },
      { label: "磁吸徽章款 (+¥6)", extra: 6 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  },
  {
    id: "sheep-airpods",
    title: "奶油小羊耳机套",
    sizeLabel: "适用 AirPods 全系",
    note: "适用 AirPods 全系，蓬松卷毛全包裹，兼顾柔软手感与日常防摔。",
    price: 76,
    woolColors: ["#E9DEC8", "#83695A"],
    image: "./素材/奶油小羊耳机套.jpg",
    gallery: [
      "./素材/奶油小羊耳机套.jpg",
      "./素材/云朵小猫挂饰.jpg",
      "./素材/草莓兔兔手持实拍.jpg",
      "./素材/焦糖小熊主图.jpg"
    ],
    summary: "适用 AirPods 全系，软糯卷毛小羊保护套，蓬松手感兼顾日常防摔。",
    options: [
      { label: "AirPods Pro / 2", extra: 0 },
      { label: "AirPods 3 / 4", extra: 0 },
      { label: "礼盒包装 (+¥10)", extra: 10 }
    ]
  }
];

/* =========================================================
   状态管理
   ========================================================= */
const state = {
  view: "home", // home | custom | cart | detail | checkout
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

/* 全页唯一一枚「手作」方形朱印（置顶品牌签名，零复贴） */
const CRAFT_HANKO_SVG = `
  <svg viewBox="0 0 36 36" class="craft-hanko" role="img" aria-label="手作朱印">
    <path d="M2.6 3.2 L33.2 2.6 L33.4 33.4 L2.8 33.0 Z" fill="none" stroke="#C2492F" stroke-width="1.5"/>
    <text x="18" y="15.8" text-anchor="middle" fill="#C2492F" font-family="'Noto Serif SC', serif" font-size="11.5" font-weight="600">手</text>
    <text x="18" y="28.6" text-anchor="middle" fill="#C2492F" font-family="'Noto Serif SC', serif" font-size="11.5" font-weight="600">作</text>
  </svg>
`;

const ICONS = {
  back: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};

function renderPrice(amount, sizePx, suffix = "") {
  return `<span class="price-wrap" style="font-size:${sizePx}px"><span class="yen">¥</span><span class="amount">${amount}</span>${suffix ? `<span class="suffix">${suffix}</span>` : ""}</span>`;
}

function renderSwatches(colors) {
  return `<span class="wool-swatches" aria-label="羊毛配色">${colors
    .map((c) => `<span class="wool-dot" style="background:${c}"></span>`)
    .join("")}</span>`;
}

/* =========================================================
   工具与导航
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
    showToast("复制失败，请长按手动复制哦");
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
  window.scrollTo({ top: 0, behavior: "instant" });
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
   页面渲染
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
      <div class="container header-inner">
        <button type="button" class="back-link" id="btn-back">${ICONS.back}返回</button>
        <span class="brand-wordmark" style="font-size:15.5px">${titleMap[state.view] || ""}</span>
        ${
          state.view === "cart"
            ? `<span style="width:64px"></span>`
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
    <div class="container header-inner">
      <div class="brand-signature" id="btn-brand-home">
        ${CRAFT_HANKO_SVG}
        <h1 class="brand-wordmark"><span class="brand-en">Joy</span>的手作工坊</h1>
      </div>
      <nav class="nav-links" aria-label="主导航">
        <button type="button" class="nav-link" id="btn-nav-works">本月现货</button>
        <button type="button" class="nav-link" id="btn-nav-custom">来图定制</button>
        <button type="button" class="nav-link" id="btn-top-cart">购物袋${cartCount > 0 ? `<span class="bag-count">(${cartCount})</span>` : ""}</button>
      </nav>
    </div>
  `;

  document.getElementById("btn-brand-home").onclick = () => navigate("home");
  document.getElementById("btn-nav-works").onclick = () => {
    const el = document.getElementById("section-works");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  document.getElementById("btn-nav-custom").onclick = () => navigate("custom");
  document.getElementById("btn-top-cart").onclick = () => navigate("cart");
}

function renderHome() {
  const main = document.getElementById("app-main");
  const hero = getProduct("caramel-bear");
  const bunny = getProduct("strawberry-bunny");
  const cat = getProduct("cloud-cat");
  const corgi = getProduct("corgi-brooch");
  const sheep = getProduct("sheep-airpods");

  main.innerHTML = `
    <!-- ACT I：5:7 建筑感封面首屏 -->
    <section class="cover-spread" aria-label="工坊封面与本月主推">
      <div class="cover-left">
        <div class="cover-editorial">
          <span class="kicker-vermilion">独立羊毛毡工坊</span>
          <h2 class="cover-display">一针一针<br>戳出柔软</h2>
          <p class="cover-manifesto">
            选用澳洲美丽奴羊毛，在窗边自然光里反复戳制。没有流水线，每只小动物都有独一无二的神态与手感。
          </p>
        </div>

        <article class="cover-featured-plaque" id="hero-card">
          <div class="featured-top">
            <span class="featured-label">本月主推</span>
            ${renderSwatches(hero.woolColors)}
          </div>
          <h3 class="featured-name">${hero.title}</h3>
          <p class="featured-desc">${hero.summary}</p>
          <div class="featured-cta-row">
            ${renderPrice(hero.price, 24)}
            <button type="button" class="btn-primary" id="btn-hero-buy">带小熊回家</button>
          </div>
        </article>
      </div>

      <div class="cover-right-plate" id="hero-plate">
        <img src="${hero.image}" alt="${hero.title}">
      </div>
    </section>

    <!-- ACT II：本月现货 — 7:5 → 5:7 错落艺术画册展陈 -->
    <section class="gallery-chapter" id="section-works" aria-label="本月现货">
      <div class="container">
        <div class="chapter-intro-row">
          <h2 class="chapter-title">本月现货</h2>
          <p class="chapter-subtitle">小批量现做四件，寄出前皆发实物确认</p>
        </div>

        <div class="artbook-spreads">
          <!-- 第一组：7:5 错落（手持暖光草莓兔兔 + 偏下置云朵小猫） -->
          <div class="spread-row-a">
            <article class="work-plate" data-product-id="${bunny.id}">
              <div class="photo-frame ratio-bunny">
                <img src="${bunny.image}" alt="${bunny.title}" class="warm-grade-bunny" loading="lazy">
              </div>
              <div>
                <div class="work-meta-bar">
                  <h3 class="work-title">${bunny.title}</h3>
                  ${renderSwatches(bunny.woolColors)}
                </div>
                <p class="work-desc">${bunny.note}</p>
                <div class="work-buy-row">
                  ${renderPrice(bunny.price, 20)}
                  <button type="button" class="ink-action" data-quick-add="${bunny.id}">加入购物袋</button>
                </div>
              </div>
            </article>

            <article class="work-plate offset-down-lg" data-product-id="${cat.id}">
              <div class="photo-frame ratio-cat">
                <img src="${cat.image}" alt="${cat.title}" loading="lazy">
              </div>
              <div>
                <div class="work-meta-bar">
                  <h3 class="work-title">${cat.title}</h3>
                  ${renderSwatches(cat.woolColors)}
                </div>
                <p class="work-desc">${cat.note}</p>
                <div class="work-buy-row">
                  ${renderPrice(cat.price, 20)}
                  <button type="button" class="ink-action" data-quick-add="${cat.id}">加入购物袋</button>
                </div>
              </div>
            </article>
          </div>

          <!-- 第二组：5:7 反向错落（柯基胸针 + 宽幅奶油小羊耳机套） -->
          <div class="spread-row-b">
            <article class="work-plate" data-product-id="${corgi.id}">
              <div class="photo-frame ratio-corgi">
                <img src="${corgi.image}" alt="${corgi.title}" loading="lazy">
              </div>
              <div>
                <div class="work-meta-bar">
                  <h3 class="work-title">${corgi.title}</h3>
                  ${renderSwatches(corgi.woolColors)}
                </div>
                <p class="work-desc">${corgi.note}</p>
                <div class="work-buy-row">
                  ${renderPrice(corgi.price, 20)}
                  <button type="button" class="ink-action" data-quick-add="${corgi.id}">加入购物袋</button>
                </div>
              </div>
            </article>

            <article class="work-plate offset-down-sm" data-product-id="${sheep.id}">
              <div class="photo-frame ratio-sheep">
                <img src="${sheep.image}" alt="${sheep.title}" class="crop-sheep" loading="lazy">
              </div>
              <div>
                <div class="work-meta-bar">
                  <h3 class="work-title">${sheep.title}</h3>
                  ${renderSwatches(sheep.woolColors)}
                </div>
                <p class="work-desc">${sheep.note}</p>
                <div class="work-buy-row">
                  ${renderPrice(sheep.price, 20)}
                  <button type="button" class="ink-action" data-quick-add="${sheep.id}">加入购物袋</button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- ACT III：暖亚麻全宽「毛孩子来图定制」7:5 大画幅展区 -->
    <section class="custom-section" id="custom-banner" aria-label="毛孩子来图定制">
      <div class="container">
        <div class="custom-grid">
          <div class="custom-photo">
            <img src="./素材/定制对照实拍.jpg" alt="真实柴犬照片与手工羊毛毡成品对照实拍">
          </div>

          <div class="custom-copy-col">
            <span class="kicker-vermilion">一对一私人定制</span>
            <h2 class="custom-headline">把家里的毛孩子<br>留成手作</h2>
            <p class="custom-prose">
              添加 Joy 微信发送毛孩子的正面与侧面照片，一对一沟通毛色、神态与配饰；制作途中随时发实拍进度，确认满意后再寄出。
            </p>
            <div class="tier-table">
              <div class="tier-line"><span>宠物挂件</span>${renderPrice(158, 17, "起")}</div>
              <div class="tier-line"><span>桌面摆件</span>${renderPrice(198, 17, "起")}</div>
              <div class="tier-line"><span>立体相框</span>${renderPrice(268, 17, "起")}</div>
            </div>
            <div class="custom-btn-wrap">
              <button type="button" class="btn-primary" id="btn-custom-go">预约来图定制</button>
              <span class="custom-period">工期约七至十四天</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ACT IV：三栏书籍版权页落款 -->
    <footer class="site-colophon" aria-label="工坊手记与联络">
      <div class="container">
        <div class="colophon-grid">
          <div>
            <h3 class="colophon-heading">Joy 的手作工坊</h3>
            <p class="colophon-text">
              所有作品均由店主在自然光下逐一戳制成形，每只皆附棉麻防尘布袋与实物确认照。
            </p>
          </div>
          <div>
            <h3 class="colophon-heading">羊毛毡养护</h3>
            <p class="colophon-text">
              请勿用力揉搓或水洗，日常浮毛用小剪刀轻轻修剪即可恢复平整，不佩戴时放回防尘袋收纳。
            </p>
          </div>
          <div>
            <h3 class="colophon-heading">店主微信</h3>
            <div class="colophon-wx-row">
              <span class="colophon-wx-id">${SHOP_CONFIG.wechatId}</span>
              <button type="button" class="ink-action" id="btn-copy-wx-footer">复制微信号</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `;

  const goHero = () => navigate("detail", { productId: hero.id });
  document.getElementById("hero-card").onclick = goHero;
  document.getElementById("hero-plate").onclick = goHero;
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

function renderCustom() {
  const main = document.getElementById("app-main");
  main.innerHTML = `
    <div class="container subpage-wrap">
      <div class="narrow-col">
        <section class="surface-panel" aria-label="毛孩子来图定制介绍">
          <div class="custom-photo" style="margin-bottom:22px">
            <img src="./素材/定制对照实拍.jpg" alt="真实宠物照片与羊毛毡成品对照">
          </div>
          <span class="kicker-vermilion">工期约七至十四天</span>
          <h2 class="custom-headline" style="font-size:26px;margin:8px 0 12px">把家里的毛孩子留成手作</h2>
          <p class="custom-prose" style="margin-bottom:18px">无需繁琐填表，直接添加 Joy 微信发送毛孩子的正面与侧面照片，一对一沟通毛色、尺寸与配饰。</p>
          <div class="tier-table">
            <div class="tier-line"><span>宠物挂件</span>${renderPrice(158, 17, "起")}</div>
            <div class="tier-line"><span>桌面摆件</span>${renderPrice(198, 17, "起")}</div>
            <div class="tier-line"><span>立体相框</span>${renderPrice(268, 17, "起")}</div>
          </div>
        </section>

        <section class="surface-panel wechat-box" aria-label="添加Joy微信私聊定制">
          <div class="qr-frame">
            <img src="${SHOP_CONFIG.wechatQrImage}" alt="Joy微信二维码">
          </div>
          <p style="margin:0;font-size:14px;font-weight:500;color:var(--pine)">长按保存二维码，微信扫一扫加 Joy 私聊定制</p>

          <div class="copy-strip">
            <div>
              <span style="display:block;font-size:12px;color:var(--ink-meta)">Joy 微信号</span>
              <span class="colophon-wx-id">${SHOP_CONFIG.wechatId}</span>
            </div>
            <button type="button" class="btn-primary" id="btn-copy-wx-custom" style="height:36px;padding:0 18px;font-size:12.5px">复制微信号</button>
          </div>

          <div class="phrase-panel">
            <p style="margin:0;font-size:13.5px;color:var(--pine)">“${SHOP_CONFIG.customPhrase}”</p>
            <button type="button" class="btn-soft btn-full" id="btn-copy-phrase">一键复制定制咨询话术</button>
          </div>
        </section>
      </div>
    </div>
  `;

  document.getElementById("btn-copy-wx-custom").onclick = () =>
    copyText(SHOP_CONFIG.wechatId, `微信号 ${SHOP_CONFIG.wechatId} 已复制`);
  document.getElementById("btn-copy-phrase").onclick = () =>
    copyText(SHOP_CONFIG.customPhrase, "定制咨询话术已复制，加上微信直接粘贴即可");
}

function renderDetail() {
  const main = document.getElementById("app-main");
  const product = getProduct(state.activeProductId);
  const selectedOpt = product.options[state.activeOptionIdx] || product.options[0];
  const finalPrice = product.price + selectedOpt.extra;

  main.innerHTML = `
    <div class="container subpage-wrap">
      <div class="detail-split">
        <section aria-label="作品图片展示">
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

        <section class="detail-info-col">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="featured-label">${product.sizeLabel}</span>
            ${renderSwatches(product.woolColors)}
          </div>
          <h1 style="margin:0;font-family:var(--font-serif);font-size:28px;font-weight:500;letter-spacing:0.06em">${product.title}</h1>
          ${renderPrice(finalPrice, 26)}
          <p class="custom-prose">${product.summary}</p>

          <div style="padding-top:16px;border-top:1px solid var(--rule)">
            <div style="display:flex;justify-content:space-between;font-size:13px">
              <span style="font-weight:500">款式与包装</span>
              <span style="color:var(--ink-meta)">已选：${selectedOpt.label}</span>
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

          <div style="display:flex;gap:12px;margin-top:8px">
            <button type="button" class="btn-soft" id="btn-add-cart" style="flex:1">加入购物袋</button>
            <button type="button" class="btn-primary" id="btn-buy-wechat" style="flex:1.4">加 Joy 微信下单</button>
          </div>

          <div class="surface-panel" style="padding:18px;margin-top:8px">
            <p class="colophon-text" style="margin:0">
              每只玩偶均为纯手工反复戳制，会有轻微独一无二的小差异。拍下后可加 Joy 微信看实物细节图，满意再寄出。
            </p>
          </div>
        </section>
      </div>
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

function renderCart() {
  const main = document.getElementById("app-main");
  if (state.cart.length === 0) {
    main.innerHTML = `
      <div class="container subpage-wrap">
        <div class="empty-state">
          <p style="font-size:18px;margin:0;color:var(--pine);font-family:var(--font-serif);font-weight:500">购物袋还是空的</p>
          <p style="font-size:13.5px;margin:0">去看看本月现做的小玩偶，或者直接预约毛孩子来图定制。</p>
          <div style="display:flex;gap:14px;margin-top:8px">
            <button type="button" class="btn-primary" id="btn-go-home">浏览作品</button>
            <button type="button" class="btn-soft" id="btn-go-custom">来图定制</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("btn-go-home").onclick = () => navigate("home");
    document.getElementById("btn-go-custom").onclick = () => navigate("custom");
    return;
  }

  const total = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  main.innerHTML = `
    <div class="container subpage-wrap">
      <div class="narrow-col">
        <section>
          ${state.cart
            .map(
              (item, idx) => `
              <article class="cart-row">
                <img src="${item.image}" alt="${item.title}" class="cart-thumb">
                <div style="flex:1;min-width:0">
                  <h3 class="work-title" style="font-size:16px">${item.title}</h3>
                  <p style="margin:4px 0 10px;font-size:12.5px;color:var(--ink-body)">款式：${item.optionLabel}</p>
                  <div style="display:flex;align-items:center;justify-content:space-between">
                    ${renderPrice(item.unitPrice * item.qty, 18)}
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

        <section class="surface-panel" style="display:flex;flex-direction:column;gap:18px">
          <div style="display:flex;align-items:baseline;justify-content:space-between">
            <span style="font-size:14px;color:var(--ink-body)">预估合计（共 ${getCartCount()} 件）</span>
            ${renderPrice(total, 24)}
          </div>
          <button type="button" class="btn-primary btn-full" id="btn-cart-checkout">去加 Joy 微信私聊付款</button>
        </section>
      </div>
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
    <div class="container subpage-wrap">
      <div class="narrow-col">
        <section class="surface-panel" style="display:flex;flex-direction:column;gap:14px" aria-label="订单摘要">
          ${items
            .map(
              (item) => `
              <div style="display:flex;align-items:center;gap:14px">
                <img src="${item.image}" alt="${item.title}" class="cart-thumb" style="width:60px;height:60px">
                <div style="flex:1;min-width:0">
                  <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px">
                    <h2 class="work-title" style="font-size:15.5px">${item.title}</h2>
                    ${renderPrice(item.unitPrice * item.qty, 17)}
                  </div>
                  <p style="margin:3px 0 0;font-size:12.5px;color:var(--ink-body)">款式：${item.optionLabel}，数量 ×${item.qty}</p>
                </div>
              </div>
            `
            )
            .join("")}
          <div style="display:flex;align-items:baseline;justify-content:space-between;padding-top:12px;border-top:1px solid var(--rule)">
            <span style="font-size:13.5px;color:var(--ink-body)">订单合计</span>
            ${renderPrice(total, 22)}
          </div>
          <button type="button" class="btn-soft btn-full" id="btn-copy-order">一键复制订单信息</button>
        </section>

        <section class="surface-panel wechat-box" aria-label="添加店主微信">
          <div style="display:flex;align-items:center;gap:12px">
            <img src="${SHOP_CONFIG.ownerAvatar}" alt="${SHOP_CONFIG.ownerName}" style="width:46px;height:46px;object-fit:cover">
            <div style="text-align:left">
              <h2 style="margin:0;font-family:var(--font-serif);font-size:16px;font-weight:600">${SHOP_CONFIG.ownerName}</h2>
              <p style="margin:2px 0 0;font-size:12.5px;color:var(--ink-body)">${SHOP_CONFIG.ownerBio}</p>
            </div>
          </div>

          <div class="qr-frame">
            <img src="${SHOP_CONFIG.wechatQrImage}" alt="Joy微信二维码">
          </div>

          <p style="margin:0;font-size:13.5px;font-weight:500;color:var(--pine)">长按保存二维码，微信扫一扫添加 Joy</p>

          <div class="copy-strip">
            <div>
              <span style="display:block;font-size:12px;color:var(--ink-meta)">微信号</span>
              <span class="colophon-wx-id">${SHOP_CONFIG.wechatId}</span>
            </div>
            <button type="button" class="btn-primary" id="btn-copy-wx-checkout" style="height:36px;padding:0 18px;font-size:12.5px">复制微信号</button>
          </div>
        </section>
      </div>
    </div>
  `;

  document.getElementById("btn-copy-order").onclick = () =>
    copyText(orderSummaryText, "订单信息已复制，添加微信后直接粘贴即可");
  document.getElementById("btn-copy-wx-checkout").onclick = () =>
    copyText(SHOP_CONFIG.wechatId, `微信号 ${SHOP_CONFIG.wechatId} 已复制`);
}

function render() {
  renderHeader();
  if (state.view === "home") renderHome();
  else if (state.view === "custom") renderCustom();
  else if (state.view === "cart") renderCart();
  else if (state.view === "detail") renderDetail();
  else if (state.view === "checkout") renderCheckout();
}

/* 初始化 */
render();
