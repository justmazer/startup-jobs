import {
  pgTable,
  serial,
  varchar,
  text,
  boolean,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { fundingStageEnum, sourcePlatformEnum } from "./enums";
import { jobs } from "./jobs";
import { companyIndustries } from "./industries";
import { companyInvestors } from "./investors";

export const companies = pgTable("companies", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),
  logoUrl: varchar("logo_url", { length: 500 }),
  website: varchar("website", { length: 500 }),
  stage: fundingStageEnum("stage").default("unknown"),
  headcount: varchar("headcount", { length: 50 }),
  foundedYear: integer("founded_year"),
  hqLocation: varchar("hq_location", { length: 255 }),
  leverSlug: varchar("lever_slug", { length: 255 }),
  greenhouseSlug: varchar("greenhouse_slug", { length: 255 }),
  source: sourcePlatformEnum("source").default("manual"),
  isActive: boolean("is_active").default(true).notNull(),
  activeJobCount: integer("active_job_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const companiesRelations = relations(companies, ({ many }) => ({
  jobs: many(jobs),
  companyIndustries: many(companyIndustries),
  companyInvestors: many(companyInvestors),
}));
