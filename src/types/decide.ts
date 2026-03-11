import type { Consent, VisitorContext } from "./visitor.js";
import type { RuleOutcome } from "./rules.js";

export interface DecideRequest {
  siteId: string;
  url?: string;
  visitor: VisitorContext;
  consent: Consent;
}

export interface DecideResponse {
  variantId: string;
  headline: string;
  flags: Record<string, unknown>;
  configVersion: string;
  matchedRuleId: string | null;
}
