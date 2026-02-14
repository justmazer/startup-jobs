import { CompanyCard } from "./company-card";
import type { CompanyWithRelations } from "@/db/queries/companies";

export function CompanyGrid({
  companies,
}: {
  companies: CompanyWithRelations[];
}) {
  if (companies.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-lg font-medium text-muted-foreground">
          No companies found
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Try adjusting your filters or search query.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {companies.map((company) => (
        <CompanyCard key={company.id} company={company} />
      ))}
    </div>
  );
}
