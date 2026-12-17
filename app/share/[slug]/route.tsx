import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { pageIds, pageInfo } from "@/config/pages";
import { siteConfig } from "@/config/links";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return pageIds.map((slug) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pageIds.find((id) => id === slug);
  if (!page) return new Response(null, { status: 404 });

  const { label } = pageInfo(page);
  const logo = await readFile(join(process.cwd(), "public/figma/logo-header.png"));
  const long = label.length > 23;

  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
      padding: "64px 72px", background: "#0a241d", color: "white", fontWeight: 700,
    }}>
      <div style={{ position: "absolute", right: -120, top: -40, width: 590, height: 710, background: "#78d65b", display: "flex", borderRadius: "50%", transform: "rotate(-18deg)" }} />
      {/* The social preview renderer embeds the local logo directly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={"data:image/png;base64," + logo.toString("base64")} width={354} height={354} style={{ position: "absolute", right: 46, top: 138 }} />
      <div style={{ fontSize: 55, WebkitTextStroke: "1.5px #78d65b", letterSpacing: "-2px", color: "#78d65b" }}>{siteConfig.name}</div>
      <div style={{ fontSize: long ? 60 : 102, WebkitTextStroke: long ? "1.7px white" : "3px white", lineHeight: 1.06, letterSpacing: long ? "-2px" : "-3px", width: 630 }}>{label}</div>
      <div style={{ fontSize: 34, color: "#daebdf" }}>
        {page === "home" ? "Telegram, ВКонтакте, WhatsApp и сайт" : new URL(siteConfig.canonicalUrl).hostname}
      </div>
    </div>,
    {
      width: 1200, height: 630,
    },
  );
}
