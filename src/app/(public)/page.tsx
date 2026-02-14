import { Suspense } from "react";
import { getFilteredCompanies, getFilterOptions } from "@/db/queries/companies";

export const dynamic = "force-dynamic";
import { HeroSection } from "@/components/gallery/hero-section";
import { SearchBar } from "@/components/gallery/search-bar";
import { FilterPanel } from "@/components/gallery/filter-panel";
import { FilterBadges } from "@/components/gallery/filter-badges";
import { CompanyGrid } from "@/components/gallery/company-grid";
import { Pagination } from "@/components/gallery/pagination";
import { Skeleton } from "@/components/ui/skeleton";

interface PageProps {
  searchParams: Promise<{
    q?: string;
    industry?: string;
    stage?: string;
    region?: string;
    workType?: string;
    investor?: string;
    page?: string;
  }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;

  const [{ companies, total, page, totalPages }, filterOptions] =
    await Promise.all([
      getFilteredCompanies({
        q: params.q,
        industry: params.industry,
        stage: params.stage,
        region: params.region,
        workType: params.workType,
        investor: params.investor,
        page: params.page ? parseInt(params.page) : 1,
      }),
      getFilterOptions(),
    ]);

  return (
    <div className="container mx-auto px-4">
      <HeroSection />

      <div className="flex gap-8">
        <Suspense>
          <FilterPanel
            industries={filterOptions.industries}
            investors={filterOptions.investors}
            stages={filterOptions.stages}
            regions={filterOptions.regions}
            workTypes={filterOptions.workTypes}
          />
        </Suspense>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="flex-1">
              <Suspense>
                <SearchBar />
              </Suspense>
            </div>
            <div className="text-sm text-muted-foreground self-center whitespace-nowrap">
              {total} {total === 1 ? "company" : "companies"}
            </div>
          </div>

          <Suspense>
            <FilterBadges />
          </Suspense>

          <div className="mt-4">
            <CompanyGrid companies={companies} />
          </div>

          <Suspense>
            <Pagination currentPage={page} totalPages={totalPages} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
