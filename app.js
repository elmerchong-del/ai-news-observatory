const stories = [
  {
    id: 11,
    category: "hong-kong",
    tag: "香港熱門 · 社會民生",
    color: "#ff684d",
    title: "兩元乘車優惠調整後，長途巴士短程乘搭情況減少",
    summary: "勞工及福利局表示，計劃修訂後政府四月份補貼較三月減少六千九百萬港元，措施正達到預期效果。",
    source: "香港電台",
    url: "https://news.rthk.hk/rthk/en/component/k2/1857467-20260606.htm?spTabChangeable=0",
    initial: "RTHK",
    time: "昨日 15:01",
    region: "香港",
  },
  {
    id: 12,
    category: "hong-kong",
    tag: "香港熱門 · 天氣",
    color: "#5b7dff",
    title: "今年襲港颱風或較少，但強度可能更高",
    summary: "氣象專家指出，厄爾尼諾可能令熱帶氣旋生成位置偏東；若最終靠近香港，或有更長時間增強。",
    source: "香港電台",
    url: "https://news.rthk.hk/rthk/en/component/k2/1857456-20260606.htm",
    initial: "RTHK",
    time: "昨日 13:14",
    region: "香港",
  },
  {
    id: 13,
    category: "hong-kong",
    tag: "香港熱門 · 公共衞生",
    color: "#c7ff45",
    title: "本港流感個案上升，專家呼籲市民盡快接種疫苗",
    summary: "甲型及乙型流感個案均呈上升趨勢，長者、兒童與長期病患者應特別留意，未接種者宜及早安排。",
    source: "香港電台",
    url: "https://news.rthk.hk/rthk/en/component/k2/1857455-20260606.htm?spTabChangeable=0",
    initial: "RTHK",
    time: "昨日 11:32",
    region: "香港",
  },
  {
    id: 14,
    category: "hong-kong",
    tag: "香港熱門 · 經貿",
    color: "#ff684d",
    title: "李家超結束中亞訪問，達成九十六項合作協議",
    summary: "香港與哈薩克及烏茲別克在投資、金融、基建、文化及創科等領域達成多項合作，涉及投資逾十六億美元。",
    source: "香港電台",
    url: "https://news.rthk.hk/rthk/en/component/k2/1857411-20260605.htm?spTabChangeable=0",
    initial: "RTHK",
    time: "6 月 5 日",
    region: "香港",
  },
  {
    id: 1,
    category: "applications",
    tag: "AI 應用 · 智慧代理",
    color: "#c7ff45",
    title: "第一波 AI 同事正在進入日常軟體",
    summary: "新一代代理系統已能協調行事曆、研究市場，並在有限監督下完成整套工作流程。",
    source: "The Verge",
    url: "https://www.theverge.com/ai-artificial-intelligence",
    initial: "V",
    time: "28 分鐘前",
    region: "美國",
  },
  {
    id: 2,
    category: "research",
    tag: "研究前沿 · 模型",
    color: "#5b7dff",
    title: "小型模型以更少算力學會推理",
    summary: "全新訓練技術顯示，精簡模型在多項規劃與邏輯基準上也能媲美大型系統。",
    source: "MIT Tech Review",
    url: "https://www.technologyreview.com/topic/artificial-intelligence/",
    initial: "MIT",
    time: "43 分鐘前",
    region: "美國",
  },
  {
    id: 3,
    category: "applications",
    tag: "AI 應用 · 醫療",
    color: "#ff684d",
    title: "醫院導入環境感知 AI，讓醫師找回更多時間",
    summary: "臨床助理正超越單純逐字記錄，開始整理病歷、醫療編碼與後續照護事項。",
    source: "Nature",
    url: "https://www.nature.com/subjects/machine-learning",
    initial: "N",
    time: "1 小時前",
    region: "英國",
  },
  {
    id: 4,
    category: "business",
    tag: "產業商業 · 企業",
    color: "#10130f",
    title: "全球 AI 基礎建設支出進入新階段",
    summary: "資料中心、客製化晶片與能源容量，正成為擴大智慧規模競賽中的戰略資產。",
    source: "Bloomberg",
    url: "https://www.bloomberg.com/ai",
    initial: "B",
    time: "1 小時前",
    region: "全球",
  },
  {
    id: 5,
    category: "policy",
    tag: "政策治理 · 歐洲",
    color: "#ff684d",
    title: "歐洲訂定前沿 AI 下一階段合規里程碑",
    summary: "監管機關正把廣泛的風險原則，轉化為具體的文件、測試與透明度義務。",
    source: "Financial Times",
    url: "https://www.ft.com/artificial-intelligence",
    initial: "FT",
    time: "2 小時前",
    region: "布魯塞爾",
  },
  {
    id: 6,
    category: "applications",
    tag: "AI 應用 · 機器人",
    color: "#c7ff45",
    title: "視覺語言模型為工廠機器人帶來通用大腦",
    summary: "製造商正測試能理解自然語言目標，並適應產線陌生物件的機器人。",
    source: "IEEE Spectrum",
    url: "https://spectrum.ieee.org/ai-robots",
    initial: "IE",
    time: "2 小時前",
    region: "日本",
  },
  {
    id: 7,
    category: "research",
    tag: "研究前沿 · 開源",
    color: "#5b7dff",
    title: "開放權重模型縮小多語言效能差距",
    summary: "新版本提升低資源語言支援，同時把部署成本維持在小型團隊可負擔的範圍。",
    source: "Hugging Face",
    url: "https://huggingface.co/blog",
    initial: "HF",
    time: "3 小時前",
    region: "法國",
  },
  {
    id: 8,
    category: "business",
    tag: "產業商業 · 新創",
    color: "#10130f",
    title: "垂直 AI 新創從副駕駛轉向成果導向",
    summary: "投資人正青睞能完整掌握法律、金融、物流與工業營運流程的公司。",
    source: "TechCrunch",
    url: "https://techcrunch.com/category/artificial-intelligence/",
    initial: "TC",
    time: "4 小時前",
    region: "美國",
  },
  {
    id: 9,
    category: "policy",
    tag: "政策治理 · 安全",
    color: "#ff684d",
    title: "各大實驗室合作制定模型評測共通標準",
    summary: "這套框架旨在讓不同前沿系統的能力與安全測試結果更容易比較。",
    source: "Reuters",
    url: "https://www.reuters.com/technology/artificial-intelligence/",
    initial: "R",
    time: "5 小時前",
    region: "全球",
  },
  {
    id: 10,
    category: "research",
    tag: "研究前沿 · 科學",
    color: "#5b7dff",
    title: "AI 設計蛋白質從模擬走向實驗室",
    summary: "生成式生物平台正縮短尋找具潛力治療分子的時間。",
    source: "Science",
    url: "https://www.science.org/topic/artificial-intelligence",
    initial: "S",
    time: "6 小時前",
    region: "全球",
  },
];

const newsGrid = document.querySelector("#news-grid");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const savedCount = document.querySelector("#saved-count");
const loadMoreButton = document.querySelector("#load-more");
const toast = document.querySelector("#toast");
const githubGrid = document.querySelector("#github-grid");
const githubUpdated = document.querySelector("#github-updated");
const githubRefresh = document.querySelector("#github-refresh");
const feedHeading = document.querySelector("#feed-heading");
const refreshAllButton = document.querySelector("#refresh-all");
const refreshState = document.querySelector("#refresh-state");
const refreshTime = document.querySelector("#refresh-time");
const refreshButtonDetail = document.querySelector("#refresh-button-detail");
const sourceHealthCopy = document.querySelector("#source-health-copy");
const syncButton = document.querySelector("#sync-button");

let activeFilter = "all";
let searchTerm = "";
let visibleCount = 6;
let showSavedOnly = false;
const savedStories = new Set(JSON.parse(localStorage.getItem("signal-ai-saved") || "[]"));
const languageColors = {
  Python: "#5b7dff",
  TypeScript: "#4f83d1",
  JavaScript: "#f1dc4f",
  Rust: "#ff684d",
  Go: "#5cc9d6",
  HTML: "#e76f3c",
  Jupyter: "#f09436",
};
const topicTranslations = {
  agents: "AI 代理",
  agent: "AI 代理",
  "artificial-intelligence": "人工智慧",
  "generative-ai": "生成式 AI",
  llm: "大型語言模型",
  "deep-learning": "深度學習",
  "machine-learning": "機器學習",
  cybersecurity: "網路安全",
  security: "資訊安全",
  robotics: "機器人",
  research: "研究",
  education: "教育",
  "computer-vision": "電腦視覺",
  "natural-language-processing": "自然語言處理",
  chatbot: "聊天機器人",
  automation: "自動化",
  "ai-app-builder": "AI 應用開發",
  "open-source": "開源工具",
};

const fallbackRepos = [
  {
    full_name: "openhackai/openhack",
    name: "openhack",
    description: "適用於現代程式碼庫的開源 AI 代理安全掃描器。",
    stargazers_count: 64,
    forks_count: 6,
    language: "Python",
    topics: ["agents", "cybersecurity", "llm"],
    html_url: "https://github.com/openhackai/openhack",
  },
  {
    full_name: "lucidrains/d4rt",
    name: "d4rt",
    description: "用於高效率重建動態場景的開源實作。",
    stargazers_count: 69,
    forks_count: 0,
    language: "Python",
    topics: ["deep-learning", "4d", "research"],
    html_url: "https://github.com/lucidrains/d4rt",
  },
  {
    full_name: "microsoft/ai-agents-for-beginners",
    name: "ai-agents-for-beginners",
    description: "建立實用 AI 代理的教學課程與範例。",
    stargazers_count: 42000,
    forks_count: 13000,
    language: "Jupyter",
    topics: ["agents", "education", "generative-ai"],
    html_url: "https://github.com/microsoft/ai-agents-for-beginners",
  },
];

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character]);
}

function safeGitHubUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "github.com" ? url.href : "https://github.com";
  } catch {
    return "https://github.com";
  }
}

function safeSourceUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "#";
  } catch {
    return "#";
  }
}

function compactNumber(value) {
  return new Intl.NumberFormat("zh-Hant", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value || 0);
}

function translateTopic(topic) {
  return topicTranslations[String(topic).toLowerCase()] || "AI 開源專案";
}

function repoSummary(repo) {
  const topic = translateTopic(repo.topics?.[0]);
  const language = repo.language || "多種技術";
  return `以 ${language} 開發的${topic}專案，近期在 GitHub 開源社群快速獲得關注。`;
}

function renderGitHubRepos(repos, isFallback = false) {
  githubGrid.innerHTML = repos.slice(0, 3).map((repo, index) => {
    const language = repo.language || "多語言";
    const topic = translateTopic(repo.topics?.[0]);
    return `
      <a class="repo-card" href="${safeGitHubUrl(repo.html_url)}" target="_blank" rel="noopener noreferrer">
        <div class="repo-top">
          <span class="repo-rank">0${index + 1}</span>
          <span class="repo-trend">↗ 熱度上升</span>
        </div>
        <span class="repo-owner">${escapeHTML(repo.full_name)}</span>
        <h3>${escapeHTML(repo.name)}</h3>
        <p>${escapeHTML(repoSummary(repo))}</p>
        <div class="repo-stats">
          <span>★ ${compactNumber(repo.stargazers_count)}</span>
          <span>⑂ ${compactNumber(repo.forks_count)}</span>
          <span class="repo-language"><i style="--language-color:${languageColors[language] || "#c7ff45"}"></i>${escapeHTML(language)}</span>
        </div>
        <div class="repo-foot"><span>主題</span><strong>${escapeHTML(topic)}</strong></div>
      </a>
    `;
  }).join("");

  const time = new Intl.DateTimeFormat("zh-Hant", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
  githubUpdated.textContent = isFallback ? `精選快取 · ${time}` : `更新於 ${time}`;
}

async function loadGitHubHot() {
  githubRefresh.classList.add("loading");
  githubRefresh.disabled = true;
  githubUpdated.textContent = "正在掃描開源專案...";
  let usedFallback = false;

  const createdAfter = new Date();
  createdAfter.setDate(createdAfter.getDate() - 45);
  const date = createdAfter.toISOString().slice(0, 10);
  const query = encodeURIComponent(`topic:artificial-intelligence created:>${date} stars:>10`);
  const endpoint = `https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc&per_page=6`;

  try {
    const response = await fetch(endpoint, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.items) || data.items.length < 3) throw new Error("Not enough repository results");
    renderGitHubRepos(data.items);
  } catch {
    usedFallback = true;
    renderGitHubRepos(fallbackRepos, true);
  } finally {
    githubRefresh.classList.remove("loading");
    githubRefresh.disabled = false;
  }

  return { ok: !usedFallback, source: "GitHub" };
}

function formatUpdateTime(date = new Date()) {
  return new Intl.DateTimeFormat("zh-Hant", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

function formatNewsTime(value) {
  if (!value) return "剛剛更新";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "剛剛更新";
  return new Intl.DateTimeFormat("zh-Hant", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Hong_Kong",
  }).format(date);
}

function replaceHongKongStories(items) {
  const freshStories = items.map((item) => ({
    ...item,
    time: formatNewsTime(item.publishedAt),
  }));
  const otherStories = stories.filter((story) => story.category !== "hong-kong");
  stories.splice(0, stories.length, ...freshStories, ...otherStories);
}

async function loadHongKongNews() {
  try {
    const response = await fetch(`/api/hong-kong-news?limit=4&t=${Date.now()}`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`Hong Kong news API returned ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.items) || !data.items.length) {
      throw new Error("Hong Kong news API returned no items");
    }
    replaceHongKongStories(data.items);
    renderStories();
    return { ok: true, source: "香港電台 RSS", count: data.items.length };
  } catch {
    return { ok: false, source: "香港電台 RSS", count: 0 };
  }
}

async function checkNewsSources(onProgress) {
  const sources = [...new Map(stories.map((story) => [story.url, story.source])).entries()];
  let completed = 0;

  const results = await Promise.allSettled(sources.map(async ([url, source]) => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    try {
      await fetch(url, {
        method: "GET",
        mode: "no-cors",
        cache: "no-store",
        signal: controller.signal,
      });
      return { ok: true, source };
    } finally {
      clearTimeout(timeout);
      completed += 1;
      onProgress?.(completed, sources.length);
    }
  }));

  const online = results.filter((result) => result.status === "fulfilled").length;
  return { online, total: sources.length };
}

async function refreshAllSources() {
  if (refreshAllButton.disabled) return;

  refreshAllButton.disabled = true;
  refreshAllButton.classList.add("loading");
  syncButton.disabled = true;
  syncButton.classList.add("syncing");
  refreshState.textContent = "正在更新所有來源...";
  refreshButtonDetail.textContent = "準備同步資料";
  syncButton.querySelector("span").textContent = "同步中...";

  const githubTask = loadGitHubHot();
  const hongKongTask = loadHongKongNews();
  const newsTask = checkNewsSources((completed, total) => {
    refreshButtonDetail.textContent = `已檢查 ${completed} / ${total} 個新聞來源`;
  });

  const [githubResult, hongKongResult, newsResult] = await Promise.all([
    githubTask,
    hongKongTask,
    newsTask,
  ]);
  renderStories();

  const successfulSources = newsResult.online
    + (githubResult.ok ? 1 : 0)
    + (hongKongResult.ok ? 1 : 0);
  const totalSources = newsResult.total + 2;
  const updatedAt = formatUpdateTime();
  const fullyUpdated = successfulSources === totalSources;

  refreshState.textContent = fullyUpdated
    ? `全部 ${totalSources} 個來源更新完成`
    : `${successfulSources} / ${totalSources} 個來源更新完成`;
  refreshTime.textContent = `最後更新：${updatedAt}`;
  refreshButtonDetail.textContent = fullyUpdated
    ? `香港新聞已更新 ${hongKongResult.count} 則`
    : hongKongResult.ok
      ? `香港新聞已更新 ${hongKongResult.count} 則；其他來源部分使用快取`
      : "香港新聞暫用快取；其他來源已完成檢查";
  sourceHealthCopy.innerHTML = `<strong>${successfulSources} 個來源已回應</strong>，最後同步於 ${updatedAt}。`;

  refreshAllButton.disabled = false;
  refreshAllButton.classList.remove("loading");
  syncButton.disabled = false;
  syncButton.classList.remove("syncing");
  syncButton.querySelector("span").textContent = "同步資訊流";
  showToast(fullyUpdated ? "所有資料來源已更新" : "更新完成，部分來源使用快取");
}

function bookmarkIcon() {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 3.8h11v16.4L12 16.7l-5.5 3.5V3.8Z"/>
    </svg>
  `;
}

function renderStories() {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filtered = stories.filter((story) => {
    const categoryMatches = activeFilter === "all" || story.category === activeFilter;
    const searchMatches = !normalizedSearch || [
      story.title,
      story.summary,
      story.tag,
      story.source,
      story.region,
    ].join(" ").toLowerCase().includes(normalizedSearch);
    const savedMatches = !showSavedOnly || savedStories.has(story.id);
    return categoryMatches && searchMatches && savedMatches;
  });

  const visible = filtered.slice(0, visibleCount);
  newsGrid.innerHTML = visible.map((story) => `
    <article class="news-card" data-id="${story.id}">
      <div class="card-top">
        <span class="card-tag" style="--tag-color:${story.color}">${story.tag}</span>
        <button class="bookmark ${savedStories.has(story.id) ? "saved" : ""}" data-bookmark="${story.id}" aria-label="${savedStories.has(story.id) ? "取消收藏" : "收藏新聞"}">
          ${bookmarkIcon()}
        </button>
      </div>
      <h3>
        <a class="story-link" href="${safeSourceUrl(story.url)}" target="_blank" rel="noopener noreferrer">
          ${story.title}
        </a>
      </h3>
      <p>${story.summary}</p>
      <div class="card-bottom">
        <div class="card-source">
          <span class="mini-avatar">${story.initial}</span>
          <span><strong>${story.source}</strong><small>${story.time} · ${story.region}</small></span>
        </div>
        <a
          class="source-link"
          href="${safeSourceUrl(story.url)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="前往 ${story.source} 原始來源"
        >
          <span>原始來源</span><b>↗</b>
        </a>
      </div>
    </article>
  `).join("");

  emptyState.classList.toggle("visible", visible.length === 0);
  loadMoreButton.style.display = filtered.length > visibleCount ? "flex" : "none";
  savedCount.textContent = savedStories.size;

  document.querySelectorAll("[data-bookmark]").forEach((button) => {
    button.addEventListener("click", () => toggleBookmark(Number(button.dataset.bookmark)));
  });
}

function toggleBookmark(id) {
  if (savedStories.has(id)) {
    savedStories.delete(id);
    showToast("已取消收藏");
  } else {
    savedStories.add(id);
    showToast("已收藏情報");
  }
  localStorage.setItem("signal-ai-saved", JSON.stringify([...savedStories]));
  renderStories();
}

function setFilter(filter) {
  activeFilter = filter;
  showSavedOnly = false;
  visibleCount = 6;
  feedHeading.textContent = filter === "hong-kong" ? "香港熱門新聞" : "最新情報";
  document.querySelectorAll(".filter").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
  document.querySelectorAll("[data-section]").forEach((item) => {
    item.classList.toggle("active", item.dataset.section === filter);
  });
  renderStories();
  document.querySelector(".feed-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("visible"), 1800);
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

document.querySelectorAll("[data-section]").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    setFilter(item.dataset.section);
  });
});

document.querySelectorAll(".view-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".view-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    newsGrid.classList.toggle("list-view", button.dataset.view === "list");
  });
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value;
  showSavedOnly = false;
  visibleCount = stories.length;
  renderStories();
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    searchTerm = "";
    searchInput.blur();
    renderStories();
  }
});

document.querySelector("#saved-nav").addEventListener("click", (event) => {
  event.preventDefault();
  showSavedOnly = true;
  activeFilter = "all";
  searchTerm = "";
  searchInput.value = "";
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
  event.currentTarget.classList.add("active");
  document.querySelectorAll(".filter").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === "all");
  });
  renderStories();
  document.querySelector(".feed-section").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#mobile-saved").addEventListener("click", () => {
  showSavedOnly = true;
  activeFilter = "all";
  renderStories();
  document.querySelector(".feed-section").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#mobile-search").addEventListener("click", () => {
  const query = window.prompt("搜尋你的 AI 情報流：");
  if (query === null) return;
  searchTerm = query;
  visibleCount = stories.length;
  showSavedOnly = false;
  renderStories();
  document.querySelector(".feed-section").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#github-nav").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector("#github-hot").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#mobile-github").addEventListener("click", () => {
  document.querySelector("#github-hot").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll("[data-topic]").forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.topic;
    searchTerm = button.dataset.topic;
    visibleCount = stories.length;
    showSavedOnly = false;
    renderStories();
    document.querySelector(".feed-section").scrollIntoView({ behavior: "smooth" });
  });
});

loadMoreButton.addEventListener("click", () => {
  visibleCount += 4;
  renderStories();
  showToast("已載入更多情報");
});

syncButton.addEventListener("click", refreshAllSources);

githubRefresh.addEventListener("click", () => {
  loadGitHubHot();
  showToast("正在更新 GitHub 熱門專案");
});

refreshAllButton.addEventListener("click", refreshAllSources);

renderStories();
loadGitHubHot();
loadHongKongNews();
