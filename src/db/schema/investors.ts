import {
  pgTable,
  serial,
  varchar,
  integer,
  primaryKey,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { companies } from "./companies";

export const investors = pgTable("investors", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  logoUrl: varchar("logo_url", { length: 500 }),
  website: varchar("website", { length: 500 }),
});

export const companyInvestors = pgTable(
  "company_investors",
  {
    companyId: integer("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "cascade" }),
    investorId: integer("investor_id")
      .notNull()
      .references(() => investors.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.companyId, table.investorId] })]
);

export const investorsRelations = relations(investors, ({ many }) => ({
  companyInvestors: many(companyInvestors),
}));

export const companyInvestorsRelations = relations(
  companyInvestors,
  ({ one }) => ({
    company: one(companies, {
      fields: [companyInvestors.companyId],
      references: [companies.id],
    }),
    investor: one(investors, {
      fields: [companyInvestors.investorId],
      references: [investors.id],
    }),
  })
);
