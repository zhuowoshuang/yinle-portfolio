"use client";

import { motion } from "framer-motion";

const quotes = [
  { text: "你的表达，就是你的定价。", tint: "bg-[#FEF9EF] border-[#F5E6C8]" },
  { text: "内容不是表达工具，而是增长结构。", tint: "bg-[#F3EEFF] border-[#E0D4FF]" },
  { text: "真正能赚到钱的人，都是先把自己活成了系统。", tint: "bg-[#E0F2FE] border-[#BAE6FD]" },
  { text: "你可以弱，但你不能孱弱。", tint: "bg-[#FEF9EF] border-[#F5E6C8]" },
  { text: "销售终局是离职。", tint: "bg-[#F3EEFF] border-[#E0D4FF]" },
  { text: "一人公司最难的，不是技能，而是稳定地活下去。", tint: "bg-[#E0F2FE] border-[#BAE6FD]" },
  { text: "有钱人买头等舱，买的是一段不被打扰的专注时间。", tint: "bg-[#FEF9EF] border-[#F5E6C8]" },
  { text: "AI能帮你提速，却代替不了深度。", tint: "bg-[#F3EEFF] border-[#E0D4FF]" },
  { text: "混乱不会给你机会，只有在混乱里保持安静的人，才看得见机会。", tint: "bg-[#E0F2FE] border-[#BAE6FD]" },
  { text: "先把自己养顺了，再谈去爱谁、成全谁、改变什么世界。", tint: "bg-[#FEF9EF] border-[#F5E6C8]" },
];

export function Observations() {
  return (
    <section className="py-24 md:py-36 px-6 bg-gradient-to-b from-[#F3EEFF]/20 to-[#FEFCF9] relative overflow-hidden">
      <div aria-hidden="true" className="absolute top-12 left-[8%] text-[180px] md:text-[260px] font-serif text-[#E8E4DD]/25 leading-none select-none pointer-events-none">
        &ldquo;
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-[13px] uppercase tracking-[0.2em] text-[#94A3B8] mb-16"
        >
          Observations
        </motion.p>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
          {quotes.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              viewport={{ once: true, margin: "-30px" }}
              className={`break-inside-avoid p-6 rounded-2xl border ${item.tint} hover:shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-300`}
            >
              <p className="text-[17px] md:text-[18px] font-semibold text-[#1E293B] leading-relaxed tracking-tight">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
