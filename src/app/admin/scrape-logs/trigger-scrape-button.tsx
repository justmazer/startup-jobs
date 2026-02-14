"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

export function TriggerScrapeButton() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function triggerScrape() {
    setLoading(true);
    try {
      await fetch("/api/admin/scrape/trigger", { method: "POST" });
      router.refresh();
    } catch {
      alert("Failed to trigger scrape");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button onClick={triggerScrape} disabled={loading}>
      <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
      {loading ? "Scraping..." : "Trigger Scrape"}
    </Button>
  );
}
