import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq, isNull, and } from "drizzle-orm";
import * as schema from "../db/schema";
import "dotenv/config";

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function tryLever(slug: string): Promise<boolean> {
  try {
    const res = await fetch(
      `https://api.lever.co/v0/postings/${slug}?mode=json`
    );
    if (res.ok) {
      const data = await res.json();
      return Array.isArray(data) && data.length > 0;
    }
    return false;
  } catch {
    return false;
  }
}

async function tryGreenhouse(slug: string): Promise<boolean> {
  try {
    const res = await fetch(
      `https://boards-api.greenhouse.io/v1/boards/${slug}/jobs`
    );
    if (res.ok) {
      const data = await res.json();
      return data.jobs && data.jobs.length > 0;
    }
    return false;
  } catch {
    return false;
  }
}

function slugCandidates(companyName: string, existingSlug: string): string[] {
  const candidates = new Set<string>();
  candidates.add(existingSlug);
  candidates.add(companyName.toLowerCase().replace(/[^a-z0-9]/g, ""));
  candidates.add(
    companyName
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, "-")
  );
  candidates.add(
    companyName
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, "")
  );
  return Array.from(candidates);
}

async function discoverBoards() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql, { schema });

  const companies = await db.query.companies.findMany({
    where: and(
      isNull(schema.companies.leverSlug),
      isNull(schema.companies.greenhouseSlug)
    ),
  });

  console.log(`🔍 Checking ${companies.length} companies for ATS boards...`);

  for (const company of companies) {
    const candidates = slugCandidates(company.name, company.slug);

    // Try Lever
    for (const slug of candidates) {
      await delay(200);
      if (await tryLever(slug)) {
        console.log(`  ✅ Found Lever board: ${company.name} → ${slug}`);
        await db
          .update(schema.companies)
          .set({ leverSlug: slug })
          .where(eq(schema.companies.id, company.id));
        break;
      }
    }

    // Try Greenhouse (only if Lever not found)
    const updated = await db.query.companies.findFirst({
      where: eq(schema.companies.id, company.id),
    });

    if (!updated?.leverSlug) {
      for (const slug of candidates) {
        await delay(200);
        if (await tryGreenhouse(slug)) {
          console.log(
            `  ✅ Found Greenhouse board: ${company.name} → ${slug}`
          );
          await db
            .update(schema.companies)
            .set({ greenhouseSlug: slug })
            .where(eq(schema.companies.id, company.id));
          break;
        }
      }
    }

    if (!updated?.leverSlug && !updated?.greenhouseSlug) {
      console.log(`  ❌ No board found: ${company.name}`);
    }
  }

  console.log("✅ Board discovery complete!");
}

discoverBoards().catch((err) => {
  console.error("Board discovery failed:", err);
  process.exit(1);
});
