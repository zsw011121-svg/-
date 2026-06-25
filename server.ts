import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

// Interfaces
interface NewsItem {
  id: string;
  shopName: string;
  category: "拼单" | "上新" | "趣闻";
  content: string;
  iconType: "heart" | "envelope" | "star";
  timestamp: string;
}

interface WishItem {
  id: string;
  text: string;
  tags: string[];
  color: string; // pixel art palette colors: retro red, bright yellow, sky blue, mint green
  x: number; // custom grid position or absolute % position on wall
  y: number;
  timestamp: string;
}

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database (persists during container runtime session)
let newsDatabase: NewsItem[] = [
  {
    id: "n1",
    shopName: "不止COFFEE",
    category: "趣闻",
    content: "大橘猫‘不止’今天又在门口抱杯打盹，甚至学会了向路过的同学‘碰瓷’讨猫条！",
    iconType: "heart",
    timestamp: "10:30"
  },
  {
    id: "n2",
    shopName: "常乐图文",
    category: "拼单",
    content: "毕业设计终极冲刺！亚克力2mm高清双面喷绘拼板还差1个名额，今晚截单拼手速！",
    iconType: "envelope",
    timestamp: "09:45"
  },
  {
    id: "n3",
    shopName: "小美苑美术画材店",
    category: "上新",
    content: "日本原装 Holbein 霍尔拜因限量版 24 色重彩固体水彩、特种吸水速干画纸补货到店！",
    iconType: "star",
    timestamp: "08:15"
  },
  {
    id: "n4",
    shopName: "陈老伍画框",
    category: "趣闻",
    content: "陈老伍师傅今天在画框厂房里抓到了一只新孵化的小雏鸡，定制画框的同学可以免费领走哦！",
    iconType: "heart",
    timestamp: "昨日"
  },
  {
    id: "n5",
    shopName: "初描画材",
    category: "上新",
    content: "重磅引入专业级耐晒丙烯颜料、流沙媒介，特种美术肌理漆小盒试用装，画室急需备货！",
    iconType: "star",
    timestamp: "昨日"
  }
];

let wishesDatabase: WishItem[] = [
  {
    id: "w1",
    text: "求常乐图文老板今晚别睡！我的毕业展主KV大海报下午1点前一定要救回来！😭",
    tags: ["#特种纸", "#亚克力异形切割"],
    color: "#D93B2B", // Retro Red
    x: 15,
    y: 20,
    timestamp: "10:05"
  },
  {
    id: "w2",
    text: "想要一点莫兰迪色系的磨砂半透明亚克力板，求南门哪家店可以做激光异形切割？",
    tags: ["#亚克力异形切割"],
    color: "#56CCF2", // Sky Blue
    x: 45,
    y: 12,
    timestamp: "09:12"
  },
  {
    id: "w3",
    text: "画框师傅陈老伍真的很神！1.5米油画巨幅手工做拉网，边缘一丝不苟，还送了我自家养的土鸡蛋！太暖了！",
    tags: ["#特种纸", "#金属漆喷涂"],
    color: "#F2C94C", // Bright Yellow
    x: 75,
    y: 25,
    timestamp: "08:40"
  },
  {
    id: "w4",
    text: "子叶工作室的吹制猫咪玻璃挂件求代购！听说明天有新的极光幻彩金属漆喷涂效果？",
    tags: ["#金属漆喷涂"],
    color: "#27AE60", // Mint Green
    x: 30,
    y: 55,
    timestamp: "07:30"
  }
];

// ==========================================
// API ENDPOINTS
// ==========================================

// Get latest news for the marquee
app.get("/api/news", (req, res) => {
  res.json(newsDatabase);
});

/**
 * WEBHOOK ENDPOINT: Receives live news updates from external hardware (ESP32, buttons)
 * Or local dashboard simulators.
 * 
 * ESP32 Connection Example:
 * -----------------------------------------
 * HTTPClient http;
 * http.begin("https://<YOUR_APP_URL>/api/webhook");
 * http.addHeader("Content-Type", "application/json");
 * int httpResponseCode = http.POST("{\"shopName\":\"不止COFFEE\",\"category\":\"拼单\",\"content\":\"ESP32硬件按钮触发：特惠拿铁拼单还差1人！\",\"iconType\":\"envelope\"}");
 * -----------------------------------------
 */
app.post("/api/webhook", (req, res) => {
  const { shopName, category, content, iconType } = req.body;

  if (!shopName || !category || !content) {
    return res.status(400).json({
      error: "Missing fields! Required: shopName, category, content."
    });
  }

  const newNews: NewsItem = {
    id: "n_" + Date.now(),
    shopName,
    category: ["拼单", "上新", "趣闻"].includes(category) ? category : "趣闻",
    content,
    iconType: ["heart", "envelope", "star"].includes(iconType) ? iconType : "heart",
    timestamp: new Date().toLocaleTimeString("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    })
  };

  newsDatabase.unshift(newNews);
  
  // Cap at 30 items to keep memory fresh
  if (newsDatabase.length > 30) {
    newsDatabase = newsDatabase.slice(0, 30);
  }

  console.log(`[Webhook Received] Added new news card from ${shopName}`);
  res.json({ success: true, message: "Webhook processed successfully!", data: newNews });
});

// Get wishes wall list
app.get("/api/wishes", (req, res) => {
  res.json(wishesDatabase);
});

// Post a new wish sticky card
app.post("/api/wishes", (req, res) => {
  const { text, tags, color } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  const colors = ["#D93B2B", "#F2C94C", "#56CCF2", "#27AE60"];
  const chosenColor = colors.includes(color) ? color : colors[Math.floor(Math.random() * colors.length)];

  const newWish: WishItem = {
    id: "w_" + Date.now(),
    text,
    tags: Array.isArray(tags) ? tags : [],
    color: chosenColor,
    // Generate scattered positions on the board
    x: Math.floor(Math.random() * 65) + 5, // Keep within left 5% to 70% bounds
    y: Math.floor(Math.random() * 55) + 15, // Keep within top 15% to 70% bounds
    timestamp: new Date().toLocaleTimeString("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    })
  };

  wishesDatabase.push(newWish);
  res.json({ success: true, data: newWish });
});

// Clear wishes wall for clean state
app.post("/api/wishes/clear", (req, res) => {
  wishesDatabase = [];
  res.json({ success: true, message: "Wishes cleared" });
});

// ==========================================
// VITE AND STATIC ASSETS SERVING MIDDLEWARE
// ==========================================

async function start() {
  if (process.env.NODE_ENV !== "production") {
    // Mount Vite dev server middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Nanmen Portal] Full-Stack server running on http://0.0.0.0:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});
