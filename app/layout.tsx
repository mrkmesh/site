import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mrkmesh.com"),
  title: "MRK — 开放的私网中继基础设施",
  description:
    "MRK 是面向 VPN、代理与远程访问应用的无许可 WSS 中继网络，以端到端加密传输不透明字节，并通过专用账本完成节点结算。",
  openGraph: {
    title: "MRK — 开放的私网中继基础设施",
    description: "端到端传输不透明字节，用一条专用结算账本连接节点、价格与信任。",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "MRK 开放的私网中继基础设施" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MRK — 开放的私网中继基础设施",
    description: "端到端传输不透明字节，用一条专用结算账本连接节点、价格与信任。",
    images: ["/og.png"],
  },
  icons: {
    icon: "/meerkat-logo.png",
    shortcut: "/meerkat-logo.png",
    apple: "/meerkat-logo.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
