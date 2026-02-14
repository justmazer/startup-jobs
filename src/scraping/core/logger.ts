import { db } from "@/db";
import { scrapeLogs } from "@/db/schema";
import { eq } from "drizzle-orm";
import type { ScrapeResult } from "../types";

export async function createScrapeLog(source: string, companySlug?: string) {
  const [log] = await db
    .insert(scrapeLogs)
    .values({
      source,
      companySlug,
      startedAt: new Date(),
      status: "running",
    })
    .returning();
  return log;
}

export async function completeScrapeLog(
  logId: number,
  result: ScrapeResult,
  status: "success" | "error" = "success"
) {
  await db
    .update(scrapeLogs)
    .set({
      completedAt: new Date(),
      jobsFound: result.added + result.updated,
      jobsAdded: result.added,
      jobsUpdated: result.updated,
      jobsExpired: result.expired,
      errors: result.errors.length > 0 ? result.errors.join("\n") : null,
      status,
    })
    .where(eq(scrapeLogs.id, logId));
}
