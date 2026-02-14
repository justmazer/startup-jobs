import { db } from "@/db";
import { companies, jobs } from "@/db/schema";
import { eq, or, isNotNull, and } from "drizzle-orm";
import { scrapeLever } from "./sources/lever";
import { scrapeGreenhouse } from "./sources/greenhouse";
import { processJobResults } from "./core/lifecycle";
import { createScrapeLog, completeScrapeLog } from "./core/logger";
import { processQueue } from "./core/queue";
import type { ScrapeResult } from "./types";

export async function runFullScrape(): Promise<{
  totalCompanies: number;
  totalAdded: number;
  totalUpdated: number;
  totalExpired: number;
  errors: string[];
}> {
  const summary = {
    totalCompanies: 0,
    totalAdded: 0,
    totalUpdated: 0,
    totalExpired: 0,
    errors: [] as string[],
  };

  const activeCompanies = await db.query.companies.findMany({
    where: and(
      eq(companies.isActive, true),
      or(
        isNotNull(companies.leverSlug),
        isNotNull(companies.greenhouseSlug)
      )
    ),
  });

  summary.totalCompanies = activeCompanies.length;

  const tasks = activeCompanies.map((company) => async () => {
    const companyResult: ScrapeResult = {
      added: 0,
      updated: 0,
      expired: 0,
      errors: [],
    };

    // Lever scrape
    if (company.leverSlug) {
      const log = await createScrapeLog("lever", company.slug);
      try {
        const scrapedJobs = await scrapeLever(company.leverSlug);
        const result = await processJobResults(
          db,
          company.id,
          scrapedJobs,
          "lever"
        );
        companyResult.added += result.added;
        companyResult.updated += result.updated;
        companyResult.expired += result.expired;
        companyResult.errors.push(...result.errors);
        await completeScrapeLog(log.id, result, "success");
      } catch (err) {
        const errMsg = `Lever error for ${company.slug}: ${err instanceof Error ? err.message : String(err)}`;
        companyResult.errors.push(errMsg);
        await completeScrapeLog(
          log.id,
          { ...companyResult, errors: [errMsg] },
          "error"
        );
      }
    }

    // Greenhouse scrape
    if (company.greenhouseSlug) {
      const log = await createScrapeLog("greenhouse", company.slug);
      try {
        const scrapedJobs = await scrapeGreenhouse(company.greenhouseSlug);
        const result = await processJobResults(
          db,
          company.id,
          scrapedJobs,
          "greenhouse"
        );
        companyResult.added += result.added;
        companyResult.updated += result.updated;
        companyResult.expired += result.expired;
        companyResult.errors.push(...result.errors);
        await completeScrapeLog(log.id, result, "success");
      } catch (err) {
        const errMsg = `Greenhouse error for ${company.slug}: ${err instanceof Error ? err.message : String(err)}`;
        companyResult.errors.push(errMsg);
        await completeScrapeLog(
          log.id,
          { ...companyResult, errors: [errMsg] },
          "error"
        );
      }
    }

    // Update active job count
    const activeJobs = await db.query.jobs.findMany({
      where: and(eq(jobs.companyId, company.id), eq(jobs.isActive, true)),
    });
    await db
      .update(companies)
      .set({ activeJobCount: activeJobs.length, updatedAt: new Date() })
      .where(eq(companies.id, company.id));

    summary.totalAdded += companyResult.added;
    summary.totalUpdated += companyResult.updated;
    summary.totalExpired += companyResult.expired;
    summary.errors.push(...companyResult.errors);
  });

  await processQueue(tasks, 300);

  return summary;
}
