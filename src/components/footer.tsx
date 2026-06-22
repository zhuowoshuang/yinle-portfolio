import { profile } from "@/data/profile";
import { navItems } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="py-16 px-6 bg-[#FEF9EF]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-12">
          <div className="max-w-xs">
            <p className="text-[24px] font-bold text-[#1E293B] mb-3">银了</p>
            <p className="text-[14px] text-[#64748B] leading-relaxed">{profile.signature}</p>
            <p className="text-[13px] text-[#94A3B8] mt-4">微信：{profile.wechat}</p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#94A3B8] mb-4">导航</p>
              <div className="flex flex-col gap-3">
                {navItems.map((link) => (
                  <a key={link.href} href={link.href} className="text-[13px] text-[#64748B] hover:text-[#38BDF8] transition-colors">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#94A3B8] mb-4">平台</p>
              <div className="flex flex-col gap-3">
                {[
                  { name: "小红书", desc: "银了 / 销冠银了 / 银了AIP" },
                  { name: "视频号", desc: "8个账号同步运营" },
                  { name: "公众号", desc: "银了的商业IP日记 / 慧银了" },
                  { name: "小绿书", desc: "全账号同步分发" },
                ].map((p) => (
                  <div key={p.name}>
                    <p className="text-[13px] text-[#64748B]">{p.name}</p>
                    <p className="text-[11px] text-[#94A3B8]">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#E8E4DD] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-[#94A3B8]">© 2026 银了. All rights reserved.</p>
          <p className="text-[12px] text-[#94A3B8]">期待与同频者，携手富贵</p>
        </div>
      </div>
    </footer>
  );
}
