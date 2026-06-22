"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { yinziImages } from "@/data/images";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#FEFCF9]">
      {/* Warm subtle gradient */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#FEF9EF] via-[#FEFCF9] to-[#F3EEFF]/30" />
      <div aria-hidden="true" className="absolute top-[20%] right-[15%] w-[400px] h-[400px] bg-[#38BDF8] rounded-full blur-[200px] opacity-[0.04]" />
      <div aria-hidden="true" className="absolute bottom-[10%] left-[10%] w-[300px] h-[300px] bg-[#F5E6C8] rounded-full blur-[180px] opacity-[0.08]" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-20 md:py-0 flex flex-col md:flex-row items-center gap-10 md:gap-16">
        {/* Left — name + tags only */}
        <div className="flex-1 text-center md:text-left">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[13px] text-[#94A3B8] font-medium tracking-wider mb-6"
          >
            内容操盘 · 个人IP · 商业表达
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[72px] md:text-[96px] lg:text-[120px] font-extrabold tracking-tight text-[#1E293B] leading-none mb-6"
          >
            银了
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-[20px] md:text-[24px] text-[#64748B] font-light mb-8"
          >
            用内容把一个人变成一套增长系统
          </motion.p>

          {/* Identity tags */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-2"
          >
            {["内容操盘", "个人IP", "商业表达", "私域获客", "多平台分发"].map((tag, i) => (
              <span key={i} className="px-3 py-1.5 text-[12px] text-[#64748B] bg-white border border-[#E8E4DD] rounded-full">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right — hero image */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="w-full md:w-[360px] lg:w-[400px] shrink-0"
        >
          <div className="relative">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
              <img src={yinziImages.hero} alt="银了线下演讲" className="w-full h-full object-cover" />
            </div>
            {/* Proof label */}
            <div className="absolute -bottom-3 left-6 right-6 px-4 py-2.5 bg-white/90 backdrop-blur-sm rounded-xl shadow-sm border border-[#E8E4DD]">
              <p className="text-[12px] text-[#64748B] text-center">
                <span className="text-[#38BDF8] font-medium">线下演讲</span> · 证明表达能力与IP训练经验
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown className="w-5 h-5 text-[#94A3B8]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
