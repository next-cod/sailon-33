import type { NextConfig } from "next";
import { metrikaId } from "./config/metrika";
import { widgetOrigin } from "./config/widget";

const counter = metrikaId ? " https://mc.yandex.ru" : "";
const counterData = metrikaId ? counter + " https://mc.yandex.com" : "";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  `script-src 'self' 'unsafe-inline' ${widgetOrigin}${counter}${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://webapi.saleonbot.ru https://crm.saleonbot.ru${counterData}`,
  "font-src 'self'",
  `connect-src 'self' https://webapi.saleonbot.ru wss://webapi.saleonbot.ru${counterData}${process.env.NODE_ENV === "development" ? " ws:" : ""}`,
  "media-src 'self' data: blob: https://webapi.saleonbot.ru https://crm.saleonbot.ru",
  "worker-src 'self' blob:",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  agentRules: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/figma/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=31536000" }],
      },
      {
        source: "/figma-exact/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=31536000" }],
      },
      {
        source: "/team/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=31536000" }],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 92],
    minimumCacheTTL: 31_536_000,
    deviceSizes: [320, 480, 640, 768, 960, 1200, 1700, 1920, 2560, 3840],
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
