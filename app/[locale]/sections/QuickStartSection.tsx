"use client";

import { useTranslations } from "next-intl";

export default function QuickStartSection() {
  const t = useTranslations();

  const steps = [
    {
      step: "01",
      title: "克隆项目",
      desc: "从 GitHub 克隆项目到本地，准备开始你的开发之旅",
      command: "git clone https://github.com/your/express-next-app.git",
    },
    {
      step: "02",
      title: "安装依赖",
      desc: "复制环境变量配置文件并安装所有依赖包",
      command: "cp .env.example .env && npm install",
    },
    {
      step: "03",
      title: "启动服务",
      desc: "使用 Docker 启动数据库和 Redis，然后运行数据库迁移",
      command: "docker-compose up -d && npm run db:migrate",
    },
  ];

  return (
    <section id="start" className="relative z-10 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#f472b6]/10 via-[#ec4899]/10 to-[#38bdf8]/10 border border-white/10 rounded-full mb-6">
            <span className="w-2 h-2 bg-gradient-to-r from-[#f472b6] to-[#38bdf8] rounded-full animate-pulse" />
            <span className="text-sm text-gradient font-medium">快速开始</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Space_Grotesk'] text-white">
            <span className="text-[#f472b6]">三步</span>
            <span className="text-white">启动项目</span>
          </h2>
          <p className="text-[#a1a1aa] text-lg">
            简单快捷的启动流程，五分钟内开始编码
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((item, index) => {
            // Alternate accent colors: pink, rose, blue
            const colors = [
              { accent: "#f472b6", hover: "#f9a8d4", code: "text-[#f9a8d4]" },
              { accent: "#ec4899", hover: "#f472b6", code: "text-[#f472b6]" },
              { accent: "#38bdf8", hover: "#7dd3fc", code: "text-[#7dd3fc]" },
            ];
            const color = colors[index];
            const borderClass =
              index === 0
                ? "hover:border-[#f472b6]/30"
                : index === 1
                  ? "hover:border-[#ec4899]/30"
                  : "hover:border-[#38bdf8]/30";

            return (
              <div
                key={index}
                className={`card-cyber rounded-2xl p-6 group ${borderClass} transition-all`}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div
                    className="text-4xl font-bold font-['Space_Grotesk'] w-16 flex-shrink-0 transition-colors"
                    style={{ color: `${color.accent}30` }}
                  >
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-1 text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[#71717a] text-sm mb-3">{item.desc}</p>
                  </div>
                  {item.command && (
                    <div className="md:w-auto">
                      <code
                        className={`px-4 py-2 bg-[#050505] border border-white/[0.06] rounded-lg text-sm ${color.code} font-mono`}
                      >
                        {item.command}
                      </code>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://github.com/your/express-next-app"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyber"
          >
            查看 GitHub
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
