"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function CodeExamplesSection() {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState(0);

  const codeExamples = [
    {
      title: "原生 SQL 查询",
      code: `// 使用连接池执行查询
const [users] = await db.query<UserRow[]>(
  'SELECT id, name, email FROM users WHERE status = ?',
  ['active']
);

// 事务支持
await db.transaction(async (conn) => {
  await conn.execute('UPDATE accounts SET balance = balance - ? WHERE id = ?', [100, fromId]);
  await conn.execute('UPDATE accounts SET balance = balance + ? WHERE id = ?', [100, toId]);
});`,
    },
    {
      title: "JWT 认证中间件",
      code: `// Express 认证中间件
export const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.slice(7);

  // 检查 Token 是否在黑名单
  const isBlacklisted = await redis.isTokenBlacklisted(token);
  if (isBlacklisted) {
    throw new UnauthorizedException('Token 已失效');
  }

  req.user = verifyAccessToken(token);
  next();
};`,
    },
    {
      title: "统一 API 响应",
      code: `// 标准化响应结构
{
  "code": 200,
  "data": {
    "users": [...],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 100
    }
  },
  "message": "success",
  "timestamp": "2024-01-15T08:30:00.000Z",
  "path": "/api/users"
}`,
    },
  ];

  return (
    <section className="relative z-10 py-24 px-6 bg-white/[0.01]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#f472b6]/10 via-[#ec4899]/10 to-[#38bdf8]/10 border border-white/10 rounded-full mb-6">
            <span className="w-2 h-2 bg-gradient-to-r from-[#f472b6] to-[#38bdf8] rounded-full animate-pulse" />
            <span className="text-sm text-gradient font-medium">代码示例</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Space_Grotesk'] text-white">
            <span className="text-[#f472b6]">简洁</span>
            <span className="text-white">的代码风格</span>
          </h2>
          <p className="text-[#a1a1aa] text-lg">
            直观、清晰的 API 设计，让开发成为一种享受
          </p>
        </div>

        <div className="card-cyber rounded-2xl overflow-hidden border-gradient-tech">
          <div className="flex border-b border-white/10">
            {codeExamples.map((example, index) => {
              const colors = ["#f472b6", "#ec4899", "#38bdf8"];
              const accentColor = colors[index];
              const isActive = activeTab === index;

              return (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`flex-1 px-6 py-4 text-sm font-medium transition-all ${
                    isActive
                      ? "border-b-2"
                      : "text-[#71717a] hover:text-[#a1a1aa]"
                  }`}
                  style={{
                    color: isActive ? accentColor : undefined,
                    backgroundColor: isActive ? `${accentColor}10` : undefined,
                    borderColor: isActive ? accentColor : undefined,
                  }}
                >
                  {example.title}
                </button>
              );
            })}
          </div>
          <div className="p-6 bg-[#050505]">
            <pre className="text-sm text-[#a1a1aa] font-mono leading-relaxed overflow-x-auto">
              <code>{codeExamples[activeTab].code}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
