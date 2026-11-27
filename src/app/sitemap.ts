import type { MetadataRoute } from "next"
import { site } from "@/config/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/products", "/industries", "/process", "/faq", "/contact"]
  return paths.map((path) => ({
    url: `${site.url}${path || "/"}`,
  }))
}
