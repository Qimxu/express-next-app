"use client";

import { useTranslations } from "next-intl";

export default function CoreFeaturesSection() {
  const t = useTranslations();

  const coreFeatures = [
    {
      icon: "🚀",
      title: "轻量高效",
      description: "没有沉重的 ORM 和复杂的抽象，直接操作 SQL，性能最大化。",
      highlight: "零 ORM  overhead",
      problem: "传统 ORM 隐藏复杂查询，性能难以优化",
      solution: "原生 SQL + 连接池，查询速度提升 40%",
    },
    {
      icon: "🎯",
      title: "原生 SQL",
      description: "直接使用 mysql2 驱动，参数化查询防止注入，事务支持完善。",
      highlight: "完整 SQL 控制权",
      problem: "ORM 生成的 SQL 难以调优",
      solution: "手写 SQL，索引优化随心所欲",
    },
    {
      icon: "🔒",
      title: "安全认证",
      description: "JWT + Redis 双保险，Token 黑名单机制，支持多设备登录管理。",
      highlight: "企业级安全",
      problem: "单一 Token 无法失效，安全隐患大",
      solution: "Refresh Token 轮换 + 黑名单机制",
    },
    {
      icon: "✨",
      title: "现代前端",
      description:
        "Next.js App Router + React Server Components，首屏加载飞快。",
      highlight: "极致用户体验",
      problem: "传统 CSR 首屏白屏时间长",
      solution: "SSR + 流式传输，秒开首屏",
    },
  ];

  return (
    <section id="core-features" className="relative z-10 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#f472b6]/10 via-[#ec4899]/10 to-[#38bdf8]/10 border border-white/10 rounded-full mb-6">
            <span className="w-2 h-2 bg-gradient-to-r from-[#f472b6] to-[#38bdf8] rounded-full animate-pulse" />
            <span className="text-sm text-gradient font-medium">
              为什么选择我们
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Space_Grotesk'] text-white">
            <span className="text-[#f472b6]">设计</span>
            <span className="text-white">哲学</span>
          </h2>
          <p className="text-[#a1a1aa] text-lg max-w-2xl mx-auto">
            专注于解决实际开发痛点，让全栈开发回归简单与高效
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreFeatures.map((feature, index) => {
            // Alternate between pink and blue accent colors
            const isPink = index % 2 === 0;
            const accentColor = isPink ? "#f472b6" : "#38bdf8";
            const hoverColor = isPink ? "#f9a8d4" : "#7dd3fc";
            const borderClass = isPink
              ? "hover:border-[#f472b6]/30"
              : "hover:border-[#38bdf8]/30";
            const solutionColor = isPink ? "text-[#f472b6]" : "text-[#38bdf8]";
            const highlightColor = isPink ? "text-[#f9a8d4]" : "text-[#7dd3fc]";

            return (
              <div
                key={index}
                className={`card-cyber p-8 rounded-2xl group ${borderClass} transition-all duration-300`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="text-4xl group-hover:scale-110 transition-transform"
                    style={{ filter: `drop-shadow(0 0 8px ${accentColor}40)` }}
                  >
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-white transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-[#a1a1aa] leading-relaxed mb-4">
                      {feature.description}
                    </p>
                    <div className="space-y-3 mb-4">
                      <div className="flex items-start gap-2 text-sm">
                        <span className="text-[#52525b] font-medium flex-shrink-0">
                          痛点:
                        </span>
                        <span className="text-[#71717a]">
                          {feature.problem}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-sm">
                        <span
                          className={`${solutionColor} font-medium flex-shrink-0`}
                        >
                          解决:
                        </span>
                        <span className="text-[#71717a]">
                          {feature.solution}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`flex items-center gap-2 text-sm ${highlightColor}`}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature.highlight}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
