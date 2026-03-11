import type { RuleConfig, RuleOutcome } from "../types/index.js";
import { resolvePath, match } from "./matchers.js";

export interface EvaluationResult {
  outcome: RuleOutcome;
  matchedRuleId: string | null;
}

/**
 * Evaluate rules against a visitor context object.
 * Rules are sorted by priority (ascending). First fully-matching rule wins.
 * If none match, the fallback outcome is returned.
 */
export function evaluate(
  rules: RuleConfig[],
  visitor: Record<string, unknown>,
  fallback: RuleOutcome,
): EvaluationResult {
  const sorted = [...rules].sort((a, b) => a.priority - b.priority);

  for (const rule of sorted) {
    const allMatch = rule.conditions.every((cond) => {
      const fieldValue = resolvePath(visitor, cond.field);
      return match(cond.op, fieldValue, cond.value);
    });

    if (allMatch) {
      return { outcome: rule.outcome, matchedRuleId: rule.id };
    }
  }

  return { outcome: fallback, matchedRuleId: null };
}
