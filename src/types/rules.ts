export type MatcherOp = "eq" | "neq" | "in" | "regex";

export interface RuleCondition {
  /** Dot-path field on visitor context, e.g. "country", "traits.plan" */
  field: string;
  op: MatcherOp;
  value: string | string[] | boolean;
}

export interface RuleOutcome {
  variantId: string;
  headline?: string;
  flags?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
}

export interface RuleConfig {
  id: string;
  priority: number;
  conditions: RuleCondition[];
  outcome: RuleOutcome;
}
