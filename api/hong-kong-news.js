const { XMLParser } = require("fast-xml-parser");

const RTHK_LOCAL_FEED = "https://rthk.hk/rthk/news/rss/c_expressnews_clocal.xml";

function stripMarkup(value = "") {
  return String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/編輯：[^。]+$/u, "")
    .trim();
}

function truncate(value, length = 105) {
  return value.length > length ? `${value.slice(0, length).trim()}…` : value;
}

function classify(title) {
  if (/天文台|大雨|雷雨|颱風|熱帶氣旋|天氣/u.test(title)) {
    return { label: "天氣", color: "#5b7dff" };
  }
  if (/衞生|醫院|流感|疫苗|藥|醫療|健康/u.test(title)) {
    return { label: "公共衞生", color: "#c7ff45" };
  }
  if (/恒指|港股|經濟|金融|投資|旅遊|運輸|粵車|網約車/u.test(title)) {
    return { label: "經貿民生", color: "#ff684d" };
  }
  if (/政府|立法會|法例|局長|國安/u.test(title)) {
    return { label: "公共政策", color: "#ff684d" };
  }
  return { label: "本地焦點", color: "#c7ff45" };
}

function toArray(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

module.exports = async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed" });
  }

  try {
    const feedResponse = await fetch(RTHK_LOCAL_FEED, {
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml",
        "User-Agent": "Signal-AI-News-Observatory/1.0",
      },
    });

    if (!feedResponse.ok) {
      throw new Error(`RTHK feed returned ${feedResponse.status}`);
    }

    const xml = await feedResponse.text();
    const parser = new XMLParser({
      ignoreAttributes: false,
      trimValues: true,
    });
    const feed = parser.parse(xml);
    const requestedLimit = Number.parseInt(request.query?.limit, 10);
    const limit = Number.isFinite(requestedLimit)
      ? Math.min(Math.max(requestedLimit, 1), 10)
      : 4;

    const items = toArray(feed?.rss?.channel?.item)
      .slice(0, limit)
      .map((item) => {
        const title = stripMarkup(item.title);
        const url = String(item.link || item.guid || "");
        const articleId = Number(url.match(/\/(\d+)-\d+\.htm/)?.[1]) || Date.now();
        const classification = classify(title);

        return {
          id: articleId,
          category: "hong-kong",
          tag: `香港熱門 · ${classification.label}`,
          color: classification.color,
          title,
          summary: truncate(stripMarkup(item.description)),
          source: "香港電台",
          url,
          initial: "RTHK",
          publishedAt: item.pubDate || null,
          region: "香港",
        };
      })
      .filter((item) => item.title && item.url.startsWith("https://news.rthk.hk/"));

    if (!items.length) {
      throw new Error("RTHK feed contained no usable items");
    }

    response.setHeader("Cache-Control", "s-maxage=120, stale-while-revalidate=600");
    return response.status(200).json({
      source: "香港電台",
      feed: RTHK_LOCAL_FEED,
      updatedAt: new Date().toISOString(),
      items,
    });
  } catch (error) {
    return response.status(502).json({
      error: "暫時無法更新香港新聞",
      detail: error.message,
    });
  }
};
