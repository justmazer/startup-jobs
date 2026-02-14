import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq, isNotNull, or } from "drizzle-orm";
import * as schema from "../db/schema";
import { scrapeLever } from "../scraping/sources/lever";
import { scrapeGreenhouse } from "../scraping/sources/greenhouse";
import { processJobResults } from "../scraping/core/lifecycle";
import "dotenv/config";

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function initialLoad() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql, { schema });

  console.log("🚀 Running initial job load...");

  const companies = await db.query.companies.findMany({
    where: or(
      isNotNull(schema.companies.leverSlug),
      isNotNull(schema.companies.greenhouseSlug)
    ),
  });

  console.log(`  Found ${companies.length} companies with ATS boards`);

  let totalJobs = 0;

  for (const company of companies) {
    try {
      if (company.leverSlug) {
        console.log(`  Scraping Lever: ${company.name} (${company.leverSlug})`);
        const jobs = await scrapeLever(company.leverSlug);
        const result = await processJobResults(db, company.id, jobs, "lever");
        totalJobs += result.added;
        console.log(
          `    → ${jobs.length} found, ${result.added} added, ${result.updated} updated`
        );
      }

      if (company.greenhouseSlug) {
        console.log(
          `  Scraping Greenhouse: ${company.name} (${company.greenhouseSlug})`
        );
        const jobs = await scrapeGreenhouse(company.greenhouseSlug);
        const result = await processJobResults(
          db,
          company.id,
          jobs,
          "greenhouse"
        );
        totalJobs += result.added;
        console.log(
          `    → ${jobs.length} found, ${result.added} added, ${result.updated} updated`
        );
      }

      await delay(300);
    } catch (err) {
      console.error(`  ❌ Error scraping ${company.name}:`, err);
    }
  }

  // Update active job counts
  console.log("  Updating active job counts...");
  for (const company of companies) {
    const jobCount = await db.query.jobs.findMany({
      where: eq(schema.jobs.companyId, company.id),
    });
    const activeCount = jobCount.filter((j) => j.isActive).length;
    await db
      .update(schema.companies)
      .set({ activeJobCount: activeCount, updatedAt: new Date() })
      .where(eq(schema.companies.id, company.id));
  }

  console.log(`✅ Initial load complete! ${totalJobs} jobs added.`);
}

initialLoad().catch((err) => {
  console.error("Initial load failed:", err);
  process.exit(1);
});
