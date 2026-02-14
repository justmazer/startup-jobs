import { pgEnum } from "drizzle-orm/pg-core";

export const workTypeEnum = pgEnum("work_type", [
  "remote",
  "hybrid",
  "onsite",
  "unspecified",
]);

export const fundingStageEnum = pgEnum("funding_stage", [
  "pre-seed",
  "seed",
  "series-a",
  "series-b",
  "series-c",
  "series-d-plus",
  "public",
  "unknown",
]);

export const sourcePlatformEnum = pgEnum("source_platform", [
  "lever",
  "greenhouse",
  "accel",
  "sequoia",
  "yc",
  "a16z",
  "manual",
]);

export const regionEnum = pgEnum("region", [
  "north-america",
  "europe",
  "other",
]);
