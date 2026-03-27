"use client";

import { useTranslations } from "next-intl";

export default function UIShowcasesSection() {
  const t = useTranslations();

  const uiShowcases = [
    {
      title: "密码可见切换",
      description: "一键显示/隐藏密码，实时验证密码强度，友好的错误提示。",
      icon: "👁️",
    },
    {
      title: "表单实时验证",
      description: "Zod 驱动的表单校验，即时反馈，减少用户出错。",
      icon: "✅",
    },
    {
      title: "多语言切换",
      description: "流畅的语言切换动画，路由级国际化，SEO 友好。",
      icon: "🌐",
    },
    {
      title: "暗色主题",
      description: "精心设计的暗色配色方案，减轻眼部疲劳，专注编码。",
      icon: "🌙",
    },
  ];

  const colors = [
    { accent: "#f472b6", glow: "#f472b640" },
    { accent: "#ec4899", glow: "#ec489940" },
    { accent: "#38bdf8", glow: "#38bdf840" },
    { accent: "#0ea5e9", glow: "#0ea5e940" },
  ];

  return (
    <section className="relative z-10 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#f472b6]/10 via-[#ec4899]/10 to-[#38bdf8]/10 border border-white/10 rounded-full mb-6">
            <span className="w-2 h-2 bg-gradient-to-r from-[#f472b6] to-[#38bdf8] rounded-full animate-pulse" />
            <span className="text-sm text-gradient font-medium">UI 体验</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Space_Grotesk'] text-white">
            <span className="text-[#f472b6]">精致的</span>
            <span className="text-white">界面设计</span>
          </h2>
          <p className="text-[#a1a1aa] text-lg max-w-2xl mx-auto">
            每一个细节都经过精心打磨，为用户提供流畅愉悦的交互体验
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {uiShowcases.map((showcase, index) => {
            const color = colors[index];
            const borderColors = [
              "hover:border-[#f472b6]/30",
              "hover:border-[#ec4899]/30",
              "hover:border-[#38bdf8]/30",
              "hover:border-[#0ea5e9]/30",
            ];

            return (
              <div
                key={index}
                className={`card-cyber p-6 rounded-2xl text-center group hover:scale-105 transition-all ${borderColors[index]}`}
              >
                <div
                  className="text-4xl mb-4 group-hover:scale-110 transition-transform"
                  style={{ filter: `drop-shadow(0 0 12px ${color.glow})` }}
                >
                  {showcase.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-white transition-colors">
                  {showcase.title}
                </h3>
                <p className="text-sm text-[#71717a]">{showcase.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
