import React, { useState, useEffect, useRef } from "react";
import { 
  Heart, 
  Mail, 
  Star, 
  MapPin, 
  PenTool, 
  Plus, 
  X, 
  Sparkles, 
  RefreshCw, 
  Sliders, 
  Terminal, 
  Users, 
  Printer, 
  Coffee, 
  Trash2,
  FileText,
  Volume2,
  Bookmark,
  Activity,
  Award
} from "lucide-react";
import { Shop, NewsItem, WishItem } from "./types";

// Setup Shop Data according to the visual screenshots and text
const SHIPS_DATA: Shop[] = [
  {
    id: "a",
    name: "小美苑美术画材店",
    slogan: "刮开看看，这家店不只是“卖画材”",
    quote: "南门画材江湖里，最不缺的是新店，最难得的是老朋友",
    bossProfile: "热情爽朗的老板娘。在川美南门坚守了十几年，不仅对各种偏门高档美术耗材了如指掌，更是画画人的心灵客栈。遇到学生钱不够时，她总是笑着说“下次再补上”。",
    mainFeature: "日本原装 Holbein 霍尔拜因重彩、进口吸水速干水彩纸、全规格手工毛笔。",
    philosophy: "陪伴一代代川美学子从集训考学，一路走到毕业作品展出。这里卖的是纸笔，留下的是温情。",
    studentReviews: [
      "老板娘人巨好！大一买错油画笔，二话没说给我换了更好的狼毫，还送了调色卡！",
      "期末画图到凌晨，老板娘专门等到2点帮我配齐了全套马克笔，真的感动到哭！",
      "只要和老板娘聊得来，可以拿到外面断货的绝版限定水彩，一般人我不告诉他！",
      "在这里买画材不仅仅是消费，更像是回到了温馨的老朋友家。"
    ],
    color: "#D93B2B", // Retro Red
    accentColor: "#F2C94C",
    pixelArtType: "easel",
    scratchText: "✨ 隐藏秘籍：其实老板娘私底下是一位塔罗牌大师！买画材满88元即可免费现场占卜一次期末考/设计稿通过率，据说极准！"
  },
  {
    id: "b",
    name: "常乐图文",
    slogan: "别把“能打印”当成“会输出”",
    quote: "毕业展前的最后一站，学生熬夜做设计，老板熬夜救设计",
    bossProfile: "资深印前排版圣手“常乐叔”。双眼堪称比色仪，一眼就能看出你的RGB图稿在CMYK打印后偏色有多严重。在他手里拯救回来的画册与展板方案堆成小山。",
    mainFeature: "超大尺寸高清平面微喷、多工艺拼板（亚克力/特种纸打样）、色彩微调校对。",
    philosophy: "从黄桷坪老校区到虎溪，常乐图文始终默默守护着川美学子的毕设终极交付关卡。",
    studentReviews: [
      "救命恩人！我排版色域搞错、图层全乱，老板大叔硬是在电脑前帮我肉眼微调了一小时，感动！",
      "毕设改到第42版，常乐叔一边嫌弃吐槽我，一边还是默默帮我打印校色出了最后一版！",
      "别家打印店只管按打印键，常乐叔是真的懂艺术色彩！毕设海报打印出来的质感直逼画廊级！",
      "每年毕业季全川美艺术生排队最长的地方，不夸张地说，老板熬夜救了半个川美艺术展！"
    ],
    color: "#F2C94C", // Bright Yellow
    accentColor: "#1E1E1E",
    pixelArtType: "smiley",
    scratchText: "✨ 隐藏秘籍：大叔的备用服务器里保存着近10年川美毕设的完美排版尺寸模板与避坑指南，多带瓶红牛或者咖啡给他，就能免费拷走一份！"
  },
  {
    id: "c",
    name: "陈老伍画框",
    slogan: "有时候，最后一框决定作品像不像完成",
    quote: "十年一日磨练中，一框一板见真功，一个养鸡的画框师傅",
    bossProfile: "精准稳固的手工制框大隐隐于市。老伍师傅性情沉稳，制作画框分毫不差。最神奇的是，他的制框作坊后面居然养了一群走地鸡，店里随时回荡着“咯咯哒”的声音。",
    mainFeature: "专业巨幅油画手工拉网绷布、实木异形画框定制、手工打磨边缘。",
    philosophy: "让每一件呕心沥血的川美画作，都能拥有一副最扎实、最妥帖的完美骨架归宿。",
    studentReviews: [
      "老伍师傅制框真的绝了！1.5米油画拉得极紧实，十米开外不变形，纯实木质感满分！",
      "师傅人狠话不多，手艺极其考究。听他说十年前在黄桷坪给许多如今的大艺术家绷过画布！",
      "去定制画框，师傅看我画得好，竟然硬塞了我一盒他作坊后面母鸡刚生下的无公害土鸡蛋，太硬核了！",
      "细节决定成败。他打磨的边角像丝绸一样光滑，真正令人肃然起敬的手艺人！"
    ],
    color: "#56CCF2", // Sky Blue
    accentColor: "#D93B2B",
    pixelArtType: "chicken",
    scratchText: "✨ 隐藏秘籍：除了制框，老伍师傅家里还承包了一片果园！不仅能定制画框，还能顺带购买纯天然走地土鸡蛋、时令红柿，价格极其便宜！"
  },
  {
    id: "d",
    name: "初描画材",
    slogan: "别被门头骗了，有些店低调，但很实用",
    quote: "线下低调，线上爆。艺考生的补给站。店里卖的是颜料，颜料装的是梦想",
    bossProfile: "平时不苟言笑却有求必应的老大爷与朝气蓬勃的青年店员。能在三秒内从成千上万个小抽屉里精准翻出你报出的那个最冷门、最刁钻的颜料色号。",
    mainFeature: "全线高性价比艺考画材、批发级画架画板配送、特种丙烯/流沙肌理媒介库。",
    philosophy: "开门不仅是为了卖多少货，更是为了给川美周边的线上商家和画室学生当最坚实的底座。",
    studentReviews: [
      "门头破破烂烂，结果进去惊呆了！什么温莎牛顿、美捷乐、马利高档色全齐，还巨便宜！",
      "艺考生闭眼冲！大宗扫货最划算的一家，颜料质量稳，老板给集训班打折毫不含糊！",
      "每次网购大件画架不方便，直接微信呼叫老板，二话不说用小三轮半小时内就送货到宿舍楼下！",
      "真正的隐藏大佬店，线上销量惊人，线下低调无比，全是熟客回头客。"
    ],
    color: "#27AE60", // Mint Green
    accentColor: "#F2C94C",
    pixelArtType: "paint_tube",
    scratchText: "✨ 隐藏秘籍：他们家其实有一个全网销量前三的超级淘宝金牌画材网店！加店员微信好友能领一张线下专用的5元无门槛颜料券！"
  },
  {
    id: "e",
    name: "子叶手工艺术工作室",
    slogan: "这格刮开后，不一定是买东西也可能是待一会儿",
    quote: "用艺术治愈生活，把日子过成诗。像工作室，也像展览馆，做玻璃的人，比首饰更闪亮",
    bossProfile: "温柔文艺的青年手工玻璃艺术家“子叶”。极其有耐心，会用细碎的彩色玻璃和烧造炉，把奇思妙想凝固在晶莹剔透的水晶体里，整个人和他的作品一样闪烁着微光。",
    mainFeature: "手工吹制艺术玻璃工艺体验、炫彩金属烧瓷、特种艺术首饰定制及手工课。",
    philosophy: "用指尖和1000度的烈火赋予平凡材料温度，照亮都市人喧嚣疲惫的日常缝隙。",
    studentReviews: [
      "简直是南门仙境！满屋子都是折射着阳光的梦幻手工玻璃，在这里放空一下午极其治愈！",
      "老板手冲咖啡技术堪比专业咖啡师！手制玻璃风铃风吹过的一瞬间，烦恼全部烟消云散。",
      "亲手体验了一次玻璃烧制，做了一个极光蓝的猫耳挂坠，戴出去被朋友问了一百遍链接！",
      "这里像一个小型的现代手工艺博物馆，每次和老板聊天都能迸发出全新的人工材料创作灵感！"
    ],
    color: "#D93B2B", // Retro Red
    accentColor: "#56CCF2",
    pixelArtType: "glass",
    scratchText: "✨ 隐藏秘籍：每周五晚上，子叶会发起免费的‘围炉夜话与星光谈心会’，凡是带一份自己画的小草稿或手作糕点，就能免费换一颗他亲手烧制的独一无二渐变彩色琉璃珠！"
  },
  {
    id: "f",
    name: "完美彩印",
    slogan: "有些问题，不是你不会设计，而是没人帮你把最后一步说清楚",
    quote: "价格不是最低，满意度经常最高，一家把认真写进名字里的打印店",
    bossProfile: "极度注重工艺细节与美学质感的彩色微喷姐姐。懂设计、明工艺，她会细细询问你作品要挂在什么光线下，从而为你挑选克数、纹理最合拍的日本/德国特种艺术纸。",
    mainFeature: "德国哈内姆勒艺术特种纸微喷、高精异形激光模切、手工精装装订礼盒、专色烫印。",
    philosophy: "好作品必须配好纸。打印不是冰冷的机器复制，而是一场赋予设计灵魂的手工仪式。",
    studentReviews: [
      "强推特种纸微喷！虽然比街上普通打印贵几块钱，但质感和饱和度简直天差地别，完美复刻原图！",
      "老板姐姐太懂设计了！我的专色烫金边缘太细，她特意帮我重构了矢量线，最后印出来毫无毛刺！",
      "超级细节控，用手工裁切展板，拿游标卡尺校对边缘！连1毫米的白边都不允许出现，吹爆！",
      "川美视觉传达系毕设展的终极品质背书店。想拿优秀毕业设计的学长学姐都在这里印！"
    ],
    color: "#56CCF2", // Sky Blue
    accentColor: "#27AE60",
    pixelArtType: "computer",
    scratchText: "✨ 隐藏秘籍：完美彩印支持‘毕业展极速深夜急诊’，在交稿前48小时，店内通宵营业，并且给熬夜做图的学生免费无限量提供现磨热黑咖啡和魔爪红牛，陪大家热血血战到拂晓！"
  },
  {
    id: "g",
    name: "不止COFFEE",
    slogan: "南门不只解决问题，也可以给你一个停下来的理由",
    quote: "把艺术、咖啡和有趣的人装进同一个空间。比咖啡更提神的，是这里的咖啡和故事",
    bossProfile: "自由率性的黑胶爵士乐咖啡师“大森”。同时也是南门大红人——15斤斑纹大橘猫‘不止’的御用铲屎官。他最擅长煮极佳的海盐特调，也最擅长在柜台后倾听学生们对艺术与导师的吐槽。",
    mainFeature: "招牌海盐奶盖特调、大橘猫‘不止’全天候摸猫服务、周末小酒馆民谣弹唱、手工甜点。",
    philosophy: "艺术是一场漫长孤寂的修行，南门不能只有纸笔工具，还必须有一个供灵魂靠岸歇息的温暖避风港。",
    studentReviews: [
      "大橘猫‘不止’是这儿的灵魂！太肥太暖太好摸了！只要给它喂个猫条，它就愿意趴在你的设计稿上睡觉！",
      "画稿被导师骂得狗血淋头，来店里大哭一场。老板大森默默送了我一块提拉米苏，还放了我最爱的黑胶爵士，满血复活！",
      "这里的海盐拿铁是川美附近最好喝的！晚上店里会调暗灯光，变成不插电音乐分享会，氛围感直接拉满！",
      "教授和学生混坐在一起，一边喝咖啡一边热烈神侃最新的威尼斯双年展，这就是真正的艺术日常！"
    ],
    color: "#27AE60", // Mint Green
    accentColor: "#D93B2B",
    pixelArtType: "cat",
    scratchText: "✨ 隐藏秘籍：南门传说——只要你的毕业设计大纲曾被大橘猫‘不止’用爪子深情踩过，那就必定会包揽毕设金奖（其实只是猫喜欢坐在发热的Macbook键盘上）！"
  }
];

const PRESET_TAGS = ["#特种纸", "#亚克力异形切割", "#金属漆喷涂", "#手工拉网绷布", "#手工烫金", "#艺术微喷", "#异形激光模切", "#玻璃工艺", "#走地土鸡蛋"];

export default function App() {
  const [activeTab, setActiveTab] = useState<"map" | "wishes" | "webhook">("map");
  const [shops, setShops] = useState<Shop[]>(SHIPS_DATA);
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  
  // API State
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [wishesList, setWishesList] = useState<WishItem[]>([]);
  
  // Create Wish State
  const [newWishText, setNewWishText] = useState("");
  const [selectedWishTags, setSelectedWishTags] = useState<string[]>([]);
  const [selectedWishColor, setSelectedWishColor] = useState("#D93B2B");
  const [isWishDropping, setIsWishDropping] = useState(false);
  const [lastCreatedWishId, setLastCreatedWishId] = useState<string | null>(null);

  // Webhook Simulator State
  const [simShopName, setSimShopName] = useState("不止COFFEE");
  const [simCategory, setSimCategory] = useState<"拼单" | "上新" | "趣闻">("拼单");
  const [simContent, setSimContent] = useState("");
  const [simIconType, setSimIconType] = useState<"heart" | "envelope" | "star">("heart");
  const [isSendingWebhook, setIsSendingWebhook] = useState(false);
  const [webhookLog, setWebhookLog] = useState<string[]>([]);

  // CRT Boot animation triggering for details modal
  const [modalBooting, setModalBooting] = useState(false);

  // Scratch card state
  const [scratchPercentage, setScratchPercentage] = useState(0);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  // Fetch initial news and wishes
  const fetchNews = async () => {
    try {
      const res = await fetch("/api/news");
      if (res.ok) {
        const data = await res.json();
        setNewsList(data);
      }
    } catch (err) {
      console.error("Error fetching news:", err);
    }
  };

  const fetchWishes = async () => {
    try {
      const res = await fetch("/api/wishes");
      if (res.ok) {
        const data = await res.json();
        setWishesList(data);
      }
    } catch (err) {
      console.error("Error fetching wishes:", err);
    }
  };

  useEffect(() => {
    fetchNews();
    fetchWishes();

    // Poll for news and wishes every 5 seconds to support webhook and multi-tab sync
    const interval = setInterval(() => {
      fetchNews();
      fetchWishes();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // When selectedShop changes, reset scratch card state
  useEffect(() => {
    if (selectedShop) {
      setScratchPercentage(0);
      setScratchRevealed(false);
      setModalBooting(true);
      const timer = setTimeout(() => {
        setModalBooting(false);
        // Delay canvas initialization to let the modal mount
        setTimeout(() => {
          initScratchCanvas();
        }, 100);
      }, 400); // boot flicker time
      return () => clearTimeout(timer);
    }
  }, [selectedShop]);

  // Canvas-based scratch card initialization
  const initScratchCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.offsetWidth || 340;
    const height = canvas.offsetHeight || 120;
    canvas.width = width;
    canvas.height = height;

    // Draw scratch background (Retro silver-gray coating with pixel stripes)
    ctx.fillStyle = "#A3A3A3";
    ctx.fillRect(0, 0, width, height);

    // Add retro pixelated patterns
    ctx.fillStyle = "#8F8F8F";
    for (let x = 0; x < width; x += 16) {
      for (let y = 0; y < height; y += 16) {
        if ((x + y) % 32 === 0) {
          ctx.fillRect(x, y, 8, 8);
        }
      }
    }

    // Add a retro text hint
    ctx.font = 'bold 16px "Microsoft YaHei", sans-serif';
    ctx.fillStyle = "#1E1E1E";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✨ 鼠标/手指在此刮一刮 ✨", width / 2, height / 2 - 10);
    ctx.font = '12px "Microsoft YaHei", sans-serif';
    ctx.fillText("揭晓本店隐藏的神秘情报 & 避坑秘籍", width / 2, height / 2 + 15);

    // Reset variables
    isDrawingRef.current = false;
  };

  const getMousePos = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    // Check if touch event
    if ("touches" in e) {
      if (e.touches.length === 0) return { x: 0, y: 0 };
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }
  };

  const scratch = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    // Recalculate scratched area periodically
    checkScratchedPercentage();
  };

  const checkScratchedPercentage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    try {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imgData.data;
      let cleared = 0;
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) cleared++;
      }
      const percentage = Math.round((cleared / (pixels.length / 4)) * 100);
      setScratchPercentage(percentage);

      // Reveal completely if 40% scratched
      if (percentage > 40 && !scratchRevealed) {
        setScratchRevealed(true);
        // Clear entire canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    } catch (e) {
      // Ignore cross-origin error if any
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    const pos = getMousePos(e);
    scratch(pos.x, pos.y);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const pos = getMousePos(e);
    scratch(pos.x, pos.y);
  };

  const handleMouseUpOrLeave = () => {
    isDrawingRef.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    const pos = getMousePos(e);
    scratch(pos.x, pos.y);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const pos = getMousePos(e);
    scratch(pos.x, pos.y);
  };

  // Submit a student wish
  const handleSubmitWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWishText.trim()) return;

    try {
      setIsWishDropping(true);
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: newWishText,
          tags: selectedWishTags,
          color: selectedWishColor
        })
      });

      if (res.ok) {
        const data = await res.json();
        setNewWishText("");
        setSelectedWishTags([]);
        
        // Show drop animation
        setLastCreatedWishId(data.data.id);
        fetchWishes();

        // End drop state after animation completes
        setTimeout(() => {
          setIsWishDropping(false);
          setLastCreatedWishId(null);
        }, 800);
      }
    } catch (err) {
      console.error("Error creating wish:", err);
      setIsWishDropping(false);
    }
  };

  // Clean the board
  const handleClearWishes = async () => {
    if (window.confirm("确定要清空心愿墙上的所有存根吗？")) {
      try {
        await fetch("/api/wishes/clear", { method: "POST" });
        fetchWishes();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Toggle single tag for wish input
  const handleToggleTag = (tag: string) => {
    if (selectedWishTags.includes(tag)) {
      setSelectedWishTags(selectedWishTags.filter(t => t !== tag));
    } else {
      setSelectedWishTags([...selectedWishTags, tag]);
    }
  };

  // Send physical simulator trigger webhook
  const handleSendWebhook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simContent.trim()) {
      alert("请输入滚动播报的情报内容！");
      return;
    }

    setIsSendingWebhook(true);
    const mockPayload = {
      shopName: simShopName,
      category: simCategory,
      content: simContent,
      iconType: simIconType
    };

    const timestamp = new Date().toLocaleTimeString("zh-CN");
    const logPrefix = `[${timestamp}] 📡 ESP32 Webhook OUTBOUND => `;

    try {
      const res = await fetch("/api/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mockPayload)
      });

      if (res.ok) {
        const result = await res.json();
        setSimContent("");
        setWebhookLog(prev => [
          `${logPrefix} HTTP 200 SUCCESS - Added intelligence to screen!`,
          `Payload: ${JSON.stringify(mockPayload)}`,
          ...prev
        ]);
        fetchNews(); // immediately pull updates
      } else {
        const errResult = await res.json();
        setWebhookLog(prev => [
          `${logPrefix} HTTP ${res.status} ERROR: ${errResult.error || "Unknown server response"}`,
          ...prev
        ]);
      }
    } catch (err: any) {
      setWebhookLog(prev => [
        `${logPrefix} Network Failed: ${err.message}`,
        ...prev
      ]);
    } finally {
      setIsSendingWebhook(false);
    }
  };

  // Custom Pixel Icons Renderer
  const renderPixelIllustration = (type: string, sizeClass = "w-24 h-24") => {
    switch (type) {
      case "easel":
        return (
          <div className={`${sizeClass} relative flex items-center justify-center border-4 border-retro-dark bg-retro-yellow rounded p-1 shadow-md`}>
            <div className="absolute inset-0 bg-opacity-20 bg-white grid grid-cols-4 grid-rows-4 gap-0.5"></div>
            <Award className="w-10 h-10 text-retro-red stroke-[2.5]" />
            <div className="absolute bottom-1 right-1 bg-retro-dark text-white text-[8px] font-pixel px-1">ART</div>
          </div>
        );
      case "smiley":
        return (
          <div className={`${sizeClass} relative flex items-center justify-center border-4 border-retro-dark bg-retro-red rounded p-1 shadow-md`}>
            <div className="absolute inset-0 bg-opacity-20 bg-white grid grid-cols-4 grid-rows-4 gap-0.5"></div>
            <Printer className="w-10 h-10 text-retro-yellow stroke-[2.5]" />
            <div className="absolute bottom-1 right-1 bg-retro-yellow text-retro-dark text-[8px] font-pixel px-1">PRINT</div>
          </div>
        );
      case "chicken":
        return (
          <div className={`${sizeClass} relative flex items-center justify-center border-4 border-retro-dark bg-retro-blue rounded p-1 shadow-md`}>
            <div className="absolute inset-0 bg-opacity-20 bg-white grid grid-cols-4 grid-rows-4 gap-0.5"></div>
            <div className="flex flex-col items-center">
              <span className="text-xl font-bold">🐣</span>
              <span className="text-[9px] font-pixel bg-retro-dark text-white px-1">FRAMES</span>
            </div>
          </div>
        );
      case "paint_tube":
        return (
          <div className={`${sizeClass} relative flex items-center justify-center border-4 border-retro-dark bg-retro-green rounded p-1 shadow-md`}>
            <div className="absolute inset-0 bg-opacity-20 bg-white grid grid-cols-4 grid-rows-4 gap-0.5"></div>
            <PenTool className="w-10 h-10 text-retro-yellow stroke-[2.5]" />
            <div className="absolute bottom-1 right-1 bg-retro-dark text-white text-[8px] font-pixel px-1">PAINT</div>
          </div>
        );
      case "glass":
        return (
          <div className={`${sizeClass} relative flex items-center justify-center border-4 border-retro-dark bg-pink-300 rounded p-1 shadow-md`}>
            <div className="absolute inset-0 bg-opacity-20 bg-white grid grid-cols-4 grid-rows-4 gap-0.5"></div>
            <Sparkles className="w-10 h-10 text-retro-dark stroke-[2.5]" />
            <div className="absolute bottom-1 right-1 bg-retro-dark text-white text-[8px] font-pixel px-1">GLASS</div>
          </div>
        );
      case "computer":
        return (
          <div className={`${sizeClass} relative flex items-center justify-center border-4 border-retro-dark bg-purple-400 rounded p-1 shadow-md`}>
            <div className="absolute inset-0 bg-opacity-20 bg-white grid grid-cols-4 grid-rows-4 gap-0.5"></div>
            <FileText className="w-10 h-10 text-white stroke-[2.5]" />
            <div className="absolute bottom-1 right-1 bg-retro-yellow text-retro-dark text-[8px] font-pixel px-1">CRAFT</div>
          </div>
        );
      case "cat":
        return (
          <div className={`${sizeClass} relative flex items-center justify-center border-4 border-retro-dark bg-amber-400 rounded p-1 shadow-md animate-bounce`}>
            <div className="absolute inset-0 bg-opacity-20 bg-white grid grid-cols-4 grid-rows-4 gap-0.5"></div>
            <span className="text-3xl">🐱</span>
            <div className="absolute -bottom-1 -right-1 bg-retro-red text-white text-[8px] font-pixel px-1 rotate-6">CAT</div>
          </div>
        );
      default:
        return <MapPin className="w-10 h-10 text-retro-red" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-retro-bg text-retro-dark">
      
      {/* ================= HEADER: Retro LED News Ticker (Phase 4) ================= */}
      <div className="bg-retro-dark text-retro-yellow py-2 px-4 border-b-4 border-retro-dark relative overflow-hidden flex items-center shadow-lg">
        {/* Ticker Indicator LED dot */}
        <div className="flex items-center space-x-2 mr-3 z-10 bg-retro-dark pr-3 border-r-2 border-zinc-700">
          <div className="w-3.5 h-3.5 rounded-full bg-retro-red led-red border border-retro-dark"></div>
          <span className="font-pixel text-[11px] uppercase tracking-wider text-retro-red">LIVE</span>
          <span className="font-retro text-sm text-retro-yellow bg-zinc-800 px-2 py-0.5 rounded border border-zinc-700">南门今日情报局</span>
        </div>

        {/* Marquee Ticker Track */}
        <div className="flex-1 overflow-hidden relative h-6 flex items-center">
          <div className="animate-marquee whitespace-nowrap flex items-center text-xs font-pixel space-x-12">
            {newsList.length > 0 ? (
              // Double array to make seamless loop
              [...newsList, ...newsList].map((news, idx) => (
                <span key={`${news.id}-${idx}`} className="inline-flex items-center space-x-2 bg-zinc-900 px-3 py-1 rounded border border-zinc-800">
                  {news.iconType === "heart" && <span className="text-retro-red font-bold">♥</span>}
                  {news.iconType === "envelope" && <span className="text-retro-blue">✉</span>}
                  {news.iconType === "star" && <span className="text-retro-yellow">★</span>}
                  <span className="text-white font-bold">{news.shopName}</span>
                  <span className="text-zinc-400 font-sans">({news.category})</span>
                  <span className="text-retro-yellow font-sans">{news.content}</span>
                  <span className="text-zinc-500 text-[10px] bg-black px-1 rounded">{news.timestamp}</span>
                </span>
              ))
            ) : (
              <span className="text-zinc-400">正在连接南门雷达广播站，加载今日微情报...</span>
            )}
          </div>
        </div>

        {/* Action Button: Webhook Simulator Toggle */}
        <button 
          onClick={() => setActiveTab("webhook")}
          className={`ml-4 px-2 py-1 text-[11px] font-pixel border-2 border-retro-yellow rounded flex items-center space-x-1 hover:bg-retro-yellow hover:text-retro-dark transition-all ${activeTab === "webhook" ? "bg-retro-yellow text-retro-dark" : "bg-transparent text-retro-yellow"}`}
        >
          <Terminal className="w-3.5 h-3.5" />
          <span className="hidden md:inline">ESP32物理模拟</span>
        </button>
      </div>

      {/* ================= HERO PORTAL HERO SECTION ================= */}
      <header className="bg-white border-b-4 border-retro-dark px-4 py-6 md:py-8 relative overflow-hidden">
        {/* Triangle red border motif on top */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-retro-red flex justify-between overflow-hidden">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-white"></div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between mt-2">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center space-x-2 bg-retro-red text-white text-xs font-pixel px-3 py-1 rounded-sm rotate-[-2deg] mb-3 border-2 border-retro-dark shadow-sm">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>四川美术学院 · 虎溪校区</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-retro text-retro-dark font-extrabold uppercase tracking-wide leading-tight flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span>川美南门画材街</span>
              <span className="text-retro-red bg-retro-yellow px-3 py-1 border-4 border-retro-dark inline-block rotate-[1deg] pixel-shadow-sm">
                有点东西！
              </span>
            </h1>
            <p className="mt-3 text-zinc-600 text-sm max-w-xl font-sans leading-relaxed">
              十多年坚守在川美大门口的特色画材与手工作坊线上集合点。集互动折叠地图、2.5D老板侧写、毕设工艺秘籍刮刮乐与心愿存根墙于一体！
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="mt-6 md:mt-0 flex flex-wrap justify-center gap-3 bg-retro-bg p-2 border-4 border-retro-dark rounded-sm pixel-shadow-md">
            <button
              onClick={() => setActiveTab("map")}
              className={`px-4 py-2 text-sm font-pixel border-2 border-retro-dark pixel-btn-active ${activeTab === "map" ? "bg-retro-red text-white shadow-none" : "bg-white text-retro-dark hover:bg-zinc-100 shadow-sm"}`}
            >
              🗺️ 互动折叠地图
            </button>
            <button
              onClick={() => setActiveTab("wishes")}
              className={`px-4 py-2 text-sm font-pixel border-2 border-retro-dark pixel-btn-active ${activeTab === "wishes" ? "bg-retro-blue text-retro-dark shadow-none" : "bg-white text-retro-dark hover:bg-zinc-100 shadow-sm"}`}
            >
              📝 心愿数字存根墙
            </button>
            <button
              onClick={() => setActiveTab("webhook")}
              className={`px-4 py-2 text-sm font-pixel border-2 border-retro-dark pixel-btn-active ${activeTab === "webhook" ? "bg-retro-green text-white shadow-none" : "bg-white text-retro-dark hover:bg-zinc-100 shadow-sm"}`}
            >
              📡 商家情报发布端
            </button>
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT CONTAINER ================= */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:py-8">

        {/* ----------------- TAB 1: 2.5D INTERACTIVE MAP (Phase 2) ----------------- */}
        {activeTab === "map" && (
          <div className="space-y-8 animate-boot-flicker">
            
            {/* Visual Header */}
            <div className="bg-retro-yellow border-4 border-retro-dark p-4 rounded-sm pixel-shadow-md flex flex-col md:flex-row items-center justify-between">
              <div>
                <h2 className="text-xl font-retro text-retro-dark flex items-center gap-2">
                  <span className="text-lg">🗺️</span>
                  南门创意 2.5D 折叠互动手绘地图
                </h2>
                <p className="text-xs text-zinc-700 mt-1">
                  横向排布的特色店铺地标。鼠标悬停店标可体验3D浮动与抖动，点击可闪烁开启数字档案卡，刮开图层解锁隐藏避坑秘籍！
                </p>
              </div>
              <div className="text-[11px] font-pixel bg-white px-2 py-1 border-2 border-retro-dark rounded mt-2 md:mt-0 text-retro-red animate-pulse">
                🔍 点击任意店铺进入详情并刮奖！
              </div>
            </div>

            {/* Interactive 2.5D Map Path */}
            <div className="bg-white border-4 border-retro-dark p-6 rounded-sm pixel-shadow-lg relative overflow-x-auto min-h-[340px] pixel-grid-bg flex items-center">
              
              {/* Decorative Map Road (Line linking the shops) */}
              <div className="absolute top-1/2 left-10 right-10 h-3 bg-retro-red opacity-80 border-y-2 border-retro-dark transform -translate-y-1/2 rounded-full hidden md:block"></div>
              
              {/* Map Track Grid with 7 Shops */}
              <div className="flex md:justify-between space-x-6 md:space-x-2 w-full min-w-[1000px] py-8 px-4 z-10">
                {shops.map((shop, index) => {
                  const isHovered = false; // standard CSS hover will handle the 3D raise, but we can also use styled states
                  
                  return (
                    <div 
                      key={shop.id}
                      onClick={() => setSelectedShop(shop)}
                      className="flex-1 flex flex-col items-center group cursor-pointer"
                    >
                      {/* Interactive Building Color Block */}
                      <div 
                        className="w-28 h-32 relative transition-all duration-300 transform group-hover:-translate-y-4 group-hover:rotate-1 pixel-border-md rounded-sm flex flex-col justify-between p-2 shadow-md group-hover:animate-pixel-shake"
                        style={{ backgroundColor: shop.color }}
                      >
                        {/* Shading Grid */}
                        <div className="absolute inset-0 bg-opacity-15 bg-black grid grid-cols-3 grid-rows-3 gap-1 pointer-events-none"></div>

                        {/* Store Label Code / Letter Badge */}
                        <div className="bg-retro-dark text-white text-[10px] font-pixel px-1.5 py-0.5 rounded-sm self-start z-10 border border-white">
                          0{index + 1}
                        </div>

                        {/* Pixel Character Representation */}
                        <div className="flex justify-center my-1 z-10 drop-shadow-md">
                          {shop.pixelArtType === "easel" && <span className="text-3xl">🎨</span>}
                          {shop.pixelArtType === "smiley" && <span className="text-3xl">🖨️</span>}
                          {shop.pixelArtType === "chicken" && <span className="text-3xl">🐔</span>}
                          {shop.pixelArtType === "paint_tube" && <span className="text-3xl">🖌️</span>}
                          {shop.pixelArtType === "glass" && <span className="text-3xl">🏺</span>}
                          {shop.pixelArtType === "computer" && <span className="text-3xl">💻</span>}
                          {shop.pixelArtType === "cat" && <span className="text-3xl">🐱</span>}
                        </div>

                        {/* Interactive Signboard Text */}
                        <div className="bg-white text-retro-dark text-[9px] font-pixel text-center py-1 rounded border border-retro-dark truncate shadow-sm z-10 font-bold">
                          {shop.name.length > 5 ? shop.name.substring(0, 4) + ".." : shop.name}
                        </div>

                        {/* Little Hover 3D Shadow Ring under building */}
                        <div className="absolute -bottom-4 left-4 right-4 h-2 bg-retro-dark opacity-20 rounded-full blur-xs transition-transform group-hover:scale-125"></div>
                      </div>

                      {/* Map Pin Descriptor */}
                      <div className="mt-4 flex flex-col items-center">
                        <div className="w-1.5 h-4 bg-retro-dark"></div>
                        <div className="bg-retro-dark text-white px-2 py-0.5 text-[10px] font-pixel rounded-sm shadow-md uppercase tracking-wide group-hover:bg-retro-red transition-all">
                          {shop.id.toUpperCase()}.店地标
                        </div>
                        <div className="text-[11px] font-bold text-zinc-800 mt-1 group-hover:text-retro-red transition-colors font-retro text-center max-w-[110px]">
                          {shop.name}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Decorative instructions in background */}
              <div className="absolute bottom-2 left-4 text-[10px] font-pixel text-zinc-400">
                ★ CHUAN MEI NAN MEN MAP ENGINE V1.0 ★
              </div>
            </div>

            {/* Map visual legend cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border-4 border-retro-dark p-4 rounded-sm pixel-shadow-sm flex items-start space-x-3">
                <div className="bg-retro-red text-white p-2 border-2 border-retro-dark rounded font-pixel">
                  🎨
                </div>
                <div>
                  <h4 className="font-retro text-base text-retro-dark font-bold">考前及日常补给</h4>
                  <p className="text-xs text-zinc-500 mt-1">小美苑美术画材与初描画材为您提供最全、最高性价比的画笔、颜料与速干画纸。</p>
                </div>
              </div>
              <div className="bg-white border-4 border-retro-dark p-4 rounded-sm pixel-shadow-sm flex items-start space-x-3">
                <div className="bg-retro-yellow text-retro-dark p-2 border-2 border-retro-dark rounded font-pixel">
                  🖨️
                </div>
                <div>
                  <h4 className="font-retro text-base text-retro-dark font-bold">设计印前输出救星</h4>
                  <p className="text-xs text-zinc-500 mt-1">常乐图文与完美彩印在毕业展前提供大图微喷、校色、专色等工艺的贴心协助。</p>
                </div>
              </div>
              <div className="bg-white border-4 border-retro-dark p-4 rounded-sm pixel-shadow-sm flex items-start space-x-3">
                <div className="bg-retro-blue text-retro-dark p-2 border-2 border-retro-dark rounded font-pixel">
                  🐱
                </div>
                <div>
                  <h4 className="font-retro text-base text-retro-dark font-bold">画外治愈时光</h4>
                  <p className="text-xs text-zinc-500 mt-1">不止COFFEE的斑纹大橘猫，陈老伍师傅制框鸡舍，子叶工艺吹制幻彩玻璃点亮创意生活。</p>
                </div>
              </div>
            </div>

            {/* ================= MODAL DETAIL VIEW (CRT Boot flickering effect) ================= */}
            {selectedShop && (
              <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto">
                <div 
                  className={`bg-retro-bg border-6 border-retro-dark rounded-sm max-w-2xl w-full pixel-shadow-lg overflow-hidden scanlines relative ${modalBooting ? "animate-boot-flicker" : ""}`}
                  id="shop-modal-container"
                >
                  
                  {/* Modal Header bar */}
                  <div className="bg-retro-dark text-white p-3 flex justify-between items-center border-b-4 border-retro-dark">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl">📺</span>
                      <span className="font-pixel text-xs tracking-widest text-retro-yellow">SHOP ARCHIVE CARD // 0{shops.indexOf(selectedShop) + 1}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedShop(null)}
                      className="bg-retro-red hover:bg-red-700 text-white border-2 border-white px-2 py-0.5 text-xs font-pixel rounded-sm transition-all"
                    >
                      ESC [X]
                    </button>
                  </div>

                  {/* Modal Banner Area with custom shop color */}
                  <div 
                    className="p-6 text-white relative border-b-4 border-retro-dark"
                    style={{ backgroundColor: selectedShop.color }}
                  >
                    <div className="absolute inset-0 bg-opacity-20 bg-black grid grid-cols-12 grid-rows-4 gap-1 pointer-events-none"></div>
                    
                    <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-4">
                      <div className="text-center md:text-left">
                        <div className="bg-white text-retro-dark text-[10px] font-pixel px-2 py-0.5 inline-block rounded-sm mb-2 border border-retro-dark shadow-sm">
                          南门江湖北纬 · 特色店
                        </div>
                        <h3 className="text-2xl md:text-3xl font-retro font-extrabold uppercase tracking-wide drop-shadow-md">
                          {selectedShop.name}
                        </h3>
                        <p className="text-xs font-pixel text-retro-yellow mt-1 bg-black/40 px-2 py-1 rounded inline-block">
                          ❝ {selectedShop.slogan} ❞
                        </p>
                      </div>

                      {/* Pixel Art Badge on right */}
                      {renderPixelIllustration(selectedShop.pixelArtType, "w-20 h-20")}
                    </div>
                  </div>

                  {/* Main Grid Content inside Modal */}
                  <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Left Column: Boss profile and info */}
                    <div className="space-y-4">
                      {/* Quote section */}
                      <div className="bg-white border-4 border-retro-dark p-3 rounded-sm relative">
                        <div className="absolute -top-3 left-3 bg-retro-red text-white text-[9px] font-pixel px-1 border border-retro-dark">
                          老友金句
                        </div>
                        <p className="text-sm font-semibold text-retro-red pt-1 leading-relaxed">
                          “{selectedShop.quote}”
                        </p>
                      </div>

                      {/* Boss description */}
                      <div className="bg-zinc-100 border-4 border-retro-dark p-3.5 rounded-sm relative">
                        <div className="absolute -top-3 left-3 bg-retro-dark text-white text-[9px] font-pixel px-1">
                          老板个性侧写
                        </div>
                        <p className="text-xs text-zinc-700 leading-relaxed pt-1 font-sans">
                          {selectedShop.bossProfile}
                        </p>
                      </div>

                      {/* Main Featured Goods */}
                      <div className="bg-white border-4 border-retro-dark p-3.5 rounded-sm relative">
                        <div className="absolute -top-3 left-3 bg-retro-green text-white text-[9px] font-pixel px-1 border border-retro-dark">
                          镇店绝活 / 主打服务
                        </div>
                        <div className="pt-1 flex flex-wrap gap-1">
                          {selectedShop.mainFeature.split("、").map((feature, idx) => (
                            <span key={idx} className="bg-emerald-50 text-emerald-800 border border-emerald-300 text-[10px] px-1.5 py-0.5 rounded font-sans font-medium">
                              ★ {feature}
                            </span>
                          ))}
                        </div>
                        <p className="text-[11px] text-zinc-500 mt-2 font-sans">
                          <span className="font-bold text-retro-dark">经营理念:</span> {selectedShop.philosophy}
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Scratch & Secret easter egg (Awesome craftsmanship requirement!) */}
                    <div className="space-y-4 flex flex-col justify-between">
                      
                      {/* SCRATCH CARD CONTAINER */}
                      <div className="bg-white border-4 border-retro-dark p-4 rounded-sm relative flex-1 flex flex-col justify-between">
                        <div className="absolute -top-3 left-3 bg-retro-yellow text-retro-dark text-[10px] font-pixel px-1.5 border border-retro-dark font-bold">
                          🎁 隐藏避坑秘籍 (刮开图层解锁)
                        </div>

                        {/* Scratch Box Area */}
                        <div className="relative w-full h-[120px] bg-amber-50 border-2 border-dashed border-amber-400 rounded overflow-hidden mt-2 flex items-center justify-center p-3 text-center scratch-container">
                          
                          {/* Secret Text underneath */}
                          <div className="absolute inset-0 flex items-center justify-center p-3 text-center bg-amber-50 z-0">
                            <p className="text-xs font-sans text-amber-900 leading-relaxed font-bold">
                              {selectedShop.scratchText}
                            </p>
                          </div>

                          {/* Scratch off canvas */}
                          <canvas 
                            ref={canvasRef}
                            onMouseDown={handleMouseDown}
                            onMouseMove={handleMouseMove}
                            onMouseUp={handleMouseUpOrLeave}
                            onMouseLeave={handleMouseUpOrLeave}
                            onTouchStart={handleTouchStart}
                            onTouchMove={handleTouchMove}
                            onTouchEnd={handleMouseUpOrLeave}
                            className={`scratch-canvas transition-opacity duration-300 ${scratchRevealed ? "opacity-0 pointer-events-none" : "opacity-100"}`}
                          />
                        </div>

                        {/* Scratch Progress indicator bar */}
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-[10px] text-zinc-500 font-pixel">
                            刮除进度: {scratchPercentage}%
                          </span>
                          {scratchRevealed ? (
                            <span className="text-[10px] text-retro-green font-pixel font-bold flex items-center gap-1 animate-pulse">
                              ✔ 解锁成功!
                            </span>
                          ) : (
                            <span className="text-[10px] text-amber-600 font-pixel">
                              刮开40%自动翻开
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Bullet Comments / Reviews Section (Phase 2 Requirement) */}
                      <div className="bg-retro-dark text-white border-4 border-retro-dark p-3.5 rounded-sm relative h-[140px] flex flex-col overflow-hidden">
                        <div className="absolute -top-3 left-3 bg-retro-blue text-retro-dark text-[9px] font-pixel px-1 border border-retro-dark font-bold">
                          💬 弹幕式川美学生口碑
                        </div>
                        
                        {/* Scrollable track of reviews */}
                        <div className="flex-1 overflow-y-auto space-y-2 mt-2 pr-1 custom-scroll text-left">
                          {selectedShop.studentReviews.map((review, rIdx) => (
                            <div key={rIdx} className="bg-zinc-800 p-2 rounded text-[11px] border border-zinc-700 font-sans leading-relaxed flex items-start space-x-1">
                              <span className="text-retro-yellow font-pixel text-[9px]">▶</span>
                              <p className="text-zinc-200">{review}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="bg-zinc-100 p-3 border-t-4 border-retro-dark flex justify-between items-center text-xs">
                    <span className="text-[10px] font-pixel text-zinc-500">
                      南门印记 &copy; 工业与产品设计 2025级 特别呈现
                    </span>
                    <button 
                      onClick={() => setSelectedShop(null)}
                      className="bg-retro-dark text-white px-3 py-1 border-2 border-retro-dark font-pixel text-[11px] hover:bg-zinc-800 active:translate-y-0.5 rounded-sm"
                    >
                      我了解了 [关闭]
                    </button>
                  </div>

                </div>
              </div>
            )}

          </div>
        )}

        {/* ----------------- TAB 2: WISH STUB WALL (Phase 3) ----------------- */}
        {activeTab === "wishes" && (
          <div className="space-y-8 animate-boot-flicker">
            
            {/* Visual Title Header */}
            <div className="bg-retro-blue border-4 border-retro-dark p-4 rounded-sm pixel-shadow-md flex flex-col md:flex-row items-center justify-between">
              <div>
                <h2 className="text-xl font-retro text-retro-dark flex items-center gap-2">
                  <span className="text-lg">📌</span>
                  南门材料拼单 & 创意心愿数字存根墙
                </h2>
                <p className="text-xs text-zinc-800 mt-1">
                  将线下便利贴留言板原汁原味搬到线上！可以在下方发布你的画材或拼板工艺诉求，点击CMF标签附加，卡片自动贴墙！
                </p>
              </div>
              <button 
                onClick={handleClearWishes}
                className="bg-white hover:bg-red-50 text-retro-red border-2 border-retro-dark px-3 py-1 text-xs font-pixel rounded shadow-sm flex items-center space-x-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>清空心愿板</span>
              </button>
            </div>

            {/* Input Form Box & CMF Tags Library */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Write new Wish area */}
              <div className="bg-white border-4 border-retro-dark p-5 rounded-sm pixel-shadow-md lg:col-span-1 flex flex-col justify-between">
                <form onSubmit={handleSubmitWish} className="space-y-4">
                  <div className="border-b-4 border-retro-dark pb-2">
                    <h3 className="font-retro text-lg text-retro-dark font-bold flex items-center gap-2">
                      <span className="text-base">✍</span>
                      没找到想要的？留下期待
                    </h3>
                  </div>

                  {/* Interactive Text area */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-pixel text-zinc-500 block">心愿正文 (限120字):</label>
                    <textarea
                      required
                      maxLength={120}
                      value={newWishText}
                      onChange={(e) => setNewWishText(e.target.value)}
                      placeholder="例如：毕设想拼一个2x2的大亚克力板异形切割，谁可以拼单常乐图文？或者哪家画材店可以带德国哈内姆勒特种纸？..."
                      className="w-full h-32 p-3 bg-retro-bg border-4 border-retro-dark rounded-none text-xs font-sans focus:outline-none focus:ring-0 focus:border-retro-red resize-none ledger-lines"
                    ></textarea>
                  </div>

                  {/* Sticker Palette Colors */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-pixel text-zinc-500 block">选择便签颜色:</label>
                    <div className="flex gap-2">
                      {[
                        { hex: "#D93B2B", name: "复古红" },
                        { hex: "#F2C94C", name: "明黄" },
                        { hex: "#56CCF2", name: "天蓝" },
                        { hex: "#27AE60", name: "薄荷绿" }
                      ].map((col) => (
                        <button
                          key={col.hex}
                          type="button"
                          onClick={() => setSelectedWishColor(col.hex)}
                          style={{ backgroundColor: col.hex }}
                          title={col.name}
                          className={`w-8 h-8 rounded-none border-4 transition-all ${selectedWishColor === col.hex ? "border-white scale-110 shadow-md ring-2 ring-retro-dark" : "border-retro-dark opacity-80"}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* CMF Term Tag Engine Selector (Phase 3 Requirement) */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-pixel text-zinc-500 block">
                      CMF 特艺标签引擎 (点击附加到存根):
                    </label>
                    <div className="flex flex-wrap gap-1 bg-zinc-50 p-2 border-2 border-retro-dark h-[120px] overflow-y-auto rounded">
                      {PRESET_TAGS.map((tag) => {
                        const isSelected = selectedWishTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => handleToggleTag(tag)}
                            className={`text-[10px] px-2 py-0.5 rounded border transition-all ${isSelected ? "bg-retro-dark text-retro-yellow border-retro-dark font-bold shadow-xs" : "bg-white text-zinc-600 border-zinc-300 hover:border-retro-dark"}`}
                          >
                            {isSelected ? "✓ " : ""}{tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Submit Button with Drop Animation */}
                  <button
                    type="submit"
                    disabled={isWishDropping || !newWishText.trim()}
                    className="w-full bg-retro-blue text-retro-dark font-pixel text-xs py-3 border-4 border-retro-dark pixel-btn-active rounded-none shadow-md hover:bg-sky-400 font-bold tracking-wider text-center"
                  >
                    {isWishDropping ? "正在贴墙上... 吧嗒" : "吧嗒贴墙 [POST STUB]"}
                  </button>
                </form>
              </div>

              {/* Virtual Sticky Wall Display (Phase 3 Requirement) */}
              <div className="bg-white border-4 border-retro-dark p-4 rounded-sm pixel-shadow-lg lg:col-span-2 relative min-h-[460px] pixel-grid-bg flex flex-col justify-between overflow-hidden">
                
                {/* Wall Header decorative text */}
                <div className="flex justify-between items-center border-b-2 border-zinc-300 pb-2 mb-4 z-10">
                  <span className="text-[11px] font-pixel text-zinc-500 uppercase tracking-widest">
                    ★ CHUAN MEI NAN MEN PINBOARD // WALL STUB ENGINE v2 ★
                  </span>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-retro-red border border-retro-dark"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-retro-yellow border border-retro-dark"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-retro-blue border border-retro-dark"></div>
                  </div>
                </div>

                {/* Main Interactive Wall Grid */}
                <div className="flex-1 relative min-h-[380px] w-full bg-opacity-30 bg-amber-50 rounded">
                  {wishesList.length > 0 ? (
                    wishesList.map((wish) => {
                      const isRecentlyDropped = wish.id === lastCreatedWishId;
                      
                      return (
                        <div
                          key={wish.id}
                          style={{
                            backgroundColor: wish.color,
                            left: `${wish.x}%`,
                            top: `${wish.y}%`,
                            transform: `rotate(${(parseInt(wish.id.slice(-2)) % 10) - 5}deg)`
                          }}
                          className={`absolute w-44 p-3 border-2 border-retro-dark shadow-md hover:z-20 hover:scale-105 transition-all text-left group overflow-hidden ${isRecentlyDropped ? "animate-sticky-drop z-30 shadow-xl" : ""}`}
                        >
                          {/* Corner folding effect simulation using simple CSS */}
                          <div className="absolute top-0 right-0 w-4 h-4 bg-black/15 pointer-events-none transform rotate-45 translate-x-2 -translate-y-2"></div>
                          
                          {/* Pin illustration */}
                          <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-red-600 border border-retro-dark z-10 shadow-xs"></div>

                          <div className="pt-2 text-[11px] font-sans text-retro-dark leading-relaxed font-semibold break-words">
                            {wish.text}
                          </div>

                          {/* Appended Tags */}
                          {wish.tags && wish.tags.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-0.5">
                              {wish.tags.map((tag, tIdx) => (
                                <span key={tIdx} className="bg-white/40 text-retro-dark text-[8px] font-pixel px-1 border border-retro-dark/10 rounded-xs">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Stub Footer details */}
                          <div className="mt-2 pt-1 border-t border-black/10 flex justify-between items-center text-[8px] font-pixel text-black/50">
                            <span>#{wish.id.slice(-4)}</span>
                            <span>{wish.timestamp}</span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-white/40">
                      <span className="text-4xl animate-bounce mb-3">📌</span>
                      <p className="font-retro text-lg font-bold text-zinc-500">
                        南门心愿数字存根墙目前空空如也
                      </p>
                      <p className="text-xs text-zinc-400 mt-1 max-w-sm">
                        在左侧输入框内写下你的毕业打样材料、拼框需求，点击一键发布，便签纸就会“吧嗒”降落在墙面上！
                      </p>
                    </div>
                  )}
                </div>

                {/* Sticky Board guidelines footer */}
                <div className="mt-4 pt-2 border-t border-zinc-200 flex justify-between text-[10px] text-zinc-400 font-pixel">
                  <span>⚠ 纯属虚拟创意留言看板，信息长存</span>
                  <span>川美老友守望相助 ☯</span>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* ----------------- TAB 3: ESP32 WEBHOOK SIMULATOR (Phase 4) ----------------- */}
        {activeTab === "webhook" && (
          <div className="space-y-8 animate-boot-flicker">
            
            {/* Header explanation banner */}
            <div className="bg-retro-green border-4 border-retro-dark p-4 rounded-sm pixel-shadow-md text-white flex flex-col md:flex-row items-center justify-between">
              <div>
                <h2 className="text-xl font-retro text-white flex items-center gap-2">
                  <span className="text-lg">📡</span>
                  南门情报局 · Webhook ESP32 硬件发布端口
                </h2>
                <p className="text-xs text-emerald-100 mt-1">
                  川美南门周边商家可以在收银台配置一个ESP32/ESP8266物理实体按钮。按下按钮即可向此服务器发送 HTTP POST 请求，让前台跑马灯即时刷出特惠、拼单与趣闻资讯！
                </p>
              </div>
              <div className="bg-retro-dark text-retro-yellow text-[10px] font-pixel px-2 py-1 border border-zinc-700 rounded mt-2 md:mt-0 shadow-sm animate-pulse">
                ⚙ READY // PORT 3000 ACTIVE
              </div>
            </div>

            {/* Two-Column split for coding instruction vs simulator dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left side: Webhook Simulator dashboard */}
              <div className="bg-white border-4 border-retro-dark p-5 rounded-sm pixel-shadow-md lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="border-b-4 border-retro-dark pb-2 mb-4">
                    <h3 className="font-retro text-lg text-retro-dark font-bold flex items-center gap-2">
                      <span className="text-base">🕹</span>
                      ESP32 实体硬件按钮模拟终端
                    </h3>
                  </div>

                  <form onSubmit={handleSendWebhook} className="space-y-4">
                    {/* Shop selector */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-pixel text-zinc-500 block">1. 触发商铺归属:</label>
                      <select 
                        value={simShopName}
                        onChange={(e) => setSimShopName(e.target.value)}
                        className="w-full p-2 bg-retro-bg border-2 border-retro-dark text-xs font-sans focus:outline-none"
                      >
                        {shops.map(s => (
                          <option key={s.id} value={s.name}>{s.name}</option>
                        ))}
                      </select>
                    </div>

                    {/* Category & Icon selector */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[11px] font-pixel text-zinc-500 block">2. 情报类型:</label>
                        <select 
                          value={simCategory}
                          onChange={(e) => setSimCategory(e.target.value as any)}
                          className="w-full p-2 bg-retro-bg border-2 border-retro-dark text-xs font-sans focus:outline-none"
                        >
                          <option value="拼单">拼单 (拼单信息)</option>
                          <option value="上新">上新 (好物到店)</option>
                          <option value="趣闻">趣闻 (趣事花边)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-pixel text-zinc-500 block">3. 跑马灯图标:</label>
                        <select 
                          value={simIconType}
                          onChange={(e) => setSimIconType(e.target.value as any)}
                          className="w-full p-2 bg-retro-bg border-2 border-retro-dark text-xs font-sans focus:outline-none"
                        >
                          <option value="heart">♥ 红色爱心</option>
                          <option value="envelope">✉ 蓝色信封</option>
                          <option value="star">★ 黄金闪星</option>
                        </select>
                      </div>
                    </div>

                    {/* News Content Input */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-pixel text-zinc-500 block">4. 今日播报速报 (限80字):</label>
                      <textarea
                        required
                        maxLength={80}
                        value={simContent}
                        onChange={(e) => setSimContent(e.target.value)}
                        placeholder="例如：特大好消息！本店刚刚引进了罕见的120目重肌理金属漆，现货5盒拼团，先到先得！"
                        className="w-full h-24 p-2.5 bg-retro-bg border-2 border-retro-dark text-xs font-sans focus:outline-none resize-none"
                      ></textarea>
                    </div>

                    {/* Simulator Button */}
                    <button
                      type="submit"
                      disabled={isSendingWebhook}
                      className="w-full bg-retro-green hover:bg-emerald-600 text-white font-pixel text-xs py-3 border-4 border-retro-dark pixel-btn-active rounded-none shadow-md font-bold tracking-wider"
                    >
                      {isSendingWebhook ? "📡 正在模拟发送 POST Webhook..." : "按下物理按钮 [TRIGGER HARDWARE WEBHOOK]"}
                    </button>
                  </form>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200">
                  <div className="flex items-center space-x-1.5 text-xs text-zinc-500 font-pixel">
                    <span className="w-2 h-2 rounded-full bg-retro-yellow led-yellow"></span>
                    <span>模拟终端正在监听 /api/webhook 路由</span>
                  </div>
                </div>
              </div>

              {/* Right side: Developer webhook instructions & live status logs */}
              <div className="lg:col-span-7 flex flex-col space-y-6">
                
                {/* Developer cURL & Arduino Code tutorial block */}
                <div className="bg-retro-dark text-zinc-300 border-4 border-retro-dark p-4 rounded-sm pixel-shadow-sm font-mono text-xs">
                  <div className="flex justify-between items-center border-b border-zinc-700 pb-2 mb-3">
                    <span className="text-retro-yellow font-pixel text-[10px] tracking-wider">🛠 DEVELOPER_HARDWARE_GUIDE.md</span>
                    <span className="text-zinc-500 text-[10px]">C++ / ARDUINO / ESP32</span>
                  </div>

                  <p className="text-zinc-400 mb-2 font-sans text-xs">
                    你可以在面包板上搭建你的ESP32硬件微控制器。当店家触发物理按钮时，触发以下代码：
                  </p>

                  <pre className="bg-zinc-900 p-3 rounded border border-zinc-800 text-emerald-400 overflow-x-auto text-[11px] leading-relaxed">
{`#include <WiFi.h>
#include <HTTPClient.h>

void sendNanmenNews() {
  HTTPClient http;
  // 填写AI Studio自动注入的真实服务域名
  http.begin("https://MY_APP_URL/api/webhook");
  http.addHeader("Content-Type", "application/json");
  
  String jsonPayload = "{\\"shopName\\":\\"不止COFFEE\\",\\"category\\":\\"拼单\\",\\"content\\":\\"大橘猫刚踩中热咖啡，触发新品第二杯半价！\\",\\"iconType\\":\\"heart\\"}";
  
  int httpResponseCode = http.POST(jsonPayload);
  if (httpResponseCode > 0) {
    Serial.println("Success Code: " + String(httpResponseCode));
  }
  http.end();
}`}
                  </pre>

                  <div className="mt-3 text-zinc-400 font-sans text-xs">
                    也可直接使用简易 <code className="text-retro-blue">cURL</code> 指令在终端测试：
                  </div>
                  <pre className="bg-zinc-900 p-2 rounded border border-zinc-800 text-retro-blue overflow-x-auto text-[11px] mt-1.5">
                    {`curl -X POST -H "Content-Type: application/json" \\
  -d '{"shopName":"常乐图文","category":"趣闻","content":"深夜微调印刷测试通过！"}' \\
  https://MY_APP_URL/api/webhook`}
                  </pre>
                </div>

                {/* Live Webhook Logs terminal */}
                <div className="bg-zinc-900 text-green-400 border-4 border-retro-dark p-4 rounded-sm flex-1 flex flex-col justify-between h-[200px] font-mono text-xs">
                  <div>
                    <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5 mb-2">
                      <span className="text-[10px] text-zinc-500 font-pixel uppercase tracking-widest">📶 Webhook Live Network Stream Logs</span>
                      <span className="text-emerald-500 text-[9px] animate-pulse">● STREAMING LIVE</span>
                    </div>

                    <div className="space-y-1.5 max-h-[130px] overflow-y-auto pr-1 text-left custom-scroll text-[11px]">
                      {webhookLog.length > 0 ? (
                        webhookLog.map((log, lIdx) => (
                          <div key={lIdx} className="border-l-2 border-emerald-800 pl-2 py-0.5 break-all">
                            {log}
                          </div>
                        ))
                      ) : (
                        <div className="text-zinc-600 italic">
                          等待物理微处理器连接/模拟物理按键触发。Logs 窗口准备就绪...
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="text-zinc-600 text-[10px] text-right font-pixel">
                    NANMEN BROADCAST CORE V2.01 // ONLINE
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </main>

      {/* ================= FOOTER ================= */}
      <footer className="bg-white border-t-4 border-retro-dark px-4 py-8 mt-12 text-center relative overflow-hidden">
        {/* Zigzag sawtooth bottom pattern using visual block row */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-retro-dark flex justify-between overflow-hidden">
          {Array.from({ length: 45 }).map((_, i) => (
            <div key={i} className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-retro-yellow"></div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto space-y-4">
          <div className="flex justify-center items-center space-x-2">
            <span className="text-retro-red font-bold text-lg">✿</span>
            <h3 className="font-retro text-xl font-bold tracking-widest text-retro-dark uppercase">
              南门画材街有点东西 · 线上创意门户
            </h3>
            <span className="text-retro-red font-bold text-lg">✿</span>
          </div>

          <p className="text-xs text-zinc-500 max-w-xl mx-auto font-sans leading-relaxed">
            本平台旨在将川美南门极具温情色彩的标志性手工画材地标，通过8-bit像素风艺术、交互折叠手绘地图、数字存根心愿墙及物理智能硬件播报呈现，温暖并照亮每一位川美艺术学子的毕设旅程。
          </p>

          <div className="pt-2 flex justify-center items-center gap-2 text-[10px] font-pixel text-zinc-400">
            <span>By: 工业及产品设计2025级 ➔ 陈妹贤 李佳玉 陈采青 曾思维 曾雨婷</span>
          </div>

          <div className="text-[9px] text-zinc-400 font-pixel">
            &copy; 2026 四川美术学院. ALL PIXELS INSPIRED BY NANMEN STREET STORIES.
          </div>
        </div>
      </footer>

    </div>
  );
}
