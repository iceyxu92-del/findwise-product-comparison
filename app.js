const products = [
  { id: 1, platform: "1688", seller: "牧森户外用品厂", years: "8年源头工厂", title: "铝合金轻量月亮椅 Pro 户外露营折叠椅", price: 68, suffix: "起", moq: "2件起批", rating: 4.9, sales: "2.6万+", score: 92, tag: "AI 最推荐", color: "#d8d5c5", ink: "#33463e", type: "chair", delivery: "48小时", returnRate: "38%" },
  { id: 2, platform: "Amazon", seller: "Naturehike Official", years: "品牌直营", title: "Naturehike Ultralight Portable Camping Chair", price: 289, suffix: "", moq: "含配送", rating: 4.8, sales: "8,460+", score: 86, tag: "海外热卖", color: "#d9e1dc", ink: "#40554c", type: "chair2", delivery: "5-8天", returnRate: "21%" },
  { id: 3, platform: "1688", seller: "永康远拓工贸", years: "6年实力商家", title: "户外便携克米特椅 加厚牛津布折叠椅", price: 39, suffix: "起", moq: "10件起批", rating: 4.7, sales: "5.1万+", score: 84, tag: "最低批发价", color: "#e4d7c2", ink: "#5b4938", type: "chair3", delivery: "72小时", returnRate: "31%" },
  { id: 4, platform: "京东", seller: "探路者户外旗舰店", years: "品牌旗舰店", title: "探路者户外折叠椅 高承重便携露营椅", price: 159, suffix: "", moq: "包邮", rating: 4.9, sales: "1.2万+", score: 82, tag: "售后省心", color: "#d7ddd1", ink: "#3e4c3b", type: "chair2", delivery: "次日达", returnRate: "25%" },
  { id: 5, platform: "淘宝", seller: "山系生活研究所", years: "金牌卖家", title: "山系露营月亮椅 轻便可拆洗折叠靠背椅", price: 89, suffix: "", moq: "一件包邮", rating: 4.8, sales: "9,800+", score: 80, tag: "", color: "#ddd3c6", ink: "#64564b", type: "chair", delivery: "48小时", returnRate: "29%" },
  { id: 6, platform: "1688", seller: "临海市星野户外", years: "10年源头工厂", title: "铝合金高背折叠椅 户外露营午休椅", price: 82, suffix: "起", moq: "5件起批", rating: 4.8, sales: "3.2万+", score: 79, tag: "", color: "#ccd8d4", ink: "#3d504a", type: "chair3", delivery: "48小时", returnRate: "35%" },
  { id: 7, platform: "淘宝", seller: "野趣户外优选", years: "7年老店", title: "便携折叠钓鱼椅 小户外椅轻便马扎", price: 55, suffix: "", moq: "一件包邮", rating: 4.6, sales: "7,600+", score: 75, tag: "", color: "#d6d9cd", ink: "#515a49", type: "chair2", delivery: "72小时", returnRate: "18%" },
  { id: 8, platform: "Amazon", seller: "SUNNYFEEL Store", years: "FBA 优选", title: "Portable Folding Camping Chair with Side Pocket", price: 218, suffix: "", moq: "含配送", rating: 4.7, sales: "4,200+", score: 72, tag: "", color: "#d9d3c9", ink: "#524a42", type: "chair", delivery: "5-8天", returnRate: "16%" },
];

let activePlatform = "全部";
let visibleCount = 4;
let selected = [];
let toastTimer;
let lastShareUrl = location.href;

const icons = {
  chair: `<svg viewBox="0 0 160 160" aria-hidden="true"><path d="M51 57 65 126m44-69-14 69M51 57c20 13 39 13 58 0L99 108c-13 8-27 8-40 0z"/><path d="M55 72h50M59 108h40M65 126l-12 17m42-17 12 17"/><path d="M51 57 42 42m67 15 9-15"/><path d="M43 42c20-14 55-14 75 0"/></svg>`,
  chair2: `<svg viewBox="0 0 160 160" aria-hidden="true"><path d="M45 47h70l-9 67H54zM54 114h52M58 114l-11 27m55-27 11 27"/><path d="M48 61h64M53 93h54M45 47 35 37m80 10 10-10"/><path d="M47 126h66"/></svg>`,
  chair3: `<svg viewBox="0 0 160 160" aria-hidden="true"><path d="M49 39h62l-7 73H56zM56 112h48M62 112 49 143m49-31 13 31"/><path d="m49 39 12 73m50-73-13 73M54 84h52"/><path d="M50 127h60"/></svg>`
};

function formatPlatform(platform) {
  const cls = { "1688": "p-1688", Amazon: "p-amazon", 淘宝: "p-taobao", 京东: "p-jd" }[platform];
  const text = { "1688": "1688", Amazon: "a", 淘宝: "淘", 京东: "JD" }[platform];
  return `<b class="${cls}">${text}</b> ${platform}`;
}

function productCard(product) {
  const isSelected = selected.includes(product.id);
  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-visual" style="--visual-bg:${product.color};--visual-ink:${product.ink}">
        <span class="platform-tag">${formatPlatform(product.platform)}</span>
        ${product.tag ? `<span class="rank-tag">${product.tag}</span>` : ""}
        ${icons[product.type]}
      </div>
      <div class="product-info">
        <div class="seller-line"><strong><i></i>${product.seller}</strong><span>${product.years}</span></div>
        <h3>${product.title}</h3>
        <div class="price-line"><strong>¥${product.price}</strong><small>${product.suffix}</small><span class="moq">${product.moq}</span></div>
        <div class="card-metrics">
          <div><span>商家评分</span><strong>${product.rating} / 5</strong></div>
          <div><span>累计销量</span><strong>${product.sales}</strong></div>
          <div><span>性价比</span><strong class="green">${product.score} 分</strong></div>
        </div>
        <div class="card-actions">
          <button class="visit-button" data-visit="${product.id}">查看商品详情</button>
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

function runSearch(query) {
  if (!query.trim()) return showToast("请输入要查询的商品");
  updateShareUrl(query.trim());
  const progress = document.querySelector("#searchProgress");
  const progressText = document.querySelector("#progressText");
  const steps = [
    "正在连接 1688、Amazon、淘宝与京东...",
    "正在统一规格并去除重复商品...",
    "正在分析商家可信度与价格区间...",
    "正在生成性价比建议..."
  ];
  progress.classList.add("visible");
  let step = 0;
  const interval = setInterval(() => {
    step = Math.min(step + 1, steps.length - 1);
    progressText.textContent = steps[step];
  }, 430);
  setTimeout(() => {
    clearInterval(interval);
    progress.classList.remove("visible");
    document.querySelector("#resultQuery").textContent = query.trim();
    document.querySelector("#productCount").textContent = Math.floor(860 + Math.random() * 900).toLocaleString();
    document.querySelector("#results").scrollIntoView({ behavior: "smooth" });
    showToast("已完成跨平台查询与分析");
  }, 1800);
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
    else {
      openShareDialog();
    }
  } catch (error) {
    if (error.name !== "AbortError") showToast("分享链接已准备好");
  }
}

function openShareDialog() {
  document.querySelector("#shareLinkInput").value = lastShareUrl;
  document.querySelector("#shareDialog").showModal();
}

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
    zone.querySelector(".upload-icon").outerHTML = `<img src="${reader.result}" alt="上传的商品图片" />`;
    zone.querySelector(".upload-copy strong").textContent = "已识别：户外便携折叠椅";
    zone.querySelector(".upload-copy small").textContent = `${file.name} · 点击可重新选择`;
    setTimeout(() => runSearch("图片识别：户外便携折叠椅"), 350);
  };
  reader.readAsDataURL(file);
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
  if (compare) toggleCompare(Number(compare.dataset.compare));
  if (visit) showToast("正式版将跳转至平台商品详情页");
});
document.querySelector(".rec-button").addEventListener("click", () => {
  document.querySelector('[data-id="1"]').scrollIntoView({ behavior: "smooth", block: "center" });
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
document.querySelector("#saveReport").addEventListener("click", () => showToast("比价报告已保存到选品库"));
document.querySelector(".filter-trigger").addEventListener("click", () => showToast("更多筛选：价格、起订量、评分、发货地"));

hydrateFromUrl();
renderProducts();
