import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "银了 | 内容驱动的个人IP构建者",
  description:
    "用内容系统放大个体影响力。7年内容营销经验，专注陪跑副业搞钱型个体、服务型To B用户、知识博主。",
  keywords: ["银了", "个人IP", "内容营销", "商业IP", "一人公司"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
