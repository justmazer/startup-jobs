import type { ScrapedCompany, ScrapedJob } from "../types";

interface YCCompany {
  id: number;
  name: string;
  slug: string;
  website?: string;
  one_liner?: string;
  logo_url?: string;
  jobs?: Array<{
    id: number;
    title: string;
    location: string;
    url: string;
    department?: string;
    remote?: boolean;
  }>;
}

export async function scrapeYCCompanies(): Promise<ScrapedCompany[]> {
  try {
    const res = await fetch("https://www.workatastartup.com/companies", {
      next: { revalidate: 0 },
    });

    if (!res.ok) {
      throw new Error(`YC fetch error: ${res.status}`);
    }

    const html = await res.text();

    // Extract window.JOBS_GLOBALS
    const match = html.match(
      /window\.JOBS_GLOBALS\s*=\s*(\{[\s\S]*?\});?\s*<\/script>/
    );
    if (!match) {
      console.warn("Could not find JOBS_GLOBALS on YC page");
      return [];
    }

    const data = JSON.parse(match[1]);
    const companies: YCCompany[] = data.companies || [];

    return companies.map((c) => ({
      name: c.name,
      slug: c.slug || c.name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      description: c.one_liner,
      website: c.website,
      logoUrl: c.logo_url,
    }));
  } catch (err) {
    console.error("YC scrape error:", err);
    return [];
  }
}

export async function scrapeYCJobs(): Promise<
  Array<{ company: ScrapedCompany; jobs: ScrapedJob[] }>
> {
  try {
    const res = await fetch("https://www.workatastartup.com/companies", {
      next: { revalidate: 0 },
    });

    if (!res.ok) {
      throw new Error(`YC fetch error: ${res.status}`);
    }

    const html = await res.text();

    const match = html.match(
      /window\.JOBS_GLOBALS\s*=\s*(\{[\s\S]*?\});?\s*<\/script>/
    );
    if (!match) return [];

    const data = JSON.parse(match[1]);
    const companies: YCCompany[] = data.companies || [];

    return companies
      .filter((c) => c.jobs && c.jobs.length > 0)
      .map((c) => ({
        company: {
          name: c.name,
          slug: c.slug || c.name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
          description: c.one_liner,
          website: c.website,
          logoUrl: c.logo_url,
        },
        jobs: (c.jobs || []).map((j) => ({
          sourceId: `yc-${j.id}`,
          title: j.title,
          location: j.location,
          applyUrl: j.url,
          department: j.department,
          workType: j.remote
            ? ("remote" as const)
            : ("unspecified" as const),
          sourceUrl: j.url,
        })),
      }));
  } catch (err) {
    console.error("YC jobs scrape error:", err);
    return [];
  }
}
