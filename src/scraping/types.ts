export interface ScrapedJob {
  sourceId: string;
  title: string;
  description?: string;
  location?: string;
  department?: string;
  applyUrl: string;
  workType?: "remote" | "hybrid" | "onsite" | "unspecified";
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  salaryInterval?: string;
  sourceUrl?: string;
}

export interface ScrapeResult {
  added: number;
  updated: number;
  expired: number;
  errors: string[];
}

export interface ScrapedCompany {
  name: string;
  slug: string;
  description?: string;
  website?: string;
  logoUrl?: string;
  leverSlug?: string;
  greenhouseSlug?: string;
}
