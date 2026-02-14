import { MetadataRoute } from "next";
import { isMockMode } from "@/db/mock-data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://startupjobs.com";

  if (isMockMode()) {
    return [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: "hourly",
        priority: 1,
      },
    ];
  }

  const { db } = await import("@/db");
  const { companies } = await import("@/db/schema");
  const { eq } = await import("drizzle-orm");

  const allCompanies = await db
    .select({ slug: companies.slug, updatedAt: companies.updatedAt })
    .from(companies)
    .where(eq(companies.isActive, true));

  const companyPages = allCompanies.map((c) => ({
    url: `${baseUrl}/companies/${c.slug}`,
    lastModified: c.updatedAt,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1,
    },
    ...companyPages,
  ];
}
