import type { ScrapedJob } from "../types";

interface LeverPosting {
  id: string;
  text: string;
  descriptionPlain?: string;
  categories: {
    commitment?: string;
    department?: string;
    location?: string;
    team?: string;
  };
  hostedUrl: string;
  applyUrl: string;
  workplaceType?: string;
  salaryRange?: {
    min: number;
    max: number;
    currency: string;
    interval: string;
  };
}

function mapWorkType(
  workplaceType?: string,
  commitment?: string
): "remote" | "hybrid" | "onsite" | "unspecified" {
  const wp = (workplaceType || "").toLowerCase();
  const cm = (commitment || "").toLowerCase();

  if (wp.includes("remote") || cm.includes("remote")) return "remote";
  if (wp.includes("hybrid")) return "hybrid";
  if (wp.includes("onsite") || wp.includes("on-site")) return "onsite";
  return "unspecified";
}

export async function scrapeLever(slug: string): Promise<ScrapedJob[]> {
  const res = await fetch(
    `https://api.lever.co/v0/postings/${encodeURIComponent(slug)}?mode=json`,
    { next: { revalidate: 0 } }
  );

  if (!res.ok) {
    throw new Error(`Lever API error for ${slug}: ${res.status}`);
  }

  const postings: LeverPosting[] = await res.json();

  return postings.map((p) => ({
    sourceId: p.id,
    title: p.text,
    description: p.descriptionPlain,
    location: p.categories.location,
    department: p.categories.department || p.categories.team,
    applyUrl: p.hostedUrl,
    workType: mapWorkType(p.workplaceType, p.categories.commitment),
    salaryMin: p.salaryRange?.min,
    salaryMax: p.salaryRange?.max,
    salaryCurrency: p.salaryRange?.currency,
    salaryInterval: p.salaryRange?.interval,
    sourceUrl: p.hostedUrl,
  }));
}
