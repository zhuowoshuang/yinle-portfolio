"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/navigation";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#FEFCF9]/85 backdrop-blur-xl border-b border-[#E8E4DD]/60 shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-[13px] font-semibold transition-colors duration-300 ${
              scrolled ? "bg-[#38BDF8] text-white group-hover:bg-[#0EA5E9]" : "bg-[#38BDF8]/10 text-[#38BDF8] group-hover:bg-[#38BDF8] group-hover:text-white"
            }`}>
              银
            </span>
            <span className={`text-[16px] font-semibold hidden sm:inline transition-colors duration-300 ${scrolled ? "text-[#1E293B]" : "text-[#1E293B]"}`}>
              银了
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className={`px-3 py-2 text-[13px] transition-colors duration-200 tracking-wide rounded-lg ${
                scrolled ? "text-[#64748B] hover:text-[#1E293B] hover:bg-[#F0F9FF]" : "text-[#94A3B8] hover:text-[#38BDF8] hover:bg-[#38BDF8]/5"
              }`}>
                {item.label}
              </a>
            ))}
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "关闭菜单" : "打开菜单"} aria-expanded={mobileOpen}
            className={`md:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
              scrolled ? "text-[#1E293B] hover:bg-[#F0F9FF]" : "text-[#64748B] hover:bg-[#38BDF8]/5"
            }`}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-[#1E293B]/10 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }} className="fixed top-0 right-0 bottom-0 z-50 w-[280px] bg-white shadow-2xl">
              <div className="p-6">
                <div className="flex justify-end mb-8">
                  <button onClick={() => setMobileOpen(false)} aria-label="关闭菜单"
                    className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#F0F9FF] transition-colors">
                    <X className="w-5 h-5 text-[#1E293B]" />
                  </button>
                </div>
                <div className="flex flex-col">
                  {navItems.map((item, index) => (
                    <motion.a key={item.href} href={item.href} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.06 }} onClick={() => setMobileOpen(false)}
                      className="text-[18px] font-light text-[#1E293B] py-3.5 border-b border-[#E8E4DD] hover:text-[#38BDF8] transition-colors">
                      {item.label}
                    </motion.a>
                  ))}
                </div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-12 pt-6 border-t border-[#E8E4DD]">
                  <p className="text-[12px] text-[#94A3B8] leading-relaxed">
                    内容驱动的个人IP构建者<br />用内容系统放大个体影响力
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
