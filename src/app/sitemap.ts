import { MetadataRoute } from "next";
import { courses } from "@/data/portfolioData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://auraartstudio.com";

  // Base routes
  const routes = ["", "/about", "/gallery", "/courses", "/blog", "/contact", "/registration", "/privacy", "/terms", "/refund"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })
  );

  // Dynamic course routes
  const courseRoutes = courses.map((course) => ({
    url: `${baseUrl}/courses/${course.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...routes, ...courseRoutes];
}
