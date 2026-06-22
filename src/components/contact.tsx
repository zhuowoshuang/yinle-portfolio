"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { yinziImages } from "@/data/images";
import { MessageCircle, Copy, Check } from "lucide-react";
import { useState } from "react";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={handleCopy} aria-label={copied ? "已复制" : "复制微信号"}
      className="inline-flex items-center gap-1.5 text-[12px] text-[#64748B] hover:text-[#0EA5E9] transition-colors ml-3">
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? "已复制" : "复制"}
    </button>
  );
}

export function Contact() {
  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      {/* Background image with sky blue overlay */}
      <div className="absolute inset-0">
        <img src={yinziImages.contact} alt="银了户外访谈场景" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E293B]/60 to-[#1E293B]/75" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <p className="text-[13px] uppercase tracking-[0.2em] text-white/50 mb-4">Contact</p>
          <h2 className="text-[32px] md:text-[44px] font-bold text-white mb-4">
            如果你也想把内容变成增长系统
          </h2>
          <p className="text-[16px] text-white/70 max-w-xl mx-auto leading-relaxed">
            适合内容创业者、服务型 To B 用户、知识博主、创始人和想做个人IP的个体。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {profile.services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="group p-7 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/15 hover:border-white/25 transition-all duration-300 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4 group-hover:bg-[#38BDF8]/20 transition-colors">
                <span className="text-[14px] font-bold text-white/80">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="text-[16px] font-bold text-white mb-1">{s.title}</h3>
              <p className="text-[13px] text-white/60">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-5 px-8 py-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/15">
            <div className="w-12 h-12 rounded-full bg-[#38BDF8]/20 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <p className="text-[12px] text-white/50 mb-0.5">添加微信，开启合作</p>
              <div className="flex items-center">
                <p className="text-[20px] text-white font-bold tracking-wide">{profile.wechat}</p>
                <CopyButton text={profile.wechat} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
