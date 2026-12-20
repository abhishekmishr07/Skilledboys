import { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/constants";
import { SITE_URL } from "@/lib/seo";

const CORE_ROUTES = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/categories", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/areas", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
];

const CITY_SLUGS: Record<string, string> = {
  noida: "noida",
  "greater noida": "greater-noida",
  "greater-noida": "greater-noida",
  delhi: "delhi",
  gurgaon: "gurgaon",
  gurugram: "gurgaon",
  ghaziabad: "ghaziabad",
  faridabad: "faridabad",
};

function toSlug(value: string): string {
  return value.trim().toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = CORE_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${SITE_URL}/services/${toSlug(category.id || category.category)}`,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  // Include city/service pages only when the live directory contains a matching professional.
  let localServiceRoutes: MetadataRoute.Sitemap = [];
  let workerRoutes: MetadataRoute.Sitemap = [];

  try {
    const response = await fetch("https://skilledboys.onrender.com/api/workers", {
      next: { revalidate: 3600 },
    });

    if (response.ok) {
      const workers: Array<Record<string, unknown>> = await response.json();
      if (Array.isArray(workers)) {
        const combinations = new Set<string>();

        for (const worker of workers) {
          const workerCategory = typeof worker.category === "string" ? worker.category.trim().toLowerCase() : "";
          const matchedCategory = CATEGORIES.find(
            (item) => item.category.toLowerCase() === workerCategory || item.id === toSlug(workerCategory) || workerCategory.startsWith(item.category.toLowerCase())
          );
          const category = matchedCategory?.id || "";
          const rawLocation = typeof worker.location === "string" ? worker.location.trim().toLowerCase() : "";
          const locationEntry = Object.entries(CITY_SLUGS).sort(([a], [b]) => b.length - a.length).find(([cityName]) =>
            rawLocation === cityName || rawLocation.startsWith(`${cityName},`) ||
            rawLocation.startsWith(`${cityName} `) || rawLocation.includes(` ${cityName}`)
          );
          const location = locationEntry?.[1];
          const id = worker._id || worker.id;

          if (worker.isActive !== false && category && location) combinations.add(`${category}/${location}`);
          if (worker.isActive !== false && (typeof id === "string" || typeof id === "number")) {
            workerRoutes.push({
              url: `${SITE_URL}/workers/${encodeURIComponent(String(id))}`,
              changeFrequency: "weekly",
              priority: 0.65,
            });
          }
        }

        localServiceRoutes = Array.from(combinations).map((combination) => ({
          url: `${SITE_URL}/services/${combination}`,
          changeFrequency: "weekly",
          priority: 0.8,
        }));
      }
    }
  } catch (error) {
    console.warn("Sitemap: unable to load live directory records.", error);
  }

  return [...staticRoutes, ...categoryRoutes, ...localServiceRoutes, ...workerRoutes];
}
