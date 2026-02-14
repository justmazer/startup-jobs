import {
  pgTable,
  serial,
  varchar,
  text,
  boolean,
  integer,
  timestamp,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { workTypeEnum, sourcePlatformEnum, regionEnum } from "./enums";
import { companies } from "./companies";

export const jobs = pgTable(
  "jobs",
  {
    id: serial("id").primaryKey(),
    companyId: integer("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 500 }).notNull(),
    description: text("description"),
    location: varchar("location", { length: 255 }),
    region: regionEnum("region").default("other"),
    workType: workTypeEnum("work_type").default("unspecified"),
    department: varchar("department", { length: 255 }),
    applyUrl: varchar("apply_url", { length: 1000 }),
    salaryMin: integer("salary_min"),
    salaryMax: integer("salary_max"),
    salaryCurrency: varchar("salary_currency", { length: 10 }),
    salaryInterval: varchar("salary_interval", { length: 20 }),
    sourceId: varchar("source_id", { length: 255 }),
    sourcePlatform: sourcePlatformEnum("source_platform"),
    sourceUrl: varchar("source_url", { length: 1000 }),
    isActive: boolean("is_active").default(true).notNull(),
    missedScrapeCount: integer("missed_scrape_count").default(0).notNull(),
    firstSeenAt: timestamp("first_seen_at").defaultNow().notNull(),
    lastSeenAt: timestamp("last_seen_at").defaultNow().notNull(),
    expiredAt: timestamp("expired_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("jobs_source_platform_source_id_idx").on(
      table.sourcePlatform,
      table.sourceId
    ),
    index("jobs_company_id_idx").on(table.companyId),
    index("jobs_is_active_idx").on(table.isActive),
    index("jobs_region_idx").on(table.region),
  ]
);

export const jobsRelations = relations(jobs, ({ one }) => ({
  company: one(companies, {
    fields: [jobs.companyId],
    references: [companies.id],
  }),
}));
