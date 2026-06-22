"use client";

import { motion } from "framer-motion";
import { ipAccounts } from "@/data/ips";

const cardTints = [
  "bg-[#FEF9EF] border-[#F5E6C8]",
  "bg-[#F3EEFF] border-[#E0D4FF]",
  "bg-[#E0F2FE] border-[#BAE6FD]",
  "bg-[#FEF9EF] border-[#F5E6C8]",
  "bg-[#F3EEFF] border-[#E0D4FF]",
  "bg-[#E0F2FE] border-[#BAE6FD]",
  "bg-[#FEF9EF] border-[#F3EEFF]",
];

export function Projects() {
  return (
    <section className="py-24 md:py-36 px-6 bg-[#FEFCF9]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-[13px] uppercase tracking-[0.2em] text-[#94A3B8] mb-4">IP Matrix</p>
          <h2 className="text-[36px] md:text-[48px] font-bold text-[#1E293B] mb-4">IP 账号矩阵</h2>
          <p className="text-[16px] text-[#64748B] max-w-xl leading-relaxed">
            8个IP账号，覆盖小红书、视频号、公众号、小绿书四端。每个账号对应一个人群、一个内容方向。
          </p>
        </motion.div>

        {/* 2 column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ipAccounts.map((ip, index) => {
            const tint = cardTints[index % cardTints.length];

            return (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                viewport={{ once: true, margin: "-40px" }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className={`group p-7 rounded-2xl border ${tint} hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 cursor-pointer`}
              >
                {/* Header */}
                <h3 className="text-[19px] font-bold text-[#1E293B] mb-1">{ip.name}</h3>
                <p className="text-[13px] text-[#38BDF8] font-medium mb-4">{ip.positioning}</p>

                {/* Audience */}
                <p className="text-[13px] text-[#64748B] mb-4">面向 {ip.audience}</p>

                {/* Themes */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {ip.themes.map((theme, ti) => (
                    <span key={ti} className="px-2.5 py-1 text-[11px] rounded-full bg-white/60 text-[#64748B] border border-white/80">
                      {theme}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <div className="border-t border-[#E8E4DD]/60 pt-4 space-y-2">
                  {ip.highlights.slice(0, 2).map((h, hi) => (
                    <p key={hi} className="text-[13px] text-[#64748B] leading-relaxed flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#38BDF8]/40 mt-2 shrink-0" />
                      {h}
                    </p>
                  ))}
                </div>

                {/* Platforms */}
                <div className="flex gap-2 mt-4">
                  {ip.platforms.map((p, pi) => (
                    <span key={pi} className="text-[10px] text-[#94A3B8] px-2 py-0.5 bg-white/50 border border-white/80 rounded">
                      {p}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
