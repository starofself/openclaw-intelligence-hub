import type { z } from "zod";
import type {
  HomeSchema,
  FeaturedSchema,
  AIOpenClawSchema,
  OperationsSchema,
  MarketSchema,
  BotReportsSchema,
  ArtifactsSchema,
  DesignLogSchema,
  BotNameSchema,
} from "./schemas";

// Single source of truth: TS types derive from the zod schemas.

export type Home = z.infer<typeof HomeSchema>;
export type FeaturedContent = z.infer<typeof FeaturedSchema>;
export type AIOpenClawContent = z.infer<typeof AIOpenClawSchema>;
export type OperationsContent = z.infer<typeof OperationsSchema>;
export type MarketContent = z.infer<typeof MarketSchema>;
export type BotReportsContent = z.infer<typeof BotReportsSchema>;
export type ArtifactsContent = z.infer<typeof ArtifactsSchema>;
export type DesignLogContent = z.infer<typeof DesignLogSchema>;

export type BotName = z.infer<typeof BotNameSchema>;

// Convenience row types
export type CardItem = FeaturedContent["items"][number];
export type BotReport = BotReportsContent["items"][number];
export type Artifact = ArtifactsContent["items"][number];
export type DesignReference = DesignLogContent["items"][number];

// Category tones recognized by CategoryBadge.
export type CategoryTone =
  | "ai"
  | "market"
  | "ops"
  | "bot"
  | "artifact"
  | "design"
  | "default";
