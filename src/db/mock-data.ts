import type { CompanyWithRelations } from "@/db/queries/companies";

const MOCK_COMPANIES: CompanyWithRelations[] = [
  {
    id: 1,
    name: "Vercel",
    slug: "vercel",
    description: "Develop. Preview. Ship. Creators of Next.js.",
    logoUrl: "https://logo.clearbit.com/vercel.com",
    website: "https://vercel.com",
    stage: "series-c",
    headcount: "500-1000",
    foundedYear: 2015,
    hqLocation: "San Francisco, CA",
    activeJobCount: 42,
    industries: [
      { id: 4, name: "Developer Tools", slug: "devtools" },
      { id: 10, name: "Infrastructure", slug: "infrastructure" },
    ],
    investors: [
      { id: 2, name: "Accel", slug: "accel" },
      { id: 1, name: "Sequoia Capital", slug: "sequoia" },
    ],
  },
  {
    id: 2,
    name: "Stripe",
    slug: "stripe",
    description: "Financial infrastructure for the internet.",
    logoUrl: "https://logo.clearbit.com/stripe.com",
    website: "https://stripe.com",
    stage: "series-d-plus",
    headcount: "5000+",
    foundedYear: 2010,
    hqLocation: "San Francisco, CA",
    activeJobCount: 156,
    industries: [
      { id: 2, name: "Fintech", slug: "fintech" },
      { id: 10, name: "Infrastructure", slug: "infrastructure" },
    ],
    investors: [
      { id: 1, name: "Sequoia Capital", slug: "sequoia" },
      { id: 4, name: "Andreessen Horowitz", slug: "a16z" },
    ],
  },
  {
    id: 3,
    name: "Anthropic",
    slug: "anthropic",
    description: "AI safety and research company.",
    logoUrl: "https://logo.clearbit.com/anthropic.com",
    website: "https://anthropic.com",
    stage: "series-d-plus",
    headcount: "1000-5000",
    foundedYear: 2021,
    hqLocation: "San Francisco, CA",
    activeJobCount: 89,
    industries: [{ id: 1, name: "AI / Machine Learning", slug: "ai-ml" }],
    investors: [],
  },
  {
    id: 4,
    name: "Figma",
    slug: "figma",
    description: "The collaborative interface design tool.",
    logoUrl: "https://logo.clearbit.com/figma.com",
    website: "https://figma.com",
    stage: "series-d-plus",
    headcount: "1000-5000",
    foundedYear: 2012,
    hqLocation: "San Francisco, CA",
    activeJobCount: 67,
    industries: [
      { id: 4, name: "Developer Tools", slug: "devtools" },
      { id: 3, name: "SaaS", slug: "saas" },
    ],
    investors: [
      { id: 4, name: "Andreessen Horowitz", slug: "a16z" },
      { id: 6, name: "Greylock Partners", slug: "greylock" },
    ],
  },
  {
    id: 5,
    name: "Notion",
    slug: "notion",
    description: "One workspace. Every team.",
    logoUrl: "https://logo.clearbit.com/notion.so",
    website: "https://notion.so",
    stage: "series-c",
    headcount: "500-1000",
    foundedYear: 2013,
    hqLocation: "San Francisco, CA",
    activeJobCount: 34,
    industries: [
      { id: 3, name: "SaaS", slug: "saas" },
      { id: 13, name: "Enterprise", slug: "enterprise" },
    ],
    investors: [
      { id: 1, name: "Sequoia Capital", slug: "sequoia" },
      { id: 8, name: "Index Ventures", slug: "index-ventures" },
    ],
  },
  {
    id: 6,
    name: "OpenAI",
    slug: "openai",
    description: "Creating safe AGI that benefits all of humanity.",
    logoUrl: "https://logo.clearbit.com/openai.com",
    website: "https://openai.com",
    stage: "series-d-plus",
    headcount: "1000-5000",
    foundedYear: 2015,
    hqLocation: "San Francisco, CA",
    activeJobCount: 112,
    industries: [{ id: 1, name: "AI / Machine Learning", slug: "ai-ml" }],
    investors: [],
  },
  {
    id: 7,
    name: "Ramp",
    slug: "ramp",
    description: "The corporate card and spend management platform.",
    logoUrl: "https://logo.clearbit.com/ramp.com",
    website: "https://ramp.com",
    stage: "series-d-plus",
    headcount: "500-1000",
    foundedYear: 2019,
    hqLocation: "New York, NY",
    activeJobCount: 53,
    industries: [{ id: 2, name: "Fintech", slug: "fintech" }],
    investors: [],
  },
  {
    id: 8,
    name: "Rippling",
    slug: "rippling",
    description: "The unified workforce platform.",
    logoUrl: "https://logo.clearbit.com/rippling.com",
    website: "https://rippling.com",
    stage: "series-d-plus",
    headcount: "1000-5000",
    foundedYear: 2016,
    hqLocation: "San Francisco, CA",
    activeJobCount: 78,
    industries: [
      { id: 17, name: "HR Tech", slug: "hrtech" },
      { id: 3, name: "SaaS", slug: "saas" },
    ],
    investors: [{ id: 1, name: "Sequoia Capital", slug: "sequoia" }],
  },
  {
    id: 9,
    name: "Databricks",
    slug: "databricks",
    description: "The data and AI company.",
    logoUrl: "https://logo.clearbit.com/databricks.com",
    website: "https://databricks.com",
    stage: "series-d-plus",
    headcount: "5000+",
    foundedYear: 2013,
    hqLocation: "San Francisco, CA",
    activeJobCount: 203,
    industries: [
      { id: 1, name: "AI / Machine Learning", slug: "ai-ml" },
      { id: 11, name: "Data & Analytics", slug: "data-analytics" },
      { id: 13, name: "Enterprise", slug: "enterprise" },
    ],
    investors: [{ id: 4, name: "Andreessen Horowitz", slug: "a16z" }],
  },
  {
    id: 10,
    name: "Wiz",
    slug: "wiz",
    description: "Cloud security platform.",
    logoUrl: "https://logo.clearbit.com/wiz.io",
    website: "https://wiz.io",
    stage: "series-d-plus",
    headcount: "1000-5000",
    foundedYear: 2020,
    hqLocation: "New York, NY",
    activeJobCount: 95,
    industries: [{ id: 6, name: "Cybersecurity", slug: "cybersecurity" }],
    investors: [
      { id: 1, name: "Sequoia Capital", slug: "sequoia" },
      { id: 8, name: "Index Ventures", slug: "index-ventures" },
      { id: 7, name: "Lightspeed Venture Partners", slug: "lightspeed" },
    ],
  },
  {
    id: 11,
    name: "Scale AI",
    slug: "scale-ai",
    description: "The data platform for AI.",
    logoUrl: "https://logo.clearbit.com/scale.com",
    website: "https://scale.com",
    stage: "series-d-plus",
    headcount: "500-1000",
    foundedYear: 2016,
    hqLocation: "San Francisco, CA",
    activeJobCount: 61,
    industries: [
      { id: 1, name: "AI / Machine Learning", slug: "ai-ml" },
      { id: 11, name: "Data & Analytics", slug: "data-analytics" },
    ],
    investors: [
      { id: 2, name: "Accel", slug: "accel" },
      { id: 8, name: "Index Ventures", slug: "index-ventures" },
    ],
  },
  {
    id: 12,
    name: "Snyk",
    slug: "snyk",
    description: "Developer security platform.",
    logoUrl: "https://logo.clearbit.com/snyk.io",
    website: "https://snyk.io",
    stage: "series-d-plus",
    headcount: "1000-5000",
    foundedYear: 2015,
    hqLocation: "Boston, MA",
    activeJobCount: 44,
    industries: [
      { id: 6, name: "Cybersecurity", slug: "cybersecurity" },
      { id: 4, name: "Developer Tools", slug: "devtools" },
    ],
    investors: [{ id: 2, name: "Accel", slug: "accel" }],
  },
  {
    id: 13,
    name: "Miro",
    slug: "miro",
    description: "The online collaborative whiteboard platform.",
    logoUrl: "https://logo.clearbit.com/miro.com",
    website: "https://miro.com",
    stage: "series-c",
    headcount: "1000-5000",
    foundedYear: 2011,
    hqLocation: "Amsterdam, Netherlands",
    activeJobCount: 38,
    industries: [
      { id: 3, name: "SaaS", slug: "saas" },
      { id: 13, name: "Enterprise", slug: "enterprise" },
    ],
    investors: [
      { id: 2, name: "Accel", slug: "accel" },
      { id: 8, name: "Index Ventures", slug: "index-ventures" },
    ],
  },
  {
    id: 14,
    name: "PostHog",
    slug: "posthog",
    description: "Open-source product analytics platform.",
    logoUrl: "https://logo.clearbit.com/posthog.com",
    website: "https://posthog.com",
    stage: "series-b",
    headcount: "50-100",
    foundedYear: 2020,
    hqLocation: "London, UK",
    activeJobCount: 12,
    industries: [
      { id: 4, name: "Developer Tools", slug: "devtools" },
      { id: 11, name: "Data & Analytics", slug: "data-analytics" },
    ],
    investors: [{ id: 3, name: "Y Combinator", slug: "yc" }],
  },
  {
    id: 15,
    name: "Mistral AI",
    slug: "mistral-ai",
    description: "Open and portable generative AI.",
    logoUrl: "https://logo.clearbit.com/mistral.ai",
    website: "https://mistral.ai",
    stage: "series-b",
    headcount: "100-500",
    foundedYear: 2023,
    hqLocation: "Paris, France",
    activeJobCount: 27,
    industries: [{ id: 1, name: "AI / Machine Learning", slug: "ai-ml" }],
    investors: [
      { id: 7, name: "Lightspeed Venture Partners", slug: "lightspeed" },
    ],
  },
  {
    id: 16,
    name: "Mercury",
    slug: "mercury",
    description: "Banking for startups.",
    logoUrl: "https://logo.clearbit.com/mercury.com",
    website: "https://mercury.com",
    stage: "series-b",
    headcount: "500-1000",
    foundedYear: 2017,
    hqLocation: "San Francisco, CA",
    activeJobCount: 19,
    industries: [{ id: 2, name: "Fintech", slug: "fintech" }],
    investors: [{ id: 4, name: "Andreessen Horowitz", slug: "a16z" }],
  },
  {
    id: 17,
    name: "Supabase",
    slug: "supabase",
    description: "The open source Firebase alternative.",
    logoUrl: "https://logo.clearbit.com/supabase.com",
    website: "https://supabase.com",
    stage: "series-c",
    headcount: "100-500",
    foundedYear: 2020,
    hqLocation: "San Francisco, CA",
    activeJobCount: 15,
    industries: [
      { id: 4, name: "Developer Tools", slug: "devtools" },
      { id: 10, name: "Infrastructure", slug: "infrastructure" },
    ],
    investors: [{ id: 3, name: "Y Combinator", slug: "yc" }],
  },
  {
    id: 18,
    name: "Cursor",
    slug: "cursor",
    description: "The AI-first code editor.",
    logoUrl: "https://logo.clearbit.com/cursor.com",
    website: "https://cursor.com",
    stage: "series-b",
    headcount: "50-100",
    foundedYear: 2022,
    hqLocation: "San Francisco, CA",
    activeJobCount: 8,
    industries: [
      { id: 1, name: "AI / Machine Learning", slug: "ai-ml" },
      { id: 4, name: "Developer Tools", slug: "devtools" },
    ],
    investors: [{ id: 4, name: "Andreessen Horowitz", slug: "a16z" }],
  },
  {
    id: 19,
    name: "Deel",
    slug: "deel",
    description: "Global payroll and compliance.",
    logoUrl: "https://logo.clearbit.com/deel.com",
    website: "https://deel.com",
    stage: "series-d-plus",
    headcount: "1000-5000",
    foundedYear: 2018,
    hqLocation: "San Francisco, CA",
    activeJobCount: 71,
    industries: [
      { id: 17, name: "HR Tech", slug: "hrtech" },
      { id: 2, name: "Fintech", slug: "fintech" },
    ],
    investors: [
      { id: 3, name: "Y Combinator", slug: "yc" },
      { id: 4, name: "Andreessen Horowitz", slug: "a16z" },
    ],
  },
  {
    id: 20,
    name: "Vanta",
    slug: "vanta",
    description: "Automated security and compliance.",
    logoUrl: "https://logo.clearbit.com/vanta.com",
    website: "https://vanta.com",
    stage: "series-c",
    headcount: "500-1000",
    foundedYear: 2018,
    hqLocation: "San Francisco, CA",
    activeJobCount: 29,
    industries: [
      { id: 6, name: "Cybersecurity", slug: "cybersecurity" },
      { id: 3, name: "SaaS", slug: "saas" },
    ],
    investors: [
      { id: 1, name: "Sequoia Capital", slug: "sequoia" },
      { id: 3, name: "Y Combinator", slug: "yc" },
    ],
  },
  {
    id: 21,
    name: "Anduril",
    slug: "anduril",
    description: "Transforming defense capabilities with AI.",
    logoUrl: "https://logo.clearbit.com/anduril.com",
    website: "https://anduril.com",
    stage: "series-d-plus",
    headcount: "1000-5000",
    foundedYear: 2017,
    hqLocation: "Costa Mesa, CA",
    activeJobCount: 134,
    industries: [
      { id: 1, name: "AI / Machine Learning", slug: "ai-ml" },
      { id: 20, name: "Robotics", slug: "robotics" },
    ],
    investors: [{ id: 4, name: "Andreessen Horowitz", slug: "a16z" }],
  },
  {
    id: 22,
    name: "Monzo",
    slug: "monzo",
    description: "The bank of the future.",
    logoUrl: "https://logo.clearbit.com/monzo.com",
    website: "https://monzo.com",
    stage: "series-d-plus",
    headcount: "1000-5000",
    foundedYear: 2015,
    hqLocation: "London, UK",
    activeJobCount: 46,
    industries: [{ id: 2, name: "Fintech", slug: "fintech" }],
    investors: [{ id: 2, name: "Accel", slug: "accel" }],
  },
  {
    id: 23,
    name: "Klarna",
    slug: "klarna",
    description: "Shop now. Pay later.",
    logoUrl: "https://logo.clearbit.com/klarna.com",
    website: "https://klarna.com",
    stage: "public",
    headcount: "5000+",
    foundedYear: 2005,
    hqLocation: "Stockholm, Sweden",
    activeJobCount: 82,
    industries: [
      { id: 2, name: "Fintech", slug: "fintech" },
      { id: 7, name: "E-Commerce", slug: "e-commerce" },
    ],
    investors: [{ id: 1, name: "Sequoia Capital", slug: "sequoia" }],
  },
  {
    id: 24,
    name: "Perplexity",
    slug: "perplexity",
    description: "Answer engine powered by AI.",
    logoUrl: "https://logo.clearbit.com/perplexity.ai",
    website: "https://perplexity.ai",
    stage: "series-b",
    headcount: "100-500",
    foundedYear: 2022,
    hqLocation: "San Francisco, CA",
    activeJobCount: 23,
    industries: [
      { id: 1, name: "AI / Machine Learning", slug: "ai-ml" },
      { id: 12, name: "Consumer", slug: "consumer" },
    ],
    investors: [],
  },
];

const MOCK_JOBS: Record<
  string,
  Record<
    string,
    Array<{
      id: number;
      title: string;
      location: string | null;
      workType: string;
      department: string | null;
      applyUrl: string | null;
      salaryMin: number | null;
      salaryMax: number | null;
      salaryCurrency: string | null;
      salaryInterval: string | null;
    }>
  >
> = {};

function generateMockJobs(company: CompanyWithRelations) {
  const departments: Record<string, string[]> = {
    Engineering: [
      "Senior Software Engineer",
      "Staff Engineer, Platform",
      "Frontend Engineer",
      "Backend Engineer",
      "Engineering Manager",
      "Senior Data Engineer",
      "Machine Learning Engineer",
      "Infrastructure Engineer",
      "Mobile Engineer (iOS)",
      "Security Engineer",
    ],
    Product: [
      "Product Manager",
      "Senior Product Manager",
      "Product Designer",
      "UX Researcher",
    ],
    Design: [
      "Senior Product Designer",
      "Brand Designer",
      "Design Systems Lead",
    ],
    "Sales & Marketing": [
      "Account Executive, Enterprise",
      "Solutions Engineer",
      "Growth Marketing Manager",
      "Content Strategist",
    ],
    Operations: [
      "Business Operations Manager",
      "People Operations Lead",
      "Finance Manager",
    ],
    "Data Science": [
      "Senior Data Scientist",
      "Analytics Engineer",
      "ML Research Scientist",
    ],
  };

  const locations = [
    "San Francisco, CA",
    "New York, NY",
    "Remote (US)",
    "London, UK",
    "Remote",
    company.hqLocation || "San Francisco, CA",
  ];
  const workTypes = ["remote", "hybrid", "onsite", "unspecified"];

  const grouped: Record<string, typeof MOCK_JOBS[string][string]> = {};
  let jobId = company.id * 100;

  const deptEntries = Object.entries(departments);
  // Pick a subset of departments based on company size
  const numDepts = Math.min(deptEntries.length, Math.ceil(company.activeJobCount / 4));

  let jobsLeft = company.activeJobCount;
  for (let d = 0; d < numDepts && jobsLeft > 0; d++) {
    const [dept, titles] = deptEntries[d];
    const numJobs = d === numDepts - 1 ? jobsLeft : Math.min(titles.length, Math.ceil(jobsLeft / (numDepts - d)));
    grouped[dept] = [];

    for (let j = 0; j < numJobs && jobsLeft > 0; j++) {
      const title = titles[j % titles.length];
      const hasSalary = Math.random() > 0.5;
      grouped[dept].push({
        id: jobId++,
        title,
        location: locations[Math.floor(Math.random() * locations.length)],
        workType: workTypes[Math.floor(Math.random() * workTypes.length)],
        department: dept,
        applyUrl: `${company.website}/careers`,
        salaryMin: hasSalary ? 120000 + Math.floor(Math.random() * 80000) : null,
        salaryMax: hasSalary ? 200000 + Math.floor(Math.random() * 100000) : null,
        salaryCurrency: hasSalary ? "USD" : null,
        salaryInterval: hasSalary ? "yearly" : null,
      });
      jobsLeft--;
    }
  }

  return grouped;
}

// Pre-generate jobs for each company
for (const company of MOCK_COMPANIES) {
  MOCK_JOBS[company.slug] = generateMockJobs(company);
}

export function isMockMode(): boolean {
  const url = process.env.DATABASE_URL;
  return (
    !url ||
    url.includes("user:password") ||
    url.includes("ep-example")
  );
}

export function getMockFilteredCompanies(filters: {
  q?: string;
  industry?: string;
  stage?: string;
  region?: string;
  workType?: string;
  investor?: string;
  page?: number;
}) {
  let filtered = [...MOCK_COMPANIES];

  if (filters.q) {
    const q = filters.q.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q)
    );
  }

  if (filters.industry) {
    filtered = filtered.filter((c) =>
      c.industries.some((i) => i.slug === filters.industry)
    );
  }

  if (filters.stage) {
    filtered = filtered.filter((c) => c.stage === filters.stage);
  }

  if (filters.investor) {
    filtered = filtered.filter((c) =>
      c.investors.some((i) => i.slug === filters.investor)
    );
  }

  filtered.sort((a, b) => b.activeJobCount - a.activeJobCount);

  const page = filters.page || 1;
  const perPage = 24;
  const total = filtered.length;
  const totalPages = Math.ceil(total / perPage);
  const start = (page - 1) * perPage;
  const companies = filtered.slice(start, start + perPage);

  return { companies, total, page, totalPages };
}

export function getMockFilterOptions() {
  const industryMap = new Map<string, { name: string; slug: string; count: number }>();
  const investorMap = new Map<string, { name: string; slug: string; count: number }>();

  for (const c of MOCK_COMPANIES) {
    for (const ind of c.industries) {
      const existing = industryMap.get(ind.slug);
      if (existing) {
        existing.count++;
      } else {
        industryMap.set(ind.slug, { name: ind.name, slug: ind.slug, count: 1 });
      }
    }
    for (const inv of c.investors) {
      const existing = investorMap.get(inv.slug);
      if (existing) {
        existing.count++;
      } else {
        investorMap.set(inv.slug, { name: inv.name, slug: inv.slug, count: 1 });
      }
    }
  }

  return {
    industries: Array.from(industryMap.values()).sort((a, b) =>
      a.name.localeCompare(b.name)
    ),
    investors: Array.from(investorMap.values()).sort((a, b) =>
      a.name.localeCompare(b.name)
    ),
    stages: [
      { value: "pre-seed", label: "Pre-Seed" },
      { value: "seed", label: "Seed" },
      { value: "series-a", label: "Series A" },
      { value: "series-b", label: "Series B" },
      { value: "series-c", label: "Series C" },
      { value: "series-d-plus", label: "Series D+" },
      { value: "public", label: "Public" },
    ],
    regions: [
      { value: "north-america", label: "North America" },
      { value: "europe", label: "Europe" },
      { value: "other", label: "Other" },
    ],
    workTypes: [
      { value: "remote", label: "Remote" },
      { value: "hybrid", label: "Hybrid" },
      { value: "onsite", label: "On-site" },
    ],
  };
}

export function getMockCompanyBySlug(slug: string) {
  const company = MOCK_COMPANIES.find((c) => c.slug === slug);
  if (!company) return null;
  return {
    ...company,
    leverSlug: null,
    greenhouseSlug: null,
    source: "manual" as const,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

export function getMockCompanyJobs(slug: string) {
  return MOCK_JOBS[slug] || {};
}
