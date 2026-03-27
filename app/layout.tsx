import "./globals.css";
import { Metadata } from "next";
import { ReactNode } from "react";
import { Space_Grotesk, DM_Sans } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// 元数据配置
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001",
  ),
  title: {
    default: "ExpressNext - 全栈开发脚手架",
    template: "%s | ExpressNext",
  },
  description:
    "轻量级 Express + Next.js 全栈开发模板，开箱即用的认证、数据库和国际化方案",
  icons: {
    icon: "/static/logo.png",
    apple: "/static/logo.png",
  },
  openGraph: {
    title: "ExpressNext - 全栈开发脚手架",
    description:
      "轻量级 Express + Next.js 全栈开发模板，开箱即用的认证、数据库和国际化方案",
    images: ["/static/logo.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ExpressNext - 全栈开发脚手架",
    description:
      "轻量级 Express + Next.js 全栈开发模板，开箱即用的认证、数据库和国际化方案",
    images: ["/static/logo.png"],
  },
};

// 根布局 - 必须包含 html 和 body 标签
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${dmSans.variable}`}
    >
      <head>
        {/* Favicon */}
        <link rel="icon" type="image/png" href="/static/logo.png" />
        <link rel="shortcut icon" type="image/png" href="/static/logo.png" />
        <link rel="apple-touch-icon" href="/static/logo.png" />
        <link rel="apple-touch-icon-precomposed" href="/static/logo.png" />
        <meta name="msapplication-TileImage" content="/static/logo.png" />
        <meta name="msapplication-TileColor" content="#0a0a0a" />
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
