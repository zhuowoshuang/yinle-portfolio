"use client";

import { motion } from "framer-motion";
import { yinziImages } from "@/data/images";

const proofs = [
  {
    image: yinziImages.production,
    label: "内容生产现场",
    proof: "证明内容不是空谈，来自真实的选题、拍摄与制作流程",
  },
  {
    image: yinziImages.distribution,
    label: "商业访谈现场",
    proof: "证明具备真实商业内容项目经验，包括访谈、拍摄与团队协作",
  },
  {
    image: yinziImages.contact,
    label: "户外深度访谈",
    proof: "证明线下访谈与内容共建能力，把专业经验变成可传播的内容资产",
  },
];

export function Proof() {
  return (
    <section className="py-24 md:py-36 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-[13px] uppercase tracking-[0.2em] text-[#94A3B8] mb-16 text-center"
        >
          Proof
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {proofs.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.04)] group-hover:shadow-[0_8px_30px_rgba(56,189,248,0.1)] transition-shadow duration-300">
                <div className="aspect-[4/3]">
                  <img src={item.image} alt={item.label} className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/50 via-[#1E293B]/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-[15px] font-bold text-white mb-1">{item.label}</p>
                  <p className="text-[12px] text-white/80">{item.proof}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
