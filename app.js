const demoProducts = [
  { id: 1, platform: "1688", seller: "牧森户外用品厂", years: "8年源头工厂", title: "铝合金轻量月亮椅 Pro 户外露营折叠椅", price: 68, suffix: "起", moq: "2件起批", rating: 4.9, sales: "2.6万+", score: 92, tag: "AI 最推荐", color: "#d8d5c5", ink: "#33463e", type: "chair", delivery: "48小时", returnRate: "38%" },
  { id: 2, platform: "Amazon", seller: "Naturehike Official", years: "品牌直营", title: "Naturehike Ultralight Portable Camping Chair", price: 289, suffix: "", moq: "含配送", rating: 4.8, sales: "8,460+", score: 86, tag: "海外热卖", color: "#d9e1dc", ink: "#40554c", type: "chair2", delivery: "5-8天", returnRate: "21%" },
  { id: 3, platform: "1688", seller: "永康远拓工贸", years: "6年实力商家", title: "户外便携克米特椅 加厚牛津布折叠椅", price: 39, suffix: "起", moq: "10件起批", rating: 4.7, sales: "5.1万+", score: 84, tag: "最低批发价", color: "#e4d7c2", ink: "#5b4938", type: "chair3", delivery: "72小时", returnRate: "31%" },
  { id: 4, platform: "京东", seller: "探路者户外旗舰店", years: "品牌旗舰店", title: "探路者户外折叠椅 高承重便携露营椅", price: 159, suffix: "", moq: "包邮", rating: 4.9, sales: "1.2万+", score: 82, tag: "售后省心", color: "#d7ddd1", ink: "#3e4c3b", type: "chair2", delivery: "次日达", returnRate: "25%" },
  { id: 5, platform: "淘宝", seller: "山系生活研究所", years: "金牌卖家", title: "山系露营月亮椅 轻便可拆洗折叠靠背椅", price: 89, suffix: "", moq: "一件包邮", rating: 4.8, sales: "9,800+", score: 80, tag: "", color: "#ddd3c6", ink: "#64564b", type: "chair", delivery: "48小时", returnRate: "29%" },
  { id: 6, platform: "1688", seller: "临海市星野户外", years: "10年源头工厂", title: "铝合金高背折叠椅 户外露营午休椅", price: 82, suffix: "起", moq: "5件起批", rating: 4.8, sales: "3.2万+", score: 79, tag: "", color: "#ccd8d4", ink: "#3d504a", type: "chair3", delivery: "48小时", returnRate: "35%" },
  { id: 7, platform: "淘宝", seller: "野趣户外优选", years: "7年老店", title: "便携折叠钓鱼椅 小户外椅轻便马扎", price: 55, suffix: "", moq: "一件包邮", rating: 4.6, sales: "7,600+", score: 75, tag: "", color: "#d6d9cd", ink: "#515a49", type: "chair2", delivery: "72小时", returnRate: "18%" },
  { id: 8, platform: "Amazon", seller: "SUNNYFEEL Store", years: "FBA 优选", title: "Portable Folding Camping Chair with Side Pocket", price: 218, suffix: "", moq: "含配送", rating: 4.7, sales: "4,200+", score: 72, tag: "", color: "#d9d3c9", ink: "#524a42", type: "chair", delivery: "5-8天", returnRate: "16%" },
];

const storageKeys = {
  apiEndpoint: "findwise_api_endpoint",
  user: "findwise_user",
  history: "findwise_history",
  favorites: "findwise_favorites",
  productFavorites: "findwise_product_favorites",
};

let products = [...demoProducts];
let activePlatform = "全部";
let visibleCount = 4;
let selected = [];
let toastTimer;
let lastShareUrl = location.href;
let currentReport = createDemoReport("户外铝合金折叠椅", "demo");
let user = readJson(storageKeys.user, null);
let historyItems = readJson(storageKeys.history, []);
let favoriteReports = readJson(storageKeys.favorites, []);
let favoriteProductIds = readJson(storageKeys.productFavorites, []);

const icons = {
  chair: `<svg viewBox="0 0 160 160" aria-hidden="true"><path d="M51 57 65 126m44-69-14 69M51 57c20 13 39 13 58 0L99 108c-13 8-27 8-40 0z"/><path d="M55 72h50M59 108h40M65 126l-12 17m42-17 12 17"/><path d="M51 57 42 42m67 15 9-15"/><path d="M43 42c20-14 55-14 75 0"/></svg>`,
  chair2: `<svg viewBox="0 0 160 160" aria-hidden="true"><path d="M45 47h70l-9 67H54zM54 114h52M58 114l-11 27m55-27 11 27"/><path d="M48 61h64M53 93h54M45 47 35 37m80 10 10-10"/><path d="M47 126h66"/></svg>`,
  chair3: `<svg viewBox="0 0 160 160" aria-hidden="true"><path d="M49 39h62l-7 73H56zM56 112h48M62 112 49 143m49-31 13 31"/><path d="m49 39 12 73m50-73-13 73M54 84h52"/><path d="M50 127h60"/></svg>`
};

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getSelectedPlatforms() {
  return [...document.querySelectorAll(".platform-check input:checked")].map(input => input.value);
}

function getApiEndpoint() {
  return localStorage.getItem(storageKeys.apiEndpoint) || "";
}

function setApiStatus(type, message) {
  const dot = document.querySelector("#apiStatusDot");
  dot.classList.toggle("connected", type === "connected");
  document.querySelector("#apiStatusText").textContent = message;
  document.querySelector("#dataSourceText").textContent = type === "connected" ? "已连接真实聚合接口" : "当前使用演示数据";
}

function normalizeProduct(item, index) {
  return {
    id: item.id ?? `api-${index + 1}`,
    platform: item.platform || "未知平台",
    seller: item.seller || item.shopName || "未知商家",
    years: item.years || item.sellerLevel || "平台商家",
    title: item.title || item.name || "未命名商品",
    price: Number(item.price ?? item.salePrice ?? 0),
    suffix: item.suffix || "",
    moq: item.moq || item.minimumOrder || "一件起",
    rating: Number(item.rating ?? item.shopRating ?? 4.6),
    sales: item.sales || item.volume || "待同步",
    score: Number(item.score ?? item.valueScore ?? 70),
    tag: item.tag || "",
    color: item.color || demoProducts[index % demoProducts.length].color,
    ink: item.ink || demoProducts[index % demoProducts.length].ink,
    type: item.type || demoProducts[index % demoProducts.length].type,
    delivery: item.delivery || item.deliveryTime || "待确认",
    returnRate: item.returnRate || item.repurchaseRate || "待确认",
    sourceUrl: item.sourceUrl || item.url || "",
  };
}

async function fetchRealReport(query, category, imageMeta = null) {
  const endpoint = getApiEndpoint();
  if (!endpoint) throw new Error("未配置后端接口");

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query,
      category,
      platforms: getSelectedPlatforms(),
      image: imageMeta,
    }),
  });

  if (!response.ok) throw new Error(`接口返回 ${response.status}`);
  const data = await response.json();
  return {
    query: data.query || query,
    source: "api",
    total: data.summary?.total || data.total || data.products?.length || 0,
    products: (data.products || []).map(normalizeProduct),
    summary: {
      priceMin: data.summary?.priceMin,
      priceMax: data.summary?.priceMax,
      medianPrice: data.summary?.medianPrice,
      recommendedPriceRange: data.summary?.recommendedPriceRange,
      marginEstimate: data.summary?.marginEstimate,
    },
    recommendation: data.recommendation || null,
  };
}

function createDemoReport(query, source = "demo") {
  const prices = demoProducts.map(product => product.price).sort((a, b) => a - b);
  return {
    query,
    source,
    total: Math.floor(860 + Math.random() * 900),
    products: [...demoProducts],
    summary: {
      priceMin: prices[0],
      priceMax: prices[prices.length - 1],
      medianPrice: prices[Math.floor(prices.length / 2)],
      recommendedPriceRange: "¥68—98",
      marginEstimate: "42—58%",
    },
    recommendation: {
      productId: 1,
      title: "牧森户外 · 月亮椅 Pro",
      score: 92,
      summary: "价格位于市场低位，但商家履约、材质参数与用户反馈均优于同价位商品。",
      reasons: ["价格低于均价 23%", "商家经营 8 年", "回购率 38%"],
    },
  };
}

function applyReport(report) {
  currentReport = report;
  products = report.products.length ? report.products : [...demoProducts];
  visibleCount = 4;
  selected = selected.filter(id => products.some(product => product.id === id));

  document.querySelector("#resultQuery").textContent = report.query;
  document.querySelector("#productCount").textContent = Number(report.total || products.length).toLocaleString();
  document.querySelector("#priceRange").innerHTML = `¥${report.summary.priceMin ?? "--"} <span>—</span> ¥${report.summary.priceMax ?? "--"}`;
  document.querySelector("#medianPrice").textContent = report.summary.medianPrice ? `¥${report.summary.medianPrice}` : "待同步";
  document.querySelector("#recommendedPrice").textContent = report.summary.recommendedPriceRange || "待同步";
  document.querySelector("#marginEstimate").textContent = report.summary.marginEstimate || "待同步";

  const recommendation = report.recommendation || {};
  const best = products.find(product => product.id === recommendation.productId) || products[0];
  const score = recommendation.score || best?.score || 0;
  document.querySelector("#recTitle").textContent = recommendation.title || best?.title || "暂无推荐商品";
  document.querySelector("#recSummary").textContent = recommendation.summary || "系统会在获取更多真实平台数据后给出采购建议。";
  document.querySelector("#recScore").textContent = score;
  document.querySelector(".score-ring").style.setProperty("--score", score);
  document.querySelector("#reasonGrid").innerHTML = (recommendation.reasons || ["价格、商家和履约综合评分较高", "建议继续比对起订量和运费", "真实接口接入后会补充更多指标"]).slice(0, 3).map((reason, index) =>
    `<div><i>${["¥", "盾", "星"][index]}</i><span><strong>${reason}</strong><small>${index === 0 ? "价格维度" : index === 1 ? "商家维度" : "口碑维度"}</small></span></div>`
  ).join("");

  setApiStatus(report.source === "api" ? "connected" : "demo", report.source === "api" ? "真实接口已连接" : "演示数据模式");
  renderProducts();
  updateCompare();
}

function formatPlatform(platform) {
  const cls = { "1688": "p-1688", Amazon: "p-amazon", 淘宝: "p-taobao", 京东: "p-jd", Temu: "p-temu" }[platform] || "p-jd";
  const text = { "1688": "1688", Amazon: "a", 淘宝: "淘", 京东: "JD", Temu: "T" }[platform] || platform.slice(0, 2);
  return `<b class="${cls}">${text}</b> ${platform}`;
}

function productCard(product) {
  const isSelected = selected.includes(product.id);
  const isSaved = favoriteProductIds.includes(product.id);
  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-visual" style="--visual-bg:${product.color};--visual-ink:${product.ink}">
        <span class="platform-tag">${formatPlatform(product.platform)}</span>
        ${product.tag ? `<span class="rank-tag">${product.tag}</span>` : ""}
        ${icons[product.type] || icons.chair}
      </div>
      <div class="product-info">
        <div class="seller-line"><strong><i></i>${product.seller}</strong><span>${product.years}</span></div>
        <h3>${product.title}</h3>
        <div class="price-line"><strong>¥${product.price || "--"}</strong><small>${product.suffix}</small><span class="moq">${product.moq}</span></div>
        <div class="card-metrics">
          <div><span>商家评分</span><strong>${product.rating} / 5</strong></div>
          <div><span>累计销量</span><strong>${product.sales}</strong></div>
          <div><span>性价比</span><strong class="green">${product.score} 分</strong></div>
        </div>
        <div class="card-actions">
          <button class="visit-button" data-visit="${product.id}">查看商品详情</button>
          <button class="favorite-product-button ${isSaved ? "saved" : ""}" data-favorite="${product.id}" aria-label="收藏商品">${isSaved ? "★" : "☆"}</button>
          <button class="compare-button ${isSelected ? "selected" : ""}" data-compare="${product.id}" aria-label="加入商品对比">${isSelected ? "✓" : "+"}</button>
        </div>
      </div>
    </article>`;
}

function getFilteredProducts() {
  const filtered = activePlatform === "全部" ? products : products.filter(p => p.platform === activePlatform);
  const sort = document.querySelector("#sortSelect").value;
  return [...filtered].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return b.score - a.score;
  });
}

function renderProducts() {
  const list = getFilteredProducts();
  document.querySelector("#productGrid").innerHTML = list.slice(0, visibleCount).map(productCard).join("");
  document.querySelector("#emptyState").classList.toggle("hidden", list.length > 0);
  document.querySelector("#loadMore").style.display = visibleCount >= list.length || list.length === 0 ? "none" : "block";
}

function updateCompare() {
  const bar = document.querySelector("#compareBar");
  const chosen = products.filter(p => selected.includes(p.id));
  bar.classList.toggle("visible", selected.length > 0);
  document.querySelector("#compareCount").textContent = `已选择 ${selected.length}/3 件商品`;
  document.querySelector("#compareItems").innerHTML = chosen.map(p => `<span class="compare-chip">${p.title}</span>`).join("");
  document.querySelector("#openCompare").disabled = selected.length < 2;
  renderProducts();
}

function toggleCompare(id) {
  if (selected.includes(id)) selected = selected.filter(item => item !== id);
  else if (selected.length < 3) selected.push(id);
  else return showToast("最多可以同时对比 3 件商品");
  updateCompare();
}

function toggleProductFavorite(id) {
  if (favoriteProductIds.includes(id)) favoriteProductIds = favoriteProductIds.filter(item => item !== id);
  else favoriteProductIds.unshift(id);
  writeJson(storageKeys.productFavorites, favoriteProductIds);
  renderProducts();
  showToast(favoriteProductIds.includes(id) ? "商品已收藏" : "已取消商品收藏");
}

function openComparison() {
  const chosen = products.filter(p => selected.includes(p.id));
  const rows = [
    ["商品", ...chosen.map(p => p.title)],
    ["平台", ...chosen.map(p => p.platform)],
    ["到手价格", ...chosen.map(p => `¥${p.price}${p.suffix}`)],
    ["商家评分", ...chosen.map(p => `${p.rating} / 5`)],
    ["性价比得分", ...chosen.map(p => `${p.score} 分`)],
    ["起订 / 配送", ...chosen.map(p => p.moq)],
    ["发货时效", ...chosen.map(p => p.delivery)],
    ["回购率", ...chosen.map(p => p.returnRate)],
  ];
  const table = document.querySelector("#comparisonTable");
  table.style.setProperty("--cols", chosen.length);
  table.innerHTML = rows.flatMap((row, rowIndex) => row.map((cell, index) =>
    `<div class="${index === 0 ? "table-label" : ""} ${rowIndex === 0 && index > 0 ? "table-head" : ""}">${cell}</div>`
  )).join("");
  document.querySelector("#compareDialog").showModal();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

function setProgress(visible, text = "") {
  document.querySelector("#searchProgress").classList.toggle("visible", visible);
  if (text) document.querySelector("#progressText").textContent = text;
}

async function runSearch(query, options = {}) {
  const keyword = query.trim();
  if (!keyword) return showToast("请输入要查询的商品");

  updateShareUrl(keyword);
  setProgress(true, "正在请求真实平台聚合接口...");

  try {
    let report;
    try {
      report = await fetchRealReport(keyword, document.querySelector("#categorySelect").value, options.imageMeta || null);
    } catch (error) {
      report = createDemoReport(keyword, "demo");
      report.error = error.message;
    }

    setProgress(true, "正在统一规格、价格与商家指标...");
    await wait(420);
    applyReport(report);
    saveHistory(keyword, report.source);
    setProgress(false);
    document.querySelector("#results").scrollIntoView({ behavior: "smooth" });
    showToast(report.source === "api" ? "已返回真实接口结果" : "接口未连接，已使用演示数据");
  } catch {
    setProgress(false);
    showToast("查询失败，请稍后再试");
  }
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function updateShareUrl(query) {
  const url = new URL(location.href);
  url.searchParams.set("q", query);
  url.searchParams.set("category", document.querySelector("#categorySelect").value);
  lastShareUrl = url.toString();
  history.replaceState({}, "", lastShareUrl);
}

function hydrateFromUrl() {
  const params = new URLSearchParams(location.search);
  const query = params.get("q");
  const category = params.get("category");
  if (query) {
    document.querySelector("#queryInput").value = query;
    document.querySelector("#resultQuery").textContent = query;
    currentReport.query = query;
  }
  if (category) {
    const select = document.querySelector("#categorySelect");
    if ([...select.options].some(option => option.value === category)) select.value = category;
  }
  lastShareUrl = location.href;
}

async function sharePage() {
  updateShareUrl(document.querySelector("#queryInput").value || document.querySelector("#resultQuery").textContent);
  const data = { title: "寻价 · 全网商品比价分析", text: "看看这份商品比价分析", url: lastShareUrl };
  try {
    if (navigator.share) await navigator.share(data);
    else openShareDialog();
  } catch (error) {
    if (error.name !== "AbortError") showToast("分享链接已准备好");
  }
}

function openShareDialog() {
  document.querySelector("#shareLinkInput").value = lastShareUrl;
  document.querySelector("#shareDialog").showModal();
}

function saveHistory(query, source) {
  historyItems = [
    { query, category: document.querySelector("#categorySelect").value, source, time: new Date().toISOString() },
    ...historyItems.filter(item => item.query !== query),
  ].slice(0, 12);
  writeJson(storageKeys.history, historyItems);
}

function saveCurrentReport() {
  const query = currentReport.query || document.querySelector("#resultQuery").textContent;
  const report = {
    query,
    category: document.querySelector("#categorySelect").value,
    source: currentReport.source,
    total: currentReport.total,
    savedAt: new Date().toISOString(),
  };
  favoriteReports = [report, ...favoriteReports.filter(item => item.query !== query)].slice(0, 12);
  writeJson(storageKeys.favorites, favoriteReports);
  renderLibrary();
  showToast(user ? "报告已保存到选品库" : "已本地收藏，登录后更好管理");
}

function renderLibrary() {
  const favoriteList = document.querySelector("#favoriteList");
  const historyList = document.querySelector("#historyList");
  favoriteList.innerHTML = favoriteReports.length ? favoriteReports.map(libraryItem).join("") : `<div class="library-empty">还没有收藏报告。</div>`;
  historyList.innerHTML = historyItems.length ? historyItems.map(libraryItem).join("") : `<div class="library-empty">还没有历史查询。</div>`;
}

function libraryItem(item) {
  const date = new Date(item.savedAt || item.time).toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
  return `<div class="library-item"><strong>${item.query}</strong><span>${item.category || "未分类"} · ${item.source === "api" ? "真实接口" : "演示数据"} · ${date}</span><button data-rerun="${item.query}">重新查询</button></div>`;
}

function updateAccountUI() {
  const label = user?.name ? user.name.slice(0, 2).toUpperCase() : "登";
  document.querySelector("#accountButton").textContent = label;
  document.querySelector("#mobileAccountButton").textContent = user?.name ? "我的" : "登录";
  document.querySelector("#accountDialogTitle").textContent = user?.name ? `${user.name} 的选品库` : "登录后保存报告";
  document.querySelector("#loginName").value = user?.name || "";
  document.querySelector("#loginEmail").value = user?.email || "";
}

function loginLocalUser() {
  const name = document.querySelector("#loginName").value.trim();
  const email = document.querySelector("#loginEmail").value.trim();
  if (!name || !email) return showToast("请输入昵称和邮箱");
  user = { name, email, updatedAt: new Date().toISOString() };
  writeJson(storageKeys.user, user);
  updateAccountUI();
  document.querySelector("#accountDialog").close();
  showToast("已登录本地账号");
}

function logoutLocalUser() {
  user = null;
  localStorage.removeItem(storageKeys.user);
  updateAccountUI();
  showToast("已退出本地账号");
}

function showImageResult(file, dataUrl) {
  const name = file.name.toLowerCase();
  const isElectronics = /projector|phone|camera|电子|投影/.test(name);
  const title = isElectronics ? "便携电子商品" : "户外便携折叠椅";
  const tags = isElectronics ? ["小型设备", "便携", "数码配件", "跨境热卖"] : ["折叠结构", "铝合金", "露营户外", "轻便收纳"];
  document.querySelector("#imageResult").classList.remove("hidden");
  document.querySelector("#uploadedPreview").innerHTML = `<img src="${dataUrl}" alt="上传的商品图片" />`;
  document.querySelector("#imageResultTitle").textContent = `识别为：${title}`;
  document.querySelector("#imageTags").innerHTML = tags.map(tag => `<span>${tag}</span>`).join("");
  document.querySelector("#visionScore").textContent = isElectronics ? "81%" : "86%";
  document.querySelector("#imageResult").scrollIntoView({ behavior: "smooth", block: "start" });
  return { title, tags, confidence: isElectronics ? 0.81 : 0.86 };
}

function setupEvents() {
  document.querySelectorAll(".search-tab").forEach(tab => tab.addEventListener("click", () => {
    document.querySelectorAll(".search-tab").forEach(item => {
      item.classList.toggle("active", item === tab);
      item.setAttribute("aria-selected", item === tab ? "true" : "false");
    });
    document.querySelector("#textSearchPanel").classList.toggle("hidden", tab.dataset.mode !== "text");
    document.querySelector("#imageSearchPanel").classList.toggle("hidden", tab.dataset.mode !== "image");
  }));

  document.querySelectorAll(".platform-check").forEach(label => label.addEventListener("change", () => {
    label.classList.toggle("checked", label.querySelector("input").checked);
  }));
  document.querySelectorAll(".quick-searches button").forEach(button => button.addEventListener("click", () => {
    document.querySelector("#queryInput").value = button.textContent;
    runSearch(button.textContent);
  }));
  document.querySelector("#searchButton").addEventListener("click", () => runSearch(document.querySelector("#queryInput").value));
  document.querySelector("#queryInput").addEventListener("keydown", event => {
    if (event.key === "Enter") runSearch(event.target.value);
  });
  document.querySelector("#clearQuery").addEventListener("click", () => {
    document.querySelector("#queryInput").value = "";
    document.querySelector("#queryInput").focus();
  });

  document.querySelector("#uploadZone").addEventListener("click", () => document.querySelector("#imageInput").click());
  document.querySelector("#imageInput").addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;
    const zone = document.querySelector("#uploadZone");
    const reader = new FileReader();
    reader.onload = () => {
      const imageMeta = showImageResult(file, reader.result);
      zone.querySelector(".upload-icon, img")?.remove();
      zone.insertAdjacentHTML("afterbegin", `<img src="${reader.result}" alt="上传的商品图片" />`);
      zone.querySelector(".upload-copy strong").textContent = `已识别：${imageMeta.title}`;
      zone.querySelector(".upload-copy small").textContent = `${file.name} · 点击可重新选择`;
      runSearch(`图片识别：${imageMeta.title}`, { imageMeta });
    };
    reader.readAsDataURL(file);
  });

  document.querySelector("#saveApiEndpoint").addEventListener("click", () => {
    const endpoint = document.querySelector("#apiEndpointInput").value.trim();
    if (endpoint) localStorage.setItem(storageKeys.apiEndpoint, endpoint);
    else localStorage.removeItem(storageKeys.apiEndpoint);
    setApiStatus(endpoint ? "connected" : "demo", endpoint ? "接口已配置，待下次查询验证" : "演示数据模式");
    showToast(endpoint ? "接口地址已保存" : "已清空接口地址");
  });

  document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activePlatform = button.dataset.platform;
    visibleCount = 4;
    renderProducts();
  }));
  document.querySelector("#sortSelect").addEventListener("change", renderProducts);
  document.querySelector("#loadMore").addEventListener("click", () => { visibleCount += 4; renderProducts(); });
  document.querySelector("#productGrid").addEventListener("click", event => {
    const compare = event.target.closest("[data-compare]");
    const visit = event.target.closest("[data-visit]");
    const favorite = event.target.closest("[data-favorite]");
    if (compare) toggleCompare(coerceId(compare.dataset.compare));
    if (favorite) toggleProductFavorite(coerceId(favorite.dataset.favorite));
    if (visit) {
      const product = products.find(item => item.id === coerceId(visit.dataset.visit));
      if (product?.sourceUrl) window.open(product.sourceUrl, "_blank", "noopener");
      else showToast("真实接口返回 sourceUrl 后会跳转平台详情页");
    }
  });
  document.querySelector(".rec-button").addEventListener("click", () => {
    document.querySelector('[data-id="1"], .product-card')?.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.querySelector("#clearCompare").addEventListener("click", () => { selected = []; updateCompare(); });
  document.querySelector("#openCompare").addEventListener("click", openComparison);
  document.querySelector("#closeCompare").addEventListener("click", () => document.querySelector("#compareDialog").close());
  document.querySelector("#shareButton").addEventListener("click", sharePage);
  document.querySelector("#shareReport").addEventListener("click", sharePage);
  document.querySelector("#closeShare").addEventListener("click", () => document.querySelector("#shareDialog").close());
  document.querySelector("#copyShareLink").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector("#shareLinkInput").value);
      document.querySelector("#shareDialog").close();
      showToast("分享链接已复制");
    } catch {
      document.querySelector("#shareLinkInput").select();
      showToast("已选中链接，可手动复制");
    }
  });

  document.querySelector("#saveReport").addEventListener("click", saveCurrentReport);
  document.querySelector("#mobileSaveReport").addEventListener("click", saveCurrentReport);
  document.querySelector("#historyButton").addEventListener("click", () => { renderLibrary(); document.querySelector("#historyDialog").showModal(); });
  document.querySelector("#closeHistory").addEventListener("click", () => document.querySelector("#historyDialog").close());
  document.querySelector("#historyDialog").addEventListener("click", event => {
    const button = event.target.closest("[data-rerun]");
    if (!button) return;
    document.querySelector("#historyDialog").close();
    document.querySelector("#queryInput").value = button.dataset.rerun;
    runSearch(button.dataset.rerun);
  });

  document.querySelector("#accountButton").addEventListener("click", () => document.querySelector("#accountDialog").showModal());
  document.querySelector("#mobileAccountButton").addEventListener("click", () => document.querySelector("#accountDialog").showModal());
  document.querySelector("#closeAccount").addEventListener("click", () => document.querySelector("#accountDialog").close());
  document.querySelector("#loginButton").addEventListener("click", loginLocalUser);
  document.querySelector("#logoutButton").addEventListener("click", logoutLocalUser);
  document.querySelector(".filter-trigger").addEventListener("click", () => showToast("更多筛选：价格、起订量、评分、发货地"));
}

function coerceId(value) {
  const numberValue = Number(value);
  return Number.isNaN(numberValue) ? value : numberValue;
}

function init() {
  document.querySelector("#apiEndpointInput").value = getApiEndpoint();
  hydrateFromUrl();
  updateAccountUI();
  renderLibrary();
  applyReport(createDemoReport(document.querySelector("#resultQuery").textContent || "户外铝合金折叠椅"));
  setApiStatus(getApiEndpoint() ? "connected" : "demo", getApiEndpoint() ? "接口已配置，待查询验证" : "演示数据模式");
  setupEvents();
}

init();
