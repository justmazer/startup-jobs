import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { hash } from "bcryptjs";
import * as schema from "../db/schema";
import { INVESTORS, INDUSTRIES, SEED_COMPANIES } from "../lib/constants";
import "dotenv/config";

async function seed() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql, { schema });

  console.log("🌱 Seeding database...");

  // Seed investors
  console.log("  Inserting investors...");
  for (const investor of INVESTORS) {
    await db
      .insert(schema.investors)
      .values(investor)
      .onConflictDoNothing({ target: schema.investors.slug });
  }

  // Seed industries
  console.log("  Inserting industries...");
  for (const industry of INDUSTRIES) {
    await db
      .insert(schema.industries)
      .values(industry)
      .onConflictDoNothing({ target: schema.industries.slug });
  }

  // Seed admin user
  console.log("  Creating admin user...");
  const passwordHash = await hash("admin123", 12);
  await db
    .insert(schema.adminUsers)
    .values({
      email: "admin@startupjobs.com",
      passwordHash,
      name: "Admin",
    })
    .onConflictDoNothing({ target: schema.adminUsers.email });

  // Seed companies
  console.log("  Inserting companies...");
  const allInvestors = await db.query.investors.findMany();
  const allIndustries = await db.query.industries.findMany();

  for (const company of SEED_COMPANIES) {
    const { industries: industryKeys, investors: investorKeys, ...companyData } = company;

    const [inserted] = await db
      .insert(schema.companies)
      .values({
        name: companyData.name,
        slug: companyData.slug,
        description: companyData.description,
        website: companyData.website,
        stage: companyData.stage,
        hqLocation: companyData.hqLocation,
        leverSlug: "leverSlug" in companyData ? companyData.leverSlug ?? null : null,
        greenhouseSlug: "greenhouseSlug" in companyData ? (companyData as Record<string, unknown>).greenhouseSlug as string ?? null : null,
        logoUrl: `https://logo.clearbit.com/${new URL(companyData.website).hostname}`,
        source: "manual",
      })
      .onConflictDoNothing({ target: schema.companies.slug })
      .returning();

    if (!inserted) continue;

    // Link industries
    for (const industrySlug of industryKeys) {
      const industry = allIndustries.find((i) => i.slug === industrySlug);
      if (industry) {
        await db
          .insert(schema.companyIndustries)
          .values({ companyId: inserted.id, industryId: industry.id })
          .onConflictDoNothing();
      }
    }

    // Link investors
    for (const investorSlug of investorKeys) {
      const investor = allInvestors.find((i) => i.slug === investorSlug);
      if (investor) {
        await db
          .insert(schema.companyInvestors)
          .values({ companyId: inserted.id, investorId: investor.id })
          .onConflictDoNothing();
      }
    }
  }

  console.log("✅ Seeding complete!");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
