import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { getCompanyBySlug, getCompanyJobs } from "@/db/queries/companies";

export const dynamic = "force-dynamic";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  ExternalLink,
  MapPin,
  Building2,
  Calendar,
  Users,
  DollarSign,
  Briefcase,
} from "lucide-react";

const stageLabels: Record<string, string> = {
  "pre-seed": "Pre-Seed",
  seed: "Seed",
  "series-a": "Series A",
  "series-b": "Series B",
  "series-c": "Series C",
  "series-d-plus": "Series D+",
  public: "Public",
  unknown: "Unknown",
};

const workTypeLabels: Record<string, string> = {
  remote: "Remote",
  hybrid: "Hybrid",
  onsite: "On-site",
  unspecified: "",
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = await getCompanyBySlug(slug);
  if (!company) return { title: "Company Not Found" };

  return {
    title: `${company.name} Jobs | Startup Jobs`,
    description:
      company.description ||
      `Browse open positions at ${company.name}. ${company.activeJobCount} open roles.`,
  };
}

function formatSalary(
  min?: number | null,
  max?: number | null,
  currency?: string | null,
  interval?: string | null
): string | null {
  if (!min && !max) return null;

  const curr = currency || "USD";
  const fmt = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: curr,
    maximumFractionDigits: 0,
  });

  const parts = [];
  if (min) parts.push(fmt.format(min));
  if (max) parts.push(fmt.format(max));

  let result = parts.join(" - ");
  if (interval) result += ` / ${interval}`;
  return result;
}

export default async function CompanyPage({ params }: PageProps) {
  const { slug } = await params;
  const company = await getCompanyBySlug(slug);
  if (!company) notFound();

  const jobsByDepartment = await getCompanyJobs(company.id, slug);
  const departments = Object.keys(jobsByDepartment).sort();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to all companies
      </Link>

      {/* Company Header */}
      <div className="flex items-start gap-4 mb-6">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border bg-muted">
          {company.logoUrl ? (
            <Image
              src={company.logoUrl}
              alt={company.name}
              fill
              className="object-contain p-2"
              sizes="64px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-muted-foreground">
              {company.name.charAt(0)}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold">{company.name}</h1>
          {company.description && (
            <p className="text-muted-foreground mt-1">{company.description}</p>
          )}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            {company.industries.map((ind) => (
              <Badge key={ind.slug} variant="secondary">
                {ind.name}
              </Badge>
            ))}
            {company.stage && stageLabels[company.stage] && (
              <Badge variant="outline">{stageLabels[company.stage]}</Badge>
            )}
          </div>
        </div>
      </div>

      {/* Company Info Row */}
      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
        {company.hqLocation && (
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {company.hqLocation}
          </span>
        )}
        {company.foundedYear && (
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            Founded {company.foundedYear}
          </span>
        )}
        {company.headcount && (
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            {company.headcount} employees
          </span>
        )}
        {company.website && (
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-primary hover:underline"
          >
            <ExternalLink className="h-4 w-4" />
            Website
          </a>
        )}
      </div>

      {/* Investors */}
      {company.investors.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">
            Backed by
          </h3>
          <div className="flex flex-wrap gap-2">
            {company.investors.map((inv) => (
              <Badge key={inv.slug} variant="outline" className="gap-1">
                <Building2 className="h-3 w-3" />
                {inv.name}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <Separator className="my-6" />

      {/* Job Listings */}
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <Briefcase className="h-5 w-5" />
        Open Positions ({company.activeJobCount})
      </h2>

      {departments.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No open positions at this time.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {departments.map((dept) => (
            <Card key={dept}>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{dept}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  {jobsByDepartment[dept].map((job) => (
                    <div
                      key={job.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-6 py-3"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-sm">{job.title}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          {job.location && (
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {job.location}
                            </span>
                          )}
                          {job.workType &&
                            workTypeLabels[job.workType] && (
                              <Badge
                                variant="outline"
                                className="text-xs h-5"
                              >
                                {workTypeLabels[job.workType]}
                              </Badge>
                            )}
                          {(() => {
                            const salary = formatSalary(
                              job.salaryMin,
                              job.salaryMax,
                              job.salaryCurrency,
                              job.salaryInterval
                            );
                            return salary ? (
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <DollarSign className="h-3 w-3" />
                                {salary}
                              </span>
                            ) : null;
                          })()}
                        </div>
                      </div>
                      {job.applyUrl && (
                        <Button size="sm" variant="outline" asChild>
                          <a
                            href={job.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Apply
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </a>
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
