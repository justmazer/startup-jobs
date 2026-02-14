"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

const filterLabels: Record<string, Record<string, string>> = {
  industry: {},
  stage: {
    "pre-seed": "Pre-Seed",
    seed: "Seed",
    "series-a": "Series A",
    "series-b": "Series B",
    "series-c": "Series C",
    "series-d-plus": "Series D+",
    public: "Public",
  },
  region: {
    "north-america": "North America",
    europe: "Europe",
    other: "Other",
  },
  workType: {
    remote: "Remote",
    hybrid: "Hybrid",
    onsite: "On-site",
  },
  investor: {},
};

export function FilterBadges() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeFilters: Array<{ key: string; value: string; label: string }> = [];

  for (const [key, labels] of Object.entries(filterLabels)) {
    const value = searchParams.get(key);
    if (value) {
      activeFilters.push({
        key,
        value,
        label: labels[value] || value.replace(/-/g, " "),
      });
    }
  }

  const query = searchParams.get("q");
  if (query) {
    activeFilters.push({ key: "q", value: query, label: `"${query}"` });
  }

  if (activeFilters.length === 0) return null;

  function removeFilter(key: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(key);
    params.delete("page");
    router.push(`/?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {activeFilters.map((f) => (
        <Badge
          key={f.key}
          variant="secondary"
          className="cursor-pointer gap-1 capitalize"
          onClick={() => removeFilter(f.key)}
        >
          {f.label}
          <X className="h-3 w-3" />
        </Badge>
      ))}
    </div>
  );
}
