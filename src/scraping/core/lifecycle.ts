import { eq, and, sql } from "drizzle-orm";
import { jobs } from "@/db/schema";
import { classifyRegion } from "@/lib/geo";
import type { ScrapedJob, ScrapeResult } from "../types";
import type { Database } from "@/db";

export async function processJobResults(
  db: Database,
  companyId: number,
  scrapedJobs: ScrapedJob[],
  platform: "lever" | "greenhouse" | "accel" | "yc" | "a16z" | "manual"
): Promise<ScrapeResult> {
  const result: ScrapeResult = { added: 0, updated: 0, expired: 0, errors: [] };

  const scrapedSourceIds = new Set(scrapedJobs.map((j) => j.sourceId));

  // Upsert scraped jobs
  for (const job of scrapedJobs) {
    try {
      const region = classifyRegion(job.location);

      const existing = await db.query.jobs.findFirst({
        where: and(
          eq(jobs.sourcePlatform, platform),
          eq(jobs.sourceId, job.sourceId)
        ),
      });

      if (existing) {
        await db
          .update(jobs)
          .set({
            title: job.title,
            description: job.description,
            location: job.location,
            region,
            workType: job.workType ?? "unspecified",
            department: job.department,
            applyUrl: job.applyUrl,
            salaryMin: job.salaryMin,
            salaryMax: job.salaryMax,
            salaryCurrency: job.salaryCurrency,
            salaryInterval: job.salaryInterval,
            sourceUrl: job.sourceUrl,
            lastSeenAt: new Date(),
            missedScrapeCount: 0,
            isActive: true,
            expiredAt: null,
            updatedAt: new Date(),
          })
          .where(eq(jobs.id, existing.id));
        result.updated++;
      } else {
        await db.insert(jobs).values({
          companyId,
          title: job.title,
          description: job.description,
          location: job.location,
          region,
          workType: job.workType ?? "unspecified",
          department: job.department,
          applyUrl: job.applyUrl,
          salaryMin: job.salaryMin,
          salaryMax: job.salaryMax,
          salaryCurrency: job.salaryCurrency,
          salaryInterval: job.salaryInterval,
          sourceId: job.sourceId,
          sourcePlatform: platform,
          sourceUrl: job.sourceUrl,
          isActive: true,
          missedScrapeCount: 0,
          firstSeenAt: new Date(),
          lastSeenAt: new Date(),
        });
        result.added++;
      }
    } catch (err) {
      result.errors.push(
        `Error processing job ${job.sourceId}: ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }

  // Handle missing jobs — increment missed count or expire
  const existingJobs = await db.query.jobs.findMany({
    where: and(
      eq(jobs.companyId, companyId),
      eq(jobs.sourcePlatform, platform),
      eq(jobs.isActive, true)
    ),
  });

  for (const existingJob of existingJobs) {
    if (existingJob.sourceId && !scrapedSourceIds.has(existingJob.sourceId)) {
      const newMissedCount = existingJob.missedScrapeCount + 1;

      if (newMissedCount >= 2) {
        // Expire after 2 consecutive misses
        await db
          .update(jobs)
          .set({
            isActive: false,
            expiredAt: new Date(),
            missedScrapeCount: newMissedCount,
            updatedAt: new Date(),
          })
          .where(eq(jobs.id, existingJob.id));
        result.expired++;
      } else {
        await db
          .update(jobs)
          .set({
            missedScrapeCount: newMissedCount,
            updatedAt: new Date(),
          })
          .where(eq(jobs.id, existingJob.id));
      }
    }
  }

  return result;
}
