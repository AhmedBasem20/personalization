import { describe, it, expect } from "vitest";
import { applyConsentFilter } from "../../src/rules-engine/consent-filter.js";
import type { VisitorContext, Consent } from "../../src/types/index.js";

const fullVisitor: VisitorContext = {
  visitorId: "v-123",
  country: "DE",
  language: "de",
  deviceType: "desktop",
  referrerDomain: "google.com",
  returning: true,
  traits: { plan: "pro" },
};

describe("applyConsentFilter", () => {
  it("returns full visitor when marketing=true", () => {
    const consent: Consent = { marketing: true, analytics: true };
    const result = applyConsentFilter(fullVisitor, consent);
    expect(result).toEqual(fullVisitor);
  });

  it("strips unsafe fields when marketing=false", () => {
    const consent: Consent = { marketing: false, analytics: true };
    const result = applyConsentFilter(fullVisitor, consent);

    expect(result).toEqual({
      country: "DE",
      language: "de",
      deviceType: "desktop",
      referrerDomain: "google.com",
    });

    // Structurally absent
    expect("visitorId" in result).toBe(false);
    expect("returning" in result).toBe(false);
    expect("traits" in result).toBe(false);
  });
});
