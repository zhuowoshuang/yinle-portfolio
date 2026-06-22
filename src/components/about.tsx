"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { yinziImages } from "@/data/images";

export function About() {
  return (
    <section className="py-24 md:py-36 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-[13px] uppercase tracking-[0.2em] text-[#94A3B8] mb-16"
        >
          About
        </motion.p>

        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-start">
          {/* Portrait with proof label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full md:w-2/5 shrink-0"
          >
            <div className="relative">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
                <img src={yinziImages.portrait} alt="银了" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-3 left-6 right-6 px-4 py-2.5 bg-white/90 backdrop-blur-sm rounded-xl shadow-sm border border-[#E8E4DD]">
                <p className="text-[12px] text-[#64748B] text-center">
                  <span className="text-[#38BDF8] font-medium">个人形象</span> · 7年内容操盘，12年写作经历
                </p>
              </div>
            </div>
          </motion.div>

          {/* Short bio */}
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="text-[18px] md:text-[20px] leading-[2] text-[#475569] font-light mb-8"
            >
              {profile.bio}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              viewport={{ once: true }}
              className="text-[18px] md:text-[20px] leading-[2] text-[#475569] font-light mb-10"
            >
              {profile.now}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex gap-10"
            >
              {profile.stats.map((stat, i) => (
                <div key={i}>
                  <p className="text-[32px] font-bold text-[#1E293B] leading-none mb-1">{stat.value}</p>
                  <p className="text-[12px] text-[#94A3B8] tracking-wide">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
