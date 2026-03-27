"use client";

import { useTranslations } from "next-intl";

export default function FeaturesSection() {
  const t = useTranslations();

  const features = [
    {
      icon: "⚡",
      title: "Express.js 后端",
      description:
        "轻量级、高性能的 Node.js 后端框架，中间件机制灵活，生态系统成熟稳定。",
    },
    {
      icon: "▲",
      title: "Next.js 16 前端",
      description:
        "React 框架的最新版本，支持 App Router、Server Components 和流式渲染。",
    },
    {
      icon: "🗄️",
      title: "原生 SQL 操作",
      description:
        "使用 mysql2 直接操作数据库，无 ORM 性能损耗，SQL 完全可控。",
    },
    {
      icon: "🔐",
      title: "JWT 认证体系",
      description:
        "完整的登录、注册、密码重置流程，Access + Refresh 双 Token 机制。",
    },
    {
      icon: "🌍",
      title: "国际化支持",
      description: "基于 next-intl 的多语言方案，路由级语言切换，SSR 友好。",
    },
    {
      icon: "🔷",
      title: "TypeScript 全栈",
      description: "从前端到后端完整的类型支持，开发体验流畅，错误提前发现。",
    },
  ];

  return (
    <section id="features" className="relative z-10 py-24 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#f472b6]/10 via-[#ec4899]/10 to-[#38bdf8]/10 border border-white/10 rounded-full mb-6">
            <span className="w-2 h-2 bg-gradient-to-r from-[#f472b6] to-[#38bdf8] rounded-full animate-pulse" />
            <span className="text-sm text-gradient font-medium">功能亮点</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Space_Grotesk'] text-white">
            <span className="text-[#f472b6]">核心</span>
            <span className="text-white">技术栈</span>
          </h2>
          <p className="text-[#a1a1aa] text-lg max-w-2xl mx-auto">
            精选现代 Web 开发中最优秀的工具与框架，打造高效开发体验
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            // Alternate accent colors: pink for Express-related (0, 3), blue for others
            const isPink = index === 0 || index === 3;
            const accentColor = isPink ? "#f472b6" : "#38bdf8";
            const hoverColor = isPink
              ? "group-hover:text-[#f9a8d4]"
              : "group-hover:text-[#7dd3fc]";
            const borderClass = isPink
              ? "hover:border-[#f472b6]/30"
              : "hover:border-[#38bdf8]/30";

            return (
              <div
                key={index}
                className={`card-cyber p-8 rounded-2xl group ${borderClass} transition-all duration-300`}
              >
                <div
                  className="text-4xl mb-4 group-hover:scale-110 transition-transform"
                  style={{ filter: `drop-shadow(0 0 10px ${accentColor}50)` }}
                >
                  {feature.icon}
                </div>
                <h3
                  className={`text-xl font-semibold mb-3 text-white ${hoverColor} transition-colors`}
                >
                  {feature.title}
                </h3>
                <p className="text-[#a1a1aa] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
