import { describe, it, expect } from "vitest";
import { evaluate } from "../../src/rules-engine/evaluate.js";
import type { RuleConfig, RuleOutcome } from "../../src/types/index.js";

const fallback: RuleOutcome = { variantId: "variant-default" };

const rules: RuleConfig[] = [
  {
    id: "rule-de",
    priority: 1,
    conditions: [{ field: "country", op: "eq", value: "DE" }],
    outcome: { variantId: "variant-de" },
  },
  {
    id: "rule-returning",
    priority: 2,
    conditions: [{ field: "returning", op: "eq", value: true }],
    outcome: { variantId: "variant-returning" },
  },
];

describe("evaluate", () => {
  it("matches the first rule by priority", () => {
    const result = evaluate(rules, { country: "DE", returning: true }, fallback);
    expect(result.outcome.variantId).toBe("variant-de");
    expect(result.matchedRuleId).toBe("rule-de");
  });

  it("matches second rule when first doesn't match", () => {
    const result = evaluate(rules, { country: "US", returning: true }, fallback);
    expect(result.outcome.variantId).toBe("variant-returning");
    expect(result.matchedRuleId).toBe("rule-returning");
  });

  it("returns fallback when no rules match", () => {
    const result = evaluate(rules, { country: "US", returning: false }, fallback);
    expect(result.outcome.variantId).toBe("variant-default");
    expect(result.matchedRuleId).toBeNull();
  });

  it("handles dot-path field resolution", () => {
    const dotRules: RuleConfig[] = [
      {
        id: "rule-trait",
        priority: 1,
        conditions: [{ field: "traits.plan", op: "eq", value: "pro" }],
        outcome: { variantId: "variant-pro" },
      },
    ];
    const result = evaluate(dotRules, { traits: { plan: "pro" } }, fallback);
    expect(result.outcome.variantId).toBe("variant-pro");
  });

  it("supports neq matcher", () => {
    const neqRules: RuleConfig[] = [
      {
        id: "rule-not-us",
        priority: 1,
        conditions: [{ field: "country", op: "neq", value: "US" }],
        outcome: { variantId: "variant-intl" },
      },
    ];
    const result = evaluate(neqRules, { country: "DE" }, fallback);
    expect(result.outcome.variantId).toBe("variant-intl");
  });

  it("supports in matcher", () => {
    const inRules: RuleConfig[] = [
      {
        id: "rule-eu",
        priority: 1,
        conditions: [{ field: "country", op: "in", value: ["DE", "FR", "IT"] }],
        outcome: { variantId: "variant-eu" },
      },
    ];
    const result = evaluate(inRules, { country: "FR" }, fallback);
    expect(result.outcome.variantId).toBe("variant-eu");
  });

  it("supports regex matcher", () => {
    const regexRules: RuleConfig[] = [
      {
        id: "rule-google",
        priority: 1,
        conditions: [{ field: "referrerDomain", op: "regex", value: "google\\.com$" }],
        outcome: { variantId: "variant-google" },
      },
    ];
    const result = evaluate(regexRules, { referrerDomain: "www.google.com" }, fallback);
    expect(result.outcome.variantId).toBe("variant-google");
  });

  it("ANDs multiple conditions", () => {
    const multiRules: RuleConfig[] = [
      {
        id: "rule-de-mobile",
        priority: 1,
        conditions: [
          { field: "country", op: "eq", value: "DE" },
          { field: "deviceType", op: "eq", value: "mobile" },
        ],
        outcome: { variantId: "variant-de-mobile" },
      },
    ];
    // Only country matches → should fallback
    const result = evaluate(multiRules, { country: "DE", deviceType: "desktop" }, fallback);
    expect(result.outcome.variantId).toBe("variant-default");
  });
});
