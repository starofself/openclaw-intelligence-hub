// Centralized content loader.
// All JSON is directly imported so Next.js can statically inline it at build time.
// Automation hooks into this module by editing the JSON files — nothing else in the
// app needs to change.

import homeRaw from "@/content/home.json";
import featuredRaw from "@/content/featured.json";
import aiOpenClawRaw from "@/content/ai-openclaw.json";
import operationsRaw from "@/content/operations.json";
import marketRaw from "@/content/market.json";
import botReportsRaw from "@/content/bot-reports.json";
import artifactsRaw from "@/content/artifacts.json";
import designLogRaw from "@/content/design-log.json";

import {
  HomeSchema,
  FeaturedSchema,
  AIOpenClawSchema,
  OperationsSchema,
  MarketSchema,
  BotReportsSchema,
  ArtifactsSchema,
  DesignLogSchema,
} from "./schemas";

// Parse at build time. Any malformed JSON fails the build with a zod error.
export const home = HomeSchema.parse(homeRaw);
export const featured = FeaturedSchema.parse(featuredRaw);
export const aiOpenClaw = AIOpenClawSchema.parse(aiOpenClawRaw);
export const operations = OperationsSchema.parse(operationsRaw);
export const market = MarketSchema.parse(marketRaw);
export const botReports = BotReportsSchema.parse(botReportsRaw);
export const artifacts = ArtifactsSchema.parse(artifactsRaw);
export const designLog = DesignLogSchema.parse(designLogRaw);

/**
 * Latest update date across all dated content.
 * Used by the Hero section so home.json never needs to be touched for a date bump.
 */
export const latestUpdate: string =
  [
    ...featured.items.map((i) => i.date),
    ...aiOpenClaw.items.map((i) => i.date),
    ...operations.items.map((i) => i.date),
    ...market.items.map((i) => i.date),
    ...botReports.items.map((i) => i.date),
    ...artifacts.items.map((i) => i.date),
  ]
    .filter((d): d is string => typeof d === "string" && d.length > 0)
    .sort()
    .reverse()[0] ?? "";
