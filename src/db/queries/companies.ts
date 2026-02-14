import { db } from "@/db";
import {
  companies,
  jobs,
  industries,
  investors,
  companyIndustries,
  companyInvestors,
} from "@/db/schema";
import { eq, and, ilike, sql, inArray, desc, asc } from "drizzle-orm";
import { ITEMS_PER_PAGE } from "@/lib/constants";
import {
  isMockMode,
  getMockFilteredCompanies,
  getMockFilterOptions,
  getMockCompanyBySlug,
  getMockCompanyJobs,
} from "@/db/mock-data";

export interface CompanyFilters {
  q?: string;
  industry?: string;
  stage?: string;
  region?: string;
  workType?: string;
  investor?: string;
  page?: number;
}

export interface CompanyWithRelations {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  logoUrl: string | null;
  website: string | null;
  stage: string | null;
  headcount: string | null;
  foundedYear: number | null;
  hqLocation: string | null;
  activeJobCount: number;
  industries: Array<{ id: number; name: string; slug: string }>;
  investors: Array<{ id: number; name: string; slug: string }>;
}

export async function getFilteredCompanies(filters: CompanyFilters): Promise<{
  companies: CompanyWithRelations[];
  total: number;
  page: number;
  totalPages: number;
}> {
  if (isMockMode()) {
    return getMockFilteredCompanies(filters);
  }

  const page = filters.page || 1;
  const offset = (page - 1) * ITEMS_PER_PAGE;

  // Build WHERE conditions
  const conditions = [eq(companies.isActive, true)];

  if (filters.q) {
    conditions.push(ilike(companies.name, `%${filters.q}%`));
  }

  if (filters.stage) {
    conditions.push(
      eq(companies.stage, filters.stage as typeof companies.stage.enumValues[number])
    );
  }

  // For industry/investor/region/workType, we need subqueries
  let companyIdsFromIndustry: number[] | null = null;
  if (filters.industry) {
    const industryRecord = await db.query.industries.findFirst({
      where: eq(industries.slug, filters.industry),
    });
    if (industryRecord) {
      const result = await db
        .select({ companyId: companyIndustries.companyId })
        .from(companyIndustries)
        .where(eq(companyIndustries.industryId, industryRecord.id));
      companyIdsFromIndustry = result.map((r) => r.companyId);
    } else {
      companyIdsFromIndustry = [];
    }
  }

  let companyIdsFromInvestor: number[] | null = null;
  if (filters.investor) {
    const investorRecord = await db.query.investors.findFirst({
      where: eq(investors.slug, filters.investor),
    });
    if (investorRecord) {
      const result = await db
        .select({ companyId: companyInvestors.companyId })
        .from(companyInvestors)
        .where(eq(companyInvestors.investorId, investorRecord.id));
      companyIdsFromInvestor = result.map((r) => r.companyId);
    } else {
      companyIdsFromInvestor = [];
    }
  }

  let companyIdsFromRegion: number[] | null = null;
  if (filters.region) {
    const result = await db
      .selectDistinct({ companyId: jobs.companyId })
      .from(jobs)
      .where(
        and(
          eq(jobs.isActive, true),
          eq(jobs.region, filters.region as "north-america" | "europe" | "other")
        )
      );
    companyIdsFromRegion = result.map((r) => r.companyId);
  }

  let companyIdsFromWorkType: number[] | null = null;
  if (filters.workType) {
    const result = await db
      .selectDistinct({ companyId: jobs.companyId })
      .from(jobs)
      .where(
        and(
          eq(jobs.isActive, true),
          eq(
            jobs.workType,
            filters.workType as "remote" | "hybrid" | "onsite" | "unspecified"
          )
        )
      );
    companyIdsFromWorkType = result.map((r) => r.companyId);
  }

  // Intersect all company ID filters
  let filteredIds: number[] | null = null;
  const idSets = [
    companyIdsFromIndustry,
    companyIdsFromInvestor,
    companyIdsFromRegion,
    companyIdsFromWorkType,
  ].filter((s): s is number[] => s !== null);

  if (idSets.length > 0) {
    filteredIds = idSets.reduce((acc, set) =>
      acc.filter((id) => set.includes(id))
    );
    if (filteredIds.length === 0) {
      return { companies: [], total: 0, page, totalPages: 0 };
    }
    conditions.push(inArray(companies.id, filteredIds));
  }

  const where = and(...conditions);

  // Count total
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(companies)
    .where(where);

  // Fetch companies
  const companyRows = await db
    .select()
    .from(companies)
    .where(where)
    .orderBy(desc(companies.activeJobCount), asc(companies.name))
    .limit(ITEMS_PER_PAGE)
    .offset(offset);

  // Fetch relations for these companies
  const companyIds = companyRows.map((c) => c.id);

  if (companyIds.length === 0) {
    return { companies: [], total: 0, page, totalPages: 0 };
  }

  const companyIndustryRows = await db
    .select({
      companyId: companyIndustries.companyId,
      industryId: industries.id,
      industryName: industries.name,
      industrySlug: industries.slug,
    })
    .from(companyIndustries)
    .innerJoin(industries, eq(companyIndustries.industryId, industries.id))
    .where(inArray(companyIndustries.companyId, companyIds));

  const companyInvestorRows = await db
    .select({
      companyId: companyInvestors.companyId,
      investorId: investors.id,
      investorName: investors.name,
      investorSlug: investors.slug,
    })
    .from(companyInvestors)
    .innerJoin(investors, eq(companyInvestors.investorId, investors.id))
    .where(inArray(companyInvestors.companyId, companyIds));

  const result: CompanyWithRelations[] = companyRows.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    description: c.description,
    logoUrl: c.logoUrl,
    website: c.website,
    stage: c.stage,
    headcount: c.headcount,
    foundedYear: c.foundedYear,
    hqLocation: c.hqLocation,
    activeJobCount: c.activeJobCount,
    industries: companyIndustryRows
      .filter((ci) => ci.companyId === c.id)
      .map((ci) => ({
        id: ci.industryId,
        name: ci.industryName,
        slug: ci.industrySlug,
      })),
    investors: companyInvestorRows
      .filter((ci) => ci.companyId === c.id)
      .map((ci) => ({
        id: ci.investorId,
        name: ci.investorName,
        slug: ci.investorSlug,
      })),
  }));

  return {
    companies: result,
    total: count,
    page,
    totalPages: Math.ceil(count / ITEMS_PER_PAGE),
  };
}

export async function getCompanyBySlug(slug: string) {
  if (isMockMode()) {
    return getMockCompanyBySlug(slug);
  }

  const company = await db.query.companies.findFirst({
    where: eq(companies.slug, slug),
  });

  if (!company) return null;

  const companyIndustryRows = await db
    .select({
      industryId: industries.id,
      industryName: industries.name,
      industrySlug: industries.slug,
    })
    .from(companyIndustries)
    .innerJoin(industries, eq(companyIndustries.industryId, industries.id))
    .where(eq(companyIndustries.companyId, company.id));

  const companyInvestorRows = await db
    .select({
      investorId: investors.id,
      investorName: investors.name,
      investorSlug: investors.slug,
      investorLogoUrl: investors.logoUrl,
    })
    .from(companyInvestors)
    .innerJoin(investors, eq(companyInvestors.investorId, investors.id))
    .where(eq(companyInvestors.companyId, company.id));

  return {
    ...company,
    industries: companyIndustryRows.map((ci) => ({
      id: ci.industryId,
      name: ci.industryName,
      slug: ci.industrySlug,
    })),
    investors: companyInvestorRows.map((ci) => ({
      id: ci.investorId,
      name: ci.investorName,
      slug: ci.investorSlug,
      logoUrl: ci.investorLogoUrl,
    })),
  };
}

export async function getCompanyJobs(companyId: number, slug?: string) {
  if (isMockMode() && slug) {
    return getMockCompanyJobs(slug);
  }

  const companyJobs = await db.query.jobs.findMany({
    where: and(eq(jobs.companyId, companyId), eq(jobs.isActive, true)),
    orderBy: [asc(jobs.department), asc(jobs.title)],
  });

  // Group by department
  const grouped: Record<string, typeof companyJobs> = {};
  for (const job of companyJobs) {
    const dept = job.department || "General";
    if (!grouped[dept]) grouped[dept] = [];
    grouped[dept].push(job);
  }

  return grouped;
}

export async function getFilterOptions() {
  if (isMockMode()) {
    return getMockFilterOptions();
  }

  const allIndustries = await db
    .select({
      id: industries.id,
      name: industries.name,
      slug: industries.slug,
      count: sql<number>`(
        SELECT count(*) FROM company_industries ci
        JOIN companies c ON c.id = ci.company_id
        WHERE ci.industry_id = ${industries.id} AND c.is_active = true
      )::int`,
    })
    .from(industries)
    .orderBy(asc(industries.name));

  const allInvestors = await db
    .select({
      id: investors.id,
      name: investors.name,
      slug: investors.slug,
      count: sql<number>`(
        SELECT count(*) FROM company_investors ci
        JOIN companies c ON c.id = ci.company_id
        WHERE ci.investor_id = ${investors.id} AND c.is_active = true
      )::int`,
    })
    .from(investors)
    .orderBy(asc(investors.name));

  const stages = [
    { value: "pre-seed", label: "Pre-Seed" },
    { value: "seed", label: "Seed" },
    { value: "series-a", label: "Series A" },
    { value: "series-b", label: "Series B" },
    { value: "series-c", label: "Series C" },
    { value: "series-d-plus", label: "Series D+" },
    { value: "public", label: "Public" },
  ];

  const regions = [
    { value: "north-america", label: "North America" },
    { value: "europe", label: "Europe" },
    { value: "other", label: "Other" },
  ];

  const workTypes = [
    { value: "remote", label: "Remote" },
    { value: "hybrid", label: "Hybrid" },
    { value: "onsite", label: "On-site" },
  ];

  return {
    industries: allIndustries.filter((i) => i.count > 0),
    investors: allInvestors.filter((i) => i.count > 0),
    stages,
    regions,
    workTypes,
  };
}
