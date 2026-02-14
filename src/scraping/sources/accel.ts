import type { ScrapedCompany } from "../types";

interface AccelNextData {
  props?: {
    pageProps?: {
      companies?: Array<{
        name: string;
        slug: string;
        description?: string;
        website?: string;
        logo?: string;
      }>;
    };
  };
}

export async function scrapeAccelPortfolio(): Promise<ScrapedCompany[]> {
  try {
    const res = await fetch("https://jobs.accel.com/", {
      next: { revalidate: 0 },
    });

    if (!res.ok) {
      throw new Error(`Accel fetch error: ${res.status}`);
    }

    const html = await res.text();

    // Extract __NEXT_DATA__ JSON
    const match = html.match(
      /<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s
    );
    if (!match) {
      console.warn("Could not find __NEXT_DATA__ on Accel page");
      return [];
    }

    const nextData: AccelNextData = JSON.parse(match[1]);
    const companies = nextData.props?.pageProps?.companies ?? [];

    return companies.map((c) => ({
      name: c.name,
      slug: c.slug.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      description: c.description,
      website: c.website,
      logoUrl: c.logo,
    }));
  } catch (err) {
    console.error("Accel scrape error:", err);
    return [];
  }
}
