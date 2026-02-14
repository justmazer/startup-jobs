import type { ScrapedJob } from "../types";

interface GreenhouseJob {
  id: number;
  title: string;
  content?: string;
  absolute_url: string;
  location: {
    name: string;
  };
  departments: Array<{ name: string }>;
  offices: Array<{ name: string; location: string }>;
  metadata?: Array<{
    name: string;
    value: string | number | null;
    value_type: string;
  }>;
}

interface GreenhouseResponse {
  jobs: GreenhouseJob[];
}

function detectWorkType(
  locationName: string
): "remote" | "hybrid" | "onsite" | "unspecified" {
  const lower = locationName.toLowerCase();
  if (lower.includes("remote")) return "remote";
  if (lower.includes("hybrid")) return "hybrid";
  return "unspecified";
}

function extractSalary(metadata?: GreenhouseJob["metadata"]) {
  if (!metadata) return {};

  const salaryField = metadata.find(
    (m) =>
      m.name.toLowerCase().includes("salary") ||
      m.name.toLowerCase().includes("compensation")
  );

  if (!salaryField || !salaryField.value) return {};

  const valueStr = String(salaryField.value);
  const rangeMatch = valueStr.match(
    /\$?([\d,]+)\s*[-–]\s*\$?([\d,]+)/
  );
  if (rangeMatch) {
    return {
      salaryMin: parseInt(rangeMatch[1].replace(/,/g, ""), 10),
      salaryMax: parseInt(rangeMatch[2].replace(/,/g, ""), 10),
      salaryCurrency: "USD",
      salaryInterval: "yearly",
    };
  }

  return {};
}

export async function scrapeGreenhouse(slug: string): Promise<ScrapedJob[]> {
  const res = await fetch(
    `https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(slug)}/jobs?content=true`,
    { next: { revalidate: 0 } }
  );

  if (!res.ok) {
    throw new Error(`Greenhouse API error for ${slug}: ${res.status}`);
  }

  const data: GreenhouseResponse = await res.json();

  return data.jobs.map((j) => {
    const salary = extractSalary(j.metadata);

    return {
      sourceId: String(j.id),
      title: j.title,
      description: j.content,
      location: j.location.name,
      department: j.departments[0]?.name,
      applyUrl: j.absolute_url,
      workType: detectWorkType(j.location.name),
      sourceUrl: j.absolute_url,
      ...salary,
    };
  });
}
