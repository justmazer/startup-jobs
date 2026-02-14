import {
  pgTable,
  serial,
  varchar,
  text,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";

export const scrapeLogs = pgTable("scrape_logs", {
  id: serial("id").primaryKey(),
  source: varchar("source", { length: 50 }).notNull(),
  companySlug: varchar("company_slug", { length: 255 }),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
  jobsFound: integer("jobs_found").default(0).notNull(),
  jobsAdded: integer("jobs_added").default(0).notNull(),
  jobsUpdated: integer("jobs_updated").default(0).notNull(),
  jobsExpired: integer("jobs_expired").default(0).notNull(),
  errors: text("errors"),
  status: varchar("status", { length: 20 }).default("running").notNull(),
});
