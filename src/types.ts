export interface Shop {
  id: string; // 'a' to 'g'
  name: string;
  slogan: string;
  quote: string;
  bossProfile: string;
  mainFeature: string;
  philosophy: string;
  studentReviews: string[];
  color: string; // Tailwind theme-friendly or hex color
  accentColor: string;
  pixelArtType: "easel" | "smiley" | "chicken" | "paint_tube" | "glass" | "computer" | "cat";
  scratchText: string;
}

export interface NewsItem {
  id: string;
  shopName: string;
  category: "拼单" | "上新" | "趣闻";
  content: string;
  iconType: "heart" | "envelope" | "star";
  timestamp: string;
}

export interface WishItem {
  id: string;
  text: string;
  tags: string[];
  color: string;
  x: number;
  y: number;
  timestamp: string;
}
