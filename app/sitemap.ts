import type { MetadataRoute } from "next";
import { pageIds, pageInfo } from "@/config/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return pageIds.map((id) => ({ url: pageInfo(id).url }));
}
