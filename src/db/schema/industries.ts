import {
  pgTable,
  serial,
  varchar,
  integer,
  primaryKey,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { companies } from "./companies";

export const industries = pgTable("industries", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
});

export const companyIndustries = pgTable(
  "company_industries",
  {
    companyId: integer("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "cascade" }),
    industryId: integer("industry_id")
      .notNull()
      .references(() => industries.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.companyId, table.industryId] })]
);

export const industriesRelations = relations(industries, ({ many }) => ({
  companyIndustries: many(companyIndustries),
}));

export const companyIndustriesRelations = relations(
  companyIndustries,
  ({ one }) => ({
    company: one(companies, {
      fields: [companyIndustries.companyId],
      references: [companies.id],
    }),
    industry: one(industries, {
      fields: [companyIndustries.industryId],
      references: [industries.id],
    }),
  })
);
