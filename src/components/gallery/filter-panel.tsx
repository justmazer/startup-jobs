"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { SlidersHorizontal, X } from "lucide-react";

interface FilterOption {
  id?: number;
  name?: string;
  slug?: string;
  count?: number;
  value?: string;
  label?: string;
}

interface FilterPanelProps {
  industries: FilterOption[];
  investors: FilterOption[];
  stages: Array<{ value: string; label: string }>;
  regions: Array<{ value: string; label: string }>;
  workTypes: Array<{ value: string; label: string }>;
}

function FilterContent({
  industries,
  investors,
  stages,
  regions,
  workTypes,
}: FilterPanelProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentIndustry = searchParams.get("industry") || "";
  const currentStage = searchParams.get("stage") || "";
  const currentRegion = searchParams.get("region") || "";
  const currentWorkType = searchParams.get("workType") || "";
  const currentInvestor = searchParams.get("investor") || "";

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page");
    startTransition(() => {
      router.push(`/?${params.toString()}`);
    });
  }

  function clearFilters() {
    startTransition(() => {
      router.push("/");
    });
  }

  const hasFilters =
    currentIndustry || currentStage || currentRegion || currentWorkType || currentInvestor;

  return (
    <div className="space-y-5">
      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="w-full justify-start text-muted-foreground"
        >
          <X className="h-4 w-4 mr-2" />
          Clear all filters
        </Button>
      )}

      {/* Industry */}
      <div>
        <Label className="text-sm font-medium mb-2 block">Industry</Label>
        <Select
          value={currentIndustry || "all"}
          onValueChange={(v) => updateFilter("industry", v)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All industries" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All industries</SelectItem>
            {industries.map((i) => (
              <SelectItem key={i.slug} value={i.slug!}>
                {i.name} {i.count ? `(${i.count})` : ""}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Stage */}
      <div>
        <Label className="text-sm font-medium mb-2 block">Funding Stage</Label>
        <Select
          value={currentStage || "all"}
          onValueChange={(v) => updateFilter("stage", v)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All stages" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All stages</SelectItem>
            {stages.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Region */}
      <div>
        <Label className="text-sm font-medium mb-2 block">Region</Label>
        <div className="flex flex-wrap gap-2">
          {regions.map((r) => (
            <Badge
              key={r.value}
              variant={currentRegion === r.value ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() =>
                updateFilter("region", currentRegion === r.value ? "" : r.value)
              }
            >
              {r.label}
            </Badge>
          ))}
        </div>
      </div>

      <Separator />

      {/* Work Type */}
      <div>
        <Label className="text-sm font-medium mb-2 block">Work Type</Label>
        <div className="flex flex-wrap gap-2">
          {workTypes.map((w) => (
            <Badge
              key={w.value}
              variant={currentWorkType === w.value ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() =>
                updateFilter(
                  "workType",
                  currentWorkType === w.value ? "" : w.value
                )
              }
            >
              {w.label}
            </Badge>
          ))}
        </div>
      </div>

      <Separator />

      {/* Investor */}
      <div>
        <Label className="text-sm font-medium mb-2 block">Investor</Label>
        <Select
          value={currentInvestor || "all"}
          onValueChange={(v) => updateFilter("investor", v)}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All investors" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All investors</SelectItem>
            {investors.map((i) => (
              <SelectItem key={i.slug} value={i.slug!}>
                {i.name} {i.count ? `(${i.count})` : ""}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export function FilterPanel(props: FilterPanelProps) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-4">
          <h2 className="font-semibold mb-4">Filters</h2>
          <FilterContent {...props} />
        </div>
      </aside>

      {/* Mobile sheet */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <ScrollArea className="h-[calc(100vh-80px)] pr-4 mt-4">
              <FilterContent {...props} />
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
