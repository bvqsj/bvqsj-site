import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/adhesion", "/documents", "/mentions-legales"].map((path) => ({
    url: `${SITE.url}${path}`,
  }));
}
