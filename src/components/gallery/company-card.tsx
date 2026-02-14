import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Briefcase } from "lucide-react";
import type { CompanyWithRelations } from "@/db/queries/companies";

const stageLabels: Record<string, string> = {
  "pre-seed": "Pre-Seed",
  seed: "Seed",
  "series-a": "Series A",
  "series-b": "Series B",
  "series-c": "Series C",
  "series-d-plus": "Series D+",
  public: "Public",
  unknown: "",
};

export function CompanyCard({ company }: { company: CompanyWithRelations }) {
  return (
    <Link href={`/companies/${company.slug}`}>
      <Card className="h-full transition-all hover:shadow-md hover:border-primary/20 cursor-pointer">
        <CardContent className="p-5">
          <div className="flex items-start gap-3 mb-3">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border bg-muted">
              {company.logoUrl ? (
                <Image
                  src={company.logoUrl}
                  alt={company.name}
                  fill
                  className="object-contain p-1"
                  sizes="48px"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-lg font-bold text-muted-foreground">
                  {company.name.charAt(0)}
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-sm leading-tight truncate">
                {company.name}
              </h3>
              {company.hqLocation && (
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                  <MapPin className="h-3 w-3" />
                  <span className="truncate">{company.hqLocation}</span>
                </p>
              )}
            </div>
          </div>

          {company.description && (
            <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
              {company.description}
            </p>
          )}

          <div className="flex flex-wrap gap-1.5 mb-3">
            {company.industries.slice(0, 2).map((industry) => (
              <Badge key={industry.slug} variant="secondary" className="text-xs">
                {industry.name}
              </Badge>
            ))}
            {company.stage && stageLabels[company.stage] && (
              <Badge variant="outline" className="text-xs">
                {stageLabels[company.stage]}
              </Badge>
            )}
          </div>

          <div className="flex items-center text-xs text-primary font-medium">
            <Briefcase className="h-3.5 w-3.5 mr-1" />
            {company.activeJobCount}{" "}
            {company.activeJobCount === 1 ? "open position" : "open positions"}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
