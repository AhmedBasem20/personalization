import type { RuleConfig, RuleOutcome } from "./rules.js";

export interface SiteConfig {
  siteId: string;
  configVersion: string;
  rules: RuleConfig[];
  fallback: RuleOutcome;
}

export interface ConfigResponse {
  siteId: string;
  configVersion: string;
  rules: RuleConfig[];
  fallback: RuleOutcome;
}
