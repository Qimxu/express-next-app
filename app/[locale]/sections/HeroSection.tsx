"use client";

import { useTranslations, useLocale } from "next-intl";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "@/services/users";

const techStack = [
  { name: "Express.js", color: "#f472b6", tag: "Backend" },
  { name: "Next.js 16", color: "#38bdf8", tag: "Frontend" },
  { name: "TypeScript", color: "#7dd3fc", tag: "Language" },
  { name: "MySQL", color: "#fb7185", tag: "Database" },
  { name: "Redis", color: "#0ea5e9", tag: "Cache" },
  { name: "Tailwind", color: "#f472b6", tag: "Styling" },
  { name: "MySQL2", color: "#38bdf8", tag: "Driver" },
  { name: "Zod", color: "#ec4899", tag: "Validation" },
];

interface HeroSectionProps {
  user: User | null;
}

export default function HeroSection({ user }: HeroSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const isAuthenticated = !!user;

  return (
    <section className="relative z-10 min-h-screen flex items-center justify-center px-6 pt-16">
      <div
        className={`text-center max-w-5xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-gradient-to-r from-[#f472b6]/10 via-[#ec4899]/10 to-[#38bdf8]/10 border border-white/10 rounded-full animate-fade-in-up">
          <span className="w-2 h-2 bg-gradient-to-r from-[#f472b6] to-[#38bdf8] rounded-full animate-pulse" />
          <span className="text-sm text-gradient font-medium">
            开箱即用的全栈开发脚手架
          </span>
        </div>

        {/* Title - Express Pink + Next Blue */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight font-['Space_Grotesk'] animate-fade-in-up">
          <span className="text-[#f472b6]">Express</span>
          <span className="text-[#71717a]"> × </span>
          <span className="text-[#38bdf8]">Next.js</span>
        </h1>

        {/* Subtitle */}
        <p className="text-2xl md:text-3xl font-light mb-8 text-white/90 font-['Space_Grotesk'] animate-fade-in-up delay-100">
          全栈开发的<span className="text-gradient font-medium">甜蜜组合</span>
        </p>

        {/* Description */}
        <p className="text-lg md:text-xl text-[#a1a1aa] mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-100">
          轻量级 Node.js 后端与现代化 React 前端的完美融合。
          从认证到数据库，从国际化到部署，一切就绪，即刻启程。
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-200">
          {isAuthenticated ? (
            <>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f472b6] to-[#38bdf8] flex items-center justify-center text-white font-bold text-lg">
                    {user.name?.charAt(0).toUpperCase() ||
                      user.email?.charAt(0).toUpperCase() ||
                      "U"}
                  </div>
                  <div className="text-left">
                    <p className="text-white font-medium">
                      欢迎回来, {user.name || user.email}
                    </p>
                    <p className="text-sm text-[#71717a]">{user.email}</p>
                  </div>
                </div>
                <Link href={`/${locale}/dashboard`} className="btn-cyber">
                  进入控制台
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
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>
              </div>
            </>
          ) : (
            <>
              <Link href={`/${locale}/login`} className="btn-cyber">
                立即体验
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
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
              <a href="#features" className="btn-cyber-outline">
                了解更多
              </a>
            </>
          )}
        </div>

        {/* Tech Stack */}
        <div className="mt-16 pt-8 border-t border-white/5 animate-fade-in-up delay-300">
          <p className="font-['Space_Grotesk'] text-xs tracking-widest text-[#71717a] mb-4 uppercase">
            技术栈
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {techStack.map((tech, index) => {
              // Alternate between pink and blue hover effects
              const isPink = index % 2 === 0;
              const hoverBorder = isPink
                ? "hover:border-[#f472b6]/40"
                : "hover:border-[#38bdf8]/40";
              const hoverBg = isPink
                ? "hover:bg-[#f472b6]/5"
                : "hover:bg-[#38bdf8]/5";
              const glowColor = tech.color;

              return (
                <div
                  key={tech.name}
                  className={`flex items-center gap-2 px-4 py-2 bg-white/[0.03] border border-white/[0.06] ${hoverBorder} ${hoverBg} transition-all duration-300 rounded-xl group`}
                >
                  <div
                    className="w-2 h-2 rounded-full group-hover:scale-125 transition-transform"
                    style={{
                      backgroundColor: glowColor,
                      boxShadow: `0 0 8px ${glowColor}`,
                    }}
                  />
                  <span className="text-sm font-medium text-[#a1a1aa] group-hover:text-white transition-colors">
                    {tech.name}
                  </span>
                  <span className="text-xs text-[#52525b] font-['Space_Grotesk'] group-hover:text-[#71717a] transition-colors">
                    {tech.tag}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
