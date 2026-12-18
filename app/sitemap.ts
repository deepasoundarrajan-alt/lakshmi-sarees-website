
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/contact",
    "/cotton-sarees",
    "/pattu-sarees",
    "/georgette-sarees",
    "/designer-sarees",
    "/blog",
    "/blog/cotton-vs-pattu-vs-georgette",
    "/blog/how-to-style-pattu-saree",
  ];

  return routes.map((route) => ({
    url: `${site.origin}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : route === "/blog" ? 0.9 : 0.8,
  }));
}
