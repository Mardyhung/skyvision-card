import type { Settings } from "./types";

export const SITE = "https://skyvisionleague.com";

export const defaultSettings: Settings = {
  profile: {
    name: "洪嘉彥",
    handle: "董A543",
    title: "晴天見設計 SKY VISION 創辦人",
    line: "餐廳、飯店與宗教空間的室內與建築設計",
    phone: "+886912326426",
    phoneDisplay: "0912-326-426",
    email: "",
    website: SITE,
    since: 2004,
    motto: "精準美學　成就卓越商業",
  },
  awards: {
    count: 27,
    items: [
      { year: "2025", text: "國際餐廳酒吧設計獎，Asia-Surface Interiors" },
      { year: "2024", text: "韓國 K-design，優勝" },
      { year: "2023", text: "美國建築獎，榮譽獎" },
      { year: "2023", text: "韓國 K-design，優勝" },
      { year: "2022", text: "德國iF設計大獎，優勝" },
      { year: "2021", text: "美國建築獎，榮譽獎" },
      { year: "2021", text: "韓國 K-design，優勝" },
      { year: "2019", text: "艾特獎餐飲空間藝術，優秀獎" },
      { year: "2019", text: "德國iF設計大獎，優勝" },
      { year: "2019", text: "德國國家設計獎，特別提名獎" },
      { year: "2018", text: "美國星火國際設計獎，銀獎&達標獎" },
      { year: "2018", text: "新中國空間設計藝術大獎，最佳創意作品銀獎" },
      { year: "2018", text: "日本JCD國際商空設計大賽，百大設計獎" },
      { year: "2017", text: "美國IDA國際設計獎，榮譽獎" },
      { year: "2017", text: "義大利國際設計大獎，金獎 & 銀獎" },
      { year: "2017", text: "美國建築獎，最佳投資公司" },
      { year: "2017", text: "韓國 K-design，金獎" },
      { year: "2010", text: "台灣室內設計大獎，TID獎" },
    ],
  },
  social: [
    { label: "Threads 董A543", url: "https://www.threads.com/@dong_a543" },
    { label: "Threads 晴天見", url: "https://www.threads.com/@skyvision_league" },
    { label: "Facebook", url: "https://www.facebook.com/clear.inkstone" },
    { label: "Instagram", url: "https://www.instagram.com/skyvision_league/" },
    { label: "YouTube", url: "https://www.youtube.com/@skyvisionleague" },
    { label: "全部作品", url: `${SITE}/projects` },
  ],
  works: [
    { id: "260427-TEAMARS", slug: "260427-TEAMARS", title: "茶馬司", subtitle: "繁星旗艦店", category: "餐飲空間", mode: "photo", image: "/uploads/1793069438369-2026-10-27_10_50_24.png" },
    { id: "260422-meatcute", slug: "260422-meatcute", title: "Meat Cute 燒肉", subtitle: "高雄流行音樂中心", category: "餐飲空間", mode: "photo", image: "/uploads/1790839440278-1776651841358-1783051419842-a59161ca.jpg" },
    { id: "240708-tango", slug: "240708-tango", title: "Ayres Tango", subtitle: "阿根廷牛排餐酒館", category: "餐飲空間", mode: "photo", image: "/uploads/1790839318545-1720410066641-1785383831789-21932a11.jpg" },
    { id: "20250228-UM", slug: "20250228-UM", title: "屋馬", subtitle: "中港店", category: "餐飲空間", mode: "photo", image: "/uploads/2026/07/1741163699123-1785383774990-8a520d98.jpg" },
    { id: "210729-DaCagGiogHostel", slug: "210729-DaCagGiogHostel", title: "光角背包客旅店", subtitle: "Da Cag Giog Hostel", category: "飯店旅宿", mode: "line", image: "/uploads/2026/07/1664163976125-1785385459375-8c92fd0c.jpg" },
  ],
  og: {
    title: "洪嘉彥｜晴天見設計 SKY VISION",
    description: "精準美學 成就卓越商業。餐廳、飯店與宗教空間的室內與建築設計。",
    layout: "centered",
    firm: "晴天見設計",
    tags: "策略／商空／建築",
  },
  updatedAt: "2026-11-30T00:00:00.000Z",
};
