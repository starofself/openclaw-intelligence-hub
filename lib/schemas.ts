import { z } from "zod";

// -----------------------------------------------------------------------------
// Shared primitives
// -----------------------------------------------------------------------------

const SchemaVersion = z.literal("1");

/**
 * CardItem: used by Featured / AI-OpenClaw / Operations / Market sections.
 * `category` drives CategoryBadge tone.
 */
const CardItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  why_it_matters: z.string().optional(),
  category: z.string().min(1),
  source_link: z.string().url().optional(),
  date: z.string().optional(), // ISO yyyy-mm-dd
});

const CardListSchema = z.object({
  schemaVersion: SchemaVersion,
  items: z.array(CardItemSchema),
});

// -----------------------------------------------------------------------------
// home.json
// -----------------------------------------------------------------------------

export const HomeSchema = z.object({
  schemaVersion: SchemaVersion,
  site_title: z.string().min(1),
  tagline: z.string().min(1),
  today_key_topic: z.string().min(1),
});

// -----------------------------------------------------------------------------
// Card-list files
// -----------------------------------------------------------------------------

export const FeaturedSchema = CardListSchema;
export const AIOpenClawSchema = CardListSchema;
export const OperationsSchema = CardListSchema;
export const MarketSchema = CardListSchema;

// -----------------------------------------------------------------------------
// bot-reports.json
// -----------------------------------------------------------------------------

export const BotNameSchema = z.enum(["마스터클로", "데이터클로", "인사이트클로"]);

const BotReportSchema = z.object({
  id: z.string().min(1),
  bot: BotNameSchema,
  date: z.string().min(1), // ISO yyyy-mm-dd
  key_change: z.string().min(1),
  key_takeaway: z.string().min(1),
  next_action: z.string().min(1),
  report_link: z.string().url().optional(),
});

export const BotReportsSchema = z.object({
  schemaVersion: SchemaVersion,
  items: z.array(BotReportSchema),
});

// -----------------------------------------------------------------------------
// artifacts.json
// -----------------------------------------------------------------------------

const ArtifactSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  type: z.string().min(1), // 보고서 | 브리핑 | 연구보고 | ...
  bot: z.string().min(1),
  date: z.string().min(1),
  short_summary: z.string().min(1),
  link: z.string().url().optional(),
});

export const ArtifactsSchema = z.object({
  schemaVersion: SchemaVersion,
  items: z.array(ArtifactSchema),
});

// -----------------------------------------------------------------------------
// design-log.json
// -----------------------------------------------------------------------------

const DesignReferenceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  url: z.string().url(),
  lessons: z.string().min(1),
  apply_points: z.string().min(1),
});

export const DesignLogSchema = z.object({
  schemaVersion: SchemaVersion,
  items: z.array(DesignReferenceSchema),
});
