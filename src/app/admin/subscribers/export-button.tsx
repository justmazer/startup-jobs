"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export function ExportButton({ subscribers }: { subscribers: string[] }) {
  function exportCSV() {
    const csv = "email\n" + subscribers.join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Button variant="outline" onClick={exportCSV}>
      <Download className="h-4 w-4 mr-2" />
      Export CSV
    </Button>
  );
}
