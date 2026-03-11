export interface VisitorContext {
  visitorId: string;
  country: string | null;
  language: string | null;
  deviceType: string | null;
  referrerDomain: string | null;
  returning: boolean;
  traits: Record<string, string>;
}

export interface Consent {
  marketing: boolean;
  analytics: boolean;
}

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

export interface RuleCondition {
  field: string;
  op: "eq" | "neq" | "in" | "regex";
  value: string | string[] | boolean;
}

export interface RuleOutcome {
  variantId: string;
  metadata?: Record<string, unknown>;
}

export interface RuleConfig {
  id: string;
  priority: number;
  conditions: RuleCondition[];
  outcome: RuleOutcome;
}

export interface SiteConfig {
  siteId: string;
  rules: RuleConfig[];
  fallback: RuleOutcome;
}

export interface VisitorProfile {
  name: string;
  description: string;
  visitor: VisitorContext;
  consent: Consent;
}
