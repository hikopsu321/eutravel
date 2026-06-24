import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely on server side
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API 1: 查询最省钱出发地与路线组合
app.post("/api/cheapest-routes", async (req, res) => {
  try {
    const { origin, destination, month, travelStyle, flexDays } = req.body;
    const ai = getAiClient();

    const prompt = `你是一位精通欧洲廉价航空（Ryanair, EasyJet, Wizz Air, Vueling）和欧洲铁路（Eurail, Eurostar, Flixtrain, Trenitalia, DB）的旅行省钱大师。
请针对用户的出游需求，查询并规划【从哪里出发到哪里最便宜、最优的出行方案】。

用户输入：
- 出发地/区域：${origin || "中国大陆或任意中转枢纽"}
- 目的地/区域：${destination || "全欧洲任意高性价比国家"}
- 出行月份/窗口：${month || "最近最便宜的时间"}
- 旅行风格：${travelStyle || "追求极致性价比/穷游"}
- 时间弹性：${flexDays || "灵活"}

请利用你的搜索和旅行数据库知识，给出详尽、具备实操性的省钱攻略。返回内容必须是纯粹的 JSON 格式（不要包含 markdown 代码块包裹，只返回合格的 JSON 字符串），符合以下结构：
{
  "summary": "一句简短震撼的省钱核心总结，例如：推荐从香港直飞米兰，再搭乘 €14 瑞安航空转机至布拉格",
  "recommendedTiming": "最佳预订窗口与淡旺季建议",
  "routes": [
    {
      "id": "route_1",
      "tag": "极致低价路线 (Cheapest hack)",
      "origin": "实际出发城市/机场",
      "transferHub": "推荐中转枢纽（如米兰马尔彭萨、雅典、伦敦斯坦斯特德等，无则填无）",
      "destination": "最终目的地",
      "estCostEUR": "约 €180 - €320 (单程或往返估值)",
      "estCostCNY": "约 ¥1400 - ¥2500",
      "transportType": "廉航中转 / 跨国高铁 / 廉航+夜巴",
      "providers": ["Ryanair (瑞安航空)", "Wizz Air (维兹航空)"],
      "duration": "约15小时（含转机）",
      "bookingHacks": "具体省钱实操技巧：例如千万别选座位、随身包必须压进40x20x25cm规格、提前在线值机免除机场打印费。",
      "prosCons": "优点：极其省钱；缺点：红眼航班，需注意行李规格"
    },
    {
      "id": "route_2",
      "tag": "舒适直达/少折腾高性价比",
      "origin": "出发地",
      "transferHub": "中转地",
      "destination": "目的地",
      "estCostEUR": "约 €350 - €500",
      "estCostCNY": "约 ¥2700 - ¥3900",
      "transportType": "主流航司早鸟 / 欧洲通票高铁",
      "providers": ["阿联酋航空 / 土耳其航空转机", "Eurail 欧铁通票"],
      "duration": "约12小时",
      "bookingHacks": "利用土耳其航空免费停留转机游，或提前45天抢购 DB 超级早鸟票(Super Sparpreis)。",
      "prosCons": "性价比极高，体验舒适"
    },
    {
      "id": "route_3",
      "tag": "小众神仙秘境路线 (Hidden budget route)",
      "origin": "出发地",
      "transferHub": "中转地",
      "destination": "目的地",
      "estCostEUR": "约 €80 - €150 (欧洲境内)",
      "estCostCNY": "约 ¥600 - ¥1150",
      "transportType": "Flixbus / 区域廉航",
      "providers": ["Flixbus", "EasyJet"],
      "duration": "约6小时",
      "bookingHacks": "避开传统西欧热门，转战中东欧（如克拉科夫、布达佩斯、索菲亚），物价仅为巴黎的三分之一。",
      "prosCons": "异域风情浓厚，花小钱装大杯"
    }
  ],
  "actionSteps": [
    "第一步：先去 Skyscanner / Google Flights 搜索到欧洲任意中转点（如米兰、雅典、伦敦）的基准大交通",
    "第二步：注册 Ryanair 和 Wizz Air 官网账号，对比所在周二晚上的放票低价",
    "第三步：核对申根签证多次入境要求，切勿在未持英国签证的情况下购买需要过境签的廉航航线",
    "第四步：购买符合 40x20x25cm 的廉航专用双肩包，省下逾百欧的托运费"
  ]
}

请确保 JSON 完全合法可解析。`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    res.json({ success: true, data });
  } catch (err: any) {
    console.error("Cheapest route error:", err);
    res.status(500).json({ success: false, error: err.message || "未能生成省钱路线，请稍后重试" });
  }
});

// API 2: 生成深度定制攻略 (AI Itinerary Planner)
app.post("/api/plan-itinerary", async (req, res) => {
  try {
    const { destination, days, budget, interests, travelers } = req.body;
    const ai = getAiClient();

    const prompt = `你是一位资深欧洲旅行指南主编。请根据用户需求生成一份保姆级、具有高度人文与省钱智慧的【欧洲旅行攻略】。

用户需求：
- 目的地国家/城市：${destination || "意大利+瑞士+法国经典串联"}
- 天数：${days || "10"} 天
- 预算标准：${budget || "中等偏省钱 (人均€60-€100/天)"}
- 偏好与兴趣：${interests?.join("、") || "人文历史、地道美食、绝美自然风光"}
- 出行组合：${travelers || "独行背包客/情侣同行"}

请返回纯 JSON 格式数据（不要包含 markdown 代码块包裹，纯字符串）：
{
  "title": "${destination} ${days}天深度省钱完美行程",
  "vibeSummary": "一句话行程亮点与体验精髓",
  "estTotalEUR": "人均预估花费约 €850（不含洲际机票）",
  "dailySchedule": [
    {
      "day": 1,
      "cityName": "城市名称",
      "theme": "抵达与漫步古城初体验",
      "morning": "具体景点与实操建议（如：早起去中央市场喝1欧浓缩咖啡，避开人流游览大教堂）",
      "afternoon": "小众宝藏景点或免费博物馆时段推荐",
      "evening": "地道平价晚餐推荐（如：当地学生最爱的€8披萨小馆）",
      "transportTip": "当日交通省钱秘籍（如：直接刷非接触信用卡买单次票，千万别买不划算的24小时卡）",
      "dailyBudgetEUR": "约 €65"
    }
  ],
  "foodRecommendations": [
    { "name": "平价美食1", "estPrice": "€6 - €10", "tip": "认准店门口没有英文大菜单的本地小馆" },
    { "name": "必喝饮品/小吃", "estPrice": "€2 - €4", "tip": "站着喝比坐着喝省50%服务费" }
  ],
  "scamWarnings": [
    { "type": "常见骗局/套路", "description": "详细防范手法，例如吉普赛人手绳党、火车站假冒帮买票人员、假签名捐款党" },
    { "type": "财物安全", "description": "在地铁和斜挎包挂钩的使用建议" }
  ],
  "packingEssentials": [
    "欧标两圆孔转换插头",
    "符合廉航免费规格的轻便双肩包",
    "实体带芯片全币种信用卡+少量小额欧元现金"
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    res.json({ success: true, data });
  } catch (err: any) {
    console.error("Plan itinerary error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// API 3: 【我应该怎么做】专属省钱实操问答与避坑指南生成
app.post("/api/ask-how-to", async (req, res) => {
  try {
    const { question } = req.body;
    const ai = getAiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `你是一位极具同理心、经验丰富的欧洲穷游与自由行达人。请回答新手游客的灵魂提问：
问题：“${question}”

请直接给出清晰、分步（Step 1, Step 2, Step 3）、带有行家秘籍（Insider Hack）的专业解答。语气亲切幽默，多干货，少废话。返回结构化 JSON：
{
  "question": "${question}",
  "coreAnswer": "核心实操指导原则",
  "steps": [
    {
      "title": "步骤 1：具体操作名称",
      "detail": "详细做法与省钱/避坑细节",
      "caution": "需要警惕的雷区"
    }
  ],
  "proTip": "资深行家才知道的隐藏秘籍"
}`,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const text = response.text || "{}";
    res.json({ success: true, data: JSON.parse(text) });
  } catch (err: any) {
    console.error("Ask how to error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Setup Vite development server or static file serving
if (process.env.NODE_ENV !== "production") {
  import("vite").then(async ({ createServer }) => {
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  });
} else {
  const distPath = path.join(__dirname, "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`EuroVoyage server running on http://0.0.0.0:${PORT}`);
});
