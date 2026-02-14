export const dynamic = "force-dynamic";

import { isMockMode } from "@/db/mock-data";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CompanyActions } from "./company-actions";

const MOCK_COMPANIES_LIST = [
  { id: 1, name: "Vercel", slug: "vercel", stage: "series-c", hqLocation: "San Francisco, CA", activeJobCount: 42, leverSlug: "vercel", greenhouseSlug: null, isActive: true },
  { id: 2, name: "Stripe", slug: "stripe", stage: "series-d-plus", hqLocation: "San Francisco, CA", activeJobCount: 156, leverSlug: null, greenhouseSlug: "stripe", isActive: true },
  { id: 3, name: "Anthropic", slug: "anthropic", stage: "series-d-plus", hqLocation: "San Francisco, CA", activeJobCount: 89, leverSlug: null, greenhouseSlug: "anthropic", isActive: true },
  { id: 4, name: "Figma", slug: "figma", stage: "series-d-plus", hqLocation: "San Francisco, CA", activeJobCount: 67, leverSlug: null, greenhouseSlug: "figma", isActive: true },
  { id: 5, name: "Notion", slug: "notion", stage: "series-c", hqLocation: "San Francisco, CA", activeJobCount: 34, leverSlug: null, greenhouseSlug: "notion", isActive: true },
  { id: 6, name: "OpenAI", slug: "openai", stage: "series-d-plus", hqLocation: "San Francisco, CA", activeJobCount: 112, leverSlug: null, greenhouseSlug: "openai", isActive: true },
  { id: 7, name: "Ramp", slug: "ramp", stage: "series-d-plus", hqLocation: "New York, NY", activeJobCount: 53, leverSlug: null, greenhouseSlug: "ramp", isActive: true },
  { id: 8, name: "Wiz", slug: "wiz", stage: "series-d-plus", hqLocation: "New York, NY", activeJobCount: 95, leverSlug: null, greenhouseSlug: "wiz", isActive: true },
  { id: 9, name: "PostHog", slug: "posthog", stage: "series-b", hqLocation: "London, UK", activeJobCount: 12, leverSlug: null, greenhouseSlug: null, isActive: true },
  { id: 10, name: "Mistral AI", slug: "mistral-ai", stage: "series-b", hqLocation: "Paris, France", activeJobCount: 27, leverSlug: null, greenhouseSlug: "mistral", isActive: true },
];

async function getCompanies() {
  if (isMockMode()) return MOCK_COMPANIES_LIST;

  const { db } = await import("@/db");
  const { companies } = await import("@/db/schema");
  const { desc } = await import("drizzle-orm");

  return db.select().from(companies).orderBy(desc(companies.activeJobCount));
}

export default async function AdminCompaniesPage() {
  const allCompanies = await getCompanies();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Companies</h1>
        <Button asChild>
          <Link href="/admin/companies?add=true">Add Company</Link>
        </Button>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead>HQ</TableHead>
              <TableHead className="text-center">Jobs</TableHead>
              <TableHead>ATS</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allCompanies.map((company) => (
              <TableRow key={company.id}>
                <TableCell className="font-medium">
                  <Link
                    href={`/companies/${company.slug}`}
                    className="hover:underline"
                  >
                    {company.name}
                  </Link>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {company.stage}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {company.hqLocation}
                </TableCell>
                <TableCell className="text-center">
                  {company.activeJobCount}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {company.leverSlug && `L: ${company.leverSlug}`}
                  {company.leverSlug && company.greenhouseSlug && " | "}
                  {company.greenhouseSlug && `GH: ${company.greenhouseSlug}`}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={company.isActive ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {company.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <CompanyActions company={company} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
