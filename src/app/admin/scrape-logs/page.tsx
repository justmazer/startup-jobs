export const dynamic = "force-dynamic";

import { isMockMode } from "@/db/mock-data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TriggerScrapeButton } from "./trigger-scrape-button";

const MOCK_LOGS = [
  { id: 1, source: "greenhouse", companySlug: "stripe", status: "success", jobsFound: 156, jobsAdded: 3, jobsUpdated: 150, jobsExpired: 2, startedAt: new Date(Date.now() - 3600000), completedAt: new Date(Date.now() - 3540000) },
  { id: 2, source: "greenhouse", companySlug: "anthropic", status: "success", jobsFound: 89, jobsAdded: 5, jobsUpdated: 84, jobsExpired: 0, startedAt: new Date(Date.now() - 3600000), completedAt: new Date(Date.now() - 3560000) },
  { id: 3, source: "lever", companySlug: "vercel", status: "success", jobsFound: 42, jobsAdded: 1, jobsUpdated: 41, jobsExpired: 0, startedAt: new Date(Date.now() - 3600000), completedAt: new Date(Date.now() - 3570000) },
  { id: 4, source: "greenhouse", companySlug: "figma", status: "success", jobsFound: 67, jobsAdded: 2, jobsUpdated: 65, jobsExpired: 1, startedAt: new Date(Date.now() - 7200000), completedAt: new Date(Date.now() - 7140000) },
  { id: 5, source: "greenhouse", companySlug: "wiz", status: "error", jobsFound: 0, jobsAdded: 0, jobsUpdated: 0, jobsExpired: 0, startedAt: new Date(Date.now() - 7200000), completedAt: new Date(Date.now() - 7190000) },
];

async function getLogs() {
  if (isMockMode()) return MOCK_LOGS;

  const { db } = await import("@/db");
  const { scrapeLogs } = await import("@/db/schema");
  const { desc } = await import("drizzle-orm");

  return db.select().from(scrapeLogs).orderBy(desc(scrapeLogs.startedAt)).limit(100);
}

export default async function AdminScrapeLogsPage() {
  const logs = await getLogs();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Scrape Logs</h1>
        <TriggerScrapeButton />
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Source</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center">Found</TableHead>
              <TableHead className="text-center">Added</TableHead>
              <TableHead className="text-center">Updated</TableHead>
              <TableHead className="text-center">Expired</TableHead>
              <TableHead>Started</TableHead>
              <TableHead>Duration</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((log) => {
              const duration =
                log.completedAt && log.startedAt
                  ? Math.round(
                      (log.completedAt.getTime() - log.startedAt.getTime()) /
                        1000
                    )
                  : null;

              return (
                <TableRow key={log.id}>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {log.source}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">
                    {log.companySlug || "\u2014"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        log.status === "success"
                          ? "default"
                          : log.status === "error"
                            ? "destructive"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {log.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">{log.jobsFound}</TableCell>
                  <TableCell className="text-center">{log.jobsAdded}</TableCell>
                  <TableCell className="text-center">
                    {log.jobsUpdated}
                  </TableCell>
                  <TableCell className="text-center">
                    {log.jobsExpired}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {log.startedAt.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {duration !== null ? `${duration}s` : "\u2014"}
                  </TableCell>
                </TableRow>
              );
            })}
            {logs.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={9}
                  className="text-center text-muted-foreground py-8"
                >
                  No scrape logs yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
