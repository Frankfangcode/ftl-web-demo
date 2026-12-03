import type { Metadata } from "next";
import { SupportPage } from "@/components/support/SupportPage";

export const metadata: Metadata = {
  title: "2027 支持會員",
  description:
    "政大金融科技創新實驗室（FTL）第一次對外開放支持會員：認識我們、2027 年的金融科技教育計畫、三級方案，以及從登記到收到感謝狀的完整流程。",
};

export default function Page() {
  return <SupportPage />;
}
