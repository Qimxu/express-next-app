const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 确保静态文件正确生成
  images: {
    unoptimized: true,
  },
  // 禁用严格模式以避免双重渲染问题
  reactStrictMode: false,
  // 禁用 Turbopack（使用 Webpack）避免自定义 server 兼容性问题
  webpack: (config) => {
    return config;
  },
};

module.exports = withNextIntl(nextConfig);
