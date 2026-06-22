"use client";

import { motion } from "framer-motion";

const stages = [
  { year: "大学", label: "靠内容旅居大半个中国，用写作撑起生活" },
  { year: "2019", label: "进入内容营销行业，做文案、做项目、做访谈" },
  { year: "2022", label: "上海疫情期间高压交付5个项目，沉淀内容操盘能力" },
  { year: "2024", label: "定居深广，开始陪跑创始人IP与个体内容增长" },
  { year: "2025", label: "同时运营8个IP账号，覆盖4个平台同步分发" },
  { year: "2026", label: "深耕GEO与AI内容赛道，探索一人公司新模型" },
];

export function Timeline() {
  return (
    <section className="py-24 md:py-36 px-6 bg-[#FEFCF9]">
      <div className="max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-[13px] uppercase tracking-[0.2em] text-[#94A3B8] mb-20"
        >
          Journey
        </motion.p>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[60px] md:left-[80px] top-0 bottom-0 w-px bg-gradient-to-b from-[#E8E4DD] via-[#BAE6FD] to-[#E8E4DD]" />

          <div className="space-y-12">
            {stages.map((stage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="flex items-start gap-6 md:gap-8"
              >
                <span className="text-[14px] font-mono text-[#38BDF8] font-semibold w-[48px] md:w-[64px] text-right shrink-0 pt-0.5">
                  {stage.year}
                </span>
                <div className="relative">
                  <div className="absolute -left-[14px] top-[8px] w-2.5 h-2.5 rounded-full bg-[#38BDF8] border-2 border-[#FEFCF9]" />
                  <p className="text-[17px] md:text-[19px] text-[#1E293B] font-light leading-relaxed pl-2">
                    {stage.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
