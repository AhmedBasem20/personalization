import type { DecideRequest, DecideResponse } from "../types/index.js";
import { getConfig } from "../config/store.js";
import { applyConsentFilter } from "../rules-engine/consent-filter.js";
import { evaluate } from "../rules-engine/evaluate.js";

export function decide(request: DecideRequest): DecideResponse | null {
  const config = getConfig(request.siteId);
  if (!config) return null;

  const filtered = applyConsentFilter(request.visitor, request.consent);
  const result = evaluate(
    config.rules,
    filtered as Record<string, unknown>,
    config.fallback,
  );

  return {
    variantId: result.outcome.variantId,
    headline: result.outcome.headline ?? "",
    flags: result.outcome.flags ?? {},
    configVersion: config.configVersion,
    matchedRuleId: result.matchedRuleId,
  };
}
