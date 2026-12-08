import type { Seminar, TeachingExperience } from "@/types";

export const teachingExperience: TeachingExperience[] = [
  {
    title: "講師（業務へのAI導入支援）",
    organization: "byTech",
    period: "2025年6月 - 2026年11月",
    students: "30+",
    description: "AIを業務に組み込むまでを支援",
    type: "toC",
  },
  {
    title: "ChatGPT活用セミナー",
    organization: "オンライン",
    period: "2025年6月 - 現在",
    students: "50+",
    description: "ChatGPT導入・活用方法の研修",
    type: "toC",
  },
  {
    title: "MCP入門セミナー",
    organization: "オンライン",
    period: "2025年6月",
    students: "20+",
    description: "MCPの解説、活用方法紹介",
    type: "toC",
  },
];

export const upcomingSeminars: Seminar[] = [];

export const pastSeminars: Seminar[] = [
  {
    title: "ChatGPT5解説、活用方法紹介",
    date: "2025年10月末日",
    time: "20:00 - 21:00",
    venue: "オンライン",
    capacity: "100名",
    price: "無料",
    status: "終了",
  },
];
